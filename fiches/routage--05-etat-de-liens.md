# L'état de liens et OSPF

**Chaque routeur décrit ses liens à tous. Tous obtiennent la même carte, puis calculent chacun leurs routes.**

## Les deux messages

| | HELLO | LSA |
| --- | --- | --- |
| But | Vérifier que le voisin entend et est entendu | Décrire ses liens à tout le réseau |
| Portée | Le lien seulement, jamais relayé | Inondé partout |
| Contenu | Les voisins entendus | Les liens établis et leurs coûts |

## L'inondation

- Un LSA nouveau est relayé **une fois**, à la première copie reçue. Un routeur peut en recevoir plusieurs copies.
- Le **numéro de séquence** distingue le plus récent. Un âge finit par éliminer les LSA abandonnés.
- OSPF renouvelle chaque LSA au moins toutes les 30 minutes.

## Dijkstra à la main

{{fig:graphe}}

Depuis A, on fige à chaque étape le routeur le plus proche :

| Étape | Figé | Distances connues ensuite |
| --- | --- | --- |
| 1 | A (0) | B 5, C 2, D 1 |
| 2 | D (1) | B **4**, C 2, E 5 |
| 3 | C (2) | B 4, E 5 |
| 4 | B (4) | E 5 |
| 5 | E (5) | Terminé |

Pour trouver le prochain saut, on remonte le chemin : B est atteint par D, donc A envoie à **D**.

## Quand un lien tombe

1. Les HELLO manquent. 2. Les deux routeurs émettent un nouveau LSA. 3. Tous recalculent.

Pendant ce court moment, les cartes diffèrent : une boucle **passagère** est possible.

## Questions types

? Pourquoi HELLO n'est-il jamais relayé ?
! Il sert à prouver qu'un routeur est voisin direct. Relayé, il ferait croire à un voisin qui n'existe pas.

? Les HELLO et les LSA contiennent-ils la même chose ?
! Non. HELLO liste aussi des voisins seulement entendus. Un LSA n'annonce que des liens établis dans les deux sens.
