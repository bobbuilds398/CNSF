<!-- avancé -->
# Tahoe et Reno

**On accélère tant que tout passe. On freine à la première perte.**

:::situation
Sami commence à envoyer un fichier. Son ordinateur ne connaît pas l'état du réseau : le chemin supporte peut-être 5 segments en route, peut-être 500. S'il commence trop fort, il sature un routeur. S'il reste prudent, le transfert dure des heures. TCP va donc **chercher** la limite, en augmentant peu à peu.
:::

## Les mots à connaître

- **Congestion window** (fenêtre de congestion), notée `cwnd` : le nombre de segments que l'émetteur peut avoir en route sans avoir reçu leur ACK.
- **Seuil** (`ssthresh`) : la limite sous laquelle la fenêtre grandit vite, et à partir de laquelle elle grandit lentement.
- **Duplicate ACK** : un ACK en double. Il répète le même numéro, et il est envoyé quand un segment arrive après un trou.
- **Timeout** (délai expiré) : le timer de retransmission arrive à zéro sans que l'ACK soit venu.
- **RTT** : la durée d'un aller-retour. Elle sert ici d'unité de temps, comme un tour de jeu. « Au RTT 9 » veut dire « au tour numéro 9 », et le premier tour porte le numéro 0.

Tahoe (1988) et Reno sont deux versions du congestion control (contrôle de congestion) de TCP.

## Les deux vitesses

| Phase | Condition | Croissance |
| --- | --- | --- |
| Slow start (démarrage lent) | Fenêtre < seuil | Double à chaque RTT |
| Congestion avoidance (évitement de congestion) | Fenêtre ≥ seuil | + 1 segment par RTT |

En slow start, chaque segment acquitté ajoute 1 à la fenêtre. C'est ce qui la fait doubler :

```champs
titre: Pourquoi la fenêtre double à chaque RTT
RTT 0, fenêtre 1 : 1! {1} | {7}_ :: Un seul segment part. Son ACK revient et ajoute 1 : la fenêtre passe à 2.
RTT 1, fenêtre 2 : 2! {1} | 3! {1} | {6}_ :: Deux segments partent. Leurs deux ACK ajoutent 2 : la fenêtre passe à 4.
RTT 2, fenêtre 4 : 4! {1} | 5! {1} | 6! {1} | 7! {1} | {4}_ :: Quatre ACK reviennent et ajoutent 4 : la fenêtre passe à 8.
RTT 3, fenêtre 8 : 8! | 9! | 10! | 11! | 12! | 13! | 14! | 15! :: En trois RTT, on est passé de 1 à 8 segments par aller-retour.
```

## Trois duplicate ACK : là où Tahoe et Reno diffèrent

Le seuil de départ est de 16 segments. À la fenêtre 20, un segment se perd et trois duplicate ACK arrivent.

```courbe
titre: Une perte isolée à la fenêtre 20
x: 0..16 RTT
y: 0..22 fenêtre, en segments
serie Reno : 1 2 4 8 16 17 18 19 20 10 11 12 13 14 15 16 17
serie Tahoe : 8,20 9,1 10,2 11,4 12,8 13,10 14,11 15,12 16,13
seuil 10 
repere 0,1 1 :: Les deux commencent à 1 et doublent : 1, 2, 4, 8, 16. Jusqu'à la perte, leurs courbes se confondent.
repere 4,16 16 :: Le seuil de 16 est atteint. La croissance devient lente : 17, 18, 19, 20.
repere 8,20 perte à 20 :: Trois duplicate ACK. Dans les deux versions, le nouveau seuil est 20 / 2 = **10** (ligne pointillée).
repere 12,13 13 :: Reno a repris directement à 10 au RTT 9, puis il gagne 1 par RTT : 11, 12, 13.
repere 10,2 2 :: Tahoe est reparti de 1 au RTT 9 et double : 1, 2, 4, 8. Le double de 8 serait 16, mais il s'arrête au seuil.
repere 13,10 10 :: Tahoe revient à 10 au RTT 13, puis gagne 1 par RTT. Reno en est déjà à 14.
```

:::exemple
Comptons les segments envoyés pendant les huit RTT qui suivent la perte, du RTT 9 au RTT 16.

- Reno : 10 + 11 + 12 + 13 + 14 + 15 + 16 + 17 = **108**.
- Tahoe : 1 + 2 + 4 + 8 + 10 + 11 + 12 + 13 = **61**.

Pour une seule perte, Reno a envoyé 47 segments de plus.
:::

Ces courbes sont simplifiées : les valeurs sont arrondies, la fenêtre part de 1 comme dans la version de 1988 (les systèmes actuels commencent plus haut), et la réparation de la perte n'est pas dessinée.

## Pourquoi Reno est plus souple

Regarde ce que voit l'émetteur quand le segment 2 se perd. Chaque ACK donne le numéro du prochain segment attendu.

```echange
titre: Une perte repérée sans attendre le timeout
pente: 10
acteurs: Émetteur | Récepteur
Émetteur > Récepteur : segment 1 :: Les segments 1 à 5 partent à la suite, sans attendre les ACK. Le dessin les espace seulement pour rester lisible. Le premier arrive.
Récepteur > Émetteur : ACK 2 :: « J'attends le 2. » C'est l'ACK normal.
Émetteur x> Récepteur : segment 2 :: Un routeur plein le jette.
Émetteur > Récepteur : segment 3 :: Il arrive **hors séquence**, c'est-à-dire après un trou : le 2 manque.
Récepteur > Émetteur : ACK 2, duplicate n° 1 :: « J'attends toujours le 2. »
Émetteur > Récepteur : segment 4 :: Il arrive aussi, donc le réseau transporte encore des données.
Récepteur > Émetteur : ACK 2, duplicate n° 2 :: Deux copies pourraient venir d'un simple désordre. L'émetteur patiente.
Émetteur > Récepteur : segment 5 :: Encore un segment hors séquence.
Récepteur > Émetteur : ACK 2, duplicate n° 3 :: Au troisième, l'émetteur conclut à une perte.
Émetteur > Récepteur : segment 2, renvoyé :: C'est le **fast retransmit** (retransmission rapide) : pas besoin d'attendre le timeout.
Récepteur > Émetteur : ACK 6 :: Le trou est comblé. Les segments 3, 4 et 5 étaient déjà là.
```

Des segments continuent d'arriver : le réseau n'est pas bloqué. Reno en tire la conclusion logique et reprend à la moitié. C'est le **fast recovery** (récupération rapide). Trois duplicate ACK restent pourtant un signal de congestion possible, donc Reno ralentit quand même.

## Timeout : les deux repartent de 1

En cas de timeout, l'émetteur n'a pas reçu assez d'ACK pour repérer la perte autrement. Souvent, plus rien ne revient. Il doit supposer le pire, et Tahoe comme Reno réagissent de la même façon.

```courbe
titre: Timeout à la fenêtre 16
x: 0..12 RTT
y: 0..20 fenêtre, en segments
serie Les deux : 1 2 4 8 16 1 2 4 8 9 10 11 12
seuil 8
repere 4,16 timeout :: La fenêtre valait 16. Le seuil prend la moitié : 16 / 2 = **8** (ligne pointillée).
repere 6,2 2 :: La fenêtre est repartie de 1 au RTT 5, en slow start : 1, 2, 4, 8.
repere 8,8 8 :: Le seuil est atteint. On passe à + 1 par RTT : 9, 10, 11, 12.
```

| Événement | Tahoe | Reno |
| --- | --- | --- |
| Timeout | Seuil = moitié, fenêtre = 1 | Seuil = moitié, fenêtre = 1 |
| Trois duplicate ACK | Seuil = moitié, fenêtre = 1 | Seuil = moitié, fenêtre = **moitié** |

:::piege
« Tahoe ne connaît pas les duplicate ACK. » Certaines présentations simplifiées ne parlent que du timeout. La version de 1988 utilisait déjà le fast retransmit. Sa différence avec Reno vient **après** : elle repart de 1.
:::

Les systèmes actuels utilisent surtout CUBIC. Il garde le slow start et le fast retransmit, mais remonte autrement après une perte. Reno reste la référence pour comprendre.

## À retenir

- Sous le seuil, la fenêtre double. À partir du seuil, elle gagne 1 par RTT.
- À chaque perte, le seuil devient la moitié de la fenêtre.
- Timeout : les deux versions repartent de 1.
- Trois duplicate ACK : Tahoe repart de 1, Reno repart de la moitié.

## Questions types

? Pourquoi dit-on « slow start » (démarrage lent) alors que la fenêtre double à chaque RTT ?
! Le mot « slow » décrit le point de départ, pas la croissance. L'émetteur commence avec une très petite fenêtre, au lieu d'envoyer d'un coup tout ce que le récepteur accepte. La croissance est ensuite exponentielle : 1, 2, 4, 8, 16.

? La congestion window est de 20 segments. L'émetteur, qui utilise Reno, reçoit trois duplicate ACK. Que fait-il, étape par étape ?
! 1) Il en déduit qu'un segment est perdu, mais que les suivants arrivent : la congestion est modérée. 2) Il renvoie aussitôt le segment manquant. 3) Il divise la fenêtre par deux : 20 / 2 = 10. Le seuil prend la même valeur. 4) La fenêtre est déjà au seuil, donc il n'y a pas de slow start : elle grandit d'un segment par RTT, soit 10, 11, 12… Tahoe, lui, serait reparti de 1.

? Une connexion Reno a une fenêtre de 16 segments, tous en route, quand survient un timeout. Donne le seuil, puis la fenêtre pendant les six RTT suivants.
! Le seuil devient 16 / 2 = 8 et la fenêtre repart de 1. Elle double tant qu'elle est sous le seuil : 1, 2, 4, 8. Puis elle gagne 1 par RTT : 9, 10. Les six valeurs sont donc 1, 2, 4, 8, 9 et 10.

? Pourquoi trois duplicate ACK sont-ils moins inquiétants qu'un timeout ?
! Chaque duplicate ACK est envoyé à l'arrivée d'un segment hors séquence. Il prouve donc que des données traversent encore le réseau. Lors d'un timeout, l'émetteur a trop peu de nouvelles, ou aucune : il doit supposer que presque rien ne passe et freiner beaucoup plus.
