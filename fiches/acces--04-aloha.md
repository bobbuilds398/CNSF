# ALOHA pur et ALOHA discrétisé

**ALOHA est le premier protocole de contention : on émet quand on a une trame, et on réémet après un délai aléatoire si elle est perdue. Le discrétiser double son débit maximal.**

## Origine

- Conçu à l'université d'Hawaï par l'équipe de Norman Abramson, en service en juin 1971.
- C'était un réseau **radio UHF** au sol, à 9600 bit/s. Le lien satellite vers l'ARPANET n'est venu qu'en décembre 1972.
- Son idée clé n'est pas la radio, mais la **diffusion** : tous partagent un seul canal. Ethernet en descend.

## Le calcul

- `G` : nombre moyen de tentatives par durée de trame (nouvelles et réémissions), supposé suivre une loi de Poisson.
- `S` : débit utile, en trames réussies par durée de trame.
- `S = G × P(aucune autre émission pendant la période de vulnérabilité)`

{{fig:vulnerabilite}}

| | ALOHA pur | ALOHA discrétisé |
| --- | --- | --- |
| Émission | N'importe quand | Au début d'une tranche |
| Période de vulnérabilité | 2 trames | 1 trame |
| Débit | `S = G·e^(−2G)` | `S = G·e^(−G)` |
| Maximum | 1/(2e) ≈ 18,4 % à G = 0,5 | 1/e ≈ 36,8 % à G = 1 |

{{fig:debit}}

## Avec N stations

Si N stations émettent chacune avec une probabilité `p` par tranche :

- `U = N·p·(1−p)^(N−1)`, maximale pour **p = 1/N**.
- Quand N est grand, au point optimal : environ 37 % de tranches réussies, 37 % de tranches **vides** et 26 % de **collisions**.

## À retenir

- Au-delà de l'optimum, augmenter la charge **réduit** le débit : les collisions l'emportent.
- Discrétiser aide car les collisions partielles deviennent totales : on perd une tranche, pas deux.

## Questions types

? Démontrez que le débit maximal d'ALOHA pur vaut 1/(2e).
! S = G·e^(−2G). Sa dérivée vaut e^(−2G)·(1 − 2G) et s'annule pour G = 1/2. Alors S = ½·e^(−1) = 1/(2e) ≈ 0,184.

? Pourquoi la période de vulnérabilité dure-t-elle deux trames en ALOHA pur ?
! Une trame émise à l'instant t entre en collision avec toute trame commencée entre t − 1 et t + 1, en durées de trame.

? Dix stations toujours actives utilisent ALOHA discrétisé. Quelle probabilité choisir, et pour quelle utilisation ?
! p = 1/10, soit 1/N : en moyenne, une seule station émet par tranche. L'utilisation est la probabilité qu'une station émette et que les 9 autres se taisent : U = 10 × 1/10 × (9/10)^9 ≈ 0,387, soit 38,7 % des tranches.
