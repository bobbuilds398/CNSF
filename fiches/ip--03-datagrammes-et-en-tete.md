# Datagrammes et en-tête IP

**Aucun chemin n'est réservé. Chaque paquet porte sa destination et chaque routeur décide seul.**

## Circuits ou datagrammes

| | Circuits | Datagrammes |
| --- | --- | --- |
| Avant d'envoyer | Établir le chemin | Rien |
| On lit | Une étiquette | L'adresse de destination |
| La table contient | Les circuits établis | Toutes les destinations, par préfixes |
| Deux paquets d'un même échange | Même chemin | Chemins parfois différents |
| Destination inconnue | Pas de circuit | Paquet jeté |

## L'en-tête IPv4

| Champ | Rôle |
| --- | --- |
| Version | 4 |
| Longueur d'en-tête | En mots de 32 bits, car il existe des options. Minimum : 20 octets |
| Longueur totale | En-tête + données |
| TTL | Nombre de sauts restants |
| Protocole | À qui remettre les données : TCP, UDP, ICMP… |
| Somme de contrôle | Sur l'**en-tête seulement**, recalculée à chaque saut |
| Adresses | Source et destination |

## Le TTL

- Chaque routeur enlève 1. À 0, le paquet est jeté.
- Il limite les dégâts d'une boucle de routage. En IPv6 : Hop Limit.

## IPv6 en bref

- Adresses de **128 bits**, en hexadécimal, par groupes de quatre chiffres.
- En-tête de taille fixe (40 octets), sans somme de contrôle.
- Un routeur ne fragmente jamais.

## Questions types

? Pourquoi la somme de contrôle IPv4 change-t-elle à chaque routeur ?
! Chaque routeur diminue le TTL de 1. Ce champ fait partie de l'en-tête, que la somme de contrôle protège : il faut donc la recalculer.

? Que se passerait-il sans TTL ?
! Un paquet pris dans une boucle tournerait sans fin. Les boucles finiraient par remplir les liens.
