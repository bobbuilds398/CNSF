# Les enregistrements DNS

**À chaque nom correspond un ensemble d'enregistrements. Chacun a un type, une valeur et une durée de vie.**

## Les types courants

| Type | Contenu |
| --- | --- |
| A | Adresse IPv4 (32 bits) |
| AAAA | Adresse IPv6 (128 bits) |
| CNAME | Alias : le nom canonique à interroger à la place |
| MX | Serveur de courrier, avec une préférence |
| NS | Serveur de noms faisant autorité pour la zone |
| SOA | Fiche d'identité de la zone |
| PTR | Nom associé à une adresse, pour le DNS inverse |
| TXT | Texte libre, utilisé par SPF par exemple |

## Les règles à connaître

- **CNAME** : un nom qui porte un CNAME ne porte aucune autre donnée (hors DNSSEC). On ne peut donc pas en mettre au sommet d'une zone, qui porte déjà SOA et NS.
- **MX** : la préférence **la plus basse** est essayée en premier. À égalité, la charge est répartie.
- **Sans MX**, l'expéditeur tente l'adresse A ou AAAA du domaine.

## Lire une ligne de zone

`exemple.fr. 3600 IN MX 10 mail.exemple.fr.`

Nom, TTL en secondes, classe (IN pour Internet), type, puis valeur. `@` désigne l'origine de la zone. L'adresse de contact du SOA est codée comme un nom de domaine : un point y remplace l'arobase.

## Le SOA

| Champ | Rôle |
| --- | --- |
| Serial | Version de la zone, à augmenter à chaque modification |
| Refresh, Retry, Expire | Rythme de synchronisation des serveurs secondaires |
| Minimum | Durée de cache des réponses **négatives** |

## SPF

SPF liste, dans un TXT, les serveurs autorisés à envoyer du courrier pour un domaine. `-all` demande un échec franc, `~all` un échec modéré. L'évaluation est limitée à 10 termes qui déclenchent des requêtes DNS.

## À retenir

- Oublier d'augmenter le Serial : les serveurs secondaires gardent l'ancienne version.

## Questions types

? Un domaine a deux MX, de préférence 10 et 20. Lequel est contacté en premier ?
! Celui de préférence 10, car la valeur la plus basse est prioritaire. L'autre sert de secours si le premier ne répond pas.

? Pourquoi ne peut-on pas mettre un CNAME au sommet d'une zone ?
! Le sommet porte obligatoirement SOA et NS. Or un nom avec un CNAME ne doit porter aucune autre donnée.

? Que se passe-t-il si l'on oublie d'augmenter le Serial ?
! Les serveurs secondaires croient avoir la bonne version et ne transfèrent pas la modification.
