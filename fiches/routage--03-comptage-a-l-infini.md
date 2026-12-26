<!-- avancé -->
# Count to infinity (comptage à l'infini)

**Après une panne, deux routeurs peuvent se renvoyer une route périmée et augmenter sa distance pas à pas, longtemps, voire sans fin. C'est le count to infinity (comptage à l'infini).**

:::situation
Trois routeurs utilisent un protocole distance vector (vecteur de distances). Le lien x–y coûte 1, le lien y–z coûte 1, et un vieux lien de secours x–z coûte 65. Un coup de pelleteuse coupe x–y. Le lien de secours fonctionne, et il suffirait de l'utiliser. Pourtant, il faut 65 changements de table avant que tout soit correct, et pendant ce temps les paquets pour x n'arrivent pas.
:::

## Les mots à connaître

- **Distance vector** (vecteur de distances) : la liste des distances qu'un routeur annonce à ses voisins, sans dire par où il passe.
- **Route périmée** : une route qui a été vraie, mais qui utilise un lien tombé depuis.
- **Boucle de routage** : des routeurs qui se renvoient un paquet en rond.

## Une fausse bonne nouvelle

Avant la panne, y joint x directement, à distance 1. De son côté, z joint x **par y**, à distance 2, et il l'a annoncé.

```reseau
titre: Le lien x–y vient de tomber
hauteur: 85
* x rond 0 1 x
* y rond 1 0 y
* z rond 2 1 z
x x- y
y - z : 1
x - z : 65
étape z > y > x :: Voici le chemin que z a en tête quand il annonce « je suis à 2 de x ». Il passe par y, puis par le lien coupé. Il n'existe plus.
étape y > z > y :: y l'ignore : l'annonce de z ne dit pas par où elle passe. Il donne donc à z les paquets pour x, et z les lui rend.
```

La suite est mécanique. Chacun croit l'autre, et ajoute 1.

```echange
titre: Le comptage commence
acteurs: x | y | z
y = x perdu en direct :: y perd sa route de distance 1. Il cherche une autre solution parmi ses voisins.
z > y : annonce d'avant : / à 2 de x :: C'est la dernière annonce de z, faite **avant** la panne. Elle est périmée. Avec RIP, y ne l'a pas gardée, mais z la répète à l'annonce suivante.
y = x à 1 + 2 = 3, par z :: y croit avoir trouvé un détour.
y > z : je suis à 3 de x :: Sa table a changé, donc il prévient z.
z = x à 1 + 3 = 4, par y :: z passe par y : il doit suivre la hausse. Son lien direct, à 65, reste bien plus cher.
z > y : je suis à 4 de x :: z prévient y à son tour.
y = x à 1 + 4 = 5, par z :: Et ainsi de suite : 6, 7, 8…
```

## Quand cela s'arrête-t-il ?

:::exemple
À chaque changement de table, la distance annoncée augmente de 1, jusqu'au 63e.

| Changement | Routeur | Distance vers x |
| --- | --- | --- |
| 1 | y | 1 + 2 = 3, par z |
| 2 | z | 1 + 3 = 4, par y |
| 3 | y | 1 + 4 = 5, par z |
| … | … | … |
| 62 | z | 1 + 63 = 64, par y |
| 63 | y | 1 + 64 = 65, par z |
| 64 | z | **65, en direct** |
| 65 | y | 1 + 65 = 66, par z |

Au changement 64, z compare enfin 1 + 65 = 66 par y et 65 par son lien direct. Il choisit le lien direct. y passe à 66, et tout est stable après **65 changements**.
:::

```courbe
titre: La distance monte jusqu'au coût du lien de secours
x: 0..70 changements de table
y: 0..80 distance vers x
serie Distance : 1,3 2,4 3,5 4,6 5,7 6,8 7,9 8,10 9,11 10,12 11,13 12,14 13,15 14,16 15,17 16,18 17,19 18,20 19,21 20,22 21,23 22,24 23,25 24,26 25,27 26,28 27,29 28,30 29,31 30,32 31,33 32,34 33,35 34,36 35,37 36,38 37,39 38,40 39,41 40,42 41,43 42,44 43,45 44,46 45,47 46,48 47,49 48,50 49,51 50,52 51,53 52,54 53,55 54,56 55,57 56,58 57,59 58,60 59,61 60,62 61,63 62,64 63,65 64,65 65,66
seuil 65
repere 1,3 y croit z :: Le comptage démarre à 3, juste après la panne.
repere 64,65 lien direct : 65 :: z prend son lien direct. La boucle est rompue, et y s'aligne à 66.
```

Sans lien de secours, aucun chemin réel n'arrêterait le comptage. Il faut alors fixer d'avance une valeur qui veut dire « **infini** », donc inaccessible.

Pendant tout ce temps, y envoie à z les paquets pour x, et z les renvoie à y. Ils **tournent en boucle** jusqu'à ce que leur TTL, qui baisse à chaque routeur, atteigne zéro.

## Les parades

| Parade | Règle | Limite |
| --- | --- | --- |
| Split horizon (horizon partagé) | Ne pas annoncer une route au voisin qui l'a fournie | Boucles à deux seulement |
| Poison reverse (retour empoisonné) | L'annoncer à ce voisin, avec un coût infini | Idem, et messages plus gros |
| Triggered updates (mises à jour déclenchées) | Annoncer un changement sans attendre | Réduit le risque sans l'annuler |
| Infini petit, comme 16 dans RIP | Arrêter le comptage tôt | 15 sauts au plus |

Avec le split horizon, un routeur envoie donc un distance vector **différent à chaque voisin**. Reprenons la même panne avec le poison reverse.

```echange
titre: La même panne, avec le poison reverse
acteurs: x | y | z
z > y : x à l'infini :: Avant la panne, z joint x par y. Il dit donc à y : « ne compte pas sur moi ».
y = x perdu, aucun détour :: Le lien tombe. y ne trouve aucune autre route, et ne se fait pas piéger.
y > z : x à l'infini :: y annonce la perte.
z = x à 65, en direct :: z abandonne y et prend aussitôt son lien de secours.
z > y : je suis à 65 de x :: Cette route ne passe pas par y : z peut la lui annoncer.
y = x à 1 + 65 = 66, par z :: Tout est stable après **trois** changements de table, au lieu de 65.
```

## Trois routeurs suffisent à tout casser

Maintenant, x, y et z forment un triangle, et chaque lien coûte 1. Seul y est relié à une destination w, avec un coût de 1. x et z la joignent donc par y, à distance 2. Le lien y–w tombe, et l'annonce de y vers z se perd. C'est possible : RIP utilise UDP, qui ne garantit pas la livraison.

```reseau
titre: L'information périmée fait le tour du triangle
hauteur: 95
* w boite~ 1 0 w
* y rond 1 0.9 y
* x rond 0 2 x
* z rond 2 2 z
w x- y
y - x
y - z
x - z
étape ! y > x : ∞ :: y annonce à x que w est perdue. La même annonce vers z se perd.
étape z > x : 2 :: z n'annonce l'infini qu'à y, qui lui a fourni la route. À x, il annonce toujours l'ancienne distance, 2. x la croit et passe à **3**, par z.
étape x > y : 3 :: x a appris cette route de z, il peut donc l'annoncer à y. y la croit et passe à **4**, par x.
étape y > z : 4 :: y l'a apprise de x, il l'annonce donc à z. z passe à **5**, par y.
étape z > x : 5 :: Le tour est bouclé. x passe de 3 à **6**, et tout recommence.
```

Chacun annonce la route à un voisin **autre** que celui qui l'a fournie. La règle est respectée, et pourtant l'information tourne. La distance augmente de **3 par tour** : x passe à 3, 6, 9, 12, puis 15. Ensuite, y calcule 16 : dans RIP, c'est l'infini, et la route disparaît enfin.

:::piege
« Le split horizon supprime le count to infinity. » Il supprime seulement les boucles à **deux** routeurs. Dès que la boucle en compte trois, il faut une autre protection, comme un infini fixé d'avance.
:::

## À retenir

- La cause : un voisin annonce une route **sans dire qu'elle passe par toi**.
- S'il reste un autre chemin, le comptage finit par s'arrêter, mais trop **tard**. Sinon, seul un infini fixé d'avance l'arrête.
- Le split horizon et le poison reverse ne règlent que les boucles à deux.
- Un protocole **link state** (état de liens) évite ce comptage, car chaque routeur possède la carte.

## Questions types

? Trois routeurs sont en ligne : x–y coûte 1 et y–z coûte 1. Le lien x–y tombe, et aucune parade n'est active. Quelle annonce trompe y, et que se passe-t-il ensuite ?
! L'annonce de z : « je connais x, à une distance de 2 ». Cette route passe par y lui-même, mais l'annonce ne le dit pas. y calcule 1 + 2 = 3 et prévient z, qui passe à 4. y passe alors à 5, et ainsi de suite. Comme aucun autre chemin n'existe, seul un infini fixé d'avance arrête le comptage.

? Pourquoi le split horizon ne règle-t-il pas une boucle à trois routeurs ?
! La règle interdit seulement de rendre une route au voisin qui l'a fournie. Dans un triangle, x reçoit la route de z et l'annonce à y, qui l'annonce à z. Personne ne la rend à celui qui la lui a donnée. La règle ne bloque donc rien, et l'information périmée fait le tour.

? Quelle différence y a-t-il entre le split horizon et le poison reverse ?
! Avec le split horizon, le routeur se tait : il n'annonce pas la route au voisin qui l'a fournie. Avec le poison reverse, il annonce explicitement un coût infini. Le voisin sait alors tout de suite que cette route est inutilisable pour lui, ce qui coupe aussitôt une boucle à deux. En échange, les messages sont plus gros.

? Pourquoi l'infini vaut-il 16 dans RIP, et pas 1000 ?
! C'est un compromis. Plus l'infini est petit, plus le comptage s'arrête vite après une panne. Mais il doit rester plus grand que tous les chemins réels, sinon des destinations valables deviennent inaccessibles. Avec 16, le comptage est court, et le réseau est limité à 15 sauts.
