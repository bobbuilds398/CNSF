# Trames, MTU et erreurs

**Délimiter, limiter la taille, contrôler : les trois tâches de la mise en trames.**

## Délimiter

- Le récepteur doit savoir où commence et où finit chaque trame.
- Méthode courante : un octet spécial. S'il apparaît dans les données, on le précède d'un octet d'**échappement**, retiré à l'arrivée. L'octet d'échappement est traité de la même façon s'il apparaît dans les données.

## La MTU

- C'est la plus grande taille de paquet transportable dans une trame. Ethernet ordinaire : **1500 octets**.
- Sur un médium partagé, une taille maximale évite aussi qu'une station monopolise le canal.

| Paquet trop grand | IPv4 | IPv6 |
| --- | --- | --- |
| Qui fragmente ? | La source ou un routeur | La source seulement |
| Le routeur, sinon | Jette et prévient, si la fragmentation est interdite | Jette et prévient toujours |
| Qui réassemble ? | La destination | La destination |

Un seul fragment perdu : tout le paquet est perdu.

## Détecter ou corriger

| Code | Distance de Hamming | Capacité |
| --- | --- | --- |
| Bit de parité | 2 | Détecte 1 erreur |
| Code de Hamming | 3 | Détecte 2 erreurs, **ou** en corrige 1 |
| CRC de 32 bits | Dépend de la longueur | Détecte les erreurs, dont les rafales courtes |

- Avec une distance d : on détecte d − 1 erreurs, ou on en corrige (d − 1) / 2, arrondi en dessous.
- **Corriger** à l'arrivée : utile si les erreurs sont fréquentes ou le trajet long (radio, satellite).
- **Détecter et retransmettre** : suffisant si les erreurs sont rares (Ethernet classique).
- Ethernet jette la trame fausse, sans prévenir. Le Wi-Fi retransmet s'il ne reçoit pas d'ACK.

## Questions types

? Pourquoi un routeur ne réassemble-t-il pas les fragments ?
! Ils peuvent passer par d'autres routeurs. Attendre et stocker les morceaux le ralentirait.

? Un code a une distance de 5. Que peut-il faire ?
! La distance est le nombre de bits qui séparent au moins deux mots valides. Avec 5, jusqu'à 4 bits faux ne donnent jamais un autre mot valide : l'erreur se voit. Avec 2 bits faux au plus, le mot d'origine reste le plus proche : on peut corriger.
