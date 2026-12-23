# Le modèle en couches

**Une pile de communication découpe un problème complexe en couches. Chaque couche rend un service bien défini à celle du dessus et utilise celui de la couche du dessous.**

## Le principe

- **Interaction horizontale, complexe** : deux couches de même niveau, sur deux machines, dialoguent selon un **protocole**.
- **Interaction verticale, simple** : deux couches voisines d'une même machine n'échangent que par deux primitives, `send(destination, source, message)` et `receive(destination, source, message)`.
- Conséquence : on peut changer une couche (passer du câble au Wi-Fi) sans toucher aux autres, tant que le service rendu reste le même.

## Les 4 couches de TCP/IP

| Couche | Service rendu | Exemples |
| --- | --- | --- |
| Application | Le dialogue utile entre programmes | HTTP, DNS |
| Transport | De bout en bout, entre deux programmes | TCP, UDP |
| Réseau | Multi-saut, au mieux (*best effort*) | IP |
| Liaison | Entre deux machines directement reliées | Ethernet, Wi-Fi |

Le modèle OSI en compte 7 : application, présentation, session, transport, réseau, liaison, physique. TCP/IP réunit les trois premières dans l'application, et les deux dernières dans la liaison.

## Qui garantit quoi

- **La couche réseau ne garantit rien** : un paquet peut être perdu, dupliqué, abîmé ou arriver dans le désordre.
- **La fiabilité se construit de bout en bout, dans la couche transport** : TCP numérote, acquitte, retransmet et remet dans l'ordre. UDP n'ajoute presque rien.
- Un routeur n'a besoin que des couches liaison et réseau pour relayer.

## Hôtes et routeurs

- **Hôtes** (la périphérie) : ils exécutent les applications et ne connaissent que leur routeur de sortie.
- **Routeurs** (le cœur) : ils découvrent et maintiennent les routes, y compris en cas de panne.
- L'adressage IP est **hiérarchique** : un routeur annonce un préfixe pour tout un site, pas une route par machine.

## À retenir

- Protocole = horizontal. Service = vertical.
- « Au mieux » veut dire aucune garantie, pas « mauvaise qualité ».

## Questions types

? Quelle différence entre un protocole et un service ?
! Un protocole règle le dialogue entre deux couches de même niveau, sur deux machines (horizontal). Un service est ce qu'une couche offre à celle du dessus, sur la même machine (vertical).

? Pourquoi la fiabilité n'est-elle pas confiée à la couche réseau ?
! Un contrôle à chaque saut ne garantit pas le bout en bout : un routeur peut tomber après avoir acquitté. Seules les extrémités peuvent vérifier que tout est arrivé. De plus, toutes les applications n'en ont pas besoin.

? Quel est l'intérêt de l'adressage hiérarchique ?
! Un routeur annonce un seul préfixe pour tout un site, au lieu d'une route par machine. Les tables restent petites.
