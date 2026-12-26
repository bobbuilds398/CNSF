# Le routage : principe et histoire

**Un protocole de routage fait deux choses : les routeurs échangent des messages pour décrire le réseau, puis chacun calcule par où envoyer les paquets.**

:::situation
Une entreprise a quatre sites : Paris, Lyon, Nantes et Nice. Chaque site a un routeur, et cinq liens les relient. Un paquet part de Paris pour Nice. Un lien direct existe, mais il est lent. Comment le routeur de Paris sait-il qu'il vaut mieux passer par Lyon ? Et que se passe-t-il si le lien vers Lyon est coupé cette nuit, quand personne ne surveille ?
:::

## Les mots à connaître

- **Routeur** : une machine reliée à plusieurs réseaux, qui fait passer les paquets de l'un à l'autre.
- **Coût** : un nombre attribué à un lien. Plus il est petit, plus le lien est intéressant.
- **Next hop** (prochain saut) : le routeur voisin à qui il faut remettre le paquet.
- **Table de routage** : la liste des destinations connues, avec le next hop de chacune.

## Le réseau est un graphe

Pour calculer, on simplifie le réseau en un **graphe** : des points reliés par des traits. Les routeurs sont les points, appelés sommets. Les liens sont les traits, appelés arêtes, et chacun porte son coût.

Le coût d'un chemin est la **somme** des coûts de ses liens. Deux routeurs sans lien direct ont entre eux un coût de lien infini : ce passage n'existe pas.

```reseau
titre: De Paris à Nice, trois chemins possibles
hauteur: 75
* p routeur 0 1 Paris
* l routeur 1 0 Lyon
* n routeur 1 2 Nantes
* t routeur 2 1 Nice
p - l : 3
l - t : 4
p - n : 2
n - t : 7
p - t : 10
étape p > t :: Le lien direct coûte **10**. C'est le chemin qui traverse le moins de routeurs.
étape p > n > t :: Par Nantes, le premier lien est le moins cher de tous, mais le total vaut 2 + 7 = **9**.
étape p > l > t :: Par Lyon, le total vaut 3 + 4 = **7**. C'est le chemin le moins cher : Paris le retient.
```

Paris n'a pas besoin de noter le chemin entier. Il retient une seule chose : « pour Nice, donne le paquet à **Lyon** ». Lyon a sa propre table et fera la suite.

Et si le lien entre Paris et Lyon est coupé cette nuit ? Les routeurs s'en aperçoivent, échangent de nouveaux messages et refont le calcul. Paris choisit alors Nantes, pour un coût de 9. Personne n'a eu besoin d'intervenir.

## Construire la table, puis s'en servir

Un routeur a deux fonctions, souvent confondues : le **routage** (*routing*) et le **forwarding** (acheminement).

```duel
titre: Deux fonctions dans la même machine
# Routage
- Construit la table
- Travaille quand le réseau change
# Forwarding
- Lit la table pour choisir la sortie
- Travaille à chaque paquet, en une fraction de microseconde
```

Le schéma suivant montre les deux à la suite. Remarque le sens : les annonces partent de la destination, et les paquets font le trajet inverse.

```echange
titre: L'annonce d'abord, le paquet ensuite
acteurs: Paris | Lyon | Nice
Nice > Lyon : 10.4.0.0/16 est chez moi :: **Routage.** Nice annonce à son voisin le réseau qu'il dessert.
Lyon = note : 4, par Nice :: Lyon ajoute le coût du lien et remplit sa table.
Lyon > Paris : 10.4.0.0/16, distance 4 :: Lyon prévient à son tour son voisin.
Paris = note : 3 + 4 = 7, par Lyon :: Paris ajoute le coût de son lien vers Lyon. Sa table est prête.
Paris > Lyon : paquet pour 10.4.0.9 :: **Forwarding.** Un paquet arrive. Paris lit sa table et le donne à Lyon.
Lyon > Nice : paquet pour 10.4.0.9 :: Lyon lit sa propre table et le donne à Nice.
```

## Trois familles de protocoles

Ces familles s'appellent **distance vector** (vecteur de distances), **link state** (état de liens) et **path vector** (vecteur de chemins). Elles se distinguent par ce que les routeurs s'échangent. Le schéma ci-dessus montre la première.

| Famille | On échange | Calcul |
| --- | --- | --- |
| Distance vector, comme RIP | Ses distances, avec ses voisins | Bellman-Ford |
| Link state, comme OSPF | Ses liens, avec tous | Dijkstra |
| Path vector, comme BGP | Le chemin entier, avec ses voisins | Selon la politique |

Bellman-Ford et Dijkstra sont deux méthodes de calcul du chemin le moins cher. La « politique » désigne les choix de l'opérateur, par exemple ses accords commerciaux.

## Comment on en est arrivé là

```chrono
titre: Du premier réseau à Internet
1969 : ARPANET démarre avec un protocole distance vector :: Les routeurs voisins échangent leurs tables plus d'une fois par seconde.
Puis : Dans les années 1970, le réseau grandit et la méthode s'essouffle :: Les pannes sont mal gérées, et les messages de routage prennent de plus en plus de capacité.
1979 : ARPANET passe au link state :: Chaque routeur garde la carte entière. Il faut environ trois fois plus de mémoire, un coût jugé acceptable car le réseau réagit bien mieux aux pannes.
Après : Le routage devient hiérarchique :: Internet est découpé en réseaux d'opérateurs, les AS. BGP relie ces AS entre eux.
```

## Passer à l'échelle

Garder la carte de tout Internet serait impossible : trop de mémoire, et un nouveau calcul à chaque panne lointaine. La solution est de **découper**. À l'intérieur d'un AS, on forme des **zones**. Des routeurs de bordure, appelés ABR, les relient.

```reseau
titre: Une zone se résume à ses bords
hauteur: 85
zone -0.4 -0.35 1.55 1.75 Zone 1
* a boite 0.15 0.35 10.1.0.0/24 / 10.1.1.0/24
* b boite 0.15 1.25 10.1.2.0/24 / 10.1.3.0/24
* r routeur 1.25 0.8 ABR
* x boite 2.6 0.8 Reste / du réseau
a - r
b - r
r - x
étape r > x : 10.1.0.0/22 :: **Vers l'extérieur**, l'ABR annonce un seul préfixe, qui couvre les quatre réseaux de la zone.
étape r > a :: **Vers l'intérieur**, une route par défaut, notée 0.0.0.0/0, suffit souvent : « pour tout le reste, passe par moi ».
```

:::exemple
La zone contient quatre réseaux de 256 adresses, de 10.1.0.0/24 à 10.1.3.0/24. Ensemble, ils forment 4 × 256 = 1024 adresses qui se suivent. Or un préfixe /22 laisse 32 − 22 = 10 bits libres, soit 2¹⁰ = **1024 adresses**. L'extérieur retient donc **une ligne au lieu de quatre**. Si un lien interne tombe, cette ligne ne change pas : les autres zones n'ont rien à modifier.
:::

Ce résumé n'est possible que si des adresses voisines se trouvent au même endroit du réseau.

:::piege
« Le chemin le plus court est celui qui traverse le moins de routeurs. » Seulement si tous les liens ont le même coût. Ici, le lien direct coûte 10, alors que le passage par Lyon coûte 7.
:::

## À retenir

- Un protocole de routage associe un **échange de messages** et un **calcul de chemins**.
- Le routeur cherche seulement le **next hop** vers chaque destination.
- Le routage construit la table. Le forwarding la lit pour chaque paquet.
- Un grand réseau est découpé en zones, résumées par leurs préfixes.

## Questions types

? Pourquoi ARPANET a-t-il abandonné le distance vector en 1979 ?
! Le réseau grandissait, ce qui aggravait deux problèmes. D'une part, les pannes étaient plus fréquentes, et les routeurs mettaient trop de temps à retrouver des routes correctes. D'autre part, les messages de routage prenaient trop de capacité. Le link state demandait environ trois fois plus de mémoire, mais il réagissait bien mieux aux pannes.

? Quelle différence y a-t-il entre un protocole de routage et une table de routage ?
! Le protocole est la méthode : les routeurs échangent des informations, puis calculent des chemins. La table est le résultat de ce calcul. Quand un paquet arrive, le routeur consulte seulement la table, sans refaire le calcul.

? Un routeur connaît le chemin le moins cher vers une destination située à six routeurs de lui. Pourquoi ne garde-t-il que le next hop dans sa table ?
! Parce qu'il ne peut agir que sur ce saut : il remet le paquet à un voisin, et son rôle s'arrête là. Le voisin consulte ensuite sa propre table, et ainsi de suite. Si toutes les tables sont cohérentes, le paquet suit bien le chemin le moins cher.

? Dans un très grand réseau, pourquoi découpe-t-on le routage en zones ?
! Sans découpage, chaque routeur devrait garder tous les liens et tout recalculer à chaque panne, même lointaine. Avec des zones, il ne connaît en détail que la sienne. Les autres se résument à quelques préfixes, donc les tables sont plus petites et une panne interne reste invisible au loin.
