<!-- avancé -->
# Couper ou détourner une connexion TCP

**Qui voit les numéros de séquence peut parler à la place d'une des deux machines.**

## Deux positions

| Position | Ce que l'attaquant sait |
| --- | --- |
| **Sur le chemin** | Adresses, ports et numéros de séquence : il les lit |
| **Hors du chemin** | Il doit les deviner |

## Couper : le faux RST

- Un vrai RST signale une connexion inconnue, par exemple après un redémarrage.
- Un faux RST avec le numéro attendu ferme la connexion : c'est un déni de service ciblé.
- Depuis la RFC 5961, un RST au numéro seulement approché déclenche une vérification. Cela protège surtout contre un attaquant hors du chemin.

## Détourner : l'injection

1. La victime demande une page.
2. L'attaquant répond avant le serveur, avec les bons numéros.
3. La vraie réponse porte des numéros déjà reçus : elle est **écartée comme une copie**.

## Ce que TLS change

| Menace | Avec TLS |
| --- | --- |
| Lire le contenu | Bloqué |
| Injecter de fausses données | Détecté |
| Couper la connexion | **Toujours possible** |

## Questions types

? Pourquoi HTTPS n'empêche-t-il pas un faux RST ?
! TLS protège les données transportées par TCP. L'en-tête TCP, lui, circule sans protection.

? Pourquoi le client ne voit-il pas arriver la vraie réponse ?
! Pour TCP, ces octets sont déjà arrivés. Il prend la vraie réponse pour une retransmission.
