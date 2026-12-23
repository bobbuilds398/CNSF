# Le routage : principe et histoire

**Un protocole de routage = un échange de messages + un calcul de chemins.**

## Le réseau vu comme un graphe

- Routeurs = sommets. Liens = arêtes, avec un **coût**.
- Les coûts s'additionnent. Un lien absent a un coût infini.
- Chaque routeur cherche une seule chose : le **prochain saut** vers chaque destination.

## Les trois familles

| Famille | On échange | Calcul | Exemple |
| --- | --- | --- | --- |
| Vecteur de distances | Ses distances, avec ses voisins | Bellman-Ford | RIP |
| État de liens | Ses liens, avec tous | Dijkstra | OSPF |
| Vecteur de chemins | Le chemin entier, avec ses voisins | Selon la politique | BGP |

## Les étapes

1. **1969** : ARPANET démarre, déjà avec un vecteur de distances. Les routeurs voisins échangent leurs tables plusieurs fois par seconde.
2. **Années 1970** : le réseau grandit. Les pannes sont mal gérées et les messages de routage deviennent de plus en plus lourds.
3. **1979** : état de liens. Il demande environ trois fois plus de mémoire, un coût jugé acceptable.
4. **Ensuite** : routage hiérarchique, avec BGP entre les AS.

## Passer à l'échelle

- Dans un AS : des **zones**, reliées par des routeurs de bordure (ABR).
- Vers l'extérieur, une zone se résume à ses préfixes. Vers l'intérieur, une route par défaut suffit souvent.

## Questions types

? Pourquoi ARPANET a-t-il abandonné le vecteur de distances ?
! Le réseau grandissait. Les pannes étaient plus fréquentes, la convergence trop lente et les messages de routage trop lourds.

? Quelle différence entre un protocole de routage et la table de routage ?
! Le protocole échange des informations et calcule. La table est le résultat, utilisé pour relayer les paquets.
