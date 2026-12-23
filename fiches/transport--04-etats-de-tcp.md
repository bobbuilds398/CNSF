# Ouvrir et fermer une connexion TCP

**Trois segments pour ouvrir. Un FIN par sens pour fermer.**

## L'ouverture

{{fig:ouverture}}

- Chaque côté annonce son numéro initial avec SYN. L'autre l'acquitte avec ce numéro **+ 1**.
- Le serveur attend dans l'état LISTEN. Après l'échange, les deux côtés sont égaux.
- Les deux côtés peuvent aussi ouvrir en même temps : TCP a prévu ce cas.

## La fermeture

| Côté qui ferme en premier | Autre côté |
| --- | --- |
| Envoie FIN, passe en FIN-WAIT-1 | Reçoit FIN, passe en CLOSE-WAIT |
| Reçoit l'ACK, passe en FIN-WAIT-2 | Peut encore **envoyer** ses données |
| Reçoit le FIN, répond ACK, passe en TIME-WAIT | Envoie son FIN, passe en LAST-ACK |
| Attend 2 × MSL, puis efface tout | Reçoit l'ACK, efface tout |

FIN veut dire « je n'ai plus rien à envoyer », pas « je n'écoute plus » : la connexion est à moitié fermée.

## Lire un état bloqué

- **CLOSE-WAIT** qui s'accumule : le programme local oublie de fermer.
- **TIME-WAIT** : ce côté a fermé en premier. Cet état est normal.

## Pourquoi TIME-WAIT

1. Pouvoir répondre si le dernier ACK s'est perdu.
2. Laisser disparaître les vieux segments avant de réutiliser les mêmes ports.

La norme fixe la MSL à 2 minutes. Des systèmes choisissent moins : Linux attend 60 secondes en tout.

## RST

Il annonce que la connexion n'existe pas ici, par exemple après un redémarrage. Tout est effacé aussitôt.

## Questions types

? Le client envoie SYN avec le numéro 1000. Que contient la réponse du serveur ?
! Un SYN avec le numéro initial choisi par le serveur, et un ACK de valeur 1001. Le SYN compte pour un numéro : 1001 signifie « j'ai reçu 1000, j'attends 1001 ».

? Quelle différence entre FIN et RST ?
! FIN ferme proprement un sens, après les dernières données. RST interrompt les deux sens immédiatement.
