# Partager un médium

**Quand plusieurs stations émettent sur un même canal, il faut des règles d'accès : c'est le rôle de la sous-couche MAC.**

## Deux familles

| Famille | Idée | Exemples |
| --- | --- | --- |
| Partage réglé | Chacun a sa part, sans collision | TDMA (temps), FDMA (fréquence), jeton |
| Contention | On tente sa chance, et on gère les collisions | ALOHA, CSMA |

## Les deux mesures

- **Utilisation** = débit utile total / débit maximal du canal. Avec 1, 2, 2 et 3 Mbit/s sur un canal à 10 Mbit/s, elle vaut 0,8.
- **Équité** de Jain : `F = (Σx)² / (N · Σx²)`. Elle vaut 1 si tous ont le même débit, et 1/N si une seule station prend tout.
- Les deux s'opposent souvent : laisser une seule station parler donne une bonne utilisation et une équité désastreuse.

## TDMA

- Le temps est découpé en tranches. La station `i` émet dans la tranche `t` si `t mod N = i`.
- **Très bon** quand toutes les stations ont toujours des données à envoyer, en quantités proches.
- **Mauvais** pour un trafic en rafales : les tranches des stations muettes sont perdues.
- Il faut une synchronisation commune.

## Protocole à réservation (bit-map)

- Une période de contention de N tranches de 1 bit précède les données. La station `j` met un 1 dans la tranche `j` si elle veut émettre.
- Ensuite, les stations annoncées émettent dans l'ordre. Il n'y a **pas de collision**, mais les N bits sont payés même à faible charge.

## À retenir

- Trafic régulier et équilibré : partage réglé. Trafic en rafales : contention.

## Questions types

? Trois stations obtiennent 4, 4 et 1 Mbit/s sur un canal à 12 Mbit/s. Calculez l'utilisation et l'équité.
! Utilisation : 9/12 = 0,75. Équité : 9² / (3 × (16 + 16 + 1)) = 81/99 ≈ 0,82.

? Pourquoi TDMA convient-il mal à un trafic en rafales ?
! Chaque station garde sa tranche même quand elle n'a rien à envoyer. Ces tranches sont perdues, alors que d'autres stations attendent.

? Quel est le coût du protocole bit-map ?
! N bits de réservation avant chaque série de trames, même si une seule station veut émettre.
