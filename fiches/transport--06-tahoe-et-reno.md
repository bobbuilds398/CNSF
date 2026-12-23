<!-- avancé -->
# Tahoe et Reno

**On accélère tant que tout passe. On freine à la première perte.**

## Les deux mots à connaître

- **Fenêtre de congestion** : nombre de segments que l'émetteur peut avoir en route sans avoir reçu leur ACK.
- **Seuil** : limite sous laquelle la fenêtre grandit vite, et à partir de laquelle elle grandit lentement.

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

Exemple : la fenêtre est de 16 et le délai de retransmission expire. Le seuil passe à 8, la moitié de 16, et la fenêtre repart de 1. Elle double jusqu'à 8, puis augmente de 1 par RTT.

## Pourquoi Reno est plus souple

- Un ACK dupliqué est envoyé quand un segment arrive **hors séquence** : des données passent donc encore.
- Reno renvoie aussitôt le segment manquant (retransmission rapide), puis reprend à la moitié (récupération rapide).

## Précision

- Trois ACK dupliqués restent un signal de congestion **possible** : Reno ralentit quand même.
- Certaines présentations simplifiées de Tahoe ne parlent que du délai expiré. La version de 1988 utilisait déjà la retransmission rapide, puis repartait de 1.

## Questions types

? Pourquoi dit-on « démarrage lent » alors que la fenêtre double ?
! Il part d'une très petite fenêtre, au lieu d'envoyer d'un coup tout ce que le récepteur accepte.

? La fenêtre de congestion est de 20 segments. L'émetteur, qui utilise Reno, reçoit trois ACK dupliqués. Que fait-il, étape par étape ?
! 1) Il en déduit qu'un segment est perdu, mais que les suivants arrivent : la congestion est modérée. 2) Il renvoie aussitôt le segment manquant. 3) Il divise la fenêtre par deux : 20 / 2 = 10. Le seuil prend la même valeur. 4) La fenêtre est déjà au seuil, donc pas de démarrage lent : elle grandit d'un segment par RTT, soit 10, 11, 12… Tahoe, lui, serait reparti de 1.
