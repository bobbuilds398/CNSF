# Le modèle en couches

**Une pile de communication découpe un problème complexe en couches. Chaque couche rend un service bien défini à celle du dessus et utilise le service de celle du dessous.**

:::situation
Léa lit une page web sur son ordinateur, branché par un câble. Cette technologie de câble s'appelle Ethernet. Elle débranche le câble et passe en Wi-Fi. Le signal, les règles de partage et la carte réseau changent. Pourtant, personne n'a modifié son navigateur, ni le serveur situé à 800 km. Comment est-ce possible ?
:::

## Cinq objets à reconnaître

- **Serveur** : une machine qui attend des demandes et y répond, par exemple en envoyant une page web.
- **Paquet** : un petit morceau de données qui voyage seul sur le réseau. Un long message est découpé en plusieurs paquets.
- **Adresse IP** : le numéro qui désigne une machine sur le réseau, par exemple `192.0.2.10`. Elle sert à savoir où livrer un paquet.
- **Routeur** : une machine qui reçoit un paquet sur un lien et le renvoie sur un autre, pour le rapprocher de son but. La box de la maison en contient un.
- **Octet** : l'unité de taille des données. Il vaut 8 bits, et un **bit** vaut 0 ou 1.

## Les mots à connaître

- **Couche** : une partie du travail de communication, confiée à un composant précis.
- **Service** : ce qu'une couche fait pour celle du dessus, **dans la même machine**.
- **Protocole** : les règles du dialogue entre deux couches de même niveau, **sur deux machines**.
- **Pile** : l'ensemble des couches d'une machine, posées l'une sur l'autre.

## Deux sortes de dialogue

Entre deux machines, le dialogue est **horizontal** et souvent complexe. Il faut fixer le format des messages, leur ordre, et la réaction aux erreurs. C'est le rôle du protocole.

Dans une même machine, le dialogue est **vertical** et volontairement simple. Deux couches voisines n'ont besoin que de deux opérations, appelées primitives :

- `send(destination, source, message)` : « envoie ce message pour moi » ;
- `receive(destination, source, message)` : « voici un message arrivé pour toi ».

```reseau
titre: Le message de Léa traverse un routeur
hauteur: 62
* pa pc 0 0 Léa
* pr routeur 1 0 Routeur
* pb serveur 2 0 Serveur
* a4 boite 0 1.1 Application
* a3 boite 0 2.1 Transport
* a2 boite 0 3.1 Réseau
* a1 boite 0 4.1 Liaison
* r2 boite 1 3.1 Réseau
* r1 boite 1 4.1 Liaison
* b4 boite 2 1.1 Application
* b3 boite 2 2.1 Transport
* b2 boite 2 3.1 Réseau
* b1 boite 2 4.1 Liaison
a4 > a3
a3 > a2
a2 > a1
r1 - r2
b1 > b2
b2 > b3
b3 > b4
a4 ~ b4 : HTTP
a3 ~ b3 : TCP
a2 ~ r2 : IP
r2 ~ b2 : IP
a1 ~ r1 : Wi-Fi
r1 ~ b1 : Ethernet
étape a4 > a3 > a2 > a1 :: Lis la colonne de Léa de haut en bas : c'est le vrai trajet du message. Il **descend** la pile, et chaque couche le confie à celle du dessous avec `send`.
étape a1 > r1 :: Seule la couche liaison franchit vraiment l'espace entre deux machines. Ici, elle utilise le Wi-Fi.
étape r1 > r2 :: Le routeur remonte jusqu'à la couche réseau, pour lire l'adresse IP de destination. Il n'a pas besoin d'aller plus haut.
étape r2 > r1 > b1 :: Il choisit la sortie, puis redescend. Le second lien est en Ethernet : ni Léa ni le serveur n'ont besoin de le savoir.
étape b1 > b2 > b3 > b4 :: Le message **remonte** la pile du serveur, jusqu'à l'application.
```

Les traits verticaux montrent le vrai trajet. Les pointillés horizontaux sont les protocoles : ils montrent seulement qui dialogue avec qui. Leurs noms, comme HTTP ou TCP, sont expliqués dans le tableau plus bas. Chaque couche a l'impression de parler directement à son égale, alors que le message passe en réalité par les couches du dessous.

:::analogie
Deux personnes se parlent, puis passent par un interprète en langue des signes. Les sons deviennent des gestes : le **moyen de transmission** change. Les idées, elles, restent les mêmes. On a remplacé une couche sans toucher à celle du dessus.
:::

## Les 4 couches de TCP/IP

| Couche | Service rendu | Exemples |
| --- | --- | --- |
| Application | Le dialogue utile entre programmes | HTTP, DNS |
| Transport | Service end-to-end (de bout en bout), entre deux programmes | TCP, UDP |
| Réseau | Choisir le chemin d'un bout à l'autre, en passant par des routeurs | IP |
| Liaison | Franchir une seule étape de ce chemin, entre deux machines directement reliées | Ethernet, Wi-Fi |

Un autre modèle, OSI, compte 7 couches. Il sert surtout de vocabulaire commun. Il a été publié par deux organismes de normalisation : l'ISO, et l'ITU, l'agence des Nations unies pour les télécommunications.

```reseau
titre: Les 7 couches d'OSI, rangées dans les 4 de TCP/IP
hauteur: 40
* o0 boite~ 0.1 0 OSI
* t0 boite~ 1 0 TCP/IP
* o7 boite 0.1 1.2 Application
* o6 boite 0.1 2.2 Présentation
* o5 boite 0.1 3.2 Session
* o4 boite 0.1 4.2 Transport
* o3 boite 0.1 5.2 Réseau
* o2 boite 0.1 6.2 Liaison
* o1 boite 0.1 7.2 Physique
* t4 boite! 1 2.2 Application
* t3 boite! 1 4.2 Transport
* t2 boite! 1 5.2 Réseau
* t1 boite! 1 6.7 Liaison
o7 - t4
o6 - t4
o5 - t4
o4 - t3
o3 - t2
o2 - t1
o1 - t1
```

La présentation (le format des données) et la session (l'organisation du dialogue) n'ont pas de couche propre dans TCP/IP : l'application s'en charge. La couche physique, celle du signal, est réunie avec la liaison.

## Qui garantit quoi

La couche réseau travaille en **best effort** (au mieux). Elle essaie de livrer chaque paquet, mais ne promet rien.

```champs
titre: Ce que le réseau peut faire de quatre paquets
Envoyés : 1 | 2 | 3 | 4 :: Léa envoie quatre paquets, dans l'ordre.
Perte : 1 | perdu x | 3 | 4 :: Un routeur débordé a jeté le paquet 2, sans prévenir.
Désordre : 1 | 3! | 2! | 4 :: Le paquet 2 a suivi un chemin plus lent. Il arrive après le 3.
Copie en double : 1 | 2 | 2! | 3 | 4 :: Le paquet 2 est arrivé deux fois. Un paquet peut aussi arriver abîmé.
```

La fiabilité se construit au-dessus, de façon **end-to-end**, c'est-à-dire dans les deux machines qui communiquent. TCP numérote les octets, confirme leur réception (acquitte), renvoie ce qui manque et remet dans l'ordre. UDP n'ajoute presque rien : des numéros de port, qui disent à quel programme remettre le message, et un checksum (somme de contrôle), un petit calcul qui détecte les erreurs.

:::piege
« Best effort » ne veut pas dire « de mauvaise qualité ». La plupart des paquets arrivent très bien. Cela veut dire que **personne ne le garantit**, donc que celui qui en a besoin doit vérifier.
:::

## Hôtes et routeurs

- Les **hôtes** sont les machines de la périphérie : ordinateurs, téléphones, serveurs. Ils exécutent les applications et ne connaissent en général que leur routeur de sortie, celui par lequel ils quittent leur réseau, comme la box à la maison.
- Les **routeurs** forment le cœur. Ils découvrent les routes et les maintiennent, même quand un lien tombe en panne.

Pour que les routeurs lointains s'en sortent, l'adressage IP est **hiérarchique** : les machines d'un même site partagent le début de leur adresse, appelé préfixe.

:::exemple
Une entreprise a 4 bâtiments de 200 machines. Toutes leurs adresses commencent par le même préfixe.

Sans hiérarchie, un routeur lointain devrait retenir une route par machine : 4 × 200 = **800 routes**.

Grâce au préfixe commun, il en retient **une seule**. Les 4 bâtiments ne sont distingués que par les routeurs de l'entreprise.
:::

## À retenir

- Le protocole est horizontal, entre deux machines. Le service est vertical, dans une machine.
- On peut remplacer une couche sans toucher aux autres, tant que le service rendu reste le même.
- La couche réseau ne garantit rien. TCP construit la fiabilité aux extrémités.
- Pour relayer un paquet, un routeur n'a besoin que des couches liaison et réseau.

## Questions types

? Le navigateur de Léa utilise TCP, et parle HTTP avec un serveur. Où est le protocole, et où est le service ?
! HTTP est un protocole : il fixe les règles du dialogue entre deux applications, situées sur deux machines. C'est la relation horizontale. La livraison fiable offerte par TCP au navigateur est un service : elle se passe entre deux couches voisines de la même machine. C'est la relation verticale.

? Un ordinateur passe du câble au Wi-Fi. Pourquoi son navigateur continue-t-il à fonctionner sans modification ?
! Seule la couche liaison a changé. Elle rend toujours le même service à la couche réseau : porter un paquet jusqu'à la machine voisine. Les couches du dessus ne connaissent que ce service, pas la technologie qui le réalise. Elles n'ont donc rien à changer.

? Un ingénieur propose que chaque routeur confirme les paquets reçus, pour rendre le réseau fiable. Pourquoi cela ne suffit-il pas ?
! Un routeur peut confirmer un paquet, puis tomber en panne avant de le transmettre. Tous les contrôles ont réussi, mais le paquet est perdu. Seules les extrémités peuvent vérifier que tout est arrivé. De plus, certaines applications, comme la voix, n'ont pas besoin de cette fiabilité et souffriraient du délai ajouté.

? Un site compte des centaines de machines. Quel est l'intérêt de leur donner des adresses qui commencent par le même préfixe ?
! Un routeur lointain n'a pas besoin de savoir où se trouve chaque machine, seulement dans quelle direction se trouve le site. Une seule annonce, celle du préfixe, remplace donc une route par machine. Les tables de routage restent petites, et un changement interne au site ne dérange pas le reste d'Internet.
