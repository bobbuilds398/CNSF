# Le rôle de la couche réseau

**Pour chaque paquet : est-il pour moi ? Sinon, par quelle sortie l'envoyer ?**

## Au mieux, et rien de plus

- Un routeur délivre, relaie ou **jette**. Il ne retransmet pas et ne prévient pas toujours.
- Il ne garde pas d'état par échange : trop de flux le traversent.
- Ordre, doublons, pertes : c'est l'affaire du transport, dans la machine de destination.

## Portée de chaque couche

| Couche | Portée |
| --- | --- |
| Transport | De bout en bout |
| Réseau | De saut en saut, jusqu'à la destination |
| Liaison | Sur un seul lien |

## Acheminement et routage

| | Acheminement (*forwarding*) | Routage (*routing*) |
| --- | --- | --- |
| Question | Par où sort ce paquet ? | Quels chemins existent ? |
| Quand | À chaque paquet | Quand le réseau change |
| Table | FIB, optimisée pour la lecture | RIB, toutes les routes apprises |

La FIB est tirée de la RIB.

## Questions types

? Le contrôle de congestion est-il une fonction de la couche réseau ?
! Non. Il est assuré par le transport, dans les machines d'extrémité. La couche réseau relaie les paquets.

? Pourquoi un routeur ne garde-t-il pas une copie des paquets pour les renvoyer ?
! Il lui faudrait une mémoire énorme et un état par flux. De plus, seule l'application sait si un renvoi est encore utile.
