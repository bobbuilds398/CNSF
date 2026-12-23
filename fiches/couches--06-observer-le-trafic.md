# Observer le trafic avec Wireshark

**Wireshark copie les trames que la carte réseau reçoit et les affiche couche par couche.**

## Les deux filtres

| Filtre | Quand | Exemple |
| --- | --- | --- |
| De capture | Avant : choisit ce qui est enregistré | `port 53` |
| D'affichage | Après : choisit ce qui est montré | `dns`, `ip.addr == 192.0.2.1`, `tcp.port == 443` |

Les deux syntaxes sont **différentes**.

## Ce qu'on voit, ce qu'on ne voit pas

- Sur un commutateur : ses propres trames et les diffusions, pas les échanges entre voisins.
- Sur un Wi-Fi ouvert : les trames des autres sont captables, car elles sont en clair.
- Avec TLS : les adresses, les ports, les tailles et en général le nom du site restent visibles, pas le contenu.

## Lire une capture

1. Repérer l'échange DNS : la requête, puis la réponse avec le même identifiant.
2. Repérer l'ouverture TCP : SYN, SYN et ACK, ACK.
3. Suivre le flux TCP pour lire l'échange complet.

## À retenir

- On ne capture que sur un réseau où l'on est autorisé à le faire.

## Questions types

? Comment afficher seulement le trafic d'une machine ?
! Avec le filtre d'affichage `ip.addr == ` suivi de son adresse.

? Pourquoi une réponse DNS porte-t-elle le même identifiant que la requête ?
! Pour que le client associe la réponse à sa question. C'est aussi un petit obstacle pour un attaquant qui ne voit pas la requête.
