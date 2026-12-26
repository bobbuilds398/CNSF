# L'espace de noms et les zones

**Le DNS est une base de données distribuée. Il associe des noms à des valeurs, et chaque partie de l'arbre est gérée par l'organisation qui en est responsable.**

:::situation
Léa administre le réseau de l'entreprise qui possède `exemple.fr`. À 15 h, elle ajoute un serveur nommé `docs.exemple.fr`, à l'adresse 192.0.2.30. Elle modifie un fichier sur sa propre machine, sans prévenir personne. À 15 h 01, un inconnu au Japon peut trouver ce serveur. Comment est-ce possible, si aucun annuaire mondial n'a été mis à jour ?
:::

## Les mots à connaître

- **Nom de domaine** : une suite de **labels** (étiquettes) séparés par des points. Dans `docs.exemple.fr`, les labels sont `docs`, `exemple` et `fr`.
- **TLD** : un domaine placé juste sous la racine, comme `.fr` ou `.com`.
- **Serveur de noms** : une machine qui répond aux questions sur une partie des noms.
- **Zone** : la partie des noms gérée ensemble, dans un même fichier. Une entreprise peut avoir plusieurs zones, par exemple une pour chaque équipe.

## D'un fichier unique à un arbre partagé

Avant le DNS, un seul fichier, `hosts.txt`, contenait tous les noms. Le centre d'information du réseau le tenait à jour, à l'institut de recherche SRI, et chaque machine en prenait une copie. Quand le réseau a grandi, ce système n'a pas tenu : il y avait trop de mises à jour, les copies étaient périmées et deux machines pouvaient choisir le même nom.

Le DNS découpe donc le travail. Les noms forment un arbre, et chacun s'occupe de sa branche. Le fichier local `/etc/hosts` existe toujours sur les ordinateurs. Il est en général consulté avant le DNS.

```arbre
titre: Un morceau de l'arbre des noms
. racine
  fr
    exemple !
      www
      docs
    autre
  com
    example
  org
```

Sous la racine se trouvent deux grandes familles de TLD. Les gTLD sont génériques, comme `.com` et `.org`. Les ccTLD correspondent à un pays ou à un territoire, comme `.fr` pour la France et `.dk` pour le Danemark.

Le DNS est une **application**. Il utilise surtout UDP, sur le port 53. Il passe par TCP pour les réponses trop longues et pour copier une zone entière d'un serveur à un autre.

## Lire un nom de droite à gauche

Une adresse postale se termine par le pays. Un nom de domaine aussi se termine par le plus général. Pour descendre l'arbre, on lit donc le nom **à l'envers**.

```champs
titre: On lit www.exemple.fr. en partant de la droite
Étape 1 : www~ {3} | exemple~ {4} | fr~ {2} | .! {1} :: Le point final représente la **racine**, le sommet de l'arbre. On l'oublie souvent, car les logiciels le sous-entendent.
Étape 2 : www~ {3} | exemple~ {4} | fr! {2} | . {1} :: Sous la racine, on choisit la branche `fr` : c'est le TLD.
Étape 3 : www~ {3} | exemple! {4} | fr {2} | . {1} :: Sous `fr`, on choisit `exemple`. C'est le nom que l'entreprise a réservé.
Étape 4 : www! {3} | exemple {4} | fr {2} | . {1} :: Sous `exemple`, on trouve enfin `www`. Ce nom-là, l'entreprise l'a créé librement.
```

Un nom écrit en entier, jusqu'à la racine, s'appelle un FQDN. Il se termine par un point.

:::piege
Dans le fichier de la zone `exemple.fr.`, Léa écrit `www.exemple.fr` sans point final. Le serveur ne signale aucune erreur. Il croit que le nom est incomplet et lui **ajoute l'origine**, c'est-à-dire le nom de la zone. Le résultat est `www.exemple.fr.exemple.fr.` Il fallait écrire `www`, ou bien `www.exemple.fr.` avec le point.
:::

## Domaine et zone

Un **domaine** est tout le sous-arbre placé sous un nom. Une **zone** est seulement la partie de ce sous-arbre gérée dans un même fichier, appelé fichier de zone. Les parties confiées à d'autres en sont exclues.

Ici, l'entreprise a confié `labo.exemple.fr` à son équipe de recherche.

```reseau
titre: Un seul domaine exemple.fr, mais deux zones. La flèche est une délégation
hauteur: 66
* e boite! 0.6 0.45 exemple.fr
* w boite 0 1.5 www
* d boite 1.1 1.5 docs
* l boite! 2.6 1.5 labo
* a boite 2.1 2.6 pc1
* b boite 3.1 2.6 pc2
zone -0.5 -0.35 1.65 3 Zone exemple.fr
zone 1.75 0.8 3.9 3 Zone labo
e - w
e - d
e > l
l - a
l - b
```

Le **domaine** `exemple.fr` contient les six noms du dessin. La **zone** `exemple.fr` n'en contient que trois, plus l'indication « pour `labo`, voir ailleurs ».

## La délégation

Confier une branche à d'autres serveurs s'appelle une **délégation**. Concrètement, la zone parente publie des **enregistrements**, c'est-à-dire des lignes de son fichier. Ceux de type NS donnent le nom des serveurs de la zone fille. C'est ainsi que `.fr` renvoie vers les serveurs de Léa. Elle peut ensuite modifier sa zone sans rien demander à `.fr`.

Un problème apparaît si le serveur de `exemple.fr` s'appelle `ns1.exemple.fr` : son nom se trouve dans la zone qu'il sert. La solution est le **glue record** (enregistrement de rattachement), une adresse donnée par la zone parente.

```echange
titre: Le cercle vicieux, puis le glue record
acteurs: Résolveur | .fr
Résolveur > .fr : www.exemple.fr ? :: Le résolveur est le serveur qui cherche la réponse pour l'utilisateur. Il demande à `.fr`.
.fr > Résolveur : vois ns1.exemple.fr :: Supposons que `.fr` donne seulement le **nom** du serveur. Pour le joindre, il faut son adresse.
Résolveur > .fr : ns1.exemple.fr ? :: Ce nom se termine par `exemple.fr`. Le résolveur repose donc la question à `.fr`.
.fr > Résolveur : vois ns1.exemple.fr :: Retour au point de départ : il faut interroger `ns1` pour connaître l'adresse de `ns1`.
--- avec un glue record
Résolveur > .fr : www.exemple.fr ? :: Reprenons, avec une délégation correcte.
.fr > Résolveur : vois ns1.exemple.fr, à 192.0.2.53 :: Cette fois, `.fr` donne aussi l'**adresse**. Le résolveur peut contacter `ns1` tout de suite.
```

Le glue record est indispensable quand le nom du serveur se trouve **dans la zone déléguée**. Si le serveur porte un nom d'un autre domaine, comme `ns1.example.com` (avec un a, un domaine différent), le résolveur trouve son adresse en passant par `.com`, sans tourner en rond.

Voici les deux lignes que `.fr` publie pour Léa :

```
exemple.fr.      NS  ns1.exemple.fr.
ns1.exemple.fr.  A   192.0.2.53
```

La première est la délégation. La seconde est le glue record : la lettre A y annonce une adresse IPv4. La fiche suivante présente les autres types. Pour simplifier, Léa n'a ici qu'un serveur de noms. En pratique, il en faut au moins deux, pour que la zone survive à une panne.

:::exemple
Léa crée 500 noms sous `exemple.fr`. Son propre fichier gagne 500 lignes. Celui de `.fr` n'en gagne aucune : il garde ses **2 lignes** pour elle.

Imaginons 1000 entreprises comme la sienne. Le domaine `.fr` contient alors 1000 × 500 = 500 000 noms de machines, mais la zone `.fr` n'a besoin que de 1000 × 2 = **2000 lignes**. Tout le reste est réparti chez les entreprises.
:::

## Qui administre quoi

```flux
titre: De la racine jusqu'à Léa
ICANN :: Elle coordonne la racine et les TLD, avec les fonctions de l'IANA.
Registre :: Il tient la zone d'un TLD. Pour `.fr`, c'est l'association Afnic. Pour `.com`, c'est l'entreprise Verisign.
Bureau d'enregistrement :: C'est l'intermédiaire qui vend les noms et transmet la demande au registre.
Titulaire du nom :: Léa a réservé `exemple.fr`. Elle gère sa zone, ou la confie à un hébergeur.
```

## À retenir

- Les noms forment un arbre, et un nom se lit de droite à gauche en partant de la racine.
- Le domaine est tout le sous-arbre. La zone s'arrête là où commence une délégation.
- Une zone, c'est concrètement un fichier. Une délégation, ce sont des lignes NS dans le fichier du parent.
- Le glue record est nécessaire quand le serveur porte un nom situé dans la zone qu'il sert.

## Questions types

? L'entreprise exemple.fr a délégué labo.exemple.fr à son équipe de recherche. Le nom pc1.labo.exemple.fr est-il dans le domaine exemple.fr ? Est-il dans la zone exemple.fr ?
! Il est dans le domaine, car le domaine est tout le sous-arbre placé sous exemple.fr. Il n'est pas dans la zone exemple.fr, car la zone s'arrête aux délégations. Ce nom figure dans le fichier de la zone labo.exemple.fr, géré par l'équipe de recherche.

? La zone exemple.fr est déléguée à un serveur de noms. Dans quel cas la zone .fr doit-elle publier aussi l'adresse de ce serveur, et pourquoi ?
! Quand le serveur porte un nom situé dans la zone déléguée, comme ns1.exemple.fr. Pour connaître son adresse, il faudrait interroger la zone exemple.fr, donc ce serveur lui-même. Le glue record publié par .fr donne l'adresse et rompt ce cercle.

? Un administrateur écrit www.exemple.fr sans point final dans le fichier de la zone exemple.fr. Le site reste introuvable, sans message d'erreur. Que s'est-il passé ?
! Un nom sans point final est considéré comme relatif : le serveur lui ajoute le nom de la zone. Il a donc créé www.exemple.fr.exemple.fr. La syntaxe est valide, c'est pourquoi aucune erreur n'apparaît. Il faut écrire www seul, ou le nom complet avec son point final.

? Pourquoi le fichier unique hosts.txt a-t-il été remplacé par un arbre de zones ?
! Toutes les modifications passaient par un seul centre, puis le fichier entier devait être copié sur chaque machine. Avec un réseau plus grand, les mises à jour étaient trop nombreuses et les copies étaient périmées. Avec les zones, chaque organisation modifie seulement sa partie, et les autres viennent la lire quand ils en ont besoin.
