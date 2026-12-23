# Encapsulation, résolution et multiplexage

**En descendant la pile, chaque couche ajoute son en-tête autour du message reçu, sans le lire. À l'arrivée, chaque couche retire le sien.**

## L'encapsulation

{{fig:encapsulation}}

- Pour une couche, tout ce qui vient du dessus est une **charge utile opaque**.
- L'en-tête de liaison change **à chaque saut**. Les adresses IP restent les mêmes de bout en bout, sauf si un NAT intervient.

## La résolution d'adresses

Chaque couche a ses propres noms. Pour passer à la couche inférieure, il faut **résoudre** le nom.

| Passage | Mécanisme |
| --- | --- |
| Nom de domaine vers adresse IP | DNS |
| Adresse IPv4 vers adresse MAC sur le lien | ARP |
| Destination IP vers prochain saut | Table de routage |

Que la destination soit voisine ou lointaine, la question de la couche réseau est la même : **quel est le prochain saut ?** Il peut être un routeur ou la destination elle-même.

## Multiplexage et démultiplexage

- **Multiplexage** : une couche accepte les messages de plusieurs utilisateurs du dessus.
- **Démultiplexage** : à la réception, elle remet chaque message au bon utilisateur, grâce à un identifiant placé dans l'en-tête.

| Couche | Identifiant de démultiplexage |
| --- | --- |
| Ethernet | EtherType (0x0800 pour IPv4, 0x86DD pour IPv6) |
| IPv4 | Champ Protocole (6 pour TCP, 17 pour UDP) |
| TCP, UDP | Numéros de port |

## À retenir

- Sans identifiant de démultiplexage dans l'en-tête, le récepteur ne saurait pas à qui remettre le message.
- Un NAT modifie des en-têtes de réseau **et** de transport : il enfreint le découpage en couches.

## Questions types

? Une machine envoie un paquet à une machine située derrière deux routeurs. Quelles adresses changent en route ?
! Les adresses MAC changent à chaque saut. Les adresses IP restent celles des deux extrémités, sauf si un NAT les traduit.

? À quoi sert le champ Protocole de l'en-tête IPv4 ?
! Au démultiplexage : il indique à quel protocole remettre la charge utile, 6 pour TCP et 17 pour UDP.

? Pourquoi les couches ne lisent-elles pas la charge utile ?
! Pour rester indépendantes : on peut changer le contenu ou le protocole du dessus sans modifier la couche.
