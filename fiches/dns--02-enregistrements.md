# Les enregistrements DNS

**À chaque nom correspond un ensemble d'enregistrements. Chacun a un type, une valeur et une durée de vie.**

:::situation
Karim ouvre une boulangerie en ligne et réserve `exemple.fr`. Son site est sur une machine à l'adresse 192.0.2.17. Son courrier est géré par deux autres machines, `mx1` et `mx2`. Un seul nom doit donc mener à plusieurs endroits, selon que l'on veut **voir le site** ou **envoyer un message**. Comment l'écrire dans le DNS ?
:::

## Les mots à connaître

- **Enregistrement** : une ligne de la base de données du DNS. Elle attache une valeur à un nom.
- **Type** : la nature de cette valeur, par exemple une adresse ou un serveur de courrier. Celui qui interroge précise toujours le type voulu.
- **Zone** : l'ensemble des enregistrements qu'une organisation gère dans un même fichier.
- **Sommet de la zone** : le nom de la zone elle-même, ici `exemple.fr`.

## Lire une ligne de zone

Tous les enregistrements ont la même forme. Prenons celui-ci :

`exemple.fr. 3600 IN MX 10 mx1.exemple.fr.`

```champs
titre: Une ligne de zone, champ par champ
Nom : exemple.fr.! {5} | 3600~ {3} | IN~ {2} | MX~ {2} | 10 mx1…~ {5} :: De quel nom parle-t-on ? Ici, du sommet de la zone. Dans un fichier de zone, `@` est un raccourci pour ce nom, appelé l'origine.
TTL : exemple.fr.~ {5} | 3600! {3} | IN~ {2} | MX~ {2} | 10 mx1…~ {5} :: Ce champ s'appelle le TTL. Combien de secondes peut-on garder cette donnée en mémoire ? Ici, 3600 secondes, soit une heure.
Classe : exemple.fr.~ {5} | 3600~ {3} | IN! {2} | MX~ {2} | 10 mx1…~ {5} :: Ce champ s'appelle la classe. `IN` veut dire Internet. En pratique, c'est presque toujours cette valeur.
Type : exemple.fr.~ {5} | 3600~ {3} | IN~ {2} | MX! {2} | 10 mx1…~ {5} :: Quelle sorte de donnée ? Ici, un serveur de courrier.
Valeur : exemple.fr.~ {5} | 3600~ {3} | IN~ {2} | MX~ {2} | 10 mx1…! {5} :: La donnée elle-même. Pour un MX, c'est une préférence (10), puis le nom complet du serveur, `mx1.exemple.fr.`
```

## Les types courants

| Type | Ce qu'il contient |
| --- | --- |
| A | Une adresse IPv4, sur 32 bits |
| AAAA | Une adresse IPv6, sur 128 bits, soit quatre fois plus |
| CNAME | Un alias : le vrai nom à interroger à la place |
| MX | Un serveur de courrier, avec une préférence |
| NS | Un serveur de noms qui fait autorité pour la zone, c'est-à-dire qui détient ses vraies données |
| SOA | La fiche d'identité de la zone |
| PTR | Le nom associé à une adresse, pour le DNS inverse |
| TXT | Du texte libre, utilisé par SPF par exemple |

## CNAME : « ce nom est un surnom »

Karim loue une boutique toute faite chez un prestataire. Il veut que `shop.exemple.fr` y mène, même si le prestataire change un jour d'adresse. Il publie donc un alias.

```echange
titre: Suivre un alias
acteurs: Résolveur | exemple.fr | example.com
Résolveur > exemple.fr : shop.exemple.fr ? :: Le résolveur cherche une adresse IPv4 pour ce nom.
exemple.fr > Résolveur : vois k.example.com :: Le serveur répond par un CNAME : « le vrai nom est `k.example.com` ». La cible peut se trouver dans n'importe quelle zone.
Résolveur > example.com : k.example.com ? :: Le résolveur recommence avec le vrai nom, auprès du prestataire.
example.com > Résolveur : 198.51.100.7 :: Si le prestataire change cette adresse, Karim n'a rien à modifier.
```

:::piege
« Je mets un CNAME sur `exemple.fr` lui-même. » C'est interdit. Un nom qui porte un CNAME ne doit porter **aucune autre donnée** (sauf celles de DNSSEC, un ajout qui signe les réponses et qui a ses propres fiches), car l'alias dit « pour tout, va voir là-bas ». Or le sommet d'une zone porte obligatoirement un SOA et des NS. Certains hébergeurs contournent la règle : ils proposent un faux alias, et publient en réalité des adresses A et AAAA calculées.
:::

## MX : où livrer le courrier

La préférence est un **ordre de passage**, pas une note : la valeur **la plus basse** est essayée en premier.

```echange
titre: Envoyer un message à karim@exemple.fr
acteurs: DNS | Serveur / d'envoi | mx1 | mx2
Serveur d'envoi > DNS : MX ? :: Le serveur de l'expéditeur demande où livrer le courrier du domaine.
DNS > Serveur d'envoi : 10 mx1 / 20 mx2 :: Deux serveurs sont publiés, avec leur préférence. Le serveur demande aussi leurs adresses.
Serveur d'envoi x> mx1 : connexion :: 10 est plus petit que 20, donc `mx1` passe en premier. Ici, il est en panne.
Serveur d'envoi > mx2 : message :: `mx2` sert de secours. Il reçoit le message, une seule remise suffit.
```

- À préférence égale, l'expéditeur choisit au hasard. La charge se répartit entre les serveurs.
- S'il n'y a **aucun MX**, l'expéditeur tente l'adresse A ou AAAA du domaine.

## SOA : tenir les copies à jour

Une zone est servie par plusieurs serveurs. L'administrateur modifie le **primaire**, et les **secondaires** en prennent une copie. Le SOA contient les réglages de cette copie.

| Champ | Rôle |
| --- | --- |
| Serial | Numéro de version de la zone |
| Refresh | Délai entre deux vérifications par un secondaire |
| Retry | Délai avant un nouvel essai, si le primaire n'a pas répondu |
| Expire | Durée après laquelle un secondaire coupé du primaire cesse de servir la zone |
| Minimum | Durée de cache des réponses **négatives** (« ce nom n'existe pas »), sauf si le TTL du SOA est plus court |

Le SOA donne aussi une adresse de contact, écrite comme un nom de domaine. Le premier point y remplace l'arobase : `admin.exemple.fr.` veut dire admin@exemple.fr.

```echange
titre: Pourquoi il faut augmenter le Serial
acteurs: Secondaire | Primaire
Primaire = modifié, Serial resté à 41 :: Karim change l'adresse du site, mais oublie le Serial.
Secondaire > Primaire : quel est ton Serial ? :: Le délai Refresh est écoulé, le secondaire vérifie.
Primaire > Secondaire : 41 :: Le secondaire a déjà la version 41. Il conclut que rien n'a changé et garde l'**ancienne** adresse.
Primaire = Serial passé à 42 :: Karim corrige son oubli.
Secondaire > Primaire : quel est ton Serial ? :: Vérification suivante.
Primaire > Secondaire : 42 :: 42 est plus récent que 41 : il faut une nouvelle copie.
Primaire > Secondaire : copie de la zone :: Le secondaire demande et reçoit la zone. Les deux serveurs répondent enfin la même chose.
```

En pratique, le primaire prévient souvent les secondaires dès qu'il charge une nouvelle version, par un message **NOTIFY**. Le délai Refresh sert alors de filet de sécurité. Dans les deux cas, le secondaire compare le Serial.

## SPF : qui a le droit d'envoyer

N'importe qui peut écrire `karim@exemple.fr` comme expéditeur. SPF permet au domaine de publier, dans un enregistrement TXT, la liste des serveurs autorisés à envoyer son courrier. La fin de la liste dit quoi penser des autres.

| Fin | Sens pour un serveur absent de la liste |
| --- | --- |
| `-all` | Il n'est pas autorisé : échec franc |
| `~all` | Il n'est probablement pas autorisé : échec modéré |
| `?all` | Le domaine ne se prononce pas |
| `+all` | Il est autorisé, comme tout le monde |

Avec `~all`, le destinataire accepte souvent le message, mais s'en méfie.

Attention : SPF contrôle l'adresse donnée pendant l'échange entre serveurs, appelée **expéditeur d'enveloppe**. Il ne contrôle pas la ligne « De : » que lit le destinataire. Un autre mécanisme, DMARC, vérifie que les deux domaines correspondent.

Pour lire la liste, il faut parfois interroger encore le DNS :

- `ip4` donne directement une adresse : il n'y a rien à chercher ;
- `mx` veut dire « mes serveurs de courrier » : il faut demander leurs noms, puis leurs adresses ;
- `include` veut dire « applique aussi la liste publiée par cet autre domaine » : il faut aller la lire.

Ces recherches prennent du temps, d'où une limite.

:::exemple
L'évaluation est limitée à **10 termes** qui déclenchent des requêtes DNS, comme `include`, `a` ou `mx`. Les termes `ip4`, `ip6` et `all` ne comptent pas. Karim publie :

`v=spf1 mx include:a.example include:b.example -all`

Le terme `mx` compte pour 1, et les deux `include` pour 2. La liste de `a.example` contient elle-même 3 `include`, et celle de `b.example` en contient 4. Supposons que ces 7 listes ne contiennent que des adresses. Total : 1 + 2 + 3 + 4 = **10**. Karim est juste à la limite. Un `include` de plus, et l'évaluation se termine par une erreur.
:::

## À retenir

- Un enregistrement, c'est un nom, un TTL, une classe, un type et une valeur.
- Un CNAME exclut toute autre donnée : jamais au sommet d'une zone.
- Pour les MX, la préférence la plus basse passe en premier.
- Si l'on oublie d'augmenter le Serial, les serveurs secondaires gardent l'ancienne version.

## Questions types

? Un domaine publie deux MX, de préférence 10 et 20. Lequel est contacté en premier, et à quoi sert l'autre ?
! Celui de préférence 10, car la valeur la plus basse est prioritaire. L'autre sert de secours : l'expéditeur l'essaie si le premier ne répond pas. Les valeurs donnent un ordre, elles ne répartissent pas les messages en proportion.

? Karim veut que exemple.fr soit un alias du nom fourni par son hébergeur. Pourquoi le CNAME est-il refusé ?
! Parce que exemple.fr est le sommet de la zone. Il porte obligatoirement un SOA et des NS. Or un nom qui porte un CNAME ne doit porter aucune autre donnée. Karim peut mettre un alias sur www.exemple.fr, et des enregistrements A et AAAA au sommet.

? Un administrateur modifie sa zone sur le primaire, mais oublie d'augmenter le Serial. Que voient les visiteurs ?
! Cela dépend du serveur interrogé. Le primaire donne la nouvelle valeur. Les secondaires comparent les numéros, ne voient aucun changement et gardent l'ancienne valeur. Les réponses diffèrent d'un visiteur à l'autre, ce qui rend la panne difficile à comprendre.

? Un domaine publie un SPF qui se termine par ~all. Un message arrive d'un serveur absent de la liste. Que doit en penser le destinataire ?
! Le serveur n'est probablement pas autorisé : c'est un échec modéré. Le destinataire accepte souvent le message, mais le traite avec méfiance. Avec -all, le domaine affirmerait que le serveur n'est pas autorisé.
