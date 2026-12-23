# Protéger le lien local

**Sur un même lien, les machines se croient sur parole. C'est au commutateur de contrôler.**

## Les attaques

| Attaque | Principe | Effet |
| --- | --- | --- |
| Inondation d'adresses MAC | Remplir la table du commutateur | Il envoie les trames partout |
| Empoisonnement ARP | Annoncer « l'adresse du routeur, c'est moi » | Le trafic passe par l'attaquant |
| Faux serveur DHCP | Répondre avant le vrai | Mauvais routeur, mauvais DNS |
| Prise libre | Se brancher | Accès au réseau interne |

## Les protections

| Protection | Ce qu'elle fait |
| --- | --- |
| Limite d'adresses par port | Bloque l'inondation |
| Surveillance DHCP | N'accepte les offres que du bon port |
| Contrôle ARP | Compare les réponses ARP aux baux connus |
| 802.1X | Ouvre le port après authentification |
| Ports inutilisés coupés | Supprime l'accès facile |

## À retenir

- « Je suis sur un commutateur, donc personne ne voit mon trafic » est **faux** : on peut le tromper.
- Un filtre par adresse MAC seul est faible : une adresse se copie facilement.
- Chiffrer au-dessus (TLS, VPN) reste nécessaire.

## Questions types

? Pourquoi remplir la table d'un commutateur permet-il d'espionner ?
! Les vraies adresses n'y trouvent plus de place. Leurs trames, de destination inconnue, partent sur tous les ports.

? ARP vérifie-t-il qui répond ?
! Non. Une machine accepte une réponse sans preuve, et parfois même sans avoir posé de question.
