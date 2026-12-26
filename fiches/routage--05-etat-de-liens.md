# Link state (état de liens) et OSPF

**Chaque routeur décrit ses liens à tous les autres. Tous obtiennent la même carte, puis chacun calcule ses propres routes.**

:::situation
Cinq routeurs, de A à E, sont reliés par sept liens. A veut envoyer un paquet à B. Il existe un lien direct, qui coûte 5. En regardant une carte du réseau, tu verrais vite un détour moins cher. L'idée du **link state** (état de liens) est là : donner cette **carte complète** à chaque routeur.
:::

## Les mots à connaître

- **HELLO** : un petit message envoyé régulièrement aux voisins directs, pour vérifier qu'ils sont là.
- **LSA** : l'annonce dans laquelle un routeur décrit ses liens et leurs coûts.
- **Flooding** (inondation) : la méthode pour faire parvenir un LSA à tous les routeurs.
- **OSPF** : le protocole link state le plus cité, utilisé à l'intérieur du réseau d'un opérateur ou d'une entreprise.

```flux
titre: Les quatre temps du link state
Découvrir ses voisins :: Avec des messages HELLO, sur chaque lien.
Décrire ses liens :: Dans un LSA, envoyé à tout le réseau.
Assembler la carte :: Chacun réunit les LSA de tous. Dans une même zone, c'est-à-dire une partie du réseau, tout le monde a la même carte.
Calculer ses routes :: Chacun applique l'algorithme de Dijkstra, en partant de lui-même.
```

## Découvrir ses voisins

Un lien n'est utile que s'il marche dans les **deux sens**. HELLO contient donc la liste des voisins déjà entendus.

```echange
titre: A et B vérifient leur lien
acteurs: A | B
A > B : HELLO, entendus : personne :: B reçoit le message. Il sait que A existe, mais pas encore si A l'entend.
B > A : HELLO, entendus : A :: A voit son nom dans la liste : B l'entend. Et A vient d'entendre B. Pour A, le lien marche dans les deux sens.
A > B : HELLO, entendus : B :: B voit son nom à son tour. Le lien est **établi**, et chacun peut l'annoncer dans son LSA.
```

| | HELLO | LSA |
| --- | --- | --- |
| But | Vérifier que le voisin entend et est entendu | Décrire ses liens à tous |
| Portée | Le lien seulement, jamais relayé | Toute la zone, par flooding |
| Contenu | Les voisins entendus | Les liens établis, avec leurs coûts |

## Le flooding, sans tourner en rond

Quand un routeur reçoit un LSA **nouveau**, il le relaie à ses autres voisins. S'il le reçoit encore, il reconnaît une copie et l'ignore. Il relaie donc chaque LSA **une seule fois**.

```reseau
titre: Le LSA de A atteint tout le monde
hauteur: 100
* a rond 0 0 A
* b rond 1.2 0 B
* c rond 0 1 C
* d rond 1.2 1 D
* e rond 2.1 0.5 E
a - b
a - c
a - d
b - d
c - d
b - e
d - e
étape a > b :: A envoie son LSA à ses trois voisins : B, puis C et D de la même façon.
étape b > e :: B le voit pour la première fois. Il le relaie à E et à D, mais pas à A, qui le lui a donné.
étape d > e :: D le relaie aussi. E reçoit une **deuxième copie** : même origine, même numéro. Il l'ignore.
étape c > d :: C le relaie à D, qui l'a déjà. D l'ignore. Tout le monde a reçu le LSA de A.
```

Comment savoir si un LSA est nouveau ? Il porte un **numéro de séquence**, que son auteur augmente à chaque version. Entre deux LSA du même routeur, le plus grand numéro est le plus récent. Un LSA porte aussi un **âge**, qui finit par éliminer ceux d'un routeur disparu. Pour que les siens restent valables, un routeur OSPF les renouvelle au moins toutes les 30 minutes.

## Dijkstra à la main

La carte est complète. A cherche maintenant le chemin le moins cher vers chacun. **Figer** un routeur, c'est déclarer que sa distance est définitive. La règle : à chaque étape, on fige le routeur le plus proche parmi ceux qui ne le sont pas encore. Puis on regarde si passer par lui raccourcit d'autres chemins.

```reseau
titre: A calcule ses routes
hauteur: 110
* a rond 0 0 A
* b rond 1.2 0 B
* c rond 0 1 C
* d rond 1.2 1 D
* e rond 2.1 0.5 E
a - b : 5
a - c : 2
a - d : 1
b - d : 3
c - d : 4
b - e : 2
d - e : 4
étape a :: **On fige A, à 0.** Ses voisins sont à 5 pour B, 2 pour C et 1 pour D. E est encore inconnu.
étape a > d :: **On fige D, à 1**, car c'est le plus proche. Par D, B passe à 1 + 3 = 4, mieux que 5. E apparaît à 1 + 4 = 5. C reste à 2, car 1 + 4 = 5 est moins bon.
étape a > c :: **On fige C, à 2.** Son seul autre voisin est D, déjà figé. Rien ne change.
étape a > d > b :: **On fige B, à 4.** Par B, E serait à 4 + 2 = 6. C'est moins bon que 5 : rien ne change.
étape a > d > e :: **On fige E, à 5.** Tous les routeurs sont figés : le calcul est terminé.
```

:::exemple
Le même calcul, sous la forme à écrire sur une feuille. Entre parenthèses : le routeur d'où l'on arrive.

| Étape | Figé | Distances des autres |
| --- | --- | --- |
| 1 | A à 0 | B 5 (A), C 2 (A), D 1 (A), E ∞ |
| 2 | D à 1 | B **4 (D)**, C 2 (A), E **5 (D)** |
| 3 | C à 2 | B 4 (D), E 5 (D) |
| 4 | B à 4 | E 5 (D) |
| 5 | E à 5 | Terminé |

Pour trouver le next hop (prochain saut) vers B, on **remonte** le chemin : B vient de D, et D vient de A. A donne donc à **D** ses paquets pour B, pour un coût de 4.
:::

:::pourquoi
Pourquoi peut-on figer le plus proche sans risque ? Tout autre chemin vers lui passerait par un routeur au moins aussi éloigné, puis ajouterait un coût positif. Il ne pourrait pas être plus court.
:::

## Quand un lien tombe

Le lien A–D est coupé. A et D remarquent la coupure : souvent leur interface, la prise réseau, la signale tout de suite, sinon les HELLO cessent d'arriver. Chacun émet alors un nouveau LSA sans ce lien. Tous mettent leur carte à jour et recalculent. A trouve alors B à 5 en direct, et D à 2 + 4 = 6 par C.

Mais pendant un court instant, les cartes diffèrent.

```reseau
titre: Une boucle passagère entre A et C
hauteur: 95
* a rond 0 0 A
* c rond 1 1 C
* d rond 2 0 D
a x- d
a - c : 2
c - d : 4
étape a > c :: A a déjà recalculé. Pour joindre D, il envoie le paquet à C.
étape ! c > a :: C n'a pas encore reçu le nouveau LSA. Avec l'ancienne carte, il joint D par A, pour 2 + 1 = 3. Il **renvoie** le paquet à A.
étape c > d :: C reçoit le LSA et recalcule : D est à 4, en direct. La boucle a disparu.
```

:::piege
« Dijkstra ne donne que des chemins sans boucle, donc un réseau link state n'en a jamais. » C'est vrai pour **une** carte. Quand deux routeurs utilisent deux cartes différentes, une boucle brève est possible. Le TTL des paquets limite alors les dégâts.
:::

## À retenir

- HELLO reste sur le lien et sert à connaître ses voisins. Le LSA voyage partout et sert à dessiner la carte.
- Un LSA nouveau est relayé une seule fois. Son **numéro de séquence** permet de reconnaître les copies.
- Dijkstra fige à chaque étape le routeur le plus proche.
- Après une panne, des boucles sont possibles, mais **passagères**.

## Questions types

? Dans un protocole link state, les LSA sont relayés dans tout le réseau. Pourquoi les HELLO ne le sont-ils jamais ?
! HELLO sert à prouver qu'un routeur est un voisin direct, et que le lien marche dans les deux sens. S'il était relayé, un routeur recevrait le HELLO d'une machine lointaine et la prendrait pour une voisine. La carte contiendrait alors un lien qui n'existe pas.

? Les HELLO et les LSA d'un routeur contiennent-ils la même information ?
! Non. HELLO liste tous les voisins entendus, même si l'on ne sait pas encore s'ils entendent en retour. Un LSA n'annonce que des liens établis dans les deux sens, avec leurs coûts. Le premier sert à tester un lien, le second à décrire un lien déjà sûr.

? Un routeur reçoit trois fois le même LSA, par trois voisins différents. Que fait-il ?
! Il l'enregistre et le relaie à la première réception. Les deux copies suivantes ont la même origine et le même numéro de séquence : il les reconnaît et les ignore. Sans cette règle, les copies circuleraient sans fin dans les boucles du réseau.

? A est relié à B par un lien de coût 5, et à D par un lien de coût 1. D et B sont reliés par un lien de coût 3. Déroule Dijkstra depuis A : vers qui A envoie-t-il un paquet pour B ?
! On fige A, à 0 : B est à 5 et D à 1. On fige ensuite D, le plus proche. Par D, B est à 1 + 3 = 4, ce qui est mieux que 5. On fige enfin B, à 4. En remontant le chemin, B vient de D, et D vient de A. A envoie donc le paquet à D.
