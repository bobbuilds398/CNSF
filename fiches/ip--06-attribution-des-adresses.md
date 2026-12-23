# Qui attribue les adresses IP ?

**De l'IANA à l'abonné, chaque niveau délègue une partie de ses blocs.**

## La chaîne

| Niveau | Rôle |
| --- | --- |
| IANA, une fonction de l'ICANN | Répartit les grands blocs |
| RIR, registre régional | Il y en a cinq. Le RIPE NCC couvre l'Europe, le Moyen-Orient et une partie de l'Asie centrale |
| LIR, souvent un opérateur | Reçoit des blocs et les distribue |
| Abonné | Reçoit une adresse ou un préfixe |

## Deux sortes d'adresses pour une entreprise

- **Liées à l'opérateur** : on les rend si l'on change d'opérateur.
- **Indépendantes de l'opérateur** : on les garde, mais chacune ajoute une route dans Internet.

## La pénurie d'IPv4

- IANA : derniers grands blocs distribués en 2011.
- RIPE NCC : réserve libre épuisée le 25 novembre 2019. Il reste une liste d'attente pour de petits blocs récupérés.
- Solutions : racheter des adresses, partager avec un NAT, passer à IPv6.

## Questions types

? Pourquoi distribuer les adresses de façon hiérarchique ?
! Un opérateur annonce un seul préfixe pour tous ses clients. Les tables de routage restent plus petites.

? Peut-on encore obtenir un grand bloc IPv4 auprès du RIPE NCC ?
! Non. Il faut l'acheter ou le louer à une organisation qui en possède. L'IPv6 reste disponible.
