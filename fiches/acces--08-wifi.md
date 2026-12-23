# Wi-Fi (IEEE 802.11)

**En radio, on ne peut pas détecter une collision pendant qu'on émet. Le Wi-Fi cherche donc à les éviter, avec CSMA/CA, et acquitte les trames adressées à une seule station.**

## CSMA/CA pas à pas

1. Canal libre pendant un DIFS : émettre.
2. Sinon, tirer un décompte aléatoire dans la fenêtre CW. Il ne diminue que lorsque le canal est **libre**, et se **fige** lorsqu'il est occupé.
3. Décompte à zéro : émettre la trame entière.
4. Le récepteur attend un SIFS, plus court qu'un DIFS, puis envoie un ACK. Il est donc prioritaire sur toute nouvelle trame.
5. Pas d'ACK : la trame est considérée comme perdue, et on recommence avec une fenêtre plus grande.

## Station cachée, station exposée

{{fig:cachee}}

- **Cachée** : A et C ne s'entendent pas. Toutes deux trouvent le canal libre et leurs trames se heurtent chez B.
- **Exposée** : une station se tait parce qu'elle entend un voisin, alors que son émission n'aurait gêné personne.

## RTS/CTS

- L'émetteur demande la parole (RTS), le récepteur l'accorde (CTS). Les deux messages annoncent la durée de l'échange.
- La station cachée n'entend pas le RTS, mais elle **entend le CTS** et se tait.
- Elle note la durée dans son NAV : c'est l'**écoute virtuelle**, qui complète l'écoute physique.
- Le coût en temps n'est rentable que pour les longues trames.

## Ethernet et Wi-Fi

| | CSMA/CD | CSMA/CA |
| --- | --- | --- |
| Collision | Détectée, émission interrompue | Évitée autant que possible, déduite de l'absence d'ACK |
| Acquittement | Non | Oui |
| Recul aléatoire | Après une collision | Aussi avant d'émettre, si le canal était occupé |

## À retenir

- Le problème se joue au **récepteur**, alors que l'écoute se fait à l'**émetteur**.

## Questions types

? Pourquoi le Wi-Fi n'utilise-t-il pas CSMA/CD ?
! En radio, le signal émis couvre celui des autres : une station n'entend pas la collision. Et celle-ci a lieu chez le récepteur, où l'émetteur n'entend pas forcément la même chose.

? Comment RTS/CTS protège-t-il d'une station cachée ?
! La station cachée n'entend pas le RTS, mais elle entend le CTS du récepteur. Elle y lit la durée de l'échange, la note dans son NAV et se tait.

? Pourquoi le SIFS est-il plus court que le DIFS ?
! Pour que l'ACK ou le CTS parte avant toute nouvelle trame : les autres stations attendent plus longtemps.
