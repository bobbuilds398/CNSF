# La congestion

**Le flow control (contrôle de flux) protège le récepteur. Le congestion control (contrôle de congestion) protège les routeurs du chemin.**

:::situation
Trois ordinateurs envoient chacun 40 Mbit/s à travers le même routeur. Le lien de sortie ne peut émettre que 100 Mbit/s. Les récepteurs ont toute la place voulue, et aucun câble n'est en panne. Pourtant, des paquets disparaissent. Où, et que doivent faire les émetteurs ?
:::

## Les mots à connaître

- **File d'attente** : la mémoire où un routeur range les paquets qui attendent leur tour.
- **Congestion** : il arrive durablement plus de paquets que le lien de sortie ne peut en émettre.
- **Congestion window** (fenêtre de congestion) : la quantité que l'émetteur s'autorise à avoir en route, pour ménager le réseau.
- **Duplicate ACK** : un ACK en double. Il répète le même numéro, car un segment est arrivé après un trou.
- **Timeout** (délai expiré) : le délai de retransmission se termine sans que l'ACK attendu soit arrivé.

## Comment elle apparaît

```reseau
titre: 120 Mbit/s arrivent, 100 Mbit/s sortent
hauteur: 74
* a pc 0 0 A / 40 Mbit/s
* b pc 0 1 B / 40 Mbit/s
* c pc 0 2 C / 40 Mbit/s
* r routeur 1.3 1 Routeur
* d serveur 2.6 1 Serveur
a > r
b > r
c > r
r > d : 100 au plus
étape a > r :: A envoie 40 Mbit/s.
étape b > r :: B envoie aussi 40 Mbit/s. Le total de 80 passe encore sans attente durable.
étape c > r :: Avec C, le total atteint 120 Mbit/s. C'est 20 de trop.
étape ! r :: Le routeur met le surplus dans sa file. Quand la file est pleine, il **jette** les paquets suivants.
étape r > d :: Le lien de sortie travaille au maximum, à 100 Mbit/s, et ne peut pas faire mieux.
```

:::exemple
La file du routeur contient 250 ko.

- Surplus : 120 − 100 = 20 Mbit/s, soit 20 / 8 = 2,5 Mo par seconde, car un octet vaut 8 bits.
- La file est pleine en 250 ko / 2,5 Mo/s = **0,1 s**.
- Un paquet arrivé en fin de file attend 250 ko × 8 / 100 Mbit/s = **20 ms**.
- Ensuite, 20 Mbit/s sur 120 sont jetés : **un paquet sur six**.
:::

## Agrandir la file ne suffit pas

Une file absorbe une pointe passagère. Si la surcharge dure, elle finit toujours par déborder, et l'attente s'allonge.

```courbe
titre: Remplissage de la file, avec un surplus de 20 Mbit/s
x: 0..200 temps, en ms
y: 0..600 ko en attente
serie 250 ko : 0,0 100,250 200,250
serie 2 500 ko : 0,0 100,250 200,500
repere 100,250 pertes :: Les deux files se remplissent au même rythme. La petite est pleine après 100 ms : à partir de là, des paquets sont jetés.
repere 200,500 attente de 40 ms :: La grande file ne perd encore rien, mais 500 ko à écouler prennent déjà 40 ms. Pleine, elle ferait attendre 200 ms.
```

Avec une file immense, rien n'est perdu, mais les paquets arrivent si tard que les émetteurs les croient perdus. Ils envoient alors des copies inutiles.

On peut aussi lisser un trafic en bursts (rafales) avant qu'il entre dans le réseau. L'image du **seau percé** (leaky bucket) décrit cette méthode : l'eau arrive par à-coups, mais sort par le trou à un débit régulier.

## Le congestion collapse (effondrement)

Si personne ne ralentit, la congestion s'aggrave toute seule.

```reseau
titre: Le cercle vicieux
hauteur: 100
* f boite 0 0 Files / pleines
* p boite! 1 0 Paquets / perdus
* c boite 1 1 Copies / envoyées
* t boite 0 1 Trafic / en hausse
f > p
p > c
c > t
t > f
étape f > p :: Une file pleine jette les nouveaux paquets.
étape p > c :: Les émetteurs retransmettent ce qui manque.
étape c > t :: Ces copies s'ajoutent au trafic normal.
étape t > f :: Les files restent pleines, et tout recommence. Le réseau est saturé, mais presque rien d'utile n'arrive.
```

Ce phénomène, le **congestion collapse**, s'est produit en octobre 1986 : entre deux sites proches de Berkeley, le débit est passé de 32 kbit/s à 40 bit/s, soit **800 fois moins**. Le remède est de ralentir dès que des pertes apparaissent.

## Pourquoi l'émetteur doit deviner

Le routeur est le premier à savoir qu'il déborde, mais il prévient rarement :

- Il ne sait pas combien de connexions le traversent, et n'a pas la place de les suivre.
- Les chemins changent.
- Des messages d'alerte ajouteraient du trafic à un réseau déjà plein.

Une extension, ECN, permet pourtant à un routeur de **marquer** un paquet au lieu de le jeter. Le récepteur voit la marque et la signale à l'émetteur dans son ACK. L'émetteur ralentit alors sans avoir rien perdu.

Sans cette extension, l'émetteur interprète deux indices.

```duel
titre: Deux indices, deux réactions
# Timeout
- Trop peu de confirmations reviennent, ou aucune
- Il faut supposer le pire
- Freiner fort
# Trois duplicate ACK
- Des confirmations reviennent encore
- Un segment manque, les suivants arrivent
- Freiner modérément
```

## Combien envoyer

L'émetteur respecte **deux limites à la fois**. La fenêtre du récepteur est annoncée dans chaque segment. La congestion window est une **estimation** faite par l'émetteur lui-même.

`en route ≤ min(fenêtre du récepteur, congestion window)`

```champs
titre: Fenêtre du récepteur 20, congestion window 8, déjà 5 en route
Permis par le récepteur : 20 segments {20} :: Le récepteur a de la place pour 20 segments.
Permis par le réseau : 8 {8}! | {12}_ :: L'émetteur estime que le réseau en supporte 8. C'est la plus petite limite, donc c'est elle qui compte.
Encore possible : 5 {5}~ | 3 {3}! | {12}_ :: Cinq segments sont déjà en route. Il reste 8 − 5 = 3 segments à envoyer.
```

:::piege
« Flow control et congestion control, c'est pareil. » Les deux ralentissent l'émetteur, mais pour des raisons différentes. Le premier regarde la mémoire du récepteur, le second l'état du réseau. Un récepteur vide ne dit rien d'un routeur plein.
:::

## À retenir

- La congestion naît quand il arrive durablement plus de paquets qu'il n'en sort.
- Une file plus grande retarde les pertes, mais ajoute du délai.
- Retransmettre sans ralentir mène au congestion collapse.
- L'émetteur devine l'état du réseau, et respecte la plus petite des deux fenêtres.

## Questions types

? La fenêtre du récepteur est de 20 segments, la congestion window de 8, et 5 segments sont déjà en route. Combien peut-on encore en envoyer ?
! La plus petite des deux fenêtres fixe la limite : 8 segments en route au maximum. Il y en a déjà 5, donc on peut encore en envoyer 8 − 5 = 3. Les 20 places du récepteur ne changent rien, car c'est le réseau qui est le plus limité.

? Un routeur est surchargé en permanence. Pourquoi agrandir sa file ne règle-t-il pas le problème ?
! La file absorbe une pointe, mais elle ne fait pas sortir les paquets plus vite. Si le surplus dure, une grande file se remplit aussi, seulement plus tard. Entre-temps, l'attente augmente, et des émetteurs retransmettent des paquets qui n'étaient pas perdus.

? Tous les émetteurs retransmettent les pertes sans jamais ralentir. Que se passe-t-il ?
! Les copies s'ajoutent au trafic normal et gardent les files pleines. Cela cause de nouvelles pertes, donc de nouvelles copies. Le réseau travaille au maximum, mais surtout pour transporter des copies : c'est un congestion collapse.

? Pourquoi les routeurs n'indiquent-ils pas à chaque émetteur le bon débit ?
! Ils devraient connaître et suivre toutes les connexions qui les traversent, alors que leur mémoire est limitée et que les chemins changent. Leurs messages chargeraient aussi un réseau déjà plein. L'extension ECN est un compromis : elle marque des paquets existants, sans en créer.
