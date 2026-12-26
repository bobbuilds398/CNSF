# Ethernet (IEEE 802.3)

**Ethernet partagé utilise CSMA/CD 1-persistant, avec un truncated binary exponential backoff (recul exponentiel binaire tronqué). Sa trame minimale de 64 octets existe pour que l'émetteur puisse toujours remarquer une collision.**

:::situation
Dans les années 1980, vingt ordinateurs partagent un même câble à 10 Mbit/s. Celui de Marc veut envoyer un message de 10 octets, et la norme l'oblige à émettre une trame de 64 octets. Pourquoi ce gaspillage apparent ? Et que fait sa carte si un autre ordinateur parle en même temps ?
:::

## Les mots à connaître

- **IEEE** : une organisation qui publie des normes. Celles des réseaux locaux commencent par 802 : 802.3 pour Ethernet, 802.11 pour le Wi-Fi.
- **Temps bit** : la durée d'un bit sur le câble. À 10 Mbit/s, elle vaut 0,1 µs.
- **Jam** (signal de brouillage) : un court signal envoyé après une collision, pour que toutes les stations la remarquent.
- **Padding** (bourrage) : des octets sans signification, ajoutés pour atteindre la taille minimale.
- **Full duplex** (duplex intégral) : le fait d'émettre et de recevoir en même temps, sans se gêner.

## La trame

```champs
titre: Une trame Ethernet, tailles en octets
Trame ordinaire, 64 à 1518 octets : Vers / 6 {1} | De / 6 {1} | Type / 2 {1} | Données / 46 à 1500! {3} | Contrôle / 4 {1.5} :: Deux adresses, le type du contenu, les données, puis le code de contrôle. L'enveloppe occupe 6 + 6 + 2 + 4 = 18 octets.
Message de Marc, 64 octets : 6 {1} | 6 {1} | 2 {1} | 10! {0.8} | padding 36~ {2.2} | 4 {1.5} :: Le message fait 10 octets, il en faut 46 au moins. La carte ajoute 36 octets de **padding** : 18 + 10 + 36 = 64.
```

Le payload (charge utile) mesure au maximum 1500 octets : c'est la MTU d'Ethernet ordinaire.

## Pourquoi 64 octets au minimum

Ethernet **n'acquitte pas** ses trames. L'émetteur n'a qu'un moyen de savoir qu'une collision a eu lieu : l'entendre **pendant qu'il émet encore**. Prenons le pire cas : l'autre station est au bout du réseau, à 25 µs de distance, et démarre juste avant l'arrivée du signal.

```temps
titre: Le pire cas : une collision au bout du réseau
axe: 0..60 µs
Marc émet : 0-51.2 Trame de 64 octets! :: Marc émet 64 octets, soit 512 bits. À 10 Mbit/s, cela dure **51,2 µs**.
Sofia émet : 25-30 {1} x :: Le signal de Marc met 25 µs pour arriver. Juste avant, Sofia croit le câble libre et démarre. Collision ! Elle s'arrête presque aussitôt.
Marc entend : 50-55 {1} x :: Le signal de Sofia met encore 25 µs pour revenir. Marc l'entend à 50 µs : la case rouge est l'écho du choc. Il émet toujours : il **remarque** la collision et recommencera.
Trop court : 0-30 Trame courte x :: Avec une trame de 30 µs, Marc aurait fini avant le retour du signal. Il croirait que tout s'est bien passé, et la trame serait **perdue sans que personne le sache**.
```

La règle est donc : la durée d'une trame doit couvrir au moins **un aller-retour** de propagation. Les 51,2 µs couvrent l'aller-retour maximal prévu à 10 Mbit/s.

:::pourquoi
À 100 Mbit/s, 512 bits ne durent plus que 5,12 µs. Pour garder la même distance maximale, il faudrait une trame minimale 10 fois plus longue, soit 640 octets. L'autre solution est de réduire la distance. C'est ce qu'on a fait : la trame minimale est restée à 64 octets, et la distance permise a diminué.
:::

## L'algorithme, étape par étape

```flux
titre: Envoyer une trame sur Ethernet partagé
Écouter :: Émettre si le canal est libre depuis **96 temps bit**. Sinon, attendre qu'il le soit.
Émettre en écoutant :: Si aucune collision n'apparaît jusqu'à la fin, c'est terminé.
En cas de collision, arrêter :: Envoyer un jam de **32 bits** (certains ouvrages disent 48).
Tirer une attente au hasard :: Après la n-ième collision de suite, K est tiré entre 0 et 2^m − 1, avec m = min(n, 10). Attendre K × 512 temps bit.
Recommencer, ou abandonner :: Après **16 tentatives** sans succès, la trame est abandonnée.
```

Les stations qui se sont heurtées tirent chacune leur propre K. Plus il y a de collisions, plus le choix est large, et moins elles risquent de tirer le même nombre.

```champs
titre: Les valeurs possibles de K doublent à chaque collision
1re collision, 2 valeurs : 0! | 1! | _ {6} :: Deux stations ont encore une chance sur deux de tirer le même nombre.
2e collision, 4 valeurs : 0! | 1! | 2! | 3! | _ {4} :: Le risque descend à une chance sur quatre.
3e collision, 8 valeurs : 0! | 1! | 2! | 3! | 4! | 5! | 6! | 7! :: Une chance sur huit. Le nombre de valeurs continue de doubler jusqu'à la 10e collision.
10e à 15e collision, 1024 valeurs : 0 à 1023! :: La fenêtre ne grandit plus : c'est pourquoi on dit que ce backoff est **truncated** (tronqué).
```

:::exemple
Une trame vient de subir sa **3e collision** de suite, à 10 Mbit/s.

- K est tiré entre 0 et 2³ − 1 = 7, soit 8 valeurs possibles.
- Une unité dure 512 temps bit, soit 51,2 µs.
- L'attente va de 0 à 7 × 51,2 = **358,4 µs**.

Après la 10e collision, elle peut atteindre 1023 × 51,2 µs, soit environ **52,4 ms**.
:::

:::piege
« Après 3 collisions, on attend 3 unités. » Non, l'attente est **tirée au sort** parmi 8 valeurs, et elle peut être nulle. Une attente fixe ferait repartir les deux stations ensemble, donc une nouvelle collision à coup sûr.
:::

## Le codage Manchester

Sur le câble, un bit est un **niveau** électrique, haut ou bas, qui dure un temps fixe. Si cent bits identiques se suivaient au même niveau, rien ne changerait sur le câble. Le récepteur devrait les compter avec sa seule horloge, jamais parfaitement réglée. Il pourrait en trouver 99 ou 101.

L'Ethernet à 10 Mbit/s impose donc un changement de niveau **au milieu de chaque bit**. À chaque changement, le récepteur se recale : le rythme voyage avec les données. En échange, le signal peut changer deux fois par bit. Il occupe donc une plage de fréquences, ou **bande passante**, deux fois plus large.

```champs
titre: Les bits 1, 0, 1, 1 en codage Manchester
Bits à envoyer : 1~ | 0~ | 1~ | 1~ :: Chaque bit est coupé en deux moitiés, de niveaux différents.
Convention IEEE 802.3 : bas | haut! | haut! | bas | bas | haut! | bas | haut! :: Un 1 monte, **du bas vers le haut**. Un 0 descend.
Convention de G. E. Thomas : haut! | bas | bas | haut! | haut! | bas | haut! | bas :: C'est exactement l'inverse. Cette convention, qui porte le nom de son auteur, se rencontre dans certains livres. Avant de lire un signal, il faut donc savoir quelle convention est utilisée.
```

## Aujourd'hui : plus de collision

```duel
titre: Du câble partagé au switch (commutateur)
# Ethernet partagé
- Un seul médium pour tous
- Une seule station parle à la fois
- CSMA/CD indispensable
# Ethernet commuté
- Un lien par machine
- Full duplex : chacun émet et reçoit
- Aucune collision, CSMA/CD ne sert plus
```

## À retenir

- La trame minimale de 64 octets dure 51,2 µs à 10 Mbit/s : de quoi couvrir un aller-retour.
- Après la n-ième collision, K est tiré entre 0 et 2^m − 1, avec m = min(n, 10). Abandon après 16 tentatives.
- Ethernet n'acquitte pas ses trames : une collision non remarquée est une perte silencieuse.
- En Manchester IEEE 802.3, un 1 va du bas vers le haut.
- Avec des switches et le full duplex, CSMA/CD ne sert plus.

## Questions types

? Sur Ethernet partagé, pourquoi une trame doit-elle mesurer au moins 64 octets ?
! L'émetteur ne reçoit pas d'acquittement : il doit entendre la collision pendant qu'il émet encore. Dans le pire cas, son signal va jusqu'au bout du réseau, y rencontre une autre trame, et la perturbation doit revenir. La trame doit donc durer au moins un aller-retour. À 10 Mbit/s, 64 octets font 512 bits, soit 51,2 µs, ce qui couvre l'aller-retour maximal prévu.

? Après la 3e collision de suite, quelles sont les attentes possibles à 10 Mbit/s ?
! Après la n-ième collision, et jusqu'à la dixième, la station tire un nombre K entre 0 et 2^n − 1. Ici n = 3, donc K va de 0 à 7. Chaque unité vaut 512 temps bit, soit 51,2 µs. L'attente est donc un multiple de 51,2 µs, compris entre 0 et 7 × 51,2 = 358,4 µs.

? Un bureau remplace son câble partagé par un switch, avec des liens en full duplex. Pourquoi CSMA/CD devient-il inutile ?
! Chaque machine a maintenant son propre lien avec le switch. Sur ce lien, les deux sens sont séparés : la machine et le switch peuvent émettre en même temps sans se gêner. Le médium n'est plus partagé, donc aucune collision n'est possible et il n'y a plus rien à détecter.

? À quoi sert la transition au milieu de chaque bit dans le codage Manchester, et que coûte-t-elle ?
! Elle donne un repère régulier au récepteur, qui règle son horloge dessus même si les données contiennent une longue suite de bits identiques. En échange, le signal peut changer deux fois par bit : il occupe une bande passante deux fois plus grande.
