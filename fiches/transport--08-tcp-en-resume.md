# TCP en résumé

**TCP transporte un flux d'octets fiable et ordonné, dans les deux sens.**

## Ce qui le distingue

- **Flux, pas messages** : deux envois de 100 octets peuvent arriver en une seule lecture. L'application marque elle-même ses limites.
- **Numérotation par octet** : l'ACK donne le prochain octet attendu.
- **Un seul format de segment** : SYN, ACK, FIN et RST sont des drapeaux.

## L'en-tête

| Champ | Rôle |
| --- | --- |
| Ports | Désigner les programmes |
| Numéro de séquence | Rang du premier octet du segment |
| Numéro d'acquittement | Prochain octet attendu, valable si ACK = 1 |
| Data Offset | Longueur de l'en-tête, de 20 à 60 octets |
| Drapeaux | SYN, ACK, FIN, RST… |
| Fenêtre | Espace libre chez celui qui envoie ce segment |
| Somme de contrôle | Détecter une corruption |

## Compter les octets

SYN = 1000, puis 500 octets : ils portent les numéros 1001 à 1500. L'ACK vaut **1501**. SYN et FIN comptent chacun pour un numéro.

## Les mécanismes réunis

| Besoin | Réponse de TCP |
| --- | --- |
| Fiabilité | Numéros, ACK, retransmission |
| Récepteur lent | Fenêtre annoncée |
| Réseau chargé | Fenêtre de congestion |
| Début commun | SYN, puis SYN+ACK, puis ACK |
| Fin propre | FIN dans chaque sens (« je n'ai plus rien à envoyer »), TIME-WAIT |

## Questions types

? Même si tous les liens sont parfaits, TCP reste-t-il utile ?
! Oui. Un routeur saturé jette encore des paquets, et il faut toujours adapter le débit au récepteur et au réseau.

? Que vaut le champ Fenêtre si le programme ne lit plus ses données ?
! Il diminue jusqu'à 0. L'émetteur s'arrête, puis vérifie de temps en temps si la place revient.
