<!-- avancé -->
# TCP hijacking (détournement) et faux RST

**TCP reconnaît son correspondant à des numéros, pas à une preuve d'identité. Qui voit les numéros de séquence peut donc parler à la place d'une des deux machines.**

:::situation
Karim lit un site en HTTP dans un café. Sa connexion se coupe trois fois en dix minutes, puis une page étrange s'affiche. Le serveur n'a pourtant rien envoyé de tel. Quelqu'un, sur le même Wi-Fi, a écrit à sa place. Comment est-ce possible, et qu'est-ce que HTTPS aurait changé ?
:::

## Les mots à connaître

- **Numéro de séquence** : la position d'un octet dans le flux. Le destinataire s'en sert pour remettre les données dans l'ordre et écarter les copies.
- **Segment** : un morceau de ce flux, précédé d'un en-tête TCP.
- **RST** : un flag (drapeau) de l'en-tête qui ferme la connexion immédiatement.
- **Fenêtre** : l'intervalle de numéros que le destinataire accepte à cet instant.
- **HTTPS** : HTTP transporté dans TLS, qui chiffre les données et vérifie l'identité du site.

## Tout dépend de la position

Une connexion est identifiée par deux adresses et deux ports. Pour y glisser un faux segment, il faut les connaître, et connaître aussi le bon numéro de séquence.

```duel
titre: Où se trouve l'attaquant ?
# Sur le chemin (on-path)
- Les paquets passent devant lui
- Il lit les adresses, les ports et les numéros
- Exemple : un Wi-Fi ouvert, un routeur piégé
# Hors du chemin (off-path)
- Il ne voit rien passer
- Il doit deviner chaque valeur
- Exemple : une machine ailleurs sur Internet
```

Avoir une adresse voisine de la victime ou une connexion très rapide ne suffit pas. Ce qui compte, c'est de **voir** le trafic.

## Couper : le faux RST

Un vrai RST a un rôle utile. Si un serveur redémarre, il oublie ses connexions. Quand un ancien client lui écrit, il répond RST : « je ne connais pas cette connexion ». Le client arrête alors aussitôt, sans attendre les données en route.

Ne confonds pas avec FIN, qui termine **proprement** une connexion après les dernières données.

```echange
titre: Un faux RST ferme la connexion
acteurs: Karim | Attaquant | Serveur
Serveur > Karim : données, octets 4001 à 5000 :: L'échange est normal. Karim attend maintenant l'octet 5001. L'attaquant, placé sur le chemin, a lu ces numéros.
Attaquant !> Karim : RST, n° 5001 :: Le segment porte l'adresse du serveur, pas celle de l'attaquant. Le numéro est exactement celui qui est attendu.
Karim = ferme la connexion :: Pour TCP, tout est correct. Il ferme aussitôt et abandonne l'échange.
Serveur > Karim : données, à partir de 5001 :: Le serveur ne sait rien et continue.
Karim > Serveur : RST :: Cette fois le RST est sincère : pour Karim, la connexion n'existe plus.
```

Comment l'attaquant peut-il écrire l'adresse du serveur ? L'adresse source est un simple champ, rempli par l'émetteur. Un programme peut y mettre ce qu'il veut, comme on écrit un faux expéditeur au dos d'une enveloppe. C'est le **spoofing** (usurpation) d'adresse IP. Ni IP ni TCP ne vérifient ce champ.

C'est un **déni de service ciblé** : l'attaquant ne vole et ne modifie aucune donnée, mais il empêche une personne précise de travailler.

## Une vérification contre ceux qui devinent

La RFC 5961, un document public qui précise le comportement de TCP, a durci la règle. Le numéro du RST est comparé à l'octet attendu et à la fenêtre.

| Numéro du RST | Réaction |
| --- | --- |
| Exactement celui attendu | La connexion est fermée. |
| Dans la fenêtre, mais pas exact | Un ACK de vérification est envoyé à l'autre machine. |
| Hors de la fenêtre | Le segment est ignoré. |

Si le RST était sincère, l'autre machine répond à la vérification avec un nouveau RST, au bon numéro.

:::exemple
Un attaquant hors du chemin connaît déjà les adresses et les ports, mais pas le numéro. Il en existe 2³², soit **4 294 967 296**. Supposons une fenêtre de 65 536 octets.

- Ancienne règle : tout numéro dans la fenêtre suffisait. Il fallait au plus 4 294 967 296 ÷ 65 536 = **65 536** essais pour tomber dedans.
- Nouvelle règle : un seul numéro convient. Il y a jusqu'à **4 294 967 296** possibilités.

Deviner devient 65 536 fois plus long. Mais l'attaquant **sur le chemin** ne devine pas : il lit le numéro et réussit du premier coup.
:::

## Le hijacking : injecter des données

L'attaquant peut aussi envoyer des **données** à la place du serveur. Il prend ainsi la main sur la connexion : c'est le **hijacking** (détournement). Il doit seulement répondre avant le serveur, ce qui est facile s'il est plus proche.

```echange
titre: La fausse réponse arrive avant la vraie
acteurs: Karim | Attaquant | Serveur
Karim > Serveur : demande de la page :: La demande traverse le Wi-Fi. L'attaquant y lit les numéros que devra porter la réponse.
Attaquant !> Karim : 5001 à 5600 :: Le numéro de départ est le bon. L'ordinateur de Karim accepte ces 600 octets, qui sont faux.
Karim = attend l'octet 5601 :: Les octets 5001 à 5600 sont rangés et remis au navigateur. Pour TCP, ce passage est terminé.
Serveur > Karim : 5001 à 5600, trop tard :: La vraie réponse arrive trop tard, avec les mêmes numéros.
Karim = écartés, déjà reçus :: TCP croit voir une retransmission, situation très banale. Il jette la vraie page sans rien signaler. Ici, les deux réponses ont la même longueur. Si la vraie était plus longue, seule la partie après l'octet 5600 serait acceptée.
```

Voici la même situation, vue du côté de la mémoire de réception.

```champs
titre: Un même numéro n'est livré qu'une seule fois
Avant : 4001 à 5000 reçu {2} | 5001 attendu_ {2} :: L'ordinateur attend la suite, à partir de 5001.
Après la fausse réponse : 4001 à 5000 reçu {2} | 5001 à 5600 faux x {2} :: La place est prise. La vraie réponse ne remplace jamais ce qui est déjà là.
```

## Ce que TLS change

TLS chiffre les données transportées par TCP. Il les **authentifie** aussi : il ajoute un code calculé avec une clé secrète, qui révèle toute modification. L'en-tête TCP, lui, reste à l'extérieur.

```champs
titre: Ce qui est protégé dans un segment HTTPS
En-tête TCP / numéros, RST / en clair x {3} | Données / chiffrées et / authentifiées! {3}
```

| Menace | Avec TLS |
| --- | --- |
| Lire le contenu | Bloqué : les données sont chiffrées. |
| Injecter de fausses données | Détecté : l'attaquant n'a pas la clé, la donnée est rejetée. |
| Couper la connexion | **Toujours possible.** |

Une partie des sites utilise la version 3 de HTTP, qui passe par UDP et non par TCP. Un faux RST n'y sert à rien, mais un attaquant sur le chemin peut toujours jeter les paquets.

:::piege
« Avec HTTPS, personne ne peut toucher à ma connexion. » Personne ne peut la lire ni la modifier en silence, mais on peut encore la **couper**. Une coupure répétée est donc un signal à prendre au sérieux, pas une raison de revenir à HTTP.
:::

Un VPN de niveau IP va plus loin : il chiffre le paquet entier, en-tête TCP compris. Sur le trajet du tunnel, l'attaquant ne voit plus les numéros des connexions transportées. Il peut encore gêner le tunnel lui-même.

## À retenir

- TCP vérifie des numéros, pas une identité.
- **Sur le chemin**, l'attaquant lit ces numéros. **Hors du chemin**, il doit les deviner, et la RFC 5961 le gêne beaucoup.
- Un faux RST coupe la connexion. Une fausse donnée prend la place de la vraie, écartée comme une copie.
- TLS empêche de lire et révèle les modifications, mais n'empêche pas la coupure.

## Questions types

? Karim consulte sa banque en HTTPS. Pourquoi un attaquant sur le même Wi-Fi peut-il quand même couper sa connexion ?
! TLS protège les données transportées par TCP, mais l'en-tête TCP circule sans protection. L'attaquant y lit les adresses, les ports et les numéros de séquence, puis envoie un RST au bon numéro. TCP le traite avant même que TLS intervienne, et ferme la connexion.

? Un attaquant injecte une fausse réponse HTTP, de même longueur que la vraie, avant celle du serveur. Pourquoi le client ne remarque-t-il pas la vraie réponse quand elle arrive ?
! La vraie réponse porte des numéros de séquence déjà reçus. Pour TCP, c'est une retransmission ordinaire, donc il l'écarte. Seules des données authentifiées, par exemple avec TLS, auraient révélé que la première réponse était fausse.

? Que change la RFC 5961, et contre quel attaquant est-elle vraiment utile ?
! Un RST n'est accepté directement que si son numéro est exactement celui attendu. S'il est seulement dans la fenêtre, la machine envoie un ACK pour vérifier. Cela gêne l'attaquant hors du chemin, qui doit deviner. Celui qui est sur le chemin lit le numéro exact, donc la règle ne l'arrête pas.

? Un serveur redémarre pendant qu'un client lui parle. Quel segment envoie-t-il ensuite, et pourquoi pas un FIN ?
! Il envoie un RST. Après son redémarrage, il n'a plus aucune trace de la connexion et le signale. Un FIN servirait à terminer proprement une connexion connue, après les dernières données.
