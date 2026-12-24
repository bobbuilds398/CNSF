# Écrire un schéma dans une fiche

Un schéma est un bloc de code dont le type est le nom du schéma. Chaque bloc commence par `titre:`, qui sert de légende.

- Dans un libellé, ` / ` va à la ligne.
- ` :: texte` à la fin d'une ligne ajoute une explication. Dès qu'une ligne en a une, le schéma se lit **étape par étape** : la ligne en cours ressort et son explication s'affiche dessous. Expliquer alors toutes les lignes.
- Un texte trop large provoque une erreur : le raccourcir, ou le couper avec ` / `.
- Les sigles sont développés dans les légendes et les explications, pas dans le dessin.

## echange : messages entre machines, dans le temps

```echange
titre: Ouverture d'une connexion
acteurs: Client | Serveur
Client > Serveur : SYN, n° 1000 :: Explication.
Serveur x> Client : SYN, ACK 1001 :: Message perdu.
Client = attend 1 s :: Encadré sur la ligne de vie d'une machine.
--- séparateur facultatif
Client ~> Serveur : message secondaire :: En pointillés gris.
Client !> Serveur : message malveillant :: En rouge.
```

De 2 à 5 acteurs. `pente: 14` incline les flèches pour montrer le délai de propagation.

## reseau : machines, routeurs, états

```reseau
titre: Un paquet traverse deux routeurs
hauteur: 80
* a pc 0 0 A
* r routeur 1 0 R1
* b serveur 2 0 B
zone -0.4 -0.4 0.5 0.7 Réseau local
a - r : 5
r > b
étape a > r > b : paquet :: Le chemin suivi ressort.
étape ! r : panne :: Un seul nœud : il est encadré. Le « ! » met en rouge.
```

`* identifiant type colonne ligne libellé`. Types : `rond` (libellé dans le rond, 3 lettres au plus), `boite`, `boite!` (mise en avant), `boite~` (grisée), `etat`, `nuage`, `pc`, `serveur`, `routeur`, `commutateur`, `parefeu`, `attaquant`, `antenne`. Colonnes et lignes acceptent les décimales. Liens : `-` simple, `=` épais, `>` flèche, `~` ou `~>` pointillé, `!>` rouge, `x-` coupé. Un lien et sa réciproque (`a > b` et `b > a`) s'écartent tout seuls.

## champs : trames, en-têtes, fenêtres

```champs
titre: L'en-tête s'ajoute devant
Transport : TCP! {1} | Message {3} :: Explication.
Réseau : IP! {1} | TCP~ {1} | Message {3} :: Explication.
```

`{n}` : largeur relative. Suffixe du texte : `!` mis en avant, `~` grisé, `_` vide, ` x` (avec une espace) en erreur.

## temps : qui émet, et quand

```temps
titre: Deux trames se heurtent
axe: 0..10 ms
zone 2-4 collision
A : 0-4 Trame A x | 6-10 Trame A
B : 2-6 Trame B x
```

## courbe

```courbe
titre: Fenêtre de congestion
x: 0..12 RTT
y: 0..20 segments
serie Reno : 1 2 4 8 9 10
serie Tahoe : 0,1 1,2 2,4
seuil 16 seuil
repere 3,8 perte :: Explication facultative.
```

`pas: 8` (facultatif) fixe l'écart entre deux graduations horizontales. Un `repere` posé sur un point d'une courbe en prend la couleur : écrire les `serie` avant.

## arbre

```arbre
titre: L'arbre des noms
. racine
  fr !
    exemple
  com
```

## En HTML, pour les textes plus longs

```flux
titre: Étapes l'une sous l'autre
Première étape :: explication
Deuxième étape :: explication
```

```chrono
titre: Frise
1969 : ARPANET démarre :: explication
```

```duel
titre: Comparer deux idées
# Circuit
- point
# Datagramme
- point
```

## Encadrés

`:::situation` (obligatoire, au début), `:::idee`, `:::analogie`, `:::exemple`, `:::piege`, `:::pourquoi`, fermés par `:::` seul sur sa ligne.
