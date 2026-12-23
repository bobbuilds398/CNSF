<!-- avancé -->
# Tahoe et Reno

**On accélère tant que tout passe. On freine à la première perte.**

{{fig:fenetre}}

## Les deux vitesses

| Phase | Condition | Croissance |
| --- | --- | --- |
| Démarrage lent | Fenêtre < seuil | Double à chaque RTT |
| Évitement de congestion | Fenêtre ≥ seuil | + 1 segment par RTT |

## Les réactions

| Événement | Tahoe | Reno |
| --- | --- | --- |
| Délai expiré | Seuil = moitié, fenêtre = 1 | Seuil = moitié, fenêtre = 1 |
| Trois ACK dupliqués | Seuil = moitié, fenêtre = 1 | Seuil = moitié, fenêtre = **moitié** |

Avec une fenêtre de 16 : le seuil passe à 8. Après un délai expiré, la fenêtre repart de 1.

## Pourquoi Reno est plus souple

- Un ACK dupliqué est envoyé quand un segment arrive **hors séquence** : des données passent donc encore.
- Reno renvoie aussitôt le segment manquant (retransmission rapide), puis reprend à la moitié (récupération rapide).

## Précision

- Trois ACK dupliqués restent un signal de congestion **possible** : Reno ralentit quand même.
- Certaines présentations simplifiées de Tahoe ne parlent que du délai expiré. La version de 1988 utilisait déjà la retransmission rapide, puis repartait de 1.

## Questions types

? Pourquoi dit-on « démarrage lent » alors que la fenêtre double ?
! Il part d'une très petite fenêtre, au lieu d'envoyer d'un coup tout ce que le récepteur accepte.

? Fenêtre de 20, trois ACK dupliqués avec Reno. Et ensuite ?
! Le seuil et la fenêtre passent à 10, puis la fenêtre augmente d'environ 1 par RTT.
