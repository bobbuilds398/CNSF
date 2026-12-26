<!-- avancé -->
# Virtual circuits (circuits virtuels) et MPLS

**On prépare le chemin d'abord. Ensuite, chaque routeur ne lit qu'un petit numéro, le label (étiquette), pour savoir où envoyer le paquet.**

:::situation
Un opérateur relie le siège d'une entreprise, à Paris, à son usine de Marseille. Deux trafics partent vers la même destination : les appels vocaux, qui exigent un délai court, et une sauvegarde de 500 Go, qui peut prendre son temps. L'opérateur a deux chemins : un rapide et un plus long. Avec un routage IP ordinaire, qui ne regarde que la destination, les deux trafics prendraient le même. Comment les séparer ?
:::

## Les mots à connaître

- **Virtual circuit** (circuit virtuel) : un chemin préparé d'avance, qui occupe une ligne dans la table de chaque routeur traversé. Un numéro désigne cette ligne.
- **Label** (étiquette) : le numéro que MPLS place devant l'en-tête IP. Il désigne la ligne à lire dans la table.
- **LER** : le routeur en bordure du réseau MPLS. Il classe les paquets et pose le label.
- **LSR** : le routeur à l'intérieur. Il relaie en lisant seulement le label.
- **FEC** : un ensemble de paquets traités de la même façon, par exemple « les appels vocaux vers Marseille ».
- **LSP** : le chemin suivi par une FEC à travers le réseau MPLS. Il ne va que dans un sens : il en faut un second pour le retour.

## L'idée de départ : le circuit

Le téléphone classique utilise le **circuit switching** (commutation de circuits) : on réserve un chemin avant de parler. Un virtual circuit reprend cette idée dans un réseau qui transporte des paquets. Dans les deux cas, un échange a trois phases.

```echange
titre: Établir, transférer, libérer
acteurs: Paris | Routeur A | Routeur B | Marseille
--- 1. Établir
Paris > Marseille : ouvrir un circuit :: La demande traverse tout le chemin. Au passage, A et B ajoutent chacun une ligne dans leur table.
Marseille > Paris : circuit prêt :: Paris a dû attendre un aller-retour complet avant d'envoyer la moindre donnée.
--- 2. Transférer
Paris > Marseille : données :: A et B relaient vite : ils lisent un numéro de circuit et suivent la ligne préparée. Tous les paquets prennent le **même chemin**.
--- 3. Libérer
Paris > Marseille : fermer :: A et B effacent leur ligne. La place redevient disponible.
```

Le circuit du téléphone est **physique**, avec une capacité fixe. Un **virtual circuit** n'est qu'une ligne de table. Il peut aussi réserver de la capacité, mais ce n'est pas obligatoire. Le numéro du virtual circuit peut porter le nom de VCID.

```duel
titre: Réserver un circuit, est-ce une bonne affaire ?
# Avantages
- La capacité réservée est connue
- L'opérateur choisit le chemin
- Le relais est très simple
# Inconvénients
- Il faut attendre l'établissement
- La capacité est perdue pendant les silences
- Une panne oblige à refaire les circuits
```

:::exemple
Un lien de 10 Mbit/s accueille des circuits qui réservent 1 Mbit/s chacun. Il en accepte donc **10**, pas un de plus.

Chaque utilisateur n'émet que 10 % du temps. En moyenne, le lien transporte 10 × 1 × 0,1 = **1 Mbit/s**. Les 9 autres sont réservés, mais vides : **90 %** de la capacité est perdue.
:::

## MPLS : des labels dans un réseau IP

MPLS reprend l'idée du chemin préparé. L'opérateur crée ici deux FEC, une par trafic.

```reseau
titre: Deux trafics, une destination, deux chemins
hauteur: 92
* p pc 0 0 Paris
* e routeur 1 0 LER E
* h routeur 2 0 LSR H
* s routeur 3 0 LER S
* m pc 4 0 Usine
* b routeur 1 1 LSR B
* c routeur 3 1 LSR C
p - e
e - h
h - s
e - b
b - c
c - s
s - m
étape p > e : IP :: Un paquet de voix arrive, sans label. Le LER d'entrée, E, l'examine **une seule fois**. Il reconnaît la FEC « voix » et lui associe le label 25.
étape e > h : 25 :: Le paquet part sur le chemin rapide, avec le label 25 devant l'en-tête IP. Ce chemin, de E à S par H, est le LSP de la voix.
étape h > s : 38 :: Le LSR H lit 25, sans regarder l'adresse IP. Sa table dit : sortie vers S, nouveau label 38. Il **échange** le label et relaie.
étape s > m : IP :: Le LER de sortie, S, retire le label. L'usine reçoit un paquet IP normal et ignore tout de MPLS. En pratique, l'avant-dernier routeur, ici H, retire souvent le label à sa place, pour lui éviter une lecture.
étape e > b : 26 :: La sauvegarde a la même destination, mais une autre FEC. E lui donne le label 26 et l'envoie vers B.
étape b > c > s :: Elle suit le chemin long. B et C échangent le label à leur tour, puis S le retire.
```

Voici le même paquet de voix, observé à trois endroits.

```champs
titre: Le label change, le paquet IP reste le même
Avant le réseau MPLS : En-tête IP {3} | Voix {3}
Entre E et H : 25! {1} | En-tête IP {3} | Voix {3}
Entre H et S : 38! {1} | En-tête IP {3} | Voix {3}
```

## Un label ne vaut qu'entre deux voisins

Voici un autre LSR, qui tient compte du port d'entrée. Attention, ici un port est une **prise** du routeur, où l'on branche un câble. Il n'a rien à voir avec les ports de TCP et d'UDP. Deux voisins lui envoient des paquets avec le même numéro.

| Entrée | Label | Sortie | Nouveau label |
| --- | --- | --- | --- |
| Port 1 | 25 | Port 3 | 48 |
| Port 2 | 25 | Port 3 | 49 |

```reseau
titre: Même label d'arrivée, deux circuits
hauteur: 90
* x routeur 0 0 Voisin X
* y routeur 0 1 Voisin Y
* l routeur 1.5 0.5 LSR
* z routeur 3 0.5 Voisin Z
x - l
y - l
l - z
étape x > l : 25 :: Le paquet de X entre par le port 1 avec le label 25. Le LSR lit la première ligne.
étape l > z : 48 :: Il repart par le port 3 avec le label 48.
étape y > l : 25 :: Le paquet de Y porte aussi 25, mais il entre par le port **2**. C'est donc la deuxième ligne.
étape l > z : 49 :: Il repart par le même port 3, avec le label 49. Z peut encore distinguer les deux circuits.
```

:::pourquoi
Avec des numéros uniques dans tout le réseau, chaque nouveau chemin demanderait une coordination générale, et les numéros seraient plus longs. Ici, deux voisins se mettent d'accord entre eux. Le même numéro peut resservir ailleurs.
:::

:::analogie
C'est comme un vestiaire. Le ticket n° 25 désigne ton manteau dans **ce** vestiaire. Dans un autre, le n° 25 désigne le manteau de quelqu'un d'autre, et cela ne gêne personne.
:::

:::piege
« MPLS remplace le routage. » Non : c'est une technique de **forwarding** (acheminement), qui sert à relayer les paquets. Pour choisir les chemins et remplir les tables de labels, il faut connaître le réseau, donc utiliser un protocole de routage, par lequel les routeurs s'échangent des informations sur les chemins. MPLS ne chiffre rien non plus.
:::

## À retenir

- Un circuit s'établit, s'utilise, puis se libère. Un virtual circuit est une ligne dans des tables.
- Le LER classe le paquet dans une FEC et pose le label. Les LSR ne lisent que le label et l'échangent.
- Un label n'a de sens qu'entre deux voisins.
- MPLS permet de répartir le trafic à sa guise, même vers une seule destination.

## Questions types

? Pourquoi ne pas ouvrir un circuit pour chaque échange entre deux machines d'Internet ?
! Les routeurs devraient garder une ligne par échange, et ils en voient passer un nombre immense. De plus, chaque petit message attendrait l'établissement du circuit, soit un aller-retour, avant de partir. L'attente serait souvent plus longue que le transfert.

? Un LSR suit la table donnée plus haut. Que devient un paquet reçu sur le port 2 avec le label 25 ?
! Le routeur cherche la ligne « port d'entrée 2, label 25 ». Elle indique la sortie : port 3, label 49. Il remplace donc 25 par 49 et envoie le paquet par le port 3. Il n'a pas lu l'adresse IP.

? Un opérateur veut séparer la voix et les sauvegardes, qui vont au même endroit. Comment MPLS l'y aide-t-il ?
! Il définit deux FEC, une par type de trafic. Le LER d'entrée classe chaque paquet et pose un label différent selon la FEC. Chaque label suit son propre chemin, alors que la destination IP est la même.

? Une fibre est coupée sur le trajet d'un circuit. Que se passe-t-il, et pourquoi est-ce plus gênant qu'avec des datagrammes, ces paquets qui voyagent chacun de leur côté, sans circuit ?
! Tous les circuits qui passaient par cette fibre sont rompus, car leur chemin est inscrit dans les tables. Il faut les établir de nouveau ailleurs, ou basculer sur un chemin préparé d'avance. Avec des datagrammes, rien n'est attaché à un échange : dès que les tables de routage sont à jour, les paquets suivants passent ailleurs.
