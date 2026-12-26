# Pure ALOHA et slotted ALOHA

**ALOHA est le premier protocole de contention : on émet quand on a une trame, et on la réémet après un délai aléatoire si elle est perdue. Cette version simple s'appelle pure ALOHA (ALOHA pur). Aligner les départs sur des slots (tranches de temps) donne slotted ALOHA (ALOHA discrétisé), et double le débit maximal.**

:::situation
Nous sommes à Hawaï, au début des années 1970. Des terminaux dispersés sur plusieurs îles veulent utiliser l'ordinateur de l'université. Tirer un câble sous la mer coûte trop cher. L'équipe de Norman Abramson choisit donc la radio, avec un canal à 9600 bit/s **partagé par tous**. Personne n'écoute avant d'émettre. Quelle part du canal servira vraiment ?
:::

## Les mots à connaître

- **Terminal** : un écran et un clavier reliés à un ordinateur distant.
- **Acquittement** : la réponse qui confirme qu'une trame est bien arrivée.
- **Slot** : une tranche de temps de durée fixe. Avec des slots, on n'émet qu'au début de l'un d'eux.

## Une règle presque trop simple

```flux
titre: Ce que fait une station ALOHA
Émettre :: Dès qu'une trame est prête, sans écouter le canal.
Attendre l'acquittement :: S'il arrive, la trame est passée.
Sinon, attendre un délai aléatoire :: Un délai fixe serait une erreur : les deux stations qui se sont heurtées repartiraient ensemble.
Émettre de nouveau :: Et recommencer jusqu'au succès.
```

L'idée clé n'est pas la radio, mais le **broadcast** (diffusion) : tous partagent un seul canal, donc deux émissions en même temps se gênent. Ethernet, inventé ensuite, reprend cette idée sur un câble.

```chrono
titre: ALOHA en deux dates
Juin 1971 : mise en service :: Un réseau radio UHF au sol, à 9600 bit/s.
Déc. 1972 : liaison par satellite vers l'ARPANET :: Le satellite arrive donc après coup. ALOHA n'est pas né avec lui.
```

## Combien de temps une trame est-elle en danger ?

Prenons la durée d'une trame comme unité de temps. La **période de vulnérabilité** est l'intervalle pendant lequel le départ d'une autre trame provoque une collision.

```temps
titre: Pure ALOHA : la trame de Tom part à l'instant 1
axe: 0..3 durées de trame
zone 0-2 départs dangereux
Tom : 1-2 Trame de Tom! :: La trame de Tom occupe le canal de 1 à 2.
Ana : 0.3-1.3 Partie avant x :: Ana est partie **avant** Tom, à 0,3. Sa trame n'est pas finie quand Tom commence : la fin de l'une heurte le début de l'autre.
Léo : 1.7-2.7 Partie après x :: Léo part **après** Tom, à 1,7. Il heurte la fin de sa trame. Tout départ entre 0 et 2 est donc dangereux : la période dure **deux** durées de trame.
```

En slotted ALOHA, le temps est découpé en slots d'une durée de trame. On n'émet qu'**au début** d'un slot.

```temps
titre: Slotted ALOHA : on se heurte en entier, ou pas du tout
axe: 0..3 slots
Tom : 1-2 Trame x :: La trame de Tom occupe exactement le slot 1.
Ana : 0-1 Trame! :: Ana émet dans le slot 0. Elle a fini quand Tom commence : aucun danger.
Léo : 1-2 Trame x | 2-3 vide_ :: Léo a choisi le même slot que Tom. Les deux trames sont perdues, mais **un seul** slot est gaspillé. La période de vulnérabilité tombe à **une** durée de trame.
```

## Du danger au débit

Deux grandeurs suffisent.

- `G` est la **charge** : le nombre moyen de trames émises par durée de trame, réémissions comprises.
- `S` est le **débit utile** : le nombre moyen de trames réussies par durée de trame.

Une trame réussit si personne d'autre ne démarre pendant sa période de vulnérabilité. Donc `S = G × P(aucun autre départ)`.

Reste à trouver cette probabilité. Notons `m` le nombre moyen de départs attendus pendant la période de vulnérabilité.

:::exemple
Supposons qu'on attende un seul départ en moyenne : m = 1. Coupons la période en 100 petits instants. Chacun a 1 chance sur 100 de contenir un départ, donc 99 chances sur 100 d'être calme.

Pour réussir, il faut que les 100 instants soient **tous** calmes : 0,99 × 0,99 × …, cent fois, soit 0,99^100 ≈ **0,37**.
:::

Avec des instants de plus en plus courts, ce résultat se rapproche d'une valeur exacte, qui s'écrit `e^(−m)`. La lettre `e` désigne un nombre fixe, environ 2,718, `e^(−1)` veut dire 1 divisé par `e`, et `e^(−2)` veut dire 1 divisé deux fois par `e`. Ta calculatrice a une touche pour cela.

| Départs attendus, m | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Chance de n'en voir aucun, `e^(−m)` | 1 | 0,37 | 0,14 |

C'est logique : plus on attend de départs, moins on a de chances d'être seul. Cette règle, nommée loi de Poisson, suppose que les départs arrivent au hasard, sans lien entre eux.

Il ne reste qu'à remplacer `m`. Il part en moyenne `G` trames par durée de trame. Donc `m` vaut `2G` si le danger dure deux durées de trame, et `G` s'il en dure une seule.

| | Pure ALOHA | Slotted ALOHA |
| --- | --- | --- |
| Départ | N'importe quand | Début d'un slot |
| Vulnérabilité | 2 trames | 1 trame |
| Débit S | `G·e^(−2G)` | `G·e^(−G)` |
| Maximum | 1/(2e) ≈ 18,4 % | 1/e ≈ 36,8 % |
| Atteint pour | G = 0,5 | G = 1 |

Vérifions pour G = 1 en slotted ALOHA : S = 1 × `e^(−1)`, soit environ 0,37.

```courbe
titre: Le débit utile monte, puis s'effondre
x: 0..3 charge G
y: 0..0.4 débit utile S
serie Pure : 0,0 0.1,0.0819 0.2,0.1341 0.3,0.1646 0.4,0.1797 0.5,0.1839 0.6,0.1807 0.7,0.1726 0.8,0.1615 0.9,0.1488 1,0.1353 1.2,0.1089 1.4,0.0851 1.6,0.0652 1.8,0.0492 2,0.0366 2.3,0.0231 2.6,0.0143 3,0.0074
serie Slotted : 0,0 0.1,0.0905 0.2,0.1637 0.3,0.2222 0.4,0.2681 0.5,0.3033 0.6,0.3293 0.7,0.3476 0.8,0.3595 0.9,0.3659 1,0.3679 1.1,0.3662 1.2,0.3614 1.4,0.3452 1.6,0.3230 1.8,0.2975 2,0.2707 2.3,0.2306 2.6,0.1931 3,0.1494
repere 0.5,0.1839 A :: Point A, 18,4 % : pure ALOHA atteint son maximum pour G = 0,5, soit une trame émise toutes les deux durées de trame.
repere 1,0.3679 B :: Point B, 36,8 % : slotted ALOHA fait deux fois mieux, pour G = 1. En moyenne, une trame part dans chaque slot.
repere 2,0.0366 C :: Point C, 3,7 % : pour G = 2, pure ALOHA ne laisse presque plus rien passer. Chaque trame ajoutée en détruit d'autres.
```

:::exemple
Sur le canal hawaïen à 9600 bit/s, pure ALOHA transporte au maximum 0,184 × 9600, soit environ **1770 bit/s** de trames réussies. Avec des slots, on monterait à 0,368 × 9600, soit environ **3530 bit/s**.
:::

:::piege
« Le débit baisse, envoyons davantage. » Au-delà du maximum, la courbe **redescend** : elle ne forme pas de plateau. Réémettre plus vite aggrave la situation. C'est pourquoi il faut un mécanisme de **backoff** (recul), qui ralentit après un échec.
:::

## Avec N stations toujours actives

Supposons que N stations émettent chacune avec une probabilité `p` à chaque slot. Appelons U l'**utilisation**, la part des slots réussis. C'est la même idée que S.

Une station donnée réussit si elle émet (`p`) et si chacune des N − 1 autres se tait (`1 − p` pour chacune), soit `p·(1−p)^(N−1)`. Chacune des N stations peut réussir, donc on multiplie par N : `U = N·p·(1−p)^(N−1)`. Le maximum est atteint pour **p = 1/N**.

| 10 stations | Utilisation | Ce qui se passe |
| --- | --- | --- |
| p = 0,01 | 9,1 % | Trop prudentes : surtout du vide |
| p = 0,1 | 38,7 % | Le meilleur réglage |
| p = 0,5 | 1,0 % | Trop pressées : surtout des collisions |

Le résultat de 38,7 % dépasse un peu les 36,8 % vus plus haut. Ce n'est pas une erreur : 36,8 % vaut pour un très grand nombre de stations. Avec peu de stations, on fait un peu mieux.

Avec beaucoup de stations, même le meilleur réglage laisse près des deux tiers des slots sans succès.

```champs
titre: Les slots de slotted ALOHA, au point optimal
Réussis / 37 %! {37} | Vides / 37 %_ {37} | Collisions / 26 % x {26}
```

Au point optimal, G = 1. Un slot est vide avec la probabilité `e^(−1)`, soit 37 %, et réussi avec 1 × `e^(−1)`, soit aussi 37 %. Le reste, 26 %, est en collision.

On ne peut pas supprimer les slots vides sans créer plus de collisions : c'est un équilibre.

## À retenir

- ALOHA émet sans écouter, et réémet après un délai **aléatoire**.
- La période de vulnérabilité dure deux trames en pure ALOHA, une seule en slotted ALOHA.
- Débit maximal : 18,4 % pour G = 0,5, contre 36,8 % pour G = 1.
- Au-delà du maximum, plus de charge donne **moins** de débit.
- Avec N stations actives, la meilleure probabilité est 1/N.

## Questions types

? Le débit de pure ALOHA vaut S = G·e^(−2G). Montre que son maximum est proche de 18,4 %, et qu'il est atteint pour G = 0,5.
! Essayons trois charges. Pour G = 0,25, S = 0,25 × e^(−0,5), soit environ 0,152. Pour G = 0,5, S = 0,5 × e^(−1), soit environ 0,184. Pour G = 1, S = 1 × e^(−2), soit environ 0,135. Le débit monte puis redescend, avec un sommet autour de 0,5. Si tu connais les dérivées, tu peux le démontrer : celle de S vaut e^(−2G)·(1 − 2G). Elle est positive avant G = 1/2, nulle à cet endroit, négative après. Le maximum exact est donc 1/(2e).

? En pure ALOHA, toutes les trames ont la même durée. Pourquoi la période de vulnérabilité dure-t-elle deux trames et pas une ?
! Prenons une trame émise à l'instant t. Une trame partie juste avant, après t − 1, n'est pas encore finie et gêne son début. Une trame partie avant t + 1 gêne sa fin. Les départs dangereux vont donc de t − 1 à t + 1, soit deux durées de trame.

? Dix stations toujours actives utilisent slotted ALOHA. Quelle probabilité choisir, et quelle utilisation obtient-on ?
! Il faut p = 1/10, soit 1/N : en moyenne, une seule station émet par slot. Une station donnée réussit si elle émet et si les 9 autres se taisent, avec une probabilité 1/10 × (9/10)^9. On multiplie par 10, car chacune peut réussir : U = (9/10)^9, soit environ 0,387 ou 38,7 % des slots.

? Un réseau pure ALOHA fonctionne à G = 1, et la charge augmente encore. Que devient le débit utile, et pourquoi ?
! Il baisse. Le maximum était atteint à G = 0,5, donc on est déjà sur la partie descendante de la courbe. Les trames supplémentaires provoquent plus de collisions qu'elles n'apportent de succès, et chaque collision crée des réémissions qui chargent encore le canal.
