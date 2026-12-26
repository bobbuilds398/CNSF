# CSMA : écouter avant d'émettre

**Avec CSMA, une station écoute le canal et n'émet que s'il semble libre. Les collisions diminuent, mais ne disparaissent pas.**

:::situation
Dans un long bâtiment, un seul câble de 1 km relie tous les ordinateurs. Alice est à un bout, Chloé à l'autre. Un signal met environ 5 µs (microsecondes, ou millionièmes de seconde) pour parcourir le câble. Alice écoute, n'entend rien, et émet. Trois microsecondes plus tard, Chloé écoute à son tour. Elle n'entend rien non plus, et émet. Pourtant, le canal n'était pas libre.
:::

## Les mots à connaître

- **Carrier sense** (écoute du canal) : vérifier si un signal y circule déjà.
- **Délai de propagation** : le temps que met le signal pour aller d'un point à un autre.
- **Persistant** : qui continue d'écouter sans relâche un canal occupé, pour partir dès sa libération.

## Pourquoi il reste des collisions

La première cause est le **délai de propagation**. Chloé n'écoute pas le câble entier, mais seulement ce qui arrive **chez elle**, avec un retard.

```temps
titre: Alice et Chloé croient le câble libre
axe: 0..20 µs
zone 0-5 Chloé n'entend rien
Alice émet : 0-12 Trame d'Alice x :: Alice écoute, n'entend rien, et commence à l'instant 0. Les trames sont dessinées très courtes, pour que le délai se voie.
Chloé entend : 5-17 signal d'Alice~ :: Le signal d'Alice n'arrive chez Chloé qu'à 5 µs. Avant cet instant, elle croit le câble libre.
Chloé émet : 3-15 Trame de Chloé x :: Elle écoute à 3 µs, n'entend rien et émet. À partir de 5 µs, les deux signaux se mélangent chez elle.
Alice entend : 8-20 signal de Chloé~ :: Le signal de Chloé part à 3 µs et arrive chez Alice à 8 µs. Alice émet encore : la collision est visible des deux côtés, mais **pas au même moment**.
```

La seconde cause est le **départ simultané** : plusieurs stations attendent la fin d'une trame, voient le canal se libérer au même moment, et partent ensemble.

:::pourquoi
Plus le délai de propagation est grand par rapport à la durée d'une trame, moins l'écoute est utile. Sur le câble de 1 km, une trame de 1500 octets, soit 12 000 bits, dure 12 000 ÷ 10 000 000 = 0,0012 seconde à 10 Mbit/s, donc 1200 µs. La propagation n'en prend que 5 : l'écoute est très fiable. Avec un délai plus long que la trame, on entendrait surtout le passé.
:::

## Trois façons de réagir

Que faire quand le canal est occupé ? Trois variantes existent. Dans « 1-persistant », le 1 est une probabilité : quand le canal se libère, la station émet avec la probabilité 1, donc à coup sûr.

```temps
titre: 1-persistant : tout le monde part à la libération
axe: 0..9 temps
zone 3-5 collision
Alice : 0-3 Trame! :: Alice occupe le canal jusqu'à l'instant 3.
Bilal : 1-3 écoute_ | 3-5 Trame x :: Bilal est prêt à l'instant 1. Il écoute sans arrêt et part dès que le canal se libère.
Chloé : 2-3 _ | 3-5 Trame x :: Chloé est prête à l'instant 2 et écoute aussi (case en pointillés). Les deux partent à 3 : la collision est **certaine**.
```

```temps
titre: Non persistant : chacun revient à un moment différent
axe: 0..9 temps
Alice : 0-3 Trame! :: Même départ : Alice occupe le canal jusqu'à 3.
Bilal : 1-4 délai tiré_ | 4-6 Trame! :: Bilal trouve le canal occupé à 1. Il **n'écoute plus** pendant un délai aléatoire. Il revient à 4, le canal est libre, il émet.
Chloé : 2-7 délai tiré_ | 7-9 Trame! :: Chloé a tiré un délai plus long et revient à 7. Pas de collision, mais le canal est resté vide de 3 à 4, puis de 6 à 7.
```

La troisième variante, **p-persistante**, s'utilise sur un canal découpé en slots (tranches de temps). Quand le canal est libre, la station tire au sort. Avec la probabilité `p`, elle émet. Si le tirage dit non, elle attend le slot suivant et recommence.

| Variante | Canal libre | Canal occupé |
| --- | --- | --- |
| 1-persistant | Émet aussitôt | Écoute sans arrêt, émet dès la libération |
| Non persistant | Émet aussitôt | Attend un délai **aléatoire**, puis réécoute |
| p-persistant | Émet avec la probabilité `p` | Attend le slot suivant, puis applique la règle |

Le 1-persistant réagit vite quand il y a peu de trafic. Le non persistant utilise mieux un canal chargé, mais fait attendre plus longtemps.

:::exemple
Trois stations attendent la fin de la même trame. Que se passe-t-il dans le slot suivant ?

- **1-persistant** : les trois émettent. Collision dans 100 % des cas.
- **p-persistant avec p = 1/3** : une station donnée émet (1/3) et les deux autres se taisent (2/3 × 2/3). Chacune des trois peut être la seule à émettre, donc on multiplie par 3 : 3 × 1/3 × (2/3)² = 4/9, soit **44 %** de succès. Aucune n'émet dans (2/3)³ ≈ 30 % des cas. Il reste environ **26 %** de collisions.
:::

## CSMA/CD : écouter aussi pendant l'émission

Une collision est inévitable de temps en temps. Autant s'en rendre compte vite. Avec CSMA/CD, la station compare ce qu'elle entend à ce qu'elle émet. Si les deux diffèrent, elle **s'arrête tout de suite**, puis envoie un court signal, le **jam** (signal de brouillage), pour que toutes les stations remarquent la collision.

```temps
titre: La même collision, vue par Alice
axe: 0..20 µs
Sans arrêt : 0-20 Trame perdue, jusqu'au bout x :: Sans détection, Alice continue sa trame abîmée. Le dessin s'arrête à 20 µs, mais une trame de 1500 octets durerait 1200 µs à 10 Mbit/s.
Avec arrêt : 0-8 Trame x | 8-11.2 jam x :: Le signal de Chloé arrive à 8 µs. Alice s'arrête et envoie un jam de 32 bits, soit 3,2 µs. Elle se tait après **11 µs** environ, au lieu de 1200. Le canal redevient libre quelques microsecondes plus tard, quand les derniers signaux ont fini de se propager.
```

Il faut pour cela émettre et écouter en même temps. C'est facile sur un câble, difficile en radio : le signal que l'on émet couvre tous les autres.

:::piege
« Le canal est libre, donc ma trame passera. » L'écoute renseigne sur le canal **autour de l'émetteur**, pas autour du **récepteur**. Sur un câble, la différence dure quelques microsecondes. En Wi-Fi, elle peut être permanente : c'est le problème de la **hidden station** (station cachée).
:::

## À retenir

- CSMA écoute avant d'émettre : moins de collisions, mais pas zéro.
- Deux causes restent : le délai de propagation et les départs simultanés.
- 1-persistant : réactif, mais mauvais à forte charge. Non persistant : l'inverse.
- CSMA/CD écoute aussi **pendant** l'émission, et arrête une trame déjà perdue.

## Questions types

? Une station écoute le canal, le trouve libre et émet. Pourquoi sa trame peut-elle quand même entrer en collision ?
! Il y a deux raisons. D'abord, le signal met du temps à se propager : une trame a pu partir plus loin sans être encore arrivée jusqu'à la station qui écoute. Ensuite, une autre station a pu constater au même moment que le canal était libre, et démarrer en même temps.

? Compare les variantes 1-persistante et non persistante quand beaucoup de stations veulent émettre.
! En 1-persistant, toutes les stations en attente guettent la fin de la trame et partent ensemble dès la libération : elles se heurtent. En non persistant, chacune revient écouter après un délai aléatoire différent. Les collisions sont plus rares et le canal est mieux utilisé, mais chaque station attend davantage, parfois devant un canal libre.

? Une trame dure 1200 µs. Qu'apporte la détection de collision quand une collision survient au tout début ?
! Sans détection, la station émet la trame abîmée jusqu'au bout, et le canal est perdu pendant 1200 µs. Avec CSMA/CD, elle s'arrête dès qu'elle remarque la collision et envoie un court jam. Le canal n'est perdu que quelques microsecondes, puis redevient disponible.

? Pourquoi l'écoute du canal devient-elle moins utile quand la distance augmente ?
! La station entend toujours l'état du canal avec un retard égal au délai de propagation. Plus ce retard est grand par rapport à la durée d'une trame, plus il est probable qu'une autre trame soit déjà partie sans être encore perceptible. L'information obtenue est trop ancienne pour être fiable.
