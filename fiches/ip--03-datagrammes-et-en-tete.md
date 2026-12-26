# Datagrammes et en-tête IP

**Aucun chemin n'est réservé. Chaque paquet porte l'adresse de sa destination, et chaque routeur décide seul de la suite.**

:::situation
Tu ouvres une page web hébergée à l'autre bout du pays. Une dizaine de routeurs séparent ton téléphone du serveur, et aucun n'a été prévenu. Chaque paquet doit donc contenir **tout** ce qu'il faut pour être relayé, reconnu à l'arrivée et détruit s'il se perd. Ces informations tiennent dans un en-tête de 20 octets.
:::

## Les mots à connaître

- **Datagramme** : un paquet indépendant, traité sans tenir compte de ceux d'avant ou d'après.
- **En-tête** : les champs placés devant les données, lus par les routeurs.
- **TTL** : le nombre de sauts que le paquet a encore le droit de faire.
- **Checksum** (somme de contrôle) : un nombre calculé sur l'en-tête, qui permet de voir s'il a été abîmé.
- **ICMP** : le protocole des messages de service du réseau. Un routeur s'en sert par exemple pour dire qu'il a jeté un paquet.

## Circuit ou datagramme

Le téléphone classique utilise le **circuit switching** (commutation de circuits) : on prépare le chemin avant de parler. IP utilise le **packet switching** (commutation de paquets), sous sa forme la plus simple : on envoie directement des datagrammes, sans rien préparer.

| | Circuits | Datagrammes |
| --- | --- | --- |
| Avant d'envoyer | Établir le chemin | Rien |
| Le routeur lit | Un numéro de circuit | L'adresse de destination |
| Sa table contient | Les circuits établis | Les destinations, par préfixes |
| Deux paquets d'un échange | Même chemin | Chemins parfois différents |
| Destination inconnue | Pas de circuit | Paquet jeté |

Les datagrammes se partagent aussi mieux un lien. Dans ce dessin, Ana a six morceaux à envoyer et Bob ne dit rien.

```temps
titre: Le même lien, avec des circuits ou des datagrammes
axe: 0..12 ms
Circuits : 0-1 A | 1-2 _ | 2-3 A | 3-4 _ | 4-5 A | 5-6 _ | 6-7 A | 7-8 _ | 8-9 A | 9-10 _ | 10-11 A | 11-12 _ :: Ici, chaque circuit réserve une part du temps : un **slot** (tranche de temps) sur deux pour Ana, un sur deux pour Bob. Ceux de Bob restent vides, mais Ana ne peut pas les prendre. Elle finit après 11 ms.
Paquets : 0-1 A | 1-2 A | 2-3 A | 3-4 A | 4-5 A | 5-6 A | 6-12 libre~ :: Rien n'est réservé. Ana utilise tout le lien et finit en 6 ms. Si Bob se réveille, ils se le partageront.
```

## L'en-tête IPv4, ligne par ligne

Chaque rangée du dessin fait 32 bits, soit 4 octets.

```champs
titre: L'en-tête IPv4
Vers. {4} | Taille / en-t. {4} | Service {8} | Longueur totale {16} :: La **version** vaut 4. La **longueur d'en-tête** est comptée en mots de 32 bits : elle est nécessaire, car des options peuvent l'allonger. Le champ de service peut signaler une priorité. La **longueur totale** compte l'en-tête et les données.
Numéro du paquet {16} | Flags {3.5} | Place du morceau {12.5} :: Si un paquet est trop grand pour un lien, un routeur IPv4 peut le découper. Tous les morceaux portent le **numéro du paquet** d'origine, et chacun indique sa **place**. Parmi les trois **flags** (drapeaux), l'un interdit la découpe et un autre annonce qu'il reste des morceaux. La destination peut ainsi tout recoller.
TTL! {8} | Protocole {8} | Checksum {16} :: Le **TTL** limite le nombre de sauts. Le **protocole** dit à qui remettre les données : TCP, UDP, ICMP. Le **checksum** couvre l'en-tête seulement, pas les données.
Adresse source :: Qui a envoyé le paquet. La destination s'en sert pour répondre.
Adresse de destination! :: Où va le paquet. C'est le champ que chaque routeur compare à sa table.
Options (rares)~ :: Elles sont facultatives. Sans elles, l'en-tête fait 5 rangées, soit 20 octets.
```

:::exemple
Un paquet arrive avec une longueur d'en-tête de **5** et une longueur totale de **1500**.

L'en-tête fait 5 × 32 bits = 160 bits, soit **20 octets**. Il reste 1500 − 20 = **1480 octets** de données.

Si le protocole est TCP et que son en-tête fait aussi 20 octets, l'application reçoit 1480 − 20 = **1460 octets**.
:::

## Le TTL, contre les boucles

Pendant un changement de routes, quatre routeurs peuvent se renvoyer un paquet en rond. Voici ce qui se passe avec un TTL de 5, choisi petit pour l'exemple.

```reseau
titre: Un paquet pris dans une boucle
hauteur: 88
* s pc 0 0.75 Émetteur
* x boite~ 1.3 0 Jeté
* a routeur 1.3 0.75 A
* b routeur 3 0.75 B
* c routeur 3 1.75 C
* d routeur 1.3 1.75 D
s - a
a - b
b - c
c - d
d - a
étape s > a : TTL 5 :: Le paquet arrive chez A avec un TTL de 5.
étape a > b : TTL 4 :: A enlève 1, puis relaie vers B.
étape b > c : TTL 3 :: B enlève 1 et croit que le bon chemin passe par C.
étape c > d : TTL 2 :: C enlève 1 et relaie vers D.
étape d > a : TTL 1 :: D enlève 1 et renvoie vers A. La boucle est fermée.
étape ! a > x : TTL 0 :: A enlève 1 et trouve 0. Il **jette** le paquet. Il peut prévenir l'émetteur par un message ICMP.
```

Le TTL ne répare pas la boucle. Il empêche seulement les paquets perdus de s'y accumuler.

:::pourquoi
Le checksum est recalculé **à chaque saut**. En effet, chaque routeur modifie le TTL, qui fait partie de l'en-tête. L'ancien checksum ne correspondrait plus, et le routeur suivant jetterait le paquet.
:::

:::piege
« Le TTL est une durée en secondes. » C'était l'idée de départ, mais en pratique chaque routeur enlève 1 : il compte des **sauts**. Le TTL du DNS, lui, est bien une durée en secondes. Les deux portent le même nom, mais n'ont rien à voir.
:::

## IPv6 en bref

Une adresse IPv6 fait **128 bits**, contre 32 en IPv4. On l'écrit en huit groupes de quatre chiffres hexadécimaux, c'est-à-dire de 0 à 9, puis de a à f.

```champs
titre: Abréger une adresse IPv6
Écriture complète : 2001 | 0db8 | 0000 | 0000 | 0000 | 0000 | 0000 | 0001 :: Un chiffre hexadécimal vaut 4 bits, donc un groupe de quatre chiffres en vaut 16. Huit groupes de 16 bits font bien 128 bits.
Sans les zéros de tête : 2001 | db8 | 0~ | 0~ | 0~ | 0~ | 0~ | 1 :: Au début de chaque groupe, les zéros sont inutiles.
Forme courte : 2001 {1} | db8 {1} | ::! {5} | 1 {1} :: Une suite de groupes nuls devient `::`, **une seule fois** par adresse. On écrit `2001:db8::1`.
```

L'en-tête IPv6 est plus simple pour les routeurs :

- Il a une taille fixe de **40 octets**.
- Il n'a pas de checksum : rien à recalculer à chaque saut.
- Le TTL s'appelle *Hop Limit* (limite de sauts), un nom plus clair.
- Un routeur ne découpe jamais un paquet : on dit qu'il ne le **fragmente** pas. Un paquet trop grand est jeté. Le routeur prévient l'émetteur, qui envoie alors des paquets plus petits.

## À retenir

- Un datagramme se suffit à lui-même : aucun chemin n'est établi avant l'envoi.
- Chaque routeur lit la destination, enlève 1 au TTL et recalcule le checksum d'IPv4.
- Ce checksum protège l'en-tête seulement.
- IPv6 : adresses de 128 bits, en-tête fixe de 40 octets, sans checksum.

## Questions types

? Un paquet IPv4 traverse dix routeurs sans erreur. Pourquoi son checksum change-t-il à chaque fois ?
! Chaque routeur diminue le TTL de 1. Ce champ fait partie de l'en-tête, que le checksum protège. Si le routeur ne le recalculait pas, le suivant croirait l'en-tête abîmé et jetterait le paquet.

? Deux routeurs se renvoient par erreur les paquets d'une même destination. Que se passerait-il sans TTL ?
! Chaque paquet tournerait sans fin. Comme de nouveaux paquets arrivent toujours, ils s'accumuleraient et finiraient par remplir le lien, au détriment des autres échanges. Avec le TTL, chacun est jeté après un nombre limité de sauts.

? Les données d'un paquet sont abîmées pendant le trajet, mais son en-tête est intact. Un routeur IPv4 s'en aperçoit-il grâce au checksum d'IP ?
! Non, car ce checksum ne couvre que l'en-tête. Le routeur relaie donc le paquet. L'erreur peut être détectée par la couche liaison, sur le lien où elle se produit, ou par le checksum de TCP ou d'UDP, à l'arrivée.

? Comment écrire plus court l'adresse IPv6 2001:0db8:0000:0000:0000:0000:0000:0001 ?
! On enlève d'abord les zéros au début de chaque groupe, puis on remplace la suite de groupes nuls par ::. On obtient 2001:db8::1. On ne peut utiliser :: qu'une fois, sinon on ne saurait plus combien de groupes chaque :: remplace.
