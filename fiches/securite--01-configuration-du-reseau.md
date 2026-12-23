# Attaquer la configuration du réseau

**Une machine qui arrive sur un réseau croit ce qu'on lui dit : adresse, routeur de sortie, résolveur DNS.**

## DHCP en quatre messages

1. **Discover** : le client diffuse sa demande.
2. **Offer** : un serveur propose une adresse et des réglages.
3. **Request** : le client choisit une offre.
4. **Acknowledge** : le serveur confirme, pour la durée du bail.

## Trois façons de détourner une victime

| Attaque | Effet |
| --- | --- |
| Faux serveur DHCP | Impose un routeur ou un résolveur DNS piégé |
| Fausse réponse DNS | Envoie vers une mauvaise adresse |
| Faux profil de configuration | Installe un résolveur ou une autorité de certification malveillants |

L'attaquant est **proche** : il répond avant le vrai serveur, et le client garde souvent la première réponse.

## Se défendre

| Où | Mesure |
| --- | --- |
| Sur son réseau | Surveillance DHCP sur le commutateur, prises protégées, Wi-Fi invité séparé |
| Sur un réseau inconnu | VPN actif avant toute chose, DNS compris |
| Partout | Refuser les profils inconnus, ne pas ignorer les avertissements |

## Questions types

? Pourquoi un client ne reconnaît-il pas un faux serveur DHCP ?
! DHCP n'authentifie pas les serveurs dans son usage courant. Toute offre bien formée semble correcte.

? Pourquoi ne pas simplement bloquer les diffusions ?
! DHCP en a besoin, comme ARP et la découverte d'imprimantes. On filtre plutôt les offres DHCP selon le port d'arrivée.
