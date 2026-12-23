# Le DNS : origine et place dans la pile

**Le DNS est une base de données répartie. C'est un protocole d'application, qui utilise UDP et TCP.**

## Avant le DNS

Un fichier unique, `hosts.txt`, donnait l'adresse de chaque machine. Il a cessé de convenir :

- **charge** : tout le monde téléchargeait le fichier entier ;
- **cohérence** : les copies étaient déjà périmées à l'arrivée ;
- **conflits** : deux machines pouvaient demander le même nom.

Le fichier `/etc/hosts` en est la trace.

## Une base de données répartie

- Clé : un nom hiérarchique. Valeur : des enregistrements typés, avec un TTL.
- Chaque organisation gère sa zone. Tout le monde peut la lire.
- Une adresse IP n'est qu'un type de réponse parmi d'autres.

## Pourquoi l'application, et pourquoi UDP

- Le DNS utilise le transport : il est donc **au-dessus**, dans la couche application.
- **UDP** : pas de connexion à ouvrir avant chaque résolution, pas d'état par client. Port 53.
- **TCP** : réponse tronquée (drapeau TC) et transfert de zone. Sa prise en charge est obligatoire.

## Questions types

? Le DNS donne des adresses IP. Pourquoi n'est-il pas dans la couche réseau ?
! Il n'achemine aucun paquet. Il utilise UDP et TCP comme n'importe quelle application.

? Quel problème du fichier unique la délégation règle-t-elle ?
! Chaque organisation modifie sa zone sans passer par un point central, et deux organisations ne peuvent pas se disputer un même nom.
