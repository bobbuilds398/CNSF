# Le plus long préfixe

**Plusieurs lignes de la table correspondent ? La plus précise gagne.**

## Les règles

1. Garder les lignes dont le préfixe contient la destination.
2. Choisir le préfixe **le plus long**.
3. À longueur égale, choisir le coût le plus faible.
4. Aucune ligne : le paquet est jeté.

L'ordre des lignes et l'adresse source ne comptent pas dans le cas ordinaire.

## Un exemple avec un VPN

| Ligne | Destination | Sortie |
| --- | --- | --- |
| 1 | 0.0.0.0/0 | Box |
| 2 | 0.0.0.0/1 | Tunnel |
| 3 | 128.0.0.0/1 | Tunnel |
| 4 | 192.168.1.0/24 | Réseau local |
| 5 | 203.0.113.9/32 (serveur VPN) | Box |

- 8.8.8.8 : lignes 1 et 2. La ligne **2** gagne, le paquet entre dans le tunnel.
- 192.168.1.20 : lignes 1, 3 et 4. La ligne **4** gagne.
- 203.0.113.9 : lignes 1, 3 et 5. La ligne **5** gagne : les paquets du tunnel ne rentrent pas dans le tunnel.

Les deux /1 couvrent toutes les adresses et passent devant la route par défaut, sans l'effacer.

## Ensuite

Si la ligne donne l'adresse d'un prochain saut, on cherche à son tour comment joindre cette adresse sur le lien.

## Questions types

? 0.0.0.0/0 correspond à tout. Pourquoi n'est-elle pas toujours choisie ?
! C'est le préfixe le plus court possible. N'importe quelle autre ligne qui correspond passe avant elle.

? Avec cette table, par où part un paquet vers 200.1.1.1 ?
! Par le tunnel, ligne 3 : 128.0.0.0/1 couvre de 128.0.0.0 à 255.255.255.255.
