# La fenêtre glissante et le contrôle de flux

**Envoyer plusieurs messages sans attendre, mais jamais plus que ce que le récepteur peut stocker.**

## Le principe

- Fenêtre de N : jusqu'à N messages envoyés et **pas encore acquittés**.
- Chaque ACK fait glisser la fenêtre et libère les copies gardées par l'émetteur.
- **ACK cumulatif** : « j'attends le 6 » confirme tout jusqu'au 5. Un ACK perdu est rattrapé par le suivant.

- Attention à la convention : dans le bit alterné, ACK 0 confirme le message 0. Ici, comme dans TCP, l'ACK donne le numéro du **prochain** message attendu.

## En cas de perte

| Méthode | Le récepteur | L'émetteur renvoie |
| --- | --- | --- |
| Go-Back-N | Jette ce qui suit le trou | Tout, à partir du message perdu |
| Retransmission sélective | Garde ce qui suit le trou | Le message perdu seulement |

Exemple : 1 à 6 envoyés, 3 perdu. Go-Back-N renvoie 3, 4, 5, 6. La retransmission sélective renvoie 3.

## Quelle taille de fenêtre ?

`fenêtre = débit × RTT`

100 Mbit/s et 40 ms : 4 Mbit, soit **500 ko**. En dessous, le lien reste en partie inutilisé.

## Le contrôle de flux

- Le récepteur annonce l'espace libre dans sa mémoire.
- L'émetteur ne dépasse jamais cette limite. À 0, il s'arrête.
- Les ACK gèrent la mémoire de l'émetteur, la fenêtre annoncée gère celle du récepteur.

## Questions types

? Une fenêtre de 15 veut-elle dire que le prochain numéro est 15 ?
! Non. Elle limite la quantité de messages en attente d'ACK. Elle ne donne pas de numéro.

? Le bit alterné est-il une fenêtre glissante ?
! Oui, avec une fenêtre de taille 1 : un seul message peut être en attente d'ACK. L'émetteur ne passe au suivant qu'après l'avoir reçu.
