# CSMA : écouter avant d'émettre

**Avec CSMA, une station écoute le canal et n'émet que s'il semble libre. Les collisions diminuent, mais ne disparaissent pas.**

## Trois variantes

| Variante | Canal libre | Canal occupé |
| --- | --- | --- |
| 1-persistant | Émet aussitôt | Écoute sans arrêt, puis émet dès la libération |
| Non persistant | Émet aussitôt | Attend un délai **aléatoire**, puis réécoute |
| p-persistant (canal discrétisé) | Émet avec la probabilité `p`, sinon attend la tranche suivante | Attend la tranche suivante, puis applique la règle |

- **1-persistant** : réactif à faible charge, mais deux stations qui attendent entrent en collision à coup sûr.
- **Non persistant** : meilleure utilisation à forte charge, délai plus long.

## Pourquoi il reste des collisions

- **Délai de propagation** : une station peut croire le canal libre alors qu'une trame est déjà partie plus loin.
- **Départs simultanés** : plusieurs stations voient le canal se libérer au même moment.
- Plus le délai de propagation est grand par rapport à la durée d'une trame, moins l'écoute est utile.

## CSMA/CD : écouter pendant l'émission

- La station compare ce qu'elle entend à ce qu'elle émet. En cas de collision, elle **s'arrête tout de suite** et envoie un signal de brouillage.
- Gain : on ne perd plus la durée d'une trame entière.
- Il faut pouvoir émettre et écouter à la fois : facile sur un câble, difficile en radio.

## À retenir

- L'écoute renseigne sur le canal **autour de l'émetteur**, pas autour du récepteur. C'est la source du problème de la station cachée en Wi-Fi.

## Questions types

? Pourquoi écouter le canal ne supprime-t-il pas toutes les collisions ?
! À cause du délai de propagation, le canal peut sembler libre alors qu'une trame est déjà partie. Et plusieurs stations peuvent démarrer au même moment.

? Comparez 1-persistant et non persistant à forte charge.
! En 1-persistant, toutes les stations en attente partent dès la libération et se heurtent. En non persistant, elles réécoutent à des instants aléatoires : moins de collisions, mais plus d'attente.

? Qu'apporte la détection de collision ?
! L'émission s'arrête dès la collision. On perd un court instant au lieu d'une trame entière.
