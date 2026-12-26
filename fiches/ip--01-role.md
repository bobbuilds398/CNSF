# Le rôle de la couche réseau

**Pour chaque paquet, un routeur se pose deux questions : est-il pour moi ? Sinon, par quelle sortie l'envoyer ?**

:::situation
Léa, à Lyon, envoie une photo de 3 Mo à Sami, à Lille. Son ordinateur la découpe en environ 2 000 paquets. Entre les deux villes, il n'y a pas de câble direct, mais une suite de liens reliés par des routeurs. Aucun de ces routeurs ne connaît Léa, Sami ou la photo. Il faut pourtant que chaque paquet trouve son chemin.
:::

## Les mots à connaître

- **Paquet** : un morceau de données, précédé d'un en-tête IP qui porte l'adresse de destination.
- **Routeur** : une machine reliée à plusieurs réseaux, qui fait passer les paquets de l'un à l'autre.
- **Saut** : le passage d'une machine à la suivante, sur un seul lien.
- **Best effort** (au mieux) : le réseau essaie de livrer, sans rien promettre.

## Le voyage de deux paquets

```reseau
titre: De Léa à Sami, dans un réseau de quatre routeurs
hauteur: 74
* lea pc 0 1 Léa
* a routeur 1 1 A
* b routeur 2 0 B
* c routeur 2 2 C
* d routeur 3 1 D
* sami pc 4 1 Sami
lea - a
a - b
a - c
b - d
c - d
d - sami
étape lea > a : n° 1 :: Sami n'est pas sur le réseau de Léa. Son ordinateur confie donc le paquet n° 1 au routeur de sortie, A.
étape a > b :: A lit l'adresse de destination. Le paquet n'est pas pour lui. Sa table indique la sortie vers B.
étape b > d > sami :: B, puis D, refont le même travail, chacun avec sa propre table. D est relié au réseau de Sami : il lui remet directement le paquet.
étape a > c > d :: Entre-temps, les routes ont changé, et A envoie le paquet n° 2 vers C. Si ce chemin est plus rapide, le n° 2 arrive **avant** le n° 1. IP ne remet rien dans l'ordre.
étape ! c > d :: Si trop de paquets attendent la sortie vers D, la file de C est pleine. Il **jette** ceux qui arrivent.
```

Un routeur n'a donc que trois gestes possibles.

```duel
titre: Le sort d'un paquet reçu par un routeur
# Délivrer
- La destination est l'une de ses adresses
- Exemple : un administrateur se connecte à lui
- Il garde le paquet
# Relayer
- La destination est ailleurs
- Il l'envoie par la bonne sortie
# Jeter
- Aucune route, file pleine, en-tête abîmé ou TTL épuisé
- Le paquet disparaît
```

## Best effort, et rien de plus

Quand un routeur jette un paquet, il ne le renvoie pas plus tard, et il ne prévient pas toujours l'émetteur. Ce sont les machines des deux bouts qui réparent, grâce à la couche transport.

```echange
titre: Une perte, réparée par les extrémités
acteurs: Léa | Routeur | Sami
Léa > Routeur : paquet n° 7 :: Léa envoie un morceau de la photo et garde une copie.
Routeur = file pleine : jeté :: Le routeur n'a plus de place : il jette le paquet, qui ne repart donc pas. Il ne garde pas de copie et, ici, ne prévient personne.
Léa = aucun accusé reçu :: TCP attend un accusé de réception de Sami. Comme rien n'arrive, il conclut à une perte.
Léa > Routeur : n° 7, encore :: Léa renvoie sa copie. Pour le routeur, c'est un paquet comme un autre.
Routeur > Sami : paquet n° 7 :: Cette fois, la file a de la place.
Sami > Léa : bien reçu :: L'accusé traverse aussi le réseau, dans l'autre sens. Le routeur ne sait pas ce qu'il signifie.
```

:::pourquoi
Un routeur au cœur d'Internet voit passer un nombre immense d'échanges à la fois. S'il devait retenir l'état de chacun, il lui faudrait beaucoup de mémoire, et une panne ferait tout perdre. En ne retenant rien, il reste simple, rapide et facile à remplacer.
:::

:::exemple
Une sortie débite 10 Gbit/s. Un paquet de 1 500 octets fait 12 000 bits. Le routeur peut donc en envoyer 10 000 000 000 ÷ 12 000, soit environ **833 000 par seconde**. Il a **1,2 microseconde** pour chacun.

Pour garder une copie pendant 0,1 seconde, le temps qu'un accusé revienne, il devrait stocker 1 milliard de bits, soit **125 Mo**, pour cette seule sortie.
:::

## Jusqu'où va chaque couche

```champs
titre: Une même photo, vue par trois couches
Transport : un seul échange, de Léa à Sami! :: Le transport travaille **end-to-end** (de bout en bout). Seules les deux machines d'extrémité y participent.
Réseau : Léa | A | B | D | Sami :: La couche réseau avance **de saut en saut**, jusqu'à la destination. Chaque routeur du chemin y participe.
Liaison : lien 1~ | lien 2~ | lien 3~ | lien 4~ :: La couche liaison ne connaît qu'**un seul lien**. Elle recommence à zéro sur le suivant, avec une autre trame.
```

## Forwarding et routage, deux métiers

Relayer un paquet suppose une table déjà remplie. Il y a donc deux métiers différents : le **forwarding** (acheminement), qui lit la table, et le **routage** (*routing*), qui la prépare.

| | Forwarding | Routage |
| --- | --- | --- |
| Question | Par où sort ce paquet ? | Quels chemins existent ? |
| Quand | À chaque paquet | Quand le réseau change |
| Table | FIB | RIB |

```reseau
titre: De la RIB à la FIB
hauteur: 74
* v boite 0 0 Routes / apprises
* rib boite 1.5 0 RIB
* fib boite! 3 0 FIB
* p boite~ 1.5 1 Paquet
* s boite~ 3 1 Sortie
v > rib
rib > fib
p > fib
fib > s
étape v > rib :: Le routeur apprend des routes par ses voisins ou par une saisie manuelle. La RIB les garde **toutes**, même s'il y en a trois pour une même destination.
étape rib > fib :: Pour chaque destination, la meilleure route est copiée dans la FIB. Cette table est organisée pour être lue très vite.
étape p > fib > s :: Un paquet arrive. Le routeur consulte **seulement la FIB**, et le paquet part.
```

:::analogie
Le routage, c'est préparer les panneaux d'un carrefour en étudiant la carte. Le forwarding, c'est lire le panneau et tourner. On étudie la carte de temps en temps ; on lit le panneau à chaque voiture.
:::

:::piege
« Le réseau ralentit l'émetteur quand il est encombré. » Non : le **congestion control** (contrôle de congestion) est assuré par le **transport**, dans les machines d'extrémité. Le routeur, lui, se contente en général de jeter. C'est l'émetteur qui remarque la perte et ralentit.
:::

## À retenir

- Un routeur délivre, relaie ou jette. Il ne garde pas d'état par échange.
- « Best effort » veut dire que des paquets peuvent se perdre, arriver en double ou dans le désordre.
- L'ordre, les pertes et la congestion sont l'affaire du transport, dans les machines d'extrémité.
- La RIB rassemble toutes les routes apprises. La FIB en est tirée et sert à relayer chaque paquet.

## Questions types

? Un lien est encombré et l'émetteur doit ralentir. Ce congestion control est-il une fonction de la couche réseau ?
! Non. Il est assuré par le transport, dans les machines d'extrémité. La couche réseau relaie les paquets, et les jette quand une file est pleine. TCP remarque ces pertes et réduit son débit.

? Un paquet se perd entre Lyon et Lille. Pourquoi les routeurs n'en gardent-ils pas une copie pour le renvoyer ?
! Il leur faudrait une mémoire énorme et un état pour chaque échange, alors que des milliers d'échanges les traversent. De plus, seule l'application sait si un renvoi est encore utile : dans un appel vocal, un son en retard ne sert plus à rien. La réparation est donc laissée aux extrémités.

? Sami reçoit le paquet n° 2 avant le n° 1. Est-ce une panne du réseau ?
! Non. IP traite chaque paquet séparément, et deux paquets d'un même échange peuvent suivre des chemins différents. Le service best effort autorise ce désordre. C'est TCP, dans la machine de Sami, qui remet les données dans l'ordre.

? Un routeur connaît trois routes vers la même destination. Où sont-elles rangées, et laquelle sert à relayer un paquet ?
! Les trois sont dans la RIB, qui rassemble tout ce que le routeur a appris. La meilleure est copiée dans la FIB. Quand un paquet arrive, le routeur lit seulement la FIB, car elle est faite pour une recherche très rapide.
