# Comparer les familles de routage

**Peu de mémoire et des pannes mal gérées, ou plus de mémoire et une réaction rapide.**

| | Vecteur de distances | État de liens |
| --- | --- | --- |
| Je connais | Mes distances, et celles annoncées par mes voisins | Tout le graphe |
| Je parle à | Mes voisins | Tout le réseau |
| Calcul | Réparti entre routeurs | Local, complet |
| Mémoire | Faible | Élevée |
| Bonne nouvelle | Rapide | Rapide |
| Panne | Lente, comptage à l'infini possible | Rapide |
| Boucles | Parfois durables | Seulement passagères |

## Pièges fréquents

- Bellman-Ford va avec le vecteur de distances, Dijkstra avec l'état de liens.
- L'état de liens peut aussi créer des boucles, mais brèves.
- Dans un vecteur de distances théorique, un réseau stable n'échange plus rien. **RIP**, lui, annonce sa table toutes les 30 secondes.
- L'horizon partagé (ne pas annoncer une route au voisin qui l'a fournie) ne supprime que les boucles à deux routeurs.
- L'ordre d'arrivée des annonces ne change pas le résultat final.

## Reconnaître un risque de comptage à l'infini

Avec le retour empoisonné (annoncer un coût infini au voisin qui a fourni la route), on retire le routeur en panne du dessin :

- Il reste un **cycle** : le comptage est possible.
- Il ne reste qu'un **arbre** : le comptage est impossible.

{{fig:graphe}}

Ici, si D tombe, il reste C–A–B–E, sans cycle. Si A tombe, il reste le cycle B–D–E.

## Questions types

? Quel algorithme utilise un protocole à état de liens ?
! Dijkstra, appliqué par chaque routeur à la carte complète.

? Sur ce réseau, la panne de E peut-elle provoquer un comptage à l'infini ?
! Oui. Les cycles A–B–D et A–C–D subsistent.
