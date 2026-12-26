# Partager un médium

**Quand plusieurs stations émettent sur un même canal, il faut des règles d'accès : c'est le rôle de la partie de la couche liaison nommée MAC. On peut donner à chacune sa part, ou laisser chacune tenter sa chance.**

:::situation
Quatre capteurs partagent un canal radio à 10 Mbit/s. Si deux capteurs parlent en même temps, leurs signaux se mélangent et le récepteur ne comprend rien : c'est une **collision**. Aucun chef ne les voit tous. Comment décider qui parle, sans gaspiller le canal ni oublier quelqu'un ?
:::

## Les mots à connaître

- **Station** : toute machine qui peut émettre sur le canal.
- **Collision** : deux émissions en même temps, qui se détruisent.
- **Contention** : la compétition entre stations pour prendre le canal.
- **Burst** (rafale) : beaucoup de données envoyées d'un coup. Un trafic en bursts alterne de longs silences et des envois de ce type. C'est le trafic d'une personne qui navigue sur le Web.

## Deux familles de solutions

```duel
titre: Répartir ou tenter sa chance
# Partage réglé
- Chacun a sa part ou son tour
- Aucune collision
- TDMA, FDMA, jeton
- Bon pour un trafic régulier et équilibré
# Contention
- On émet quand on en a besoin
- Des collisions, qu'il faut gérer
- ALOHA, CSMA
- Bon pour un trafic en bursts
```

Dans la première famille, TDMA partage le **temps** : chacun parle à son tour. FDMA partage les **fréquences** : tous parlent ensemble, chacun sur sa bande, comme des stations de radio. Le jeton donne la parole à celui qui le détient. ALOHA, CSMA et le jeton sont expliqués dans les fiches suivantes.

## TDMA : chacun son slot

Le temps est découpé en **slots** (tranches de temps) égaux et numérotés. Avec N stations, la station `i` émet dans le slot `t` si `t mod N = i`, c'est-à-dire si le reste de la division de `t` par N vaut `i`.

```temps
titre: Trois stations en TDMA, la station 1 n'a rien à dire
axe: 0..6 slots
Station 0 : 0-1 Trame! | 3-4 Trame! :: La station 0 parle dans les slots 0, 3, 6 et ainsi de suite, car le reste de leur division par 3 est 0.
Station 1 : 1-2 vide_ | 4-5 vide_ :: Les slots 1 et 4 lui appartiennent. Elle n'a rien à envoyer : ils sont **perdus**, même si une autre station attend.
Station 2 : 2-3 Trame! | 5-6 Trame! :: Elle parle dans les slots 2 et 5. Personne ne peut la gêner. Pour cela, toutes les horloges doivent être d'accord : il faut une **synchronisation** commune.
```

TDMA est donc **très bon** quand toutes les stations ont toujours des données, en quantités proches. Il est **mauvais** quand le trafic arrive en bursts. Sur notre canal à 10 Mbit/s, un capteur seul à parler reste limité à 10 / 4 = 2,5 Mbit/s, et les trois quarts du canal restent vides.

## Réserver avant de parler

Le protocole **bit-map** (à réservation) évite les slots vides. Une courte période d'annonce précède les données. Elle contient N slots de **1 bit**, un par station.

```champs
titre: Huit stations, trois veulent émettre
Chaque station a sa case : 0~ | 1~ | 2~ | 3~ | 4~ | 5~ | 6~ | 7~ :: La période d'annonce contient 8 slots de 1 bit. La case `j` appartient à la station `j`.
Annonce, 8 bits : 0 | 1! | 0 | 1! | 0 | 0 | 0 | 1! :: Les stations 1, 3 et 7 écrivent un 1 dans leur case. Tout le monde écoute, donc tout le monde connaît la liste.
Données : Trame de 1! | Trame de 3! | Trame de 7! :: Elles émettent dans l'ordre annoncé, sans se heurter. Puis une nouvelle annonce commence.
```

Il n'y a **pas de collision**, mais les N bits sont payés à chaque fois. Avec 100 stations et des trames de 100 bits, une station seule envoie 100 bits utiles pour 200 bits de canal : la moitié est perdue. Si les 100 stations émettent, il y a 100 × 100 = 10 000 bits utiles pour les mêmes 100 bits d'annonce. L'annonce ne coûte plus que 100 bits sur 10 100, soit environ 1 %.

## Mesurer : utilisation et équité

Deux nombres jugent un partage.

- L'**utilisation** est le débit utile total divisé par le débit maximal du canal. Elle dit si le canal est bien rempli.
- L'**équité** (fairness) de Jain, `F = (Σx)² / (N · Σx²)`, dit si les parts sont proches. Le signe Σ veut dire « somme », `x` est le débit de chaque station et N leur nombre. En haut, on additionne les débits, puis on met le total au carré. En bas, on met chaque débit au carré, puis on additionne. F vaut 1 si tous ont le même débit, et 1/N si une seule station prend tout.

:::exemple
Les quatre capteurs obtiennent 1, 2, 2 et 3 Mbit/s sur le canal à 10 Mbit/s.

- Utilisation : (1 + 2 + 2 + 3) / 10 = 8 / 10 = **0,8**.
- Somme des carrés : 1 + 4 + 4 + 9 = 18.
- Équité : 8² / (4 × 18) = 64 / 72 ≈ **0,89**.
:::

| Débits (Mbit/s) | Utilisation | Équité |
| --- | --- | --- |
| 1, 2, 2, 3 | 0,8 | 0,89 |
| 2, 2, 2, 2 | 0,8 | 1 |
| 10, 0, 0, 0 | 1 | 0,25 |

:::piege
« Le canal est rempli à 100 %, donc le protocole est excellent. » Regarde la dernière ligne : une seule station parle, et les trois autres n'ont rien. L'utilisation est parfaite et l'équité désastreuse. Les deux mesures s'opposent souvent, il faut donc toujours les lire **ensemble**.
:::

## Quelle famille choisir ?

:::analogie
Un tour de table donne la parole à chacun : c'est parfait si tout le monde a quelque chose à dire, mais lent si neuf personnes sur dix se taisent. Une conversation libre va plus vite quand peu de gens parlent, puis devient confuse quand tout le monde s'y met.
:::

Un trafic régulier et équilibré demande un partage réglé. Un trafic en bursts demande plutôt la contention, car le canal reste disponible pour ceux qui en ont besoin.

## À retenir

- Partage réglé (TDMA, FDMA, jeton) : pas de collision. Contention (ALOHA, CSMA) : des collisions à gérer.
- TDMA gaspille les slots des stations muettes et demande des horloges synchronisées.
- Le protocole bit-map coûte N bits d'annonce, même pour une seule trame.
- Utilisation et équité se lisent ensemble. L'équité de Jain va de 1/N à 1.

## Questions types

? Trois stations obtiennent 4, 4 et 1 Mbit/s sur un canal à 12 Mbit/s. Calcule l'utilisation et l'équité, puis commente.
! Le débit total vaut 4 + 4 + 1 = 9 Mbit/s, donc l'utilisation est 9 / 12 = 0,75. La somme des carrés vaut 16 + 16 + 1 = 33, donc l'équité est 9² / (3 × 33) = 81 / 99, soit environ 0,82. Le quart du canal est perdu, et la troisième station est nettement moins servie que les deux autres.

? Des ordinateurs de bureau consultent le Web de temps en temps. Pourquoi TDMA leur convient-il mal ?
! Leur trafic arrive en bursts : chacun se tait la plupart du temps. TDMA réserve pourtant un slot fixe à chaque station. Les slots des ordinateurs muets sont perdus, alors que celui qui charge une page doit attendre son tour et ne peut pas les utiliser.

? Avec le protocole bit-map, une seule station sur 50 veut émettre. Que paie-t-elle, et qu'y gagne-t-on ?
! Elle doit laisser passer toute l'annonce, soit 50 bits, avant d'envoyer sa trame. C'est un coût fixe, payé même quand le canal est presque vide. En échange, tout le monde sait qui va parler, et aucune collision n'est possible pendant l'envoi des données.

? Quatre stations partagent un canal et une seule obtient tout le débit x. Que vaut l'équité de Jain ?
! La somme des débits vaut x, et la somme des carrés vaut x². Donc F = x² / (4 × x²) = 1/4 = 0,25. C'est la plus petite valeur possible avec 4 stations : l'indice ne descend jamais sous 1/N.
