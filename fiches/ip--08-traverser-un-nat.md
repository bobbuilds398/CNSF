<!-- avancé -->
# Trafic entrant et traversée de NAT

**Un NAT rejette un paquet entrant qui ne correspond à aucune ligne de sa table. Pour recevoir un appel ou héberger un serveur, il faut donc créer cette ligne, ou passer par un relais.**

:::situation
Lina, à Nantes, appelle Marc, à Nice, avec une application vocale. Pour réduire le délai, les deux téléphones voudraient échanger le son **directement**. Mais chacun est derrière une box qui fait du NAT. Lina ne connaît pas l'adresse publique de Marc, et la box de Marc jette tout paquet qu'elle n'attend pas.
:::

## Les mots à connaître

- **Correspondance** : une ligne de la table du NAT, qui relie une adresse et un port internes à un port public. Le trafic **sortant** la crée.
- **STUN** : un protocole qui permet de demander à un serveur « avec quelle adresse et quel port me vois-tu ? ».
- **TURN** : un protocole de relais. Tout le trafic passe par un serveur public.
- **ICE** : la méthode qui essaie les chemins possibles et garde une paire qui fonctionne.

## Le problème

```echange
titre: Un appel que personne n'attend
acteurs: Lina | Box de Marc | Marc
Lina > Box de Marc : vers le port 52000 :: Supposons que Lina connaisse l'adresse de la box. Elle lui envoie directement un paquet.
Box de Marc = aucune ligne pour 52000 :: Marc n'a rien envoyé depuis ce port. La box ne sait pas à quelle machine interne remettre le paquet.
Box de Marc = rejeté ici :: Elle jette le paquet, et Marc ne voit rien. Elle ne l'envoie pas à tout le monde et ne demande à personne.
```

Il existe trois solutions.

| Solution | Principe | Limite |
| --- | --- | --- |
| Redirection de port (*port forwarding*) | Une ligne fixe, écrite à la main | Un service par port public |
| Hole punching (perçage) | Les deux émettent presque en même temps | Échoue avec certains NAT |
| Relais TURN | Tout passe par un serveur | Coût et délai |

La **redirection de port** convient à un serveur domestique. Par exemple, la box envoie toujours ce qui arrive sur son port public 8443 vers `192.168.1.30`, port 443. Pour un appel, on préfère le **hole punching** (perçage).

## Le hole punching, étape par étape

Avoir une ligne ne suffit pas toujours. Beaucoup de box vérifient aussi l'**expéditeur** : elles n'acceptent, sur ce port, que les paquets d'une machine à qui l'on a déjà écrit. Lina et Marc doivent donc s'écrire tous les deux.

Le serveur du dessin regroupe deux rôles : STUN, et le service d'appel qui met Lina et Marc en relation.

```echange
titre: Ouvrir un chemin direct entre deux NAT
acteurs: Lina | Box L | Serveur | Box M | Marc
Lina > Serveur : comment me vois-tu ? :: Cette requête STUN traverse la box de Lina, qui crée une correspondance.
Serveur > Lina : 198.51.100.7:40001 :: Lina apprend son adresse et son port publics.
Marc > Serveur : comment me vois-tu ? :: Marc fait de même, et sa box crée aussi une correspondance.
Serveur > Marc : 203.0.113.20:52000 :: Marc connaît maintenant son adresse et son port publics.
Serveur ~> Lina : adresse de Marc :: Le service d'appel transmet à Lina l'adresse publique de Marc.
Serveur ~> Marc : adresse de Lina :: Il transmet aussi à Marc celle de Lina.
Lina !> Box M : premier paquet :: La box de Marc a bien une ligne pour le port 52000, mais Marc n'a encore écrit qu'au serveur. Elle peut donc rejeter ce paquet de Lina. Il n'est pas inutile : en **sortant**, il a préparé la box de Lina à accepter une réponse de Marc.
Marc > Lina : premier paquet :: Lina a déjà écrit à Marc, donc sa box laisse passer. En sortant, ce paquet ouvre aussi la box de Marc.
Lina > Marc : la voix passe :: Les deux côtés sont ouverts. Le son circule directement, sans serveur.
```

:::analogie
Deux personnes veulent se parler à travers deux portes qui ne s'ouvrent que de l'intérieur. Un ami commun leur donne l'heure et le lieu. Chacune ouvre sa propre porte, et la conversation devient possible.
:::

## Pourquoi cela échoue parfois

Tout dépend du port public choisi par le NAT. La RFC 4787 distingue trois comportements pour UDP. Dans ce dessin, le téléphone de Lina, avec le même port interne, écrit à trois destinations.

```champs
titre: Quel port public pour chaque destination ?
Destination : serveur / STUN~ | Marc / port 52000~ | Marc / port 52001~ :: Le téléphone contacte d'abord le serveur STUN, puis deux ports différents chez Marc.
Indépendante de la destination : 40001! | 40001! | 40001! :: Le port public est **toujours le même**. Celui découvert avec STUN reste valable pour Marc : le hole punching fonctionne. C'est ce que la RFC exige.
Dépendante de l'adresse : 40001! | 40002 | 40002 :: Le NAT utilise un port public par **adresse** de destination. Le serveur STUN a vu 40001, et c'est ce port qui est donné à Marc. Mais pour écrire à Marc, la box de Lina utilise 40002. Marc envoie donc ses paquets au mauvais port, et la box peut les rejeter.
Dépendante de l'adresse et du port : 40001! | 40002 | 40003 :: Le NAT utilise un port public par **couple** adresse et port. Le port vu par STUN ne sert que pour le serveur STUN.
```

## Le relais, en dernier recours

Si aucun chemin direct ne marche, il reste un serveur TURN. Les deux téléphones ouvrent chacun une connexion **sortante** vers lui, ce que leurs NAT acceptent.

```reseau
titre: L'appel passe par un relais
hauteur: 76
* l pc 0 1 Lina
* a routeur 1 1 Box L
* t boite! 2 0 Relais TURN
* b routeur 3 1 Box M
* m pc 4 1 Marc
l - a
a x- b
a - t
t - b
b - m
étape ! a > b :: Le chemin direct échoue : les deux NAT choisissent un port différent pour chaque destination.
étape l > a > t :: Lina envoie sa voix au relais. C'est du trafic sortant, sa box l'accepte.
étape t > b > m :: Le relais renvoie la voix à Marc, par la correspondance que Marc a ouverte en contactant le relais.
```

:::exemple
Le chemin direct entre Lina et Marc prend 15 ms. Le relais est à 40 ms de Lina et à 45 ms de Marc : le son met 40 + 45 = **85 ms**.

La voix utilise 100 kbit/s dans chaque sens. En une heure, cela fait 100 000 × 3 600 ÷ 8 = 45 millions d'octets, soit 45 Mo par sens. Le relais reçoit donc **90 Mo** et en renvoie autant, pour un seul appel. Voilà pourquoi on l'évite quand on peut.
:::

```flux
titre: Ce que fait ICE
Rassembler les candidats :: Chaque côté liste ses adresses possibles : la locale, la publique vue par STUN, et celle du relais.
Échanger les listes :: Elles passent par le service d'appel.
Tester les paires :: Chaque adresse de Lina est essayée avec chaque adresse de Marc.
Garder une paire qui fonctionne :: Un chemin direct est préféré. Le relais sert de dernier recours.
```

## Garder la porte ouverte

En UDP, rien n'annonce la fin d'un échange. Le NAT supprime donc une correspondance restée silencieuse trop longtemps. La RFC 4787 demande de la garder au moins **2 minutes**. En pratique, certains NAT sont plus pressés.

```temps
titre: Dix minutes de silence, avec un délai de 2 minutes
axe: 0..10 min
Sans maintien : 0-2 ouverte! | 2-10 correspondance supprimée x :: Au bout de 2 minutes, la ligne disparaît. Un paquet entrant est alors rejeté.
Avec maintien : 0-10 ouverte! :: L'application envoie un petit message bien avant la limite. Chacun remet le compteur à zéro.
```

## Deux cas particuliers

- **Le hairpinning** (retour en épingle). Deux machines du même réseau peuvent se joindre par leur adresse **publique**. Le paquet va jusqu'à la box, qui doit le renvoyer vers l'intérieur. La RFC 4787 exige que le NAT sache le faire.
- **Les adresses écrites dans les messages**. Certains protocoles, comme SIP pour les appels ou FTP pour les fichiers, écrivent une adresse dans le contenu lui-même. Le NAT de base ne traduit que les en-têtes. Certaines box ajoutent un ALG, un programme qui lit ces messages et corrige l'adresse. Si le contenu est chiffré, il ne peut plus le faire.
- **Le CGN**. L'opérateur ajoute son propre NAT, que l'abonné ne contrôle pas.

:::piege
« J'ai redirigé le port sur ma box, donc mon serveur est joignable. » Pas derrière un CGN : le paquet entrant atteint d'abord le NAT de l'opérateur, qui n'a aucune ligne pour lui. Il est jeté **avant** d'arriver à ta box.
:::

## À retenir

- Une correspondance naît du trafic sortant. Sans elle, un paquet entrant est rejeté.
- STUN fait découvrir l'adresse publique, le hole punching ouvre un chemin direct, TURN relaie.
- Le hole punching marche bien si le NAT garde le même port public pour toutes les destinations.
- Des messages de maintien évitent que la correspondance UDP expire.

## Questions types

? Un appel vocal arrive d'Internet vers un téléphone placé derrière un NAT, sans échange préalable. Pourquoi échoue-t-il ?
! Les lignes de la table sont créées par le trafic sortant. Comme aucune machine interne n'a écrit à l'appelant, aucune ligne ne correspond à son paquet. Le NAT ne sait pas à qui le remettre et le rejette.

? Lina et Marc utilisent STUN et connaissent leurs adresses publiques, mais le hole punching échoue. Quand faut-il un relais TURN ?
! Quand aucun chemin direct ne fonctionne, par exemple si les deux NAT attribuent un port différent à chaque destination. Le port vu par le serveur STUN n'est alors pas celui utilisé vers le correspondant. Le relais marche malgré tout, car chacun n'ouvre qu'une connexion sortante vers lui.

? Une application vocale envoie un petit message toutes les quelques secondes, même en silence. Pourquoi ?
! En UDP, le NAT ne voit pas de fin de connexion. Il supprime une correspondance quand elle reste inutilisée trop longtemps. Le message de maintien montre que l'échange existe toujours, et la ligne reste en place pour les paquets entrants.

? Un abonné redirige un port sur sa box, mais son serveur reste injoignable. L'adresse de sa box est 100.70.3.4. Que se passe-t-il ?
! Cette adresse appartient au bloc 100.64.0.0/10, utilisé derrière un CGN. L'opérateur fait donc une seconde traduction, sur laquelle l'abonné n'a pas la main. Les paquets entrants sont rejetés par le NAT de l'opérateur, faute de correspondance. Il peut demander une adresse publique à son opérateur, utiliser IPv6 ou passer par un relais.
