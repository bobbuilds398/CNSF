# Path vector (vecteur de chemins) et BGP

**Au lieu d'annoncer une simple distance, on annonce le chemin complet. Chacun voit donc tout de suite s'il y figure déjà.**

:::situation
Quatre opérateurs, W, X, Y et Z, forment une partie d'Internet. Seul X est relié à Z. Une nuit, ce lien est coupé. W affirme alors à X : « je sais joindre Z ». C'est faux, car W passait par X. Avec de simples distances, X le croirait, et les paquets tourneraient en rond. Que faut-il ajouter à l'annonce pour que X repère l'erreur ?
:::

## Les mots à connaître

- **AS** : un réseau géré par un seul opérateur, avec sa propre politique de routage. Chaque AS porte un numéro unique.
- **Path vector** (vecteur de chemins) : une annonce qui contient, pour chaque destination, la liste des AS à traverser.
- **Politique** : les règles qu'un opérateur se fixe pour choisir ses routes, souvent selon ses contrats.

## Le chemin s'allonge à chaque annonce

Chaque AS ajoute son nom **devant** le chemin reçu, puis transmet le résultat.

```champs
titre: Le chemin vers Z, tel qu'il est annoncé
Z annonce à X : Z {1} | _ {2}
X annonce à Y : X! {1} | Z {1} | _ {1}
Y annonce à W : Y! {1} | X {1} | Z {1}
```

Quand un AS reçoit un chemin qui contient déjà son propre nom, il sait que la route repasse par lui. Il la **rejette**.

```reseau
titre: X repère la boucle
hauteur: 95
* z boite 0 0 Z
* x boite 1.1 0 X
* y boite 2.2 0 Y
* w boite 1.65 1 W
z - x
x - y
y - w
w - x
étape z > x : [Z] :: Z annonce ses propres adresses. Le chemin ne contient que lui.
étape x > y : [X, Z] :: X ajoute son nom et prévient Y. Il prévient aussi W, de la même façon.
étape y > w : [Y, X, Z] :: Y fait de même. W connaît maintenant deux chemins : [X, Z], reçu de X, et [Y, X, Z], reçu de Y.
étape ! w > x : [W, X, Z] :: Si W annonce sa route à X, X lit la liste et y trouve **son propre nom**. Il rejette la route.
```

:::exemple
Le lien entre X et Z tombe. X cherche une autre route parmi ce que ses voisins annoncent :

- de Y : [Y, **X**, Z]
- de W : [W, **X**, Z]

Les deux listes contiennent X. Il les rejette toutes les deux, et conclut aussitôt : Z est **inaccessible**. Avec un protocole distance vector (vecteur de distances), sans parade, il aurait seulement lu « Z à 2 » chez Y et chez W. Il aurait choisi 1 + 2 = 3, et le count to infinity (comptage à l'infini) aurait commencé.
:::

Tout n'est pas réglé pour autant. Quand X retire sa route, Y peut essayer un instant le chemin [W, X, Z], qui ne marche plus non plus. Il ne contient pas Y, donc Y ne voit rien d'anormal. Chaque AS essaie ainsi ses chemins de secours avant de renoncer : BGP peut mettre plusieurs minutes à se stabiliser après une panne.

Il y a un prix à payer : chaque annonce, et chaque ligne gardée en mémoire, contient un chemin entier au lieu d'un seul nombre.

## BGP relie les opérateurs

Un opérateur qui vend l'accès à Internet s'appelle aussi un ISP.

BGP est le protocole de routage **entre AS**. Le chemin y est une liste de numéros d'AS. Ses messages passent par TCP, sur le port 179.

À l'intérieur d'un AS, l'opérateur utilise un autre protocole, comme OSPF. On parle alors d'IGP.

```duel
titre: Deux étages de routage
# Dans un AS
- Un IGP, comme OSPF
- Un seul propriétaire
- But : le chemin le moins cher
# Entre AS
- BGP
- Des entreprises différentes
- But : respecter la politique de chacun
```

## La politique passe avant la longueur

Deux opérateurs reliés entre eux ont le plus souvent l'un de ces deux accords : le **transit** ou le **peering** (appairage).

| | Transit | Peering |
| --- | --- | --- |
| Donne accès à | Tout Internet | Au réseau du partenaire et à ses clients |
| Relation | Client et fournisseur | Partenaires |
| Paiement | Le client paie | Souvent gratuit |

Le peering est souvent gratuit parce que chacun y gagne : le trafic échangé en direct n'a plus à passer par un fournisseur payant.

Pour la même destination, un opérateur préfère donc en général la route d'un **client**, qui rapporte, puis celle d'un **partenaire**, qui ne coûte souvent rien, puis celle d'un **fournisseur**, qu'il faut payer.

Imagine que tu diriges un opérateur. Tu achètes du transit à un fournisseur, et tu en vends à un client.

```reseau
titre: Quelle route choisir vers D ?
hauteur: 85
* f boite 1 0 Fournisseur
* m boite! 0 1 Toi
* c boite 0.6 2 Client
* e boite 1.6 2 E
* d boite 2.2 1 D
m - f
f - d
m - c
c - e
e - d
étape m > f > d : payant :: Par le fournisseur, le chemin compte **deux** AS : le fournisseur, puis D. Mais chaque paquet compte dans ta facture.
étape m > c > e > d : payé :: Par ton client, le chemin compte **trois** AS. Il est plus long, mais c'est ton client qui paie. Ta politique choisit cette route.
```

La longueur du chemin d'AS ne départage que des routes que la politique juge **équivalentes**.

:::piege
« BGP choisit la route la plus rapide. » Non. BGP ne mesure ni le délai, ni le débit. Il compte des AS, et seulement après avoir appliqué la politique. Un AS traversé peut d'ailleurs cacher deux routeurs ou cinquante.
:::

## Les opérateurs de rang 1

Un petit opérateur achète du transit à un plus gros, qui en achète peut-être à un autre. Tout en haut, certains n'achètent rien à personne : ce sont les opérateurs de **rang 1** (*tier 1*). Ils atteignent tout Internet **sans acheter de transit**, grâce au peering avec les autres opérateurs de rang 1.

```reseau
titre: Qui paie qui ?
hauteur: 85
* a boite! 0.5 0 Rang 1 / A
* b boite! 2 0 Rang 1 / B
* c boite 0 1 C
* d boite 1.25 1 D
* e boite 2.5 1 E
a = b : peering
c > a
d > a
e > b
c = d : peering
étape c > a > b > e :: Pour joindre E, C utilise le **transit** qu'il achète à A. A passe par son peering avec B, dont E est client.
étape c > d :: Pour joindre D, C utilise leur peering direct. Il évite de payer A.
```

Les flèches vont du client vers son fournisseur. Tu vois que le peering existe à **tous les niveaux**, pas seulement entre opérateurs de rang 1. Ce rang décrit une position commerciale : personne ne l'attribue officiellement.

## À retenir

- Un protocole path vector annonce la **liste** des AS. Un AS qui s'y voit rejette la route.
- BGP s'utilise entre AS, un IGP comme OSPF à l'intérieur d'un AS.
- La **politique** passe d'abord, la longueur du chemin ensuite.
- Le transit donne accès à tout Internet et se paie. Le peering donne accès au partenaire et à ses clients.

## Questions types

? Dans un protocole distance vector, une panne peut lancer un count to infinity. Pourquoi BGP n'est-il pas sujet à ce problème sous sa forme classique ?
! Le comptage naît quand un routeur accepte une route qui repasse par lui sans le savoir. Avec BGP, chaque annonce contient la liste des AS traversés. Un AS qui trouve son propre numéro dans la liste sait que la route repasse par lui, et la rejette. Une route qui passe par lui ne peut donc pas le tromper, et la distance n'augmente pas sans fin.

? Un opérateur reçoit deux routes vers la même destination : l'une traverse deux AS, l'autre trois. BGP choisit-il toujours la première ?
! Non. BGP applique d'abord la politique de l'opérateur, par exemple « préférer les routes de mes clients ». Si la route à trois AS vient d'un client et l'autre d'un fournisseur payant, il peut choisir la plus longue. Le nombre d'AS ne sert qu'à départager des routes que la politique juge équivalentes.

? Un opérateur a un accord de peering avec un autre. Peut-il l'utiliser pour joindre tout Internet ?
! Non. Le peering donne accès au réseau du partenaire et à ses clients, pas au reste. Le partenaire n'a aucun intérêt à transporter gratuitement du trafic vers des tiers. Pour joindre tout Internet, il faut acheter du transit, ou faire du peering avec assez d'opérateurs pour tout couvrir, comme le font les opérateurs de rang 1.

? Quel est le prix à payer pour annoncer le chemin complet plutôt qu'une distance ?
! Les annonces sont plus grosses, et chaque ligne gardée en mémoire aussi, car il faut stocker une liste au lieu d'un nombre. En échange, un AS repère aussitôt une route qui repasse par lui, et chaque opérateur peut choisir selon les AS traversés.
