# La congestion

**Le contrôle de flux protège le récepteur. Le contrôle de congestion protège les routeurs du chemin.**

## Comment elle apparaît

- Un lien de sortie reçoit plus qu'il ne peut émettre : la file s'allonge, le délai augmente.
- File pleine : les paquets suivants sont jetés.
- File immense : pas de perte, mais une attente si longue que les émetteurs retransmettent pour rien.

## L'effondrement

Les pertes causent des retransmissions, qui remplissent les files, qui causent des pertes. En octobre 1986, le débit entre deux sites proches de Berkeley est passé de 32 kbit/s à 40 bit/s.

## Pourquoi l'émetteur doit deviner

- Un routeur ne sait pas combien de flux le traversent, et n'a pas la place de les suivre.
- Les chemins changent.
- Envoyer des messages d'alerte ajouterait du trafic à un réseau plein.

Une extension, ECN, permet pourtant à un routeur de **marquer** un paquet au lieu de le jeter.

## Les deux indices

| Indice | Lecture | Réaction |
| --- | --- | --- |
| Délai de retransmission expiré | Presque rien ne passe | Freiner fort |
| Trois ACK dupliqués | Un segment perdu, les suivants arrivent | Freiner modérément |

## Combien envoyer

`en route ≤ min(fenêtre du récepteur, fenêtre de congestion)`

La première est annoncée. La seconde est une **estimation** de l'émetteur.

## Questions types

? Fenêtre du récepteur : 20. Fenêtre de congestion : 8. Déjà en route : 5. Combien peut-on envoyer ?
! La plus petite des deux fenêtres fixe la limite : 8 segments en route au maximum. Il y en a déjà 5, donc on peut encore en envoyer 8 − 5 = 3.

? Pourquoi agrandir les files ne suffit-il pas ?
! La file absorbe une pointe, mais pas une surcharge durable. Elle ajoute surtout du délai.
