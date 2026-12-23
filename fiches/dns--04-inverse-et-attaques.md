<!-- avancé -->
# DNS inverse et attaques

**Le DNS inverse va de l'adresse vers le nom. Il réutilise le même arbre, dans un domaine spécial.**

## Construire un nom inverse

| Adresse | Nom à interroger (type PTR) |
| --- | --- |
| 192.0.2.17 | `17.2.0.192.in-addr.arpa.` |
| 2001:db8::1 | 32 chiffres hexadécimaux inversés, puis `ip6.arpa.` |

- On **inverse l'ordre** car une adresse va du général au particulier, alors qu'un nom de domaine fait le contraire. L'inversion permet de déléguer un préfixe comme une zone.
- En IPv6, le découpage se fait par **chiffre hexadécimal** (4 bits), pas par octet.
- Pour déléguer un bloc IPv4 plus petit qu'un /24, la RFC 2317 passe par des CNAME.
- C'est le détenteur du **bloc d'adresses** qui contrôle le PTR, pas celui du nom de domaine.

## La double vérification (FCrDNS)

1. Adresse vers nom, avec le PTR.
2. Nom vers adresse, avec A ou AAAA. On doit retrouver l'adresse de départ.

Les MTA s'en servent contre le courrier indésirable. C'est un indice, pas une preuve.

## L'empoisonnement de cache

L'attaquant fait accepter une fausse réponse à un résolveur, qui la sert ensuite à tous ses clients.

- Pour être acceptée, une réponse doit correspondre à la question, à l'identifiant (16 bits), aux adresses et aux ports.
- **Parade** : un identifiant **et** un port source imprévisibles (RFC 5452). Deviner les deux est bien plus difficile.
- **Parade** : ignorer les données hors du domaine interrogé.
- **Parade de fond** : signer les données, avec DNSSEC.

## Le résolveur ouvert

Un résolveur récursif qui répond à tout Internet s'expose au déni de service et sert d'**amplificateur** : une petite requête à l'adresse source usurpée envoie une grosse réponse à la victime. La récursion se réserve à ses propres clients.

## À retenir

- Un PTR se demande à son fournisseur d'accès ou d'hébergement, pas à son bureau d'enregistrement.

## Questions types

? Écrivez le nom inverse de 198.51.100.7.
! 7.100.51.198.in-addr.arpa.

? Pourquoi rendre le port source aléatoire ?
! L'attaquant doit deviner l'identifiant et le port. Avec le seul identifiant, 65 536 essais suffisent à couvrir toutes les valeurs.

? Pourquoi un résolveur ouvert est-il dangereux pour les autres ?
! Un attaquant lui envoie de petites requêtes avec l'adresse de la victime comme source. Le résolveur envoie de grosses réponses à la victime.
