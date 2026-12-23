# Les VPN

**Un paquet entier voyage dans un autre paquet, chiffré, jusqu'à un serveur qui le remet sur le réseau interne.**

## Le trajet

1. Le système envoie le paquet vers une **interface logicielle** (TUN ou TAP).
2. Le client VPN le chiffre et le place dans un nouveau paquet, adressé au serveur VPN.
3. Internet le transporte comme un autre.
4. Le serveur vérifie l'origine, déchiffre et remet le paquet d'origine sur le réseau interne.

| Interface | Transporte |
| --- | --- |
| TUN | Des paquets IP |
| TAP | Des trames Ethernet |

## Deux sortes de clés

- **Clé publique** : authentifier et convenir d'un secret, au début. Lent.
- **Clé symétrique** : chiffrer les données. Rapide, et renouvelée régulièrement.

## La table de routage

Si le VPN capte tout le trafic, tout part dans le tunnel, **sauf** celui destiné au serveur VPN lui-même : une route /32 le laisse sortir normalement.

## Les solutions

| Solution | À savoir |
| --- | --- |
| IPsec avec IKEv2 | Standard de l'IETF, présent dans beaucoup de systèmes |
| OpenVPN | Logiciel libre, s'appuie sur TLS |
| WireGuard | Récent, peu d'options, code court |
| **PPTP** | **À ne plus utiliser** : authentification cassée |

## Les limites

- Un VPN protège le **trajet**. Un ordinateur compromis entre avec son tunnel.
- Le fournisseur du VPN voit ce qui en sort.

## Questions types

? Sans la route particulière vers le serveur VPN, que se passe-t-il ?
! Les paquets du tunnel seraient renvoyés dans le tunnel, sans jamais sortir. La connexion tomberait.

? Pourquoi ne pas tout chiffrer avec une clé publique ?
! Ce serait beaucoup trop lent. On s'en sert pour convenir d'une clé symétrique.
