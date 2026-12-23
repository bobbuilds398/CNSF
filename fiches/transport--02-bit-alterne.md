# Le protocole du bit alterné

**Un message à la fois, un numéro qui vaut 0 ou 1 : c'est le plus simple des protocoles fiables.**

## Le fonctionnement

1. L'émetteur envoie le message 0 et lance un minuteur.
2. Le récepteur livre le message et renvoie ACK 0.
3. L'émetteur passe au message 1, et ainsi de suite.
4. Sans ACK à temps, l'émetteur **retransmet avec le même numéro**.

## Quand quelque chose se perd

| Perte | Ce qui se passe |
| --- | --- |
| Le message | Le minuteur expire, le message est renvoyé |
| L'ACK | Le message est renvoyé, le récepteur reconnaît la copie, la **jette** et **renvoie l'ACK** |

Sans numéro, le récepteur ne saurait pas si le second message est une copie ou un nouveau message identique.

## Choisir le délai

- Il doit être supérieur au RTT, avec une marge. Trop court : des copies inutiles. Trop long : une reprise lente.
- Pour mesurer le RTT, l'émetteur peut dater son message, et le récepteur renvoie cette date. Une seule horloge suffit donc.

## La limite

L'émetteur passe son temps à attendre. Avec un ACK très court :

`utilisation = temps d'envoi / (temps d'envoi + RTT)`

Pour 1 ms d'envoi et 19 ms de RTT, elle vaut 5 %.

## Questions types

? Pourquoi un seul bit suffit-il ?
! Un seul message est en attente à la fois. Il faut seulement distinguer le message courant du précédent. Cela suppose que le lien ne change pas l'ordre des messages.

? Le récepteur attend le message 1 et reçoit le message 0. Que fait-il ?
! Il le jette, car il l'a déjà livré, et renvoie ACK 0. Son ACK précédent s'est sans doute perdu.
