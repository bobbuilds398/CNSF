<!-- avancé -->
# Stabiliser la contention

**La meilleure probabilité d'émission est 1/N, mais personne ne connaît N, le nombre de stations actives. Chaque station s'en approche seule, à partir de ses succès et de ses échecs.**

:::situation
Dix ordinateurs se partagent un canal découpé en slots (tranches de temps). Chacun émet avec une probabilité de 1/10 à chaque slot, et tout va bien : c'est le réglage idéal pour dix. À 9 heures, cinquante machines sont actives. Avec le même réglage, cinq d'entre elles parlent en moyenne à chaque slot, et presque plus rien ne passe. Aucune ne sait combien sont les autres. Comment s'adapter ?
:::

## Les mots à connaître

- **p** : la probabilité qu'une station émette dans un slot donné.
- **Backoff** (recul) : le fait d'émettre moins souvent après un échec.
- **CW** : la fenêtre de contention, c'est-à-dire l'ensemble des attentes parmi lesquelles une station tire au sort.
- **Stabiliser** : garder un bon débit même quand la charge change.

## Un réglage fixe ne tient pas

```courbe
titre: Utilisation du canal selon le nombre de stations
x: 0..60 stations actives
y: 0..0.6 utilisation
serie p = 0,1 fixe : 1,0.1 2,0.18 3,0.243 4,0.292 5,0.328 6,0.354 7,0.372 8,0.383 9,0.387 10,0.387 11,0.384 12,0.377 14,0.356 16,0.329 18,0.300 20,0.270 24,0.213 28,0.163 32,0.122 36,0.090 40,0.066 44,0.047 48,0.034 52,0.024 56,0.017 60,0.012
serie p = 1/N : 2,0.5 3,0.444 4,0.422 5,0.410 6,0.402 8,0.393 10,0.387 15,0.381 20,0.377 30,0.374 40,0.373 60,0.371
repere 10,0.387 10 :: Avec 10 stations : le réglage fixe p = 1/10 est parfait pour dix stations. Les deux courbes se touchent.
repere 50,0.029 50 :: Avec 50 stations : le même réglage donne moins de 3 % d'utilisation. Avec p = 1/50, on garderait environ 37 %.
```

## Le binary exponential backoff

Le **binary exponential backoff** (recul exponentiel binaire) part d'une idée simple. Une **collision** suggère que les stations actives sont plus nombreuses que prévu : la station devient plus prudente. Un **succès** suggère le contraire : elle devient plus audacieuse.

- Après une collision : `p` devient `p/2`. Après k échecs, la probabilité est de l'ordre de `2^(−k)`.
- Après un succès : `p` double, sans jamais dépasser une limite fixée d'avance, notée `pmax`. On écrit `min(2p, pmax)`, le plus petit des deux nombres. Certains protocoles remontent directement à `pmax`.

Pour savoir si elle a échoué, la station remarque l'absence d'acquittement (sans fil), ou écoute sa propre émission (sur un câble).

:::exemple
Trente-deux stations sont actives, donc l'idéal est p = 1/32. Une station démarre à p = 1/2.

- En divisant par deux : 1/2, 1/4, 1/8, 1/16, **1/32**. Il suffit de **4 échecs**.
- En retirant 0,01 à chaque échec, il faudrait passer de 0,5 à 0,03 environ, soit **47 échecs**.

Diviser donne vite le bon ordre de grandeur, même quand on part très loin du but.
:::

## En pratique : une fenêtre de contention

Ethernet et le Wi-Fi ne tirent pas au sort à chaque slot. Ils tirent **une seule fois** un nombre entre 0 et CW − 1, puis attendent ce nombre de slots. Doubler CW revient à peu près à diviser `p` par deux. En effet, avec une fenêtre de 8, on attend en moyenne 3,5 slots. Avec une fenêtre de 16, on en attend 7,5 : on émet environ deux fois moins souvent.

```champs
titre: La fenêtre s'élargit à chaque échec (valeurs simplifiées)
Départ, CW = 4 : 0 à 3! {4} | _ {28} :: La station tire une attente parmi 4 valeurs. Avec peu de voisines, c'est suffisant.
1re collision, CW = 8 : 0 à 7! {8} | _ {24} :: La fenêtre double. Deux stations qui se sont heurtées ont moins de chances de tirer le même nombre.
2e collision, CW = 16 : 0 à 15! {16} | _ {16} :: Elle double encore : la station émet en moyenne deux fois moins souvent qu'à l'étape précédente.
3e collision, CW = 32 : 0 à 31! {32} :: Les tentatives de toutes les stations s'étalent sur 32 slots.
Succès, CW = 4 : 0 à 3! {4} | _ {28} :: La fenêtre revient d'un coup à sa valeur minimale. C'est rapide, mais un peu optimiste si le canal est toujours chargé.
```

```duel
titre: Deux façons de tirer au sort
# À chaque slot
- Avec une probabilité p
- On recommence jusqu'à réussir : c'est une loi géométrique
- Attente sans limite : avec p = 1/8, la chance de n'avoir rien tenté après 8 slots est (7/8)^8, soit 34 %
# Une fois, dans CW
- Un nombre entre 0 et CW − 1
- Tous les nombres ont la même chance : c'est une loi uniforme
- Attente bornée : avec CW = 8, la station tente sa chance en 8 slots au plus
```

En Wi-Fi, on ne décompte que les slots **libres**. L'attente est donc bornée en slots libres, pas en secondes.

## Deux dérives, deux bornes

Le backoff simple a un défaut : il aide celui qui gagne et pénalise celui qui perd.

```temps
titre: Une station garde le canal
axe: 0..8 slots
Zoé : 0-1 choc x | 1-2 oui! | 2-3 oui! | 3-4 oui! | 4-5 oui! | 5-6 choc x | 6-7 oui! | 7-8 oui! :: Après la collision du slot 0, Zoé réussit la première. Sa probabilité remonte au maximum, et elle enchaîne les succès.
Max : 0-1 choc x | 1-5 backoff_ | 5-6 choc x | 6-8 backoff_ :: Max est en backoff, puis retente au slot 5. Il tombe sur Zoé, nouvelle collision : il ralentit **encore plus**. L'écart se creuse.
```

- Le **capture effect** (effet de capture) : la station qui vient de réussir garde le canal pour elle pendant un moment. On le limite avec une borne **haute** `pmax`, nettement inférieure à 1. En radio, la même expression a un autre sens : le récepteur arrive à lire le signal le plus fort malgré la collision.
- La **famine** (starvation) : une station malchanceuse ralentit tellement qu'elle n'émet presque plus. On l'évite avec une borne **basse** `pmin`.

Un petit calcul montre l'ampleur du problème. Si Zoé émet avec p = 1/2 et Max avec p = 1/32, Zoé réussit dans 1/2 × 31/32 ≈ 48 % des slots, et Max dans 1/32 × 1/2 ≈ 1,6 %. Zoé passe **31 fois plus souvent**.

:::piege
« Je mesure un débit supérieur à la limite théorique de 37 %, mon protocole est excellent. » Méfie-toi. Cette limite vaut pour slotted ALOHA, avec beaucoup de stations qui se comportent toutes de la même façon et n'écoutent pas le canal. Avec un tel protocole, la dépasser peut trahir un capture effect : une station parle presque seule, donc sans collision. Un protocole qui écoute avant d'émettre, comme CSMA, peut en revanche la dépasser normalement.

L'équité peut sembler correcte sur une heure, si chacune domine à son tour, et être très mauvaise sur une seconde.
:::

## À retenir

- La bonne probabilité dépend du nombre de stations actives, que personne ne connaît.
- Une collision divise `p` par deux, ce qui revient à doubler CW. Un succès la fait remonter.
- `pmax` limite le capture effect, `pmin` évite la famine.
- Une fenêtre de contention borne l'attente et ne demande qu'un tirage par tentative.
- Utilisation et équité se règlent ensemble, jamais l'une sans l'autre.

## Questions types

? Après une collision, une station divise sa probabilité d'émission par deux. Pourquoi ne pas la réduire seulement un peu ?
! Le nombre de stations actives peut être bien plus grand que prévu, par exemple 100 au lieu de 5. Une petite baisse demanderait de très nombreuses collisions avant d'atteindre une valeur raisonnable. Une division répétée va beaucoup plus vite : en partant de 1, il suffit de 7 étapes pour passer sous 1/100, et de 10 pour passer sous 1/1000.

? Deux stations se partagent un canal. L'une vient de réussir, l'autre sort de trois collisions. Que risque-t-il d'arriver ?
! C'est le capture effect. La première garde une probabilité d'émission élevée, alors que la seconde a divisé la sienne plusieurs fois. La première réussit donc presque toujours et reste audacieuse, tandis que l'autre ralentit encore à chaque collision. Une borne haute sur la probabilité limite cet effet.

? Quel est l'avantage de tirer un nombre dans une fenêtre, plutôt que de tirer au sort à chaque slot ?
! L'attente est bornée. Avec une fenêtre CW, la station est sûre de tenter sa chance en CW slots au plus, alors qu'un tirage répété peut échouer très longtemps par malchance. De plus, un seul tirage suffit pour chaque tentative.

? À quoi sert de fixer une probabilité minimale d'émission ?
! Sans elle, une station malchanceuse pourrait diviser sa probabilité tant de fois qu'elle n'émettrait presque plus jamais, même une fois le canal redevenu calme : c'est la famine. La borne basse lui garantit de retenter assez souvent pour constater que la situation s'est améliorée.
