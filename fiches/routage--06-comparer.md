# Comparer les familles de routage

**Un protocole distance vector (vecteur de distances) demande peu de mémoire, mais gère mal les pannes. Un protocole link state (état de liens) demande plus de mémoire, mais réagit vite.**

:::situation
Tu dois choisir le protocole d'un réseau de cinq routeurs. Le premier, distance vector, est simple et léger. Le second, link state, garde une carte entière dans chaque machine. Tant que tout marche, les deux donnent les **mêmes routes**. Puis le routeur E tombe en panne, et la différence devient visible.
:::

## Les mots à connaître

- **Convergence** : le retour à des tables stables et correctes, après un changement.
- **Count to infinity** (comptage à l'infini) : après une panne, des routeurs se renvoient une ancienne route et augmentent sa distance pas à pas.
- **Poison reverse** (retour empoisonné) : annoncer un coût infini au voisin qui a fourni la route, pour qu'il ne la reprenne pas.

## Deux façons de savoir

```duel
titre: Ce que A peut dire du réseau
# Distance vector
- « B est à 4, et je passe par D. »
- « D me l'a dit, je le crois. »
- Il ignore le reste du chemin
# Link state
- « Voici les sept liens et leurs coûts. »
- « J'ai calculé moi-même. »
- Il voit le chemin A, D, B en entier
```

:::analogie
Le distance vector ressemble à des panneaux routiers : « Lyon, 40 km, par là ». Tu suis la flèche sans voir la route. Le link state ressemble à une carte complète : elle prend plus de place, mais tu vois une route barrée et tu peux refaire ton trajet. L'analogie s'arrête là : un panneau ne se recopie pas sur le panneau voisin, alors qu'un routeur recopie parfois une erreur.
:::

| | Distance vector | Link state |
| --- | --- | --- |
| Je connais | Mes distances, et celles que mes voisins annoncent | Tout le graphe |
| Je parle à | Mes voisins | Tout le réseau |
| Algorithme | Bellman-Ford | Dijkstra |
| Calcul | Réparti entre les routeurs | Local et complet |
| Mémoire | Faible | Élevée |
| Bonne nouvelle | Rapide | Rapide |
| Panne | Lente, count to infinity possible | Rapide |
| Boucles | Parfois durables | Seulement passagères |

## Pourquoi la mémoire diffère

:::exemple
Voici le réseau de cinq routeurs et sept liens.

Avec un protocole distance vector comme RIP, A garde **une ligne par destination** : B, C, D et E, soit **4 lignes**.

Avec un protocole link state, A garde les liens décrits par **chaque** routeur. A en décrit 3, B en décrit 3, C en décrit 2, D en décrit 4 et E en décrit 2. Au total : 3 + 3 + 2 + 4 + 2 = **14 descriptions**, car chaque lien est décrit par ses deux bouts. Il garde en plus sa table de 4 lignes.
:::

{{fig:graphe}}

## Que se passe-t-il quand E tombe ?

Avec le **link state**, B et D remarquent que E ne répond plus. Chacun envoie un nouveau LSA. A et C les reçoivent directement ou après un seul relais, effacent E de leur carte et recalculent.

Avec le **distance vector**, même complété par le poison reverse, l'ancienne route vers E circule encore. Voici un morceau de ce qui se passe.

```reseau
titre: La route vers E, disparu, continue de circuler
hauteur: 100
* a rond 0 0 A
* b rond 1.2 0 B
* c rond 0 1 C
* d rond 1.2 1 D
* e boite~ 2.1 0.5 E
a - b : 5
a - c : 2
a - d : 1
b - d : 3
c - d : 4
b x- e
d x- e
étape b > d :: Avant la panne, B avait annoncé « E à 2 », par son lien direct. D perd son propre lien vers E et croit à ce détour : 3 + 2 = **5**.
étape d > a :: D annonce 5 à A, qui passait déjà par D. A calcule 1 + 5 = **6**.
étape a > c :: A annonce 6 à C, qui passait déjà par A. C calcule 2 + 6 = **8**.
étape c > d :: C annonce 8 à D. Entre-temps, B a lui aussi perdu son lien vers E. Il passe maintenant par A, à 5 + 6 = 11. Par B, D trouverait donc 3 + 11 = 14. Il préfère C : 4 + 8 = **12**. La fausse route a fait le tour A–C–D, et la distance de D est passée de 5 à 12.
```

Pour mesurer l'effet, on peut simuler des échanges où tous les routeurs parlent en même temps, à chaque tour. On fait varier la valeur choisie comme « infini », celle qui veut dire « inaccessible ».

```courbe
titre: Combien de tours pour oublier un routeur en panne ?
pas: 8
x: 16..64 valeur choisie comme infini
y: 0..30 tours d'échange
serie Panne de E : 16,7 24,10 32,13 40,16 48,20 56,24 64,27
serie Panne de D : 16,3 64,3
repere 24,10 10 tours :: Avec un infini à 24, il faut 10 tours pour que tous sachent que E a disparu. Avec 16, comme dans RIP, il en faut 7.
repere 64,27 27 tours :: Avec un infini à 64, il en faut 27. La durée dépend de l'infini : c'est la signature d'un **count to infinity**.
repere 40,3 toujours 3 tours :: Pour la panne de D, l'infini ne change rien. Il n'y a **pas** de count to infinity.
```

Pourquoi cette différence entre E et D ? La forme du réseau restant suffit à répondre.

## Reconnaître un risque de count to infinity

Avec le poison reverse, deux voisins ne peuvent plus se piéger l'un l'autre. Il faut une boucle d'au moins **trois** routeurs. La méthode tient en trois gestes.

```flux
titre: La méthode, sur un dessin
Effacer le routeur en panne :: Avec tous ses liens.
Chercher un cycle :: C'est un chemin qui revient à son départ sans reprendre un lien.
Conclure :: S'il reste un **cycle**, le count to infinity est possible. S'il ne reste qu'un **arbre**, donc aucun cycle, il est impossible.
```

```reseau
titre: Sans D, il reste une ligne, sans cycle
hauteur: 85
* a rond 0 0 A
* b rond 1.2 0 B
* c rond 0 1 C
* d boite~ 1.2 1 D
* e rond 2.1 0.5 E
a = b
a = c
b = e
a ~ d
b ~ d
c ~ d
d ~ e
```

Les liens grisés ont disparu avec D. Il reste C–A–B–E, sans cycle. Voici le résultat pour chaque panne.

| Panne de | Plus petits cycles qui restent | Count to infinity |
| --- | --- | --- |
| A | B–D–E | possible |
| B | A–C–D | possible |
| C | A–B–D et B–D–E | possible |
| D | aucun | **impossible** |
| E | A–B–D et A–C–D | possible |

On peut en trouver de plus grands en les combinant. Un seul cycle suffit pour conclure.

:::piege
« Avec le link state, il n'y a jamais de boucle. » Il peut y en avoir, tant que tous les routeurs n'ont pas la même carte. Elles sont **brèves** et disparaissent d'elles-mêmes.
:::

## Deux nuances utiles

**Le silence.** En théorie, des routeurs distance vector n'échangent plus rien quand le réseau est stable. En pratique, **RIP** annonce sa table toutes les 30 secondes.

**L'ordre.** Les annonces peuvent arriver dans n'importe quel ordre, sans horloge commune. Dans un réseau stable, les distances finales sont les mêmes. Seul le nombre d'étapes change.

## À retenir

- Bellman-Ford va avec le distance vector, Dijkstra avec le link state.
- Le link state coûte plus de mémoire, et réagit plus vite aux pannes.
- Le **split horizon** (horizon partagé), qui consiste à ne pas annoncer une route au voisin qui l'a fournie, ne supprime que les boucles à deux routeurs. Le poison reverse a la même limite.
- Pour juger du risque : efface le routeur en panne, puis cherche un **cycle**.

## Questions types

? Quel algorithme utilise un protocole link state, et sur quoi l'applique-t-il ?
! L'algorithme de Dijkstra. Chaque routeur l'applique à la carte complète du réseau, en partant de lui-même. Il obtient le chemin le moins cher vers chaque destination, et il n'en garde que le next hop (prochain saut) dans sa table.

? Un réseau compte cinq routeurs et sept liens : A–B, A–C, A–D, B–D, C–D, B–E et D–E. Il utilise un protocole distance vector avec poison reverse. La panne de E peut-elle provoquer un count to infinity ?
! Oui. On efface E et ses deux liens. A, B, C et D restent reliés par des cycles, par exemple A–B–D et A–C–D. Une ancienne route vers E peut donc y circuler : chacun l'annonce à un voisin autre que celui qui l'a fournie, et la distance augmente à chaque passage.

? Dans ce même réseau, pourquoi la panne de D ne présente-t-elle pas ce risque ?
! Sans D, il reste les liens A–B, A–C et B–E, qui forment la ligne C–A–B–E. Il n'y a aucun cycle. Une fausse route ne pourrait revenir en arrière qu'entre deux voisins, et c'est justement ce que le poison reverse empêche. Les routeurs apprennent donc vite que D a disparu.

? Pourquoi accepter la mémoire supplémentaire demandée par un protocole link state ?
! Parce que la carte complète permet de réagir correctement à une panne. Chaque routeur retire le lien tombé et recalcule seul, sans dépendre d'une distance peut-être périmée. Les boucles éventuelles ne durent que le temps du flooding (inondation), qui transmet les nouveaux LSA à tous.
