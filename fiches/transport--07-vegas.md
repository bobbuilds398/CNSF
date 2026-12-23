<!-- avancé -->
# TCP Vegas

**Reno attend la perte. Vegas surveille le RTT pour ralentir avant elle.**

## L'idée

Un RTT qui augmente signifie que les paquets attendent dans les files. La congestion approche.

## Le calcul

- RTT minimal observé : le chemin quand les files sont vides.
- Débit attendu = fenêtre / RTT minimal.
- Débit réel = fenêtre / RTT mesuré.

| Écart entre les deux | Lecture | Action |
| --- | --- | --- |
| Petit (sous le premier seuil) | Files presque vides | Fenêtre + 1 |
| Moyen | Bon équilibre | Rien |
| Grand (au-dessus du second seuil) | Files qui se remplissent | Fenêtre − 1 |

Deux seuils, et non un seul, évitent d'osciller sans arrêt.

## Ce que Vegas remplace

- La phase d'**évitement de congestion**. Le démarrage lent est gardé, sous une forme plus prudente, et les pertes sont détectées plus tôt.

## Sa limite

Face à des connexions Reno, Vegas recule dès que les files se remplissent, et Reno prend la place. C'est une des raisons de son faible déploiement.

## Questions types

? Quel signal Vegas utilise-t-il, et pourquoi est-il plus précoce ?
! L'augmentation du RTT. Les files se remplissent avant de déborder : le délai augmente donc avant la première perte.

? Pourquoi garder le RTT minimal ?
! Il sert de référence : c'est la meilleure estimation du trajet sans attente.
