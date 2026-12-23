# Interroger le DNS avec dig

**dig pose une question DNS et montre la réponse complète, drapeaux compris.**

## Les commandes utiles

| Commande | Usage |
| --- | --- |
| `dig www.exemple.fr` | Demander l'adresse IPv4 |
| `dig exemple.fr MX` | Demander un autre type |
| `dig @192.0.2.53 exemple.fr SOA` | Interroger un serveur précis |
| `dig +trace www.exemple.fr` | Suivre la délégation depuis la racine |
| `dig -x 192.0.2.17` | Recherche inverse |
| `dig +dnssec exemple.fr` | Afficher aussi les signatures |
| `dig +cd exemple.fr` | Demander de ne pas valider |

## Lire les drapeaux

| Drapeau | Sens |
| --- | --- |
| qr | C'est une réponse |
| aa | Le serveur fait autorité |
| rd | Le client a demandé la récursion |
| ra | Le serveur propose la récursion |
| ad | Le résolveur a validé avec DNSSEC |
| tc | Réponse tronquée : recommencer en TCP |

## Diagnostiquer

- **NXDOMAIN** : le nom n'existe pas.
- **NOERROR** sans réponse : le nom existe, mais pas ce type.
- **SERVFAIL**, mais réponse avec `+cd` : la validation DNSSEC échoue.
- Réponses différentes entre un résolveur et le serveur de la zone : le plus souvent, un cache n'a pas encore expiré.

## Questions types

? Une réponse porte « qr rd » sans « ra ». Qui a répondu ?
! Un serveur qui ne fait pas de récursion, comme un serveur racine ou de premier niveau. Il renvoie vers d'autres serveurs.

? Comment savoir quand une modification sera visible partout ?
! Au plus tard après un TTL complet, compté depuis la mise à jour de tous les serveurs de la zone : c'est l'ancien TTL qui compte. Le TTL affiché par un résolveur ne renseigne que sur son propre cache.
