# Wi-Fi (IEEE 802.11)

**En radio, on ne peut pas détecter une collision pendant qu'on émet. Le Wi-Fi cherche donc à les éviter, avec CSMA/CA, et il acquitte les trames adressées à une seule station.**

:::situation
Dans un café, la borne Wi-Fi est au centre. Anna est assise à gauche, Chris à droite, derrière un mur épais. Tous deux captent la borne, mais ils ne se captent pas entre eux. Anna écoute, n'entend rien et émet. Chris écoute, n'entend rien non plus et émet. La borne reçoit deux signaux mélangés et ne comprend rien. Pourtant, chacun a respecté la règle.
:::

## Les mots à connaître

- **ACK** : la réponse qui confirme qu'une trame est bien arrivée.
- **DIFS** : le silence à observer avant une nouvelle trame.
- **SIFS** : un silence plus court, réservé aux réponses comme l'ACK.
- **CW** : la fenêtre dans laquelle la station tire son attente au hasard.

## Pourquoi ne pas faire comme Ethernet ?

Avec CSMA/CD, on écoute pendant qu'on émet. En radio, cela échoue pour deux raisons. Le signal émis par une station **couvre** celui des autres, bien plus faible à l'arrivée. Et la collision se produit chez le **récepteur**, où l'émetteur n'entend pas forcément la même chose.

Le Wi-Fi fait donc autrement. Il **évite** les collisions autant que possible, puis **déduit** un échec de l'absence d'ACK.

## CSMA/CA pas à pas

Dans la norme du Wi-Fi, cette méthode de base porte le nom de DCF : chaque station décide seule, sans chef d'orchestre.

```flux
titre: Envoyer une trame en Wi-Fi
Écouter pendant un DIFS :: Si le canal reste libre tout ce temps, émettre.
Sinon, tirer un décompte :: Un nombre au hasard dans la fenêtre CW. Il ne diminue que lorsque le canal est **libre**, et se **fige** quand il est occupé.
À zéro, émettre la trame entière :: Impossible de s'arrêter en route : on n'entend pas la collision.
Attendre l'ACK :: Le récepteur répond après un SIFS. Une trame de broadcast (diffusion) n'est pas acquittée : toutes les stations répondraient en même temps.
Pas d'ACK ? Recommencer :: La trame est considérée comme perdue. La fenêtre s'agrandit avant le nouvel essai.
```

Anna et Bruno, qui s'entendent, attendent la fin d'une trame. Anna a tiré 3, Bruno a tiré 5.

```temps
titre: Deux stations décomptent en même temps
axe: 0..30 slots
Anna : 0-3 DIFS_ | 3-6 3 2 1~ | 6-13 Trame! :: Après un DIFS de silence, Anna décompte ses 3 slots (tranches de temps). Elle arrive à zéro la première et émet.
Borne : 13-14 _ | 14-17 ACK! :: La borne attend seulement un SIFS, le petit espace de 13 à 14, puis envoie son ACK. Plus court qu'un DIFS, ce silence lui donne la **priorité** sur toute nouvelle trame.
Bruno : 0-3 DIFS_ | 3-6 5 4 3~ | 6-17 figé à 2_ | 17-20 DIFS_ | 20-22 2 1~ | 22-29 Trame! :: Bruno décompte aussi, mais le canal devient occupé alors qu'il lui reste 2. Il **se fige**, puis reprend à 2 après un nouveau DIFS. Son attente n'est pas perdue : il finira par passer.
```

:::pourquoi
Si le décompte continuait pendant la trame d'Anna, plusieurs stations arriveraient à zéro avant sa fin. Elles partiraient toutes ensemble dès la libération du canal.
:::

## Hidden station et exposed station

La **hidden station** (station cachée) est celle qu'un émetteur n'entend pas, alors qu'elle vise le même récepteur.

```reseau
titre: La hidden station : Anna et Chris ne s'entendent pas
hauteur: 90
zone -0.35 -0.3 1.3 1 Portée d'Anna
zone 0.7 0.05 2.35 1.3
* a pc 0 0.4 Anna
* b antenne 1 0.4 Borne
* c pc 2 0.4 Chris
étape a > b : trame :: Anna trouve le canal libre et émet vers la borne. Son signal s'arrête avant Chris.
étape c > b : trame :: Chris écoute à son tour. Il n'entend pas Anna, même en écoutant très longtemps : il émet aussi. Le second cadre montre sa portée.
étape ! b :: Collision ! Les deux signaux se mélangent **chez la borne**. Ni Anna ni Chris ne le remarquent.
```

L'**exposed station** (station exposée) est le problème inverse. Une station se tait alors que son émission n'aurait gêné personne.

```reseau
titre: L'exposed station : Bruno se tait pour rien
hauteur: 90
zone -0.4 -0.3 2.4 1 Portée de Karim
zone 0.6 0.05 3.4 1.3
* a pc 0 0.4 Anna
* k pc 1 0.4 Karim
* b pc 2 0.4 Bruno
* d pc 3 0.4 Dina
étape k > a : trame :: Karim envoie une trame à Anna, à gauche. Le premier cadre montre sa portée : elle s'arrête avant Dina.
étape b :: Bruno entend Karim, trouve le canal occupé et attend.
étape b > d : trame :: Pourtant, sa trame n'aurait gêné la réception d'aucune des deux trames : Dina n'entend pas Karim, et Anna n'entend pas Bruno, dont la portée est le second cadre. Le canal est sous-utilisé.
```

C'est une vue simplifiée, qui ne compte que les trames de données. Les ACK reviennent vers Karim et Bruno, qui s'entendent : ils pourraient encore se heurter à l'autre trame.

## RTS/CTS : demander la parole

Puisque Chris entend la borne, c'est à elle de le prévenir.

```echange
titre: La borne fait taire la hidden station
acteurs: Anna | Borne | Chris
Anna > Borne : RTS :: Anna demande la parole avec un message très court, qui annonce la durée de l'échange. Chris ne l'entend pas.
Borne > Anna : CTS :: La borne accorde la parole. Le CTS annonce aussi la durée restante.
Borne > Chris : le même CTS :: C'est le même signal radio : **Chris l'entend aussi**.
Chris = NAV : silence :: Il note la durée dans son NAV, un timer (minuteur), et se tait jusqu'à la fin. C'est le **virtual carrier sense** (écoute virtuelle) : il sait le canal occupé sans l'entendre.
Anna > Borne : données :: Anna envoie sa longue trame sans être gênée par Chris.
Borne > Anna : ACK :: La trame est confirmée. Le NAV de Chris arrive à son terme, et le canal est de nouveau ouvert à tous.
```

Le virtual carrier sense **complète** l'écoute réelle du canal, il ne la remplace pas.

:::exemple
Supposons que l'échange RTS/CTS coûte 100 µs, et qu'une trame sur cinq soit perdue à cause d'une hidden station.

- Trame longue de 2000 µs : on perd en moyenne 2000 / 5 = 400 µs par envoi. Payer 100 µs est **rentable**.
- Trame courte de 100 µs : on perd en moyenne 100 / 5 = 20 µs. Payer 100 µs **coûte plus cher** que le problème.

Voilà pourquoi on réserve RTS/CTS aux longues trames.
:::

:::piege
« RTS/CTS supprime toutes les collisions. » Deux RTS peuvent encore se heurter. Mais ils sont très courts, donc on perd bien moins de temps qu'avec deux longues trames.
:::

## Ethernet partagé et Wi-Fi

```duel
titre: Deux réponses au même problème
# CSMA/CD
- Collision détectée, émission interrompue
- Pas d'ACK
- Backoff (recul) aléatoire après une collision
# CSMA/CA
- Collision évitée autant que possible, sinon déduite de l'absence d'ACK
- ACK si une seule station est visée
- Backoff aussi **avant** d'émettre, si le canal était occupé
```

## À retenir

- Le problème se joue au **récepteur**, alors que l'écoute se fait à l'**émetteur**.
- Le décompte se fige quand le canal est occupé, puis reprend où il en était.
- Le SIFS est plus court que le DIFS : l'ACK passe toujours en premier.
- La hidden station n'entend pas le RTS, mais elle entend le CTS et se tait.

## Questions types

? Ethernet partagé détecte les collisions pendant l'émission. Pourquoi le Wi-Fi ne peut-il pas faire pareil ?
! En radio, le signal que la station émet est bien plus fort que ceux qu'elle reçoit : il les couvre. De plus, la collision a lieu chez le récepteur. L'émetteur peut très bien ne rien entendre d'anormal, par exemple si l'autre station est hors de sa portée. Le Wi-Fi se fie donc à l'ACK : s'il manque, la trame est considérée comme perdue.

? A et C ne s'entendent pas, mais B les entend toutes les deux. Comment RTS/CTS évite-t-il que C gêne une trame de A vers B ?
! A envoie d'abord un RTS, que C n'entend pas. B répond par un CTS, et C l'entend puisqu'elle est à portée de B. Le CTS contient la durée de l'échange. C la note dans son NAV et reste silencieuse jusqu'à la fin, même si le canal lui paraît libre.

? Pourquoi le récepteur attend-il un SIFS, et non un DIFS, avant d'envoyer son ACK ?
! Le SIFS est plus court. Quand la trame se termine, les stations qui veulent émettre doivent attendre un DIFS entier. Le récepteur commence donc avant elles, et elles trouvent le canal occupé. L'ACK ne peut pas être doublé par une nouvelle trame.

? Une station a un décompte de 4 quand le canal redevient occupé. Que fait-elle, et pourquoi est-ce juste envers elle ?
! Elle fige son décompte à 4. Quand le canal est resté libre pendant un DIFS, elle reprend à 4 au lieu de tirer un nouveau nombre. Elle garde ainsi le bénéfice de l'attente déjà faite : plus elle attend, plus son tour approche.
