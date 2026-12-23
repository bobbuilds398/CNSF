# De la carte réseau à l'application

**Quand une trame arrive, chaque en-tête répond à deux questions : est-ce pour moi, et à qui remettre le contenu ?**

## Le trajet dans la machine

| Étape | Est-ce pour moi ? | À qui remettre ? |
| --- | --- | --- |
| Trame Ethernet | Adresse MAC de destination | EtherType (0x0800 : IPv4) |
| Paquet IP | Adresse IP de destination | Protocole (6 : TCP, 17 : UDP) |
| Segment TCP ou datagramme UDP | Port de destination | Le programme qui écoute sur ce port |

## Les noms des unités

| Couche | Unité |
| --- | --- |
| Liaison | Trame |
| Réseau | Datagramme IP, ou paquet |
| Transport | Segment pour TCP, datagramme pour UDP |

## Qui utilise combien de couches

- Commutateur : liaison.
- Routeur : liaison et réseau.
- Machine d'utilisateur, serveur, proxy web : toutes les couches.

## Entorse au modèle

- Lire ou modifier l'en-tête d'une autre couche lie les deux couches : on ne peut plus changer l'une sans l'autre.
- TCP et UDP le font déjà : leur somme de contrôle inclut les adresses IP, dans un **pseudo-en-tête**.

## Questions types

? Pourquoi un NAT doit-il modifier l'en-tête TCP ?
! La somme de contrôle de TCP inclut les adresses IP. Si l'adresse change, cette somme doit être recalculée.

? Quel équipement traite le plus de couches : un routeur ou un proxy web ?
! Le proxy web. Il comprend HTTP, alors que le routeur s'arrête à l'en-tête IP pour relayer.
