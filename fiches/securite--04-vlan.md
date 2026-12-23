# Les VLAN

**Un même commutateur, plusieurs réseaux locaux séparés par logiciel.**

## Le principe

- Chaque port est placé dans un VLAN. Une diffusion ne sort pas de son VLAN.
- Deux VLAN communiquent seulement **par un routeur**. On peut donc filtrer ce passage.
- Usages : séparer invités, postes de travail, téléphones, serveurs, objets connectés.

## Relier deux commutateurs

- Un seul lien (*trunk*) transporte plusieurs VLAN.
- Chaque trame reçoit une **étiquette 802.1Q** de 4 octets, avec un numéro sur 12 bits : 4094 VLAN utilisables. Exception fréquente : un VLAN dit natif circule sans étiquette.
- L'étiquette est retirée avant d'atteindre une machine ordinaire.

| Port | Trames | Relie |
| --- | --- | --- |
| D'accès | Sans étiquette, un seul VLAN | Une machine |
| *Trunk* | Avec étiquette, plusieurs VLAN | Un commutateur, un routeur |

## Les précautions

- Un port de machine doit rester un port d'accès : s'il devient un *trunk*, il atteint plusieurs VLAN.
- Sur un *trunk*, n'autoriser que les VLAN utiles.
- Un VLAN sépare. Il ne chiffre pas.

## Questions types

? Deux machines du même commutateur, dans des VLAN différents, peuvent-elles se parler ?
! Oui, mais en passant par un routeur, qui peut filtrer.

? Pourquoi étiqueter les trames entre commutateurs ?
! Le second commutateur doit savoir à quel VLAN appartient chaque trame reçue sur ce lien commun.
