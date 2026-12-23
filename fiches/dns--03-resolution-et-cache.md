# Résolution et cache

**Une machine confie sa question à un résolveur. Celui-ci descend l'arbre depuis la racine, de délégation en délégation, et garde les réponses en cache.**

## Itératif ou récursif

{{fig:resolution}}

- **Récursif** : « donne-moi la réponse finale ». C'est ce que la machine demande au résolveur.
- **Itératif** : « donne-moi ce que tu sais ». Le serveur répond, ou renvoie vers un serveur mieux placé.
- La racine et les TLD ne font **que** de l'itératif : moins de charge, et le résolveur met les délégations en cache.

## Le cache et le TTL

- Le TTL est la durée **maximale** normale de conservation. Un cache peut garder moins longtemps. Seule exception : si les serveurs de la zone ne répondent plus, un résolveur peut servir un temps une donnée expirée (RFC 8767).
- Grâce au cache des délégations, la racine n'est presque jamais sollicitée : après un premier nom en `.fr`, le résolveur va directement aux serveurs de `.fr`.
- **Avant une migration**, baisser le TTL, puis attendre l'**ancien** TTL avant de changer l'adresse.

## Les réponses négatives

| Réponse | Sens |
| --- | --- |
| NXDOMAIN | Le nom n'existe pas, pour aucun type |
| NODATA (code NOERROR, réponse vide) | Le nom existe, mais pas avec ce type |

Elles sont mises en cache pendant `min(TTL du SOA, champ Minimum)`.

## Lire une réponse de dig

- `aa` : le serveur fait autorité. `rd` : récursion demandée. `ra` : récursion disponible.
- Un TTL qui baisse d'un appel à l'autre trahit une réponse issue d'un cache.

## À retenir

- « La propagation DNS » n'existe pas vraiment : ce sont des caches qui expirent, chacun à son heure.

## Questions types

? Une adresse change dans trois jours. Son TTL est de 86400 s. Que faire ?
! Baisser le TTL à 300 s au moins 24 h avant le changement, pour que les anciennes copies aient expiré. Changer l'adresse, puis remonter le TTL.

? Pourquoi la racine refuse-t-elle la récursion ?
! Pour rester légère. Elle renvoie vers le TLD, et le résolveur garde cette délégation en cache.

? NXDOMAIN ou NODATA : le nom a une adresse IPv4, on demande une adresse IPv6.
! NODATA : le nom existe, mais pas avec le type AAAA.
