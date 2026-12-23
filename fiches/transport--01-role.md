# Le rôle de la couche transport

**Le transport relie deux programmes. Chaque protocole de transport offre des garanties différentes.**

## Pourquoi plusieurs protocoles

| | Transfert de fichier | Appel vocal |
| --- | --- | --- |
| Besoin principal | Copie exacte | Délai court |
| Une perte | Il faut retransmettre | On l'accepte |
| Choix courant | TCP | UDP |

Attention : dire « le transport est fiable » est **faux**. TCP l'est, UDP ne l'est pas.

## Ports et sockets

- **Port** : numéro de 16 bits qui désigne le programme sur une machine.
- **Socket** : une extrémité de l'échange (adresse, port, protocole).
- Une connexion TCP est identifiée par quatre valeurs : adresse et port de chaque côté.

## Dans presque tous les en-têtes

- Le port source et le port de destination.
- Une somme de contrôle.

Le reste (numéros de séquence, drapeaux, fenêtre) dépend du protocole.

## Les trois phases d'une connexion

1. **Établissement** : trouver l'autre, fixer les paramètres, réserver la mémoire.
2. **Transfert** : échanger les données et les ACK.
3. **Fermeture** : libérer la mémoire.

UDP n'a que le transfert. L'« état de la connexion » désigne la mémoire réservée. Dans chaque phase, l'autre peut disparaître : il faut un délai maximal.

## Questions types

? La couche transport garantit-elle une livraison fiable et ordonnée ?
! Non, pas en général. TCP le fait, UDP ne le fait pas.

? Deux onglets ouvrent le même site. Comment TCP les distingue-t-il ?
! Par le port source du navigateur, différent pour chaque connexion.
