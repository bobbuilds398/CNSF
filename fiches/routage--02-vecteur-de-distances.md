# Routage à vecteur de distances

**Chaque routeur annonce à ses voisins la distance qui le sépare de chaque destination. Personne ne connaît la carte complète.**

## La règle de Bellman-Ford

`Dx(d) = min, sur chaque voisin v, de ( coût(x, v) + Dv(d) )`

1. Au départ, un routeur ne connaît que lui-même, à distance 0.
2. Il reçoit les vecteurs de ses voisins et ajoute le coût du lien.
3. Il garde, pour chaque destination, le voisin le moins coûteux.
4. Si sa table change, il envoie son nouveau vecteur. Sinon, il se tait : c'est la **convergence**.

## Exemple

Trois routeurs, avec x–y = 2, y–z = 1 et x–z = 7.

| Étape | x vers y | x vers z | Raison |
| --- | --- | --- | --- |
| 1 | 2 via y | 7 via z | Seuls les liens directs sont connus |
| 2 | 2 via y | **3 via y** | y annonce z à 1, et 2 + 1 < 7 |

Le chemin direct n'est pas toujours le plus court.

## Bonnes et mauvaises nouvelles

- **Une bonne nouvelle se propage vite** : une distance qui baisse gagne un saut à chaque échange.
- **Une mauvaise nouvelle se propage lentement** : une distance qui augmente peut lancer un comptage à l'infini.

## RIP, l'exemple classique

- Métrique : le nombre de sauts. **16 = infini**, donc 15 sauts au plus.
- Annonces toutes les 30 secondes, sur UDP, port 520.
- Une route sans nouvelle depuis 180 secondes est déclarée expirée.

## À retenir

- Un routeur croit ses voisins sur parole. Il ne voit pas si le chemin annoncé repasse par lui.

## Questions types

? Un routeur x a deux voisins : y à 2, z à 5. y annonce d à 6, z annonce d à 1. Que choisit x ?
! x ajoute le coût pour joindre chaque voisin à la distance que ce voisin annonce. Par y : 2 + 6 = 8. Par z : 5 + 1 = 6. Il choisit donc z comme prochain saut, avec une distance de 6.

? Que contient un vecteur de distances ?
! La liste des destinations connues, avec la distance de chacune. Pas les chemins, ni la carte.

? Quand un routeur envoie-t-il un nouveau vecteur ?
! Quand sa table change, et aussi à intervalles réguliers dans un protocole comme RIP.
