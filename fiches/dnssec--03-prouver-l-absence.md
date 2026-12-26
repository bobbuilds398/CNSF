<!-- avancé -->
# Prouver qu'un nom n'existe pas

**Une réponse vide ne contient rien à signer. DNSSEC signe donc les intervalles entre les noms existants.**

:::situation
La zone `exemple.fr` contient quatre noms : `exemple.fr`, `alpha`, `delta` et `www`. Un résolveur demande `bravo.exemple.fr`, qui n'existe pas. Le serveur répond « rien ». Mais un attaquant peut aussi répondre « rien » pour faire disparaître un vrai nom. Et on ne peut pas signer à l'avance une réponse pour chaque nom absent : il y en a beaucoup trop.
:::

## Les mots à connaître

- **NXDOMAIN** : la réponse « ce nom n'existe pas ».
- **NODATA** : la réponse « ce nom existe, mais pas avec ce type de donnée ».
- **RRSIG** : la signature d'un ensemble d'enregistrements.
- **Wildcard** (joker), écrit `*` : un enregistrement qui répond pour les noms absents d'un domaine. Par exemple, `*.exemple.fr` répondrait pour `bravo.exemple.fr`.
- **DS** : l'empreinte de la clé d'une zone fille, publiée par le parent.

## NSEC : signer les trous

On range les noms dans un ordre fixe, proche de l'ordre alphabétique. Le nom de la zone, `exemple.fr`, vient en premier. Chaque nom reçoit un enregistrement NSEC. Il désigne le **nom suivant**. Il donne aussi la liste des types que possède le nom de départ, celui qui porte le NSEC. Le dernier revient au premier : la boucle est fermée.

```reseau
titre: Les NSEC de la zone forment une boucle
hauteur: 95
* e etat 0 1 exemple.fr
* a etat 0 0 alpha
* d etat 2 0 delta
* w etat 2 1 www
e > a
a > d
d > w
w > e
étape e > a :: Le premier NSEC dit : « après `exemple.fr` vient `alpha` ». Il est signé, donc personne ne peut le falsifier.
étape a > d : bravo ? :: Le deuxième dit : « après `alpha` vient `delta` ». Or `bravo` se classe entre les deux. **Donc `bravo` n'existe pas.**
étape d > w :: Même principe pour tous les noms entre `delta` et `www`.
étape w > e :: Le dernier NSEC revient au début de la zone. Aucun intervalle n'est oublié.
```

Quatre noms, donc quatre NSEC : c'est un nombre fini. On les signe **à l'avance**. La clé privée n'a donc pas besoin de rester sur le serveur exposé à Internet.

:::analogie
Dans un annuaire papier, tu cherches « Masson ». Tu vois que « Martin » est suivi de « Mercier ». Tu sais alors que « Masson » n'y figure pas. Personne n'a eu besoin d'imprimer la liste des absents.
:::

## Une réponse négative complète

Prouver l'absence de `bravo` ne suffit pas. Un wildcard `*.exemple.fr` aurait pu répondre à sa place. Il faut prouver que ce wildcard n'existe pas non plus.

```champs
titre: La réponse NXDOMAIN pour bravo.exemple.fr
Le nom est absent : NSEC alpha à delta! {3} | RRSIG {1} :: `bravo` tombe entre `alpha` et `delta`.
Aucun wildcard : NSEC exemple.fr à alpha! {3} | RRSIG {1} :: Le caractère `*` se classe avant les lettres. Le wildcard serait donc entre `exemple.fr` et `alpha`, et cet intervalle est vide.
Durée en cache : SOA~ {3} | RRSIG {1} :: Le SOA indique combien de temps garder cette absence en mémoire.
```

:::exemple
Le SOA de la zone a un TTL de **3600 s**, et son champ Minimum vaut **900 s**. La durée de cache d'une réponse négative est la plus petite des deux valeurs : min(3600, 900) = **900 s**, soit 15 minutes. Si tu crées `bravo` juste après une question, certains résolveurs répondront encore « absent » pendant 15 minutes au plus.
:::

Pour une réponse NODATA, un seul NSEC peut suffire : celui du nom lui-même. Sa liste de types montre que le type demandé est absent.

## NSEC3 : cacher les noms

NSEC a un défaut. En suivant les liens, un curieux lit **toute la zone** : `alpha`, puis `delta`, puis `www`. C'est l'**énumération de zone**. NSEC3 garde le même principe, mais remplace chaque nom par son **empreinte**, une suite de caractères calculée à sens unique.

```duel
titre: Le même trou, montré de deux façons
# NSEC
- « Après `alpha` vient `delta` »
- Les noms sont lisibles
- On lit la zone en suivant les liens
# NSEC3
- « Après `4653…` vient `auak…` »
- L'empreinte de `bravo`, `4cmg…`, tombe entre les deux
- Il faut deviner les noms
```

Ici, `4653…` est l'empreinte de `delta` et `auak…` celle de `alpha`. Dans cet ordre, les chiffres passent avant les lettres, et on compare caractère par caractère. `4653` et `4cmg` commencent tous deux par 4, puis 6 passe avant c. Enfin, `4cmg` passe avant `auak`, car 4 passe avant a. L'ordre des empreintes n'a plus aucun rapport avec l'ordre des noms.

:::piege
« NSEC3 rend l'énumération impossible. » Il la rend seulement plus difficile. Un attaquant récolte les empreintes, puis calcule chez lui celles d'une longue liste de noms probables, comme `mail` ou `vpn`. Chaque empreinte identique révèle un nom.
:::

La RFC 9276 recommande des réglages simples :

- **0 itération supplémentaire** : recalculer l'empreinte des centaines de fois coûte cher aux serveurs et aux résolveurs, sans vraie protection.
- **Pas de sel** : le sel est une valeur ajoutée au calcul de l'empreinte. Il est publié dans la zone, donc il n'a rien de secret.
- **Préférer NSEC** si l'on n'a pas besoin de NSEC3.

NSEC3 offre aussi l'option **opt-out** (« exclusion »). Elle permet d'omettre les délégations non signées. C'est utile pour une très grande zone comme `.com` : elle évite de créer un enregistrement pour chaque domaine sans DNSSEC.

## Prouver qu'une zone fille n'est pas signée

Beaucoup de zones n'utilisent pas DNSSEC. Le parent prouve alors, avec NSEC ou NSEC3, qu'il n'y a **pas de DS** pour elles. Cette preuve est essentielle, comme le montre cette attaque.

```echange
titre: Un attaquant essaie d'effacer le DS
acteurs: Résolveur | Attaquant | Zone .fr
Résolveur > Zone .fr : DS de exemple.fr ? :: Le résolveur veut savoir si `exemple.fr` est signée. En réalité, elle l'est.
Zone .fr x> Résolveur : DS :: La vraie réponse contient le DS et sa signature. L'attaquant la bloque.
Attaquant !> Résolveur : « pas de DS » :: Il prétend que la zone n'est pas signée. Il espère pouvoir ensuite envoyer de fausses adresses sans être contrôlé.
Résolveur = où est la preuve ? :: Une absence de DS doit venir avec un NSEC ou un NSEC3 **signé par `.fr`**. L'attaquant n'a pas la clé de `.fr`.
Résolveur = rejette la réponse :: Le mensonge est repéré. L'attaquant peut bloquer le service, mais il ne peut pas imposer une fausse adresse.
```

Le résolveur distingue donc deux situations :

```duel
titre: Deux zones sans validation réussie
# Insecure (non sécurisée)
- Le parent **prouve** qu'il n'y a pas de DS
- La situation est normale
- Les réponses sont acceptées, sans garantie
# Bogus (invalide)
- La chaîne devrait fonctionner, mais elle échoue
- C'est une attaque ou une panne
- Le client reçoit SERVFAIL
```

## À retenir

- NSEC signe les **intervalles** entre les noms, et la clé peut rester hors ligne.
- Une réponse NXDOMAIN prouve l'absence du nom **et** celle d'un wildcard.
- NSEC3 cache les noms derrière des empreintes, mais on peut les retrouver en essayant une longue liste de noms probables.
- Sans preuve signée de l'absence de DS, un attaquant ferait passer une zone signée pour une zone qui ne l'est pas.

## Questions types

? Une zone signée renvoie un NSEC qui va de alpha à delta. Que prouve-t-il ?
! Il prouve qu'aucun nom n'existe entre alpha et delta dans l'ordre de la zone. Le nom bravo, par exemple, est donc absent. Le NSEC est signé, donc un attaquant ne peut pas inventer un tel intervalle.

? Une zone utilise NSEC3 pour cacher ses noms. Pourquoi un attaquant peut-il encore en retrouver ?
! Il interroge la zone et récolte les empreintes des noms. Il calcule ensuite, sur sa propre machine, les empreintes d'une liste de noms probables. Quand deux empreintes sont égales, il a trouvé un nom. Seuls les noms difficiles à deviner restent cachés.

? Pour un nom inexistant, une réponse signée contient souvent deux NSEC au lieu d'un. Pourquoi ?
! Le premier prouve que le nom demandé n'existe pas. Le second prouve qu'aucun wildcard n'aurait pu répondre à sa place. Sans lui, un attaquant pourrait cacher l'existence d'un wildcard. Parfois, un seul NSEC couvre les deux.

? Quelle est la différence entre une zone insecure et une zone bogus ?
! Pour une zone insecure, le parent prouve qu'il n'y a pas de DS. Ses réponses sont acceptées, sans garantie. Pour une zone bogus, la chaîne de confiance devrait fonctionner mais échoue. Le résolveur soupçonne une attaque ou une panne et répond SERVFAIL.
