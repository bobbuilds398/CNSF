<!-- avancé -->
# Stabiliser la contention

**La meilleure probabilité d'émission est 1/N, mais personne ne connaît N. Chaque station l'estime à partir de ses succès et de ses échecs.**

## Le recul exponentiel binaire

- Après une collision : `p ← p/2`. Après k échecs, la probabilité est de l'ordre de 2^(−k).
- Après un succès : `p ← min(2p, pmax)`, ou directement `p ← pmax`.
- L'information vient d'un acquittement absent (sans fil) ou de l'écoute de sa propre émission (câble).

## Deux bornes, deux problèmes réglés

| Réglage | Problème évité |
| --- | --- |
| Une borne **basse** `pmin` | La **famine** : une station malchanceuse recule tellement qu'elle n'émet presque plus |
| Une borne **haute** `pmax` nettement sous 1 | L'**effet de capture** : la station qui vient de réussir garde le canal pour elle |

Un débit mesuré au-dessus de la limite théorique n'est donc pas forcément une bonne nouvelle : il peut trahir un effet de capture, avec une équité correcte sur la durée mais mauvaise à court terme.

## La fenêtre de contention

Ethernet et le Wi-Fi ne tirent pas une probabilité à chaque tranche. Ils tirent **un nombre au hasard** dans une fenêtre CW, puis attendent ce nombre de tranches.

- Collision : CW double. Succès : CW revient à sa valeur minimale.
- Loi **uniforme** et non géométrique : la station est sûre de tenter sa chance en CW tranches au plus.
- En Wi-Fi, on ne décompte que les tranches **libres**.

## À retenir

- Doubler CW revient à diviser `p` par deux.
- Utilisation et équité se règlent ensemble, jamais l'une sans l'autre.

## Questions types

? Pourquoi diviser p par deux, plutôt que le réduire un peu ?
! Le nombre de stations actives peut être bien plus grand que prévu. Une baisse multiplicative atteint le bon ordre de grandeur en un nombre logarithmique d'étapes.

? Qu'est-ce que l'effet de capture ?
! Une station qui vient de réussir garde une probabilité élevée, alors que les autres ont reculé. Elle monopolise le canal pendant un moment.

? Quel est l'avantage d'une fenêtre de contention sur un tirage à chaque tranche ?
! L'attente est bornée : la station tente sa chance en CW tranches au plus. Et un seul tirage suffit par tentative.
