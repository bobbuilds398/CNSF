# Distance vector (vecteur de distances)

**Chaque routeur annonce à ses voisins la distance qui le sépare de chaque destination. Personne ne connaît la carte complète.**

:::situation
Trois routeurs, x, y et z, viennent d'être allumés. Le lien entre x et z existe, mais il coûte 7. Un détour par y coûterait moins cher, et x ne le sait pas : il ne voit que ses propres liens. Aucun d'eux n'a de plan du réseau. Comment x peut-il découvrir le bon chemin en parlant seulement à ses voisins ?
:::

## Les mots à connaître

- **Distance vector** (vecteur de distances) : la liste des destinations qu'un routeur connaît, avec sa distance jusqu'à chacune.
- **Distance** : le coût total du meilleur chemin connu.
- **Next hop** (prochain saut) : le voisin à qui remettre les paquets pour une destination.
- **Convergence** : le moment où plus aucune table ne change, car tous les routeurs ont trouvé leurs meilleurs chemins.

Voici tout ce qu'un voisin reçoit. Il n'y a ni chemin, ni carte.

```champs
titre: Le distance vector que x envoie une fois le réseau stable
Destination : x (soi) | y | z
Distance depuis x : 0 | 2 | 3
```

## La règle de Bellman-Ford

Quand un voisin dit « je suis à 4 de d », et que le lien vers ce voisin coûte 3, tu peux joindre d pour 3 + 4 = 7. Le routeur fait ce calcul pour chaque voisin, puis garde le plus petit total. C'est la règle de Bellman-Ford :

`Dx(d) = min ( coût(x, v) + Dv(d) )`

Ici, `Dx(d)` est la distance de x à la destination d. Le minimum se prend sur tous les voisins v de x. Le voisin gagnant devient le next hop.

```flux
titre: Ce que fait chaque routeur, sans fin
Partir de soi :: Au départ, un routeur ne connaît que lui-même, à distance 0.
Écouter :: Il reçoit les distance vectors de ses voisins.
Calculer :: Il ajoute le coût du lien, puis garde le voisin le moins cher pour chaque destination.
Annoncer si besoin :: Si sa table a changé, il envoie son nouveau distance vector. Sinon, il se tait.
```

## Trois routeurs, pas à pas

```reseau
titre: Le réseau de départ
hauteur: 75
* x rond 0 1 x
* y rond 1 0 y
* z rond 2 1 z
x - y : 2
y - z : 1
x - z : 7
```

Un premier échange a déjà eu lieu : chacun a découvert ses voisins directs. Regarde comment x et z découvrent ensuite le détour.

```echange
titre: x et z apprennent le détour par y
acteurs: x | y | z
x = y à 2, z à 7 :: x ne connaît que ses deux liens directs.
y > x : je suis à 1 de z :: y annonce son distance vector. Seule la ligne sur z est montrée ici.
x = z à 2 + 1 = 3, par y :: Par y, le total vaut 3. C'est moins que 7 : x **change** de next hop.
y > z : je suis à 2 de x :: y envoie aussi son distance vector à z.
z = x à 1 + 2 = 3, par y :: Même calcul de l'autre côté : 3 vaut mieux que 7.
x > y : je suis à 3 de z :: La table de x a changé, donc x l'annonce à ses voisins.
y = z reste à 1 :: Par x, y trouverait 2 + 3 = 5. Son lien direct coûte 1 : il ne change rien et se tait. Le réseau a **convergé**.
```

L'ordre d'arrivée des annonces peut changer le nombre d'étapes, mais pas les distances finales.

## Cinq routeurs, tour par tour

```reseau
titre: Le réseau de l'exemple
hauteur: 100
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
```

:::exemple
Dans le réseau dessiné ci-dessus, imagine que tous les routeurs s'échangent leurs distance vectors en même temps, à chaque tour. Voici la table de A. « 4 (D) » veut dire : distance 4, next hop D.

| Tour | B | C | E |
| --- | --- | --- | --- |
| 0 | ∞ | ∞ | ∞ |
| 1 | 5 (B) | 2 (C) | ∞ |
| 2 | **4 (D)** | 2 (C) | **5 (D)** |
| 3 | 4 (D) | 2 (C) | 5 (D) |

D n'est pas dans le tableau : A le joint en direct, à 1, dès le tour 1.

**Au tour 2, pour B** : le lien direct coûte 5. Le voisin D dit qu'il est à 3 de B, donc 1 + 3 = 4. A choisit D.

**Au tour 2, pour E** : le voisin B dit qu'il est à 2 de E, donc 5 + 2 = 7. Le voisin D dit qu'il en est à 4, donc 1 + 4 = 5. A choisit D.

**Au tour 3**, A ne change plus, mais C profite de la baisse : il joint B par A pour 2 + 4 = 6, au lieu de 7. Au tour 4, plus personne ne change.
:::

## Bonnes et mauvaises nouvelles

**Une bonne nouvelle se propage vite.** Si une distance baisse, les voisins l'apprennent au premier échange, leurs voisins au deuxième, et ainsi de suite. Elle gagne un saut à chaque échange.

**Une mauvaise nouvelle se propage lentement.** Si une distance augmente, un routeur peut se rabattre sur l'ancienne annonce d'un voisin, devenue fausse. Les distances montent alors petit à petit : c'est le **count to infinity** (comptage à l'infini).

Que garde un routeur en mémoire ? Dans l'algorithme théorique, il garde sa table et le dernier distance vector reçu de chaque voisin. RIP s'en passe : il ne garde que la meilleure route, et attend l'annonce suivante.

:::pourquoi
Un routeur croit ses voisins **sur parole**. Quand y annonce « je suis à 3 de d », il ne dit pas par où il passe. Le chemin annoncé repasse peut-être par toi, et tu n'as aucun moyen de le voir.
:::

## RIP, l'exemple classique

RIP compte les **sauts** : chaque lien coûte 1, quel que soit son débit. La valeur **16 veut dire « infini »**, donc le plus long chemin utilisable compte 15 sauts. Chaque routeur annonce sa table toutes les 30 secondes, avec un léger décalage aléatoire, sur UDP, port 520.

```temps
titre: Une route RIP dont on n'a plus de nouvelle
axe: 0..330 secondes depuis la dernière annonce
Route : 0-180 encore utilisée | 180-300 à 16 x
```

Au bout de 180 secondes, soit six annonces manquées, la route est déclarée expirée. Le routeur l'annonce encore à 16 pendant 120 secondes, pour prévenir ses voisins, puis il la supprime.

:::piege
« Le voisin le plus proche est le meilleur next hop. » Non : il faut ajouter **deux** nombres, le coût du lien et la distance annoncée. Un voisin proche peut être très loin de la destination.
:::

## À retenir

- Pour chaque destination, la table contient une **distance** et un **next hop**, jamais le chemin.
- Le calcul est toujours : coût du lien + distance annoncée, puis le minimum.
- Les baisses se propagent vite, les hausses peuvent lancer un count to infinity.
- Dans RIP, 16 signifie « inaccessible », et les annonces partent toutes les 30 secondes.

## Questions types

? Un routeur x a deux voisins : y, joint par un lien de coût 2, et z, joint par un lien de coût 5. Pour la destination d, y annonce une distance de 6 et z une distance de 1. Que choisit x ?
! Il choisit z, avec une distance de 6. Pour chaque voisin, x ajoute le coût du lien à la distance annoncée. Par y, il trouve 2 + 6 = 8. Par z, il trouve 5 + 1 = 6. Le lien vers z est plus cher, mais le chemin total est meilleur.

? Que contient un distance vector, et que ne contient-il pas ?
! Il contient la liste des destinations connues, avec la distance de chacune. Il ne contient ni le chemin suivi, ni la description des liens. C'est pour cela qu'un routeur ne peut pas vérifier si le chemin d'un voisin repasse par lui.

? Dans un protocole distance vector, quand un routeur envoie-t-il une nouvelle annonce ?
! Quand sa table change, car ses voisins peuvent alors trouver un meilleur chemin ou doivent apprendre une perte. En théorie, un réseau stable devient donc silencieux. Un protocole réel comme RIP envoie aussi sa table à intervalles réguliers, ce qui permet de remarquer la disparition d'un voisin.

? Un réseau utilise RIP. Une destination se trouve à 16 sauts d'un routeur. Peut-il la joindre ?
! Non. Dans RIP, la valeur 16 signifie « inaccessible ». Le routeur considère donc que la destination n'existe pas, même si les liens fonctionnent. Cette limite sert à arrêter vite un count to infinity, mais elle réserve RIP aux réseaux de taille modeste.
