<!-- avancé -->
# DNS inverse et attaques

**Le DNS inverse va de l'adresse vers le nom. Il réutilise le même arbre, dans un domaine spécial. Et comme toute réponse DNS, la sienne peut être falsifiée si rien ne la protège.**

:::situation
Le serveur de courrier de Léa reçoit une connexion depuis 192.0.2.17. La machine se présente : « je suis `mail.exemple.fr` ». N'importe qui peut prétendre cela. Léa ne connaît avec certitude que l'**adresse** de son visiteur. Peut-elle retrouver le nom qui va avec, et vérifier qu'il ne ment pas ?
:::

## Les mots à connaître

- **PTR** : l'enregistrement qui associe un nom à une adresse. C'est le sens inverse d'un enregistrement A.
- **MTA** : un serveur qui transporte le courrier, comme celui de Léa.
- **Résolveur** : le serveur qui cherche les réponses DNS pour ses clients et les garde en cache.
- **Spoofing** (usurpation d'adresse) : envoyer un paquet en inscrivant l'adresse d'un autre comme source.

## Transformer une adresse en nom

Le DNS ne sait chercher que des **noms**. Pour chercher une adresse, on la déguise donc en nom.

```champs
titre: De 192.0.2.17 au nom inverse
L'adresse : 192 | 0 | 2 | 17! :: Une adresse va du **général au particulier** : 192.0.2 désigne le réseau, 17 désigne la machine.
On inverse les octets : 17! | 2 | 0 | 192 :: Un nom de domaine fait le contraire : le plus particulier est à gauche. On retourne donc l'adresse.
On ajoute le domaine spécial : 17! {2} | 2 {2} | 0 {2} | 192 {2} | in-addr~ {4} | arpa~ {3} :: Le nom à interroger est `17.2.0.192.in-addr.arpa.`, avec le type PTR.
```

:::pourquoi
Sans l'inversion, toutes les machines d'un même réseau seraient dispersées dans l'arbre. Avec elle, elles se retrouvent **sous la même branche**. On peut alors déléguer cette branche, comme n'importe quelle zone, à celui qui possède les adresses.
:::

On note 192.0.2.0/24 le bloc de toutes les adresses qui commencent par 192.0.2. Le nombre 24 dit que les 24 premiers bits, donc les 3 premiers nombres, sont communs. Un bloc plus petit, comme un /26, ne contient qu'une partie de ces adresses.

```arbre
titre: Le bloc 192.0.2.0/24 forme une seule branche
arpa
  in-addr
    192
      0
        2 !
          16
          17
          18
  ip6
```

En IPv6, le principe est le même, mais on découpe par **chiffre hexadécimal** (4 bits) au lieu de l'octet. Le domaine spécial est `ip6.arpa.`

:::exemple
Prenons 2001:db8::1. Une adresse IPv6 compte 32 chiffres hexadécimaux, de 0 à 9 et de a à f, rangés par groupes de 4. On peut omettre les zéros au début d'un groupe, et « :: » remplace une suite de groupes à zéro. On écrit d'abord les 32 chiffres, sans abréviation :

`2001:0db8:0000:0000:0000:0000:0000:0001`

On les lit ensuite de droite à gauche, séparés par des points : un `1`, puis **23** zéros, puis `8.b.d.0`, puis `1.0.0.2`. Vérifions : 1 + 23 + 4 + 4 = 32 chiffres. On termine par `ip6.arpa.`
:::

Un bloc IPv4 plus petit qu'un /24 pose un problème : l'arbre se découpe aux points, donc par octet entier. La RFC 2317 le contourne avec des CNAME. Le détenteur du /24 transforme chaque nom inverse en alias vers une zone gérée par le client.

:::piege
« J'ai acheté `exemple.fr`, donc je crée le PTR de mon serveur dans ma zone. » Il ne serait jamais consulté. La zone inverse suit la délégation des **adresses**, pas celle des noms. Il faut le demander au détenteur du bloc d'adresses, en général l'hébergeur ou le fournisseur d'accès, et non au bureau d'enregistrement.
:::

## La double vérification

Le PTR seul ne suffit pas : le détenteur d'une adresse peut y inscrire le nom qu'il veut. On vérifie donc dans les **deux sens**. Cette méthode s'appelle FCrDNS.

```echange
titre: Léa vérifie son visiteur
acteurs: MTA de Léa | Zone inverse | exemple.fr
MTA de Léa > Zone inverse : PTR de 192.0.2.17 ? :: Premier sens : de l'adresse vers le nom. On interroge `17.2.0.192.in-addr.arpa.`
Zone inverse > MTA de Léa : mail.exemple.fr :: Cette réponse vient du détenteur de l'**adresse**.
MTA de Léa > exemple.fr : adresse de mail.exemple.fr ? :: Second sens : du nom vers l'adresse, avec A ou AAAA.
exemple.fr > MTA de Léa : 192.0.2.17 :: Cette réponse vient du détenteur du **nom**.
MTA de Léa = même adresse :: Les deux détenteurs sont d'accord. Un menteur ne contrôle pas la zone `exemple.fr`, donc le second sens le trahirait.
```

Les MTA s'en servent contre le courrier indésirable. C'est un indice, pas une preuve d'honnêteté : un expéditeur de publicité peut très bien configurer correctement ses propres noms.

## Le cache poisoning (empoisonnement de cache)

Un attaquant veut envoyer les clients d'une banque vers sa machine. Il lui suffit de tromper **un** résolveur : celui-ci gardera la fausse réponse en cache et la servira à tous ses clients. C'est le **cache poisoning**.

```echange
titre: Une course contre la vraie réponse
acteurs: Attaquant | Résolveur | exemple.fr
Résolveur > exemple.fr : www ? n° 4711 :: Le résolveur pose une question. Souvent, l'attaquant l'a provoquée lui-même, en demandant ce nom au résolveur : il sait donc quand elle part. Le résolveur y met un identifiant de 16 bits, ici 4711, pour reconnaître la réponse.
Attaquant !> Résolveur : faux, n° 1200 :: L'attaquant se fait passer pour `exemple.fr`. Il ne voit pas la question, il devine. L'identifiant est faux : la réponse est **rejetée**.
Attaquant !> Résolveur : faux, n° 4711 :: Il en essaie beaucoup. Celle-ci tombe juste et elle est **acceptée**.
Résolveur = garde la fausse adresse :: Le cache poisoning a réussi, jusqu'à la fin du TTL choisi par l'attaquant.
exemple.fr > Résolveur : vrai, n° 4711 :: Elle arrive trop tard. Le résolveur n'attend plus rien, il l'ignore.
```

Pour être acceptée, une réponse doit correspondre à la question, à l'identifiant, aux adresses et aux ports. D'où trois protections :

- **Rendre l'identifiant et le port source imprévisibles** (RFC 5452). Le port source est le numéro que le résolveur choisit de son côté pour recevoir la réponse. Le serveur, lui, garde toujours le port 53. L'attaquant doit deviner les deux à la fois.
- **Ignorer les données hors du domaine interrogé.** Un serveur de `exemple.fr` n'a pas à donner l'adresse d'une banque en `.com`.
- **Signer les données**, avec DNSSEC. C'est la protection de fond : si la zone est signée et que le résolveur vérifie, une fausse réponse est rejetée même quand l'attaquant a tout deviné, car sa signature n'est pas valable.

:::exemple
L'attaquant a le temps d'envoyer 1000 fausses réponses, toutes différentes, avant la vraie.

Avec l'identifiant seul, il existe 2^16 = 65 536 possibilités. Sa chance de réussir est de 1000 sur 65 536, soit environ **1,5 %** à chaque course.

S'il échoue, il recommence aussitôt : il fait chercher à chaque fois un nom différent, comme `a1.exemple.fr` puis `a2.exemple.fr`, qui n'est pas encore en cache. Il glisse dans sa fausse réponse un faux renvoi vers son propre serveur de noms, ce qui lui donne le contrôle de tout `exemple.fr`. Avec 1,5 % à chaque essai, il finit vite par gagner.

Si le port source est aussi tiré au hasard parmi 60 000, il existe 65 536 × 60 000 = 3 932 160 000 possibilités. Sa chance tombe à environ **1 sur 3,9 millions**.
:::

Tout change si l'attaquant est sur le **même Wi-Fi ouvert** que la victime. Il voit passer la question, avec son identifiant et son port. Il n'a rien à deviner. Il lui suffit de répondre avant le vrai résolveur, et le client garde la première réponse qui correspond.

## L'open resolver (résolveur ouvert)

Un résolveur est un **open resolver** s'il accepte de chercher pour tout Internet. Il s'expose au **déni de service**, ou DoS : quelqu'un l'inonde de demandes pour qu'il ne puisse plus répondre aux autres. Il devient surtout une arme contre d'autres.

```reseau
titre: L'amplification
* a attaquant 0 0 Attaquant
* r serveur 1 0 Résolveur / ouvert
* v pc 2 0 Victime
a - r
r - v
étape ! a > r : petite question :: L'attaquant envoie une petite question, par exemple 60 octets. Il y inscrit l'adresse de la **victime** comme source : c'est du spoofing.
étape ! r > v : grosse réponse :: Le résolveur répond à l'adresse inscrite, donc à la victime. Si la réponse fait 3000 octets, l'attaque est multipliée par 3000 / 60 = **50**.
étape ! v : débordée :: La victime reçoit des données qu'elle n'a jamais demandées. Avec beaucoup de questions, sa connexion sature.
```

La parade est simple : un résolveur ne fait de récursion que pour **ses propres clients**.

## À retenir

- Le nom inverse se construit en retournant l'adresse, puis en ajoutant `in-addr.arpa.` ou `ip6.arpa.`
- Un PTR se demande à son fournisseur d'accès ou d'hébergement, pas à son bureau d'enregistrement.
- La double vérification compare l'adresse de départ à celle que donne le nom. C'est un indice, pas une preuve.
- Contre le cache poisoning : identifiant et port imprévisibles, données hors sujet ignorées, et DNSSEC.
- Un open resolver est dangereux pour les autres.

## Questions types

? On veut trouver le nom associé à l'adresse 198.51.100.7. Quel nom faut-il interroger, et pourquoi dans cet ordre ?
! Il faut interroger 7.100.51.198.in-addr.arpa. avec le type PTR. On inverse les octets, car une adresse va du général au particulier, alors qu'un nom de domaine fait le contraire. Ainsi, toutes les adresses d'un même bloc sont sous la même branche, qui peut être déléguée à son détenteur.

? Un résolveur utilise des identifiants imprévisibles. Pourquoi doit-il aussi changer de port source à chaque requête ?
! L'identifiant ne compte que 16 bits, soit 65 536 valeurs. Un attaquant qui envoie beaucoup de fausses réponses peut finir par trouver la bonne. Si le port est imprévisible aussi, il doit deviner les deux en même temps. Les possibilités se multiplient et l'attaque devient bien plus difficile.

? Une entreprise laisse son résolveur répondre à tout Internet. Elle pense ne mettre en danger qu'elle-même. Pourquoi a-t-elle tort ?
! Un attaquant peut envoyer au résolveur de petites questions avec l'adresse d'une victime comme source. Le résolveur envoie alors de grosses réponses à cette victime, qui n'a rien demandé. L'entreprise sert d'amplificateur. Elle doit réserver la récursion à ses propres clients.

? Un attaquant est connecté au même Wi-Fi ouvert que sa victime. Pourquoi l'identifiant et le port imprévisibles ne protègent-ils plus ?
! Ils protègent contre quelqu'un qui doit deviner. Ici, l'attaquant voit la question passer, avec ces deux valeurs. Il peut fabriquer une réponse conforme et l'envoyer avant celle du vrai résolveur. Le client garde la première réponse qui correspond et ignore la vraie, arrivée trop tard.
