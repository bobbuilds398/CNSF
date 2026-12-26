# Observer le trafic avec Wireshark

**Wireshark est un logiciel gratuit. Il copie les trames que la carte réseau envoie et reçoit, puis les affiche couche par couche.**

:::situation
Un site met du temps à s'ouvrir. Est-ce la recherche du nom, le réseau, ou le serveur qui est lent ? Tout se passe en 92 millisecondes, dans des messages invisibles. Tu lances une capture sur **ta** machine : 400 paquets s'affichent en quelques secondes. Il faut maintenant trouver les sept qui t'intéressent, puis les faire parler.
:::

## Les mots à connaître

- **Capture** : l'enregistrement des trames qui passent par une carte réseau.
- **Filtre** : une condition qui ne garde qu'une partie des trames.
- **Switch** (commutateur) : l'appareil qui relie les machines d'un réseau local par câble.
- **Broadcast** (diffusion) : une trame adressée à toutes les machines du réseau local.
- **Multicast** (multidiffusion) : une trame adressée à un groupe de machines.

## Les deux filtres

Ils n'agissent pas au même moment, et leurs syntaxes sont **différentes**.

```flux
titre: Le chemin d'une trame dans Wireshark
La carte réseau voit passer la trame :: Rien n'est encore enregistré.
Le filtre de capture décide de l'enregistrer :: Il s'écrit par exemple `port 53`. Ce qu'il refuse est **perdu** : impossible d'y revenir après.
Le fichier de capture garde la trame :: On peut le relire plus tard, autant de fois qu'on veut.
Le filtre d'affichage décide de la montrer :: Il s'écrit par exemple `dns`. Ce qu'il masque reste dans le fichier : il suffit d'effacer le filtre pour tout revoir.
```

| Ce que tu veux voir | Filtre d'affichage |
| --- | --- |
| Les échanges DNS | `dns` |
| Une seule machine | `ip.addr == 192.0.2.1` |
| Un seul port TCP | `tcp.port == 443` |

:::piege
Écrire `port 53` dans la barre d'affichage provoque une erreur : c'est la syntaxe de l'autre filtre. Une adresse seule n'est pas non plus un filtre : il faut écrire `ip.addr ==` devant.
:::

## Ce que ta carte voit passer

Wireshark montre ce que la carte reçoit, pas ce qui circule ailleurs. Tout dépend donc de l'endroit où tu es branché.

Normalement, la carte jette les trames adressées aux autres machines. Pendant une capture, Wireshark lui demande de garder tout ce qu'elle reçoit : c'est le mode **promiscuous** (sans tri). Ce mode ne fait pas venir les trames que le switch n'envoie pas vers ta prise.

```reseau
titre: Toi, Alice et Bob sur un même switch
hauteur: 88
* a pc 0 0 Alice
* s commutateur 1 0 Switch
* b pc 2 0 Bob
* t pc 1 1 Toi
a - s
s - b
s - t
étape a > s > b :: Alice écrit à Bob. Le switch sait sur quelle prise se trouve Bob, et n'envoie la trame que là. **Tu ne vois rien.**
étape a > s > t :: Alice envoie un broadcast, par exemple une question ARP. Le switch le copie vers toutes les autres prises, dont la tienne. Tu le vois, et Bob aussi.
étape t > s > b :: Tu écris à Bob. Tu vois ta propre trame, puis sa réponse.
```

Il existe une exception passagère. Quand le switch ne sait pas encore où se trouve le destinataire, il envoie la trame partout.

Pour observer ce trafic légitimement, l'administrateur configure le **port mirroring** (recopie de port). Attention, le mot port désigne ici une **prise** du switch, pas un numéro de programme. L'administrateur choisit une prise, et le switch y envoie une copie des trames voulues.

En Wi-Fi, la radio porte dans toute la pièce. Pour capter les trames des autres, la carte doit en général passer dans un mode d'écoute spécial, appelé **monitor mode** (mode moniteur). Sur un réseau **ouvert**, sans mot de passe ni chiffrement, les trames des autres peuvent être captées et lues. C'est une bonne raison d'utiliser TLS, qui protège le contenu même dans ce cas.

## Ce que le chiffrement cache

```champs
titre: Le même paquet, vu dans une capture
Sans TLS : Adresses IP! | Ports! | Page demandée! {1.3} :: Tout est lisible : la page, le texte tapé, et même un mot de passe.
Avec TLS : Adresses IP! | Ports! | illisible~ {1.3} :: Le contenu est chiffré. Restent visibles les adresses, les ports, les tailles et l'heure. Le **nom du site** l'est aussi en général, car il est envoyé au début de l'ouverture TLS.
```

## Lire une capture

Voici ce qui se passe quand tu ouvres une page sans chiffrement. L'heure est donnée en millisecondes (ms).

```echange
titre: Sept paquets, du nom à la page
acteurs: Toi | Résolveur | Serveur
Toi > Résolveur : 0 ms : exemple.fr ? :: Tu demandes l'adresse du site. Cette requête DNS porte un identifiant tiré au hasard, par exemple 0x3a7f.
Résolveur > Toi : 18 ms : 192.0.2.80 :: La réponse porte **le même identifiant**. C'est ainsi que tu associes la réponse à la question.
Toi > Serveur : 19 ms : SYN :: Début de l'ouverture TCP. SYN demande l'ouverture d'une connexion.
Serveur > Toi : 43 ms : SYN, ACK :: Le serveur accepte (ACK) et demande lui aussi l'ouverture (SYN).
Toi > Serveur : 43 ms : ACK :: Tu confirmes. La connexion est ouverte.
Toi > Serveur : 44 ms : GET / :: La demande HTTP part.
Serveur > Toi : 92 ms : 200 OK :: La page arrive. La commande « Suivre le flux TCP » affiche tout ce dialogue d'un seul bloc.
```

:::exemple
Où est passé le temps ?

- Recherche du nom : 18 − 0 = **18 ms**.
- Ouverture TCP : 43 − 19 = **24 ms**. Entre ces deux instants, ta demande est allée au serveur et sa réponse est revenue : c'est un aller-retour (RTT). Le troisième message part aussitôt, sans attendre.
- Demande et réponse : 92 − 44 = **48 ms**. L'aller-retour en prend 24. Le serveur a donc travaillé environ 48 − 24 = **24 ms**.

Si le serveur était surchargé, c'est surtout ce dernier nombre qui grandirait. Si le chemin vers le serveur était lent, l'ouverture TCP serait longue elle aussi.
:::

```temps
titre: Les trois phases, sur 92 ms
axe: 0..96 ms
Nom : 0-18 DNS!
Connexion : 19-43 TCP!
Page : 44-56 aller! | 56-80 serveur~ | 80-92 !
```

Dans la dernière ligne, la demande fait l'aller, le serveur travaille, puis la page fait le retour (la petite case de droite).

:::pourquoi
L'identifiant DNS sert aussi à la sécurité. Un attaquant qui ne voit pas ta requête doit le deviner pour te faire accepter une fausse réponse. L'identifiant tient sur 16 bits. Chaque bit vaut 0 ou 1, ce qui donne 2 multiplié 16 fois par lui-même, soit 65 536 valeurs possibles. C'est un petit obstacle, utile mais insuffisant.
:::

## À retenir

- Le filtre de capture choisit ce qui est enregistré. Le filtre d'affichage choisit ce qui est montré.
- Sur un switch, tu vois tes trames, les broadcasts et souvent les multicasts, pas les échanges entre voisins.
- TLS cache le contenu, mais pas les adresses, les ports, les tailles ni, en général, le nom du site.
- Ne capture que sur un réseau où tu as **l'autorisation** de le faire : les échanges des autres sont privés.

## Questions types

? Tu as capturé 400 paquets. Comment afficher seulement ceux de la machine 192.0.2.1, sans perdre les autres ?
! Avec le filtre d'affichage `ip.addr == 192.0.2.1`. Il garde les paquets dont cette adresse est la source ou la destination. Les autres sont seulement masqués : ils reviennent dès qu'on efface le filtre. Un filtre de capture, lui, les aurait éliminés pour toujours.

? Ton ordinateur est branché sur un switch. Pourquoi Wireshark ne montre-t-il pas les échanges entre deux voisins ?
! Le switch apprend sur quelle prise se trouve chaque adresse MAC, et n'envoie une trame que vers la prise concernée. Celles des voisins n'arrivent donc même pas à ta carte réseau, et Wireshark ne peut pas montrer ce qu'elle n'a pas reçu. Tu vois seulement tes propres trames, les broadcasts et souvent les multicasts. Un administrateur peut configurer le port mirroring pour en voir plus.

? Pourquoi une réponse DNS porte-t-elle le même identifiant que la requête ?
! Une machine peut poser plusieurs questions à la fois, et les réponses peuvent revenir dans le désordre. L'identifiant permet d'associer chaque réponse à sa question. Il gêne aussi un attaquant qui ne voit pas la requête : une fausse réponse avec le mauvais identifiant est ignorée.

? Une personne observe une connexion protégée par TLS. Que peut-elle apprendre malgré le chiffrement ?
! Elle voit les adresses IP, les ports, la taille et le moment des échanges, et en général le nom du site, envoyé au début de l'ouverture TLS. Elle ne voit ni la page demandée ni son contenu. Le chiffrement protège ce que tu dis, mais ne cache pas complètement à qui tu parles.
