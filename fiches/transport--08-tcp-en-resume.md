# TCP en résumé

**TCP transporte un flux d'octets fiable et ordonné, dans les deux sens.**

:::situation
Un programme de messagerie envoie « Bonjour » puis « Ça va ? » en deux fois, avec TCP. À l'autre bout, le programme lit une seule fois et reçoit « BonjourÇa va ? ». Rien n'est perdu, rien n'est mélangé, et pourtant l'affichage est faux. Que s'est-il passé ?
:::

## Les mots à connaître

- **Flux d'octets** : une suite continue d'octets, sans séparation entre les envois.
- **Segment** : le morceau de flux que TCP met dans un paquet, avec un en-tête.
- **Numéro de séquence** : le rang, dans le flux, du premier octet du segment.
- **ACK** : la confirmation. Elle donne le **prochain octet attendu**.
- **Flag** (drapeau) : un bit de l'en-tête, comme SYN, ACK, FIN ou RST.

## Un flux, pas des messages

TCP garantit les octets et leur ordre. Il ne garde pas la limite entre deux envois.

```champs
titre: Deux envois de 100 octets, plusieurs lectures possibles
Ce que l'application envoie : Message A, 100 {100}! | Message B, 100 {100}
Une lecture possible : 200 octets d'un coup {200}~
Une autre : 60 {60}~ | 140 octets {140}~
```

Une lecture rend ce qui est disponible à cet instant. L'application doit donc marquer elle-même ses limites, par exemple en écrivant la longueur avant le message. HTTP le fait avec `Content-Length`.

## L'en-tête

Il n'existe **qu'un seul format** de segment. Les flags disent s'il ouvre, confirme, ferme ou interrompt. À l'ouverture, chaque côté peut aussi annoncer sa MSS, la quantité de données qu'il accepte au plus dans un segment. Sur Ethernet, c'est souvent 1460 octets : 1500, moins 20 pour l'en-tête IPv4 et 20 pour celui de TCP.

```champs
titre: L'en-tête TCP, par lignes de 32 bits
Ligne 1 : Port source | Port destination :: Les deux ports désignent les programmes, un de chaque côté.
Ligne 2 : Numéro de séquence! :: Le rang du premier octet transporté par ce segment.
Ligne 3 : Numéro d'acquittement! :: Le prochain octet attendu. Il n'est valable que si le flag ACK vaut 1.
Ligne 4 : Data / Offset {4} | Rés. {4}~ | Flags {8}! | Fenêtre {16} :: Data Offset donne la longueur de l'en-tête. « Rés. » marque 4 bits réservés pour de futurs usages : on les laisse en principe à 0. La fenêtre donne l'espace libre chez **celui qui envoie** ce segment.
Ligne 5 : Checksum | Pointeur urgent~ :: Le checksum (somme de contrôle) détecte une corruption. Le pointeur urgent signale des données pressées. Il ne compte que si un flag l'indique, et il est très peu utilisé.
Ligne 6 et suivantes : Options, de 0 à 40 octets~ :: Leur longueur varie. C'est pour cela qu'il faut Data Offset.
```

**Data Offset** compte des mots de 32 bits, donc de 4 octets. Sa valeur va de 5 à 15 : l'en-tête mesure de 5 × 4 = **20** à 15 × 4 = **60 octets**. Sans ce champ, le récepteur ne saurait pas où commencent les données.

## Compter les octets, même après une perte

Le client a ouvert la connexion avec SYN = 1000. Le SYN compte pour un numéro, donc les données commencent à **1001**.

```echange
titre: Trois segments de 500 octets, dont un se perd
pente: 10
acteurs: Client | Serveur
Client > Serveur : n° 1001, 500 octets :: Ce segment porte les octets 1001 à 1500.
Serveur > Client : ACK 1501 :: Tout est arrivé jusqu'à 1500, le serveur attend 1501.
Client x> Serveur : n° 1501, 500 octets :: Les octets 1501 à 2000 se perdent.
Client > Serveur : n° 2001, 500 octets :: Les octets 2001 à 2500 arrivent. Il y a un trou avant eux.
Serveur > Client : ACK 1501 :: Le serveur attend toujours 1501. L'ACK ne peut pas dépasser le trou.
Client = timeout :: Un seul duplicate ACK, c'est-à-dire un ACK répété, ne suffit pas pour conclure. C'est donc le timeout (délai expiré) qui déclenche le renvoi.
Client > Serveur : n° 1501, 500 octets :: Le même numéro, car ce sont les mêmes octets.
Serveur > Client : ACK 2501 :: Le serveur avait gardé les octets 2001 à 2500. Le trou comblé, il confirme tout jusqu'à 2500.
```

:::exemple
Après SYN = 1000, un client envoie 500 octets, puis un FIN.

- Les octets vont de 1001 à 1000 + 500 = 1500. L'ACK vaut **1501**.
- Le FIN prend le numéro 1501, car il compte aussi pour un numéro. Son ACK vaut **1502**.
:::

:::piege
« L'ACK donne le numéro du dernier octet reçu », donc 1500 ? Non : il donne le **suivant**. Et « 1002, car c'est le deuxième segment » ? Non plus : TCP compte des octets, pas des segments.
:::

## Les mécanismes réunis

| Besoin | Réponse de TCP |
| --- | --- |
| Fiabilité et ordre | Numéros, ACK, retransmission |
| Récepteur lent | Flow control (contrôle de flux), par la fenêtre annoncée |
| Réseau chargé | Congestion window (fenêtre de congestion) |
| Se mettre d'accord au départ | SYN, puis SYN+ACK, puis ACK |
| Fin propre | FIN dans chaque sens (« je n'ai plus rien à envoyer »), puis TIME-WAIT |

## Et si tous les liens étaient parfaits ?

```reseau
titre: Des liens parfaits, un chemin qui perd quand même
hauteur: 80
* a pc 0 0 A
* r1 routeur 1 0 R1
* r2 routeur 2 0 R2
* b serveur 3 0 B
a - r1
r1 - r2
r2 - b
étape a > r1 > r2 :: Aucun bit n'est abîmé sur ces liens.
étape ! r2 :: Mais la file de R2 est pleine : il jette le paquet. La perte vient du **routeur**, pas du lien.
étape a > r1 > r2 > b :: Seules les extrémités voient qu'il manque des octets. A retransmet, et cette fois le paquet passe.
```

:::idee
Des liens fiables ne font pas un chemin fiable. Et même sans aucune perte, il faut encore adapter le débit au récepteur et au réseau.
:::

## À retenir

- TCP livre des **octets** dans l'ordre. Il ne connaît pas les messages.
- L'ACK donne le prochain octet attendu. SYN et FIN comptent chacun pour un numéro.
- Un seul format de segment, avec un en-tête de 20 à 60 octets.
- La vérification se fait aux extrémités, car un routeur peut toujours jeter un paquet.

## Questions types

? Un programme envoie deux messages de 100 octets avec TCP. Que peut recevoir l'autre programme à sa première lecture ?
! Il peut recevoir 200 octets d'un bloc, 100 octets, ou toute autre quantité, comme 60 ou 140. TCP transporte un flux et rend ce qui est disponible, sans garder les limites des envois. En revanche, l'ordre est garanti : le second message n'arrive jamais avant le premier.

? Tous les liens d'un réseau sont parfaits. TCP reste-t-il utile ?
! Oui. Un routeur saturé jette encore des paquets, même si aucun lien ne fait d'erreur. Des paquets peuvent aussi prendre des chemins différents et arriver dans le désordre. Enfin, il faut toujours adapter le débit au récepteur et au réseau.

? Le programme récepteur ne lit plus ses données. Que devient le champ Fenêtre, et que fait l'émetteur ?
! La mémoire du récepteur se remplit, donc la fenêtre annoncée diminue jusqu'à 0. L'émetteur s'arrête. Il vérifie ensuite de temps en temps si la place revient, car l'annonce de réouverture pourrait se perdre.

? Le champ Data Offset d'un segment vaut 8. Où commencent les données ?
! Data Offset compte des mots de 4 octets. L'en-tête mesure donc 8 × 4 = 32 octets, dont 20 octets obligatoires et 12 octets d'options. Les données commencent juste après, au 33e octet du segment.
