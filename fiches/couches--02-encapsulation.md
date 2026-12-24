# Encapsulation, résolution et multiplexage

**En descendant la pile, chaque couche ajoute son en-tête devant le message reçu, sans le lire. À l'arrivée, chaque couche retire le sien et sait à qui remettre le reste.**

:::situation
Ton ordinateur (`192.0.2.10`) demande une page à `www.exemple.fr`. Le serveur (`203.0.113.80`) se trouve derrière **deux routeurs**. Ta demande tient en 100 octets. Que faut-il ajouter autour pour qu'elle trouve le bon lien, la bonne machine, puis le bon programme ?
:::

## Les mots à connaître

- **En-tête** : les informations qu'une couche place devant un message, comme une adresse ou un numéro.
- **Charge utile** : ce que la couche transporte, donc tout ce qui vient de la couche du dessus.
- **Encapsulation** : le fait de mettre un message dans un autre, avec un en-tête de plus.
- **Saut** : le passage d'une machine à la suivante, sur un seul lien.

## L'encapsulation, étape par étape

```champs
titre: Ta demande descend la pile
Application : Demande HTTP {3} :: Le navigateur écrit sa demande : 100 octets.
Transport : TCP! {1} | Demande HTTP {3} :: TCP ajoute les ports, qui désignent les programmes, et les numéros qui servent à la fiabilité. L'ensemble s'appelle un **segment**.
Réseau : IP! {1} | TCP~ {1} | Demande HTTP~ {3} :: IP ajoute les adresses des deux extrémités. Le segment entier est pour lui une charge utile **opaque** : il ne regarde pas dedans.
Liaison : Ethernet! {1.4} | IP~ {.7} | TCP~ {.8} | Demande HTTP~ {2.3} | CRC! {.8} :: Ethernet ajoute les adresses MAC, valables sur ce seul lien, et termine par un code qui détecte les erreurs. C'est la **trame**.
```

La trame est émise de gauche à droite. L'ordre sur le câble est donc Ethernet, IP, TCP, puis HTTP. Le dernier en-tête ajouté part en premier, car c'est le premier dont le voisin a besoin.

:::analogie
Tu glisses une lettre dans une enveloppe, puis l'enveloppe dans un sac postal. Le facteur lit l'étiquette du sac, pas ta lettre. À l'arrivée, on ouvre dans l'ordre inverse. L'image s'arrête là : rien n'est caché. Sans chiffrement, un en-tête n'empêche personne de lire le contenu.
:::

:::exemple
Combien d'octets partent pour 100 octets utiles, avec des en-têtes sans option ?

TCP ajoute 20 octets, IPv4 en ajoute 20, Ethernet 14 devant et 4 derrière. Total : 100 + 20 + 20 + 14 + 4 = **158 octets**. La part utile est de 100 / 158, soit environ **63 %**.

Avec 1000 octets utiles, les en-têtes pèsent toujours 58 octets. La part utile monte à 1000 / 1058, soit environ **95 %**. Les gros messages rentabilisent mieux les en-têtes.
:::

## Ce qui change à chaque saut

Un routeur ouvre la trame, lit l'adresse IP de destination, puis fabrique une **nouvelle trame** pour le lien suivant.

```champs
titre: Le même paquet, sur trois liens
Lien 1 : MAC : toi / vers routeur 1! {1} | IP : 192.0.2.10 / vers 203.0.113.80 {1.2} :: La trame vise le routeur 1, car le serveur n'est pas un voisin. Le paquet, lui, vise déjà le serveur.
Lien 2 : MAC : routeur 1 / vers routeur 2! {1} | IP : 192.0.2.10 / vers 203.0.113.80 {1.2} :: Le routeur 1 a jeté l'ancien en-tête de liaison et en a écrit un nouveau.
Lien 3 : MAC : routeur 2 / vers serveur! {1} | IP : 192.0.2.10 / vers 203.0.113.80 {1.2} :: Sur le dernier lien, la trame vise enfin le serveur. Les adresses IP n'ont pas bougé.
```

Dans l'en-tête IP, quelques champs évoluent quand même, comme la durée de vie, qui baisse de 1 à chaque routeur.

:::piege
« Les adresses IP ne changent jamais en route. » C'est vrai, **sauf avec un NAT**. Ce boîtier remplace des adresses IP et souvent des ports. Il modifie donc l'en-tête réseau **et** celui de transport : il ne respecte pas le découpage en couches.
:::

## La résolution d'adresses

Chaque couche a ses propres noms : un nom de domaine, une adresse IP, une adresse MAC. Pour confier un message à la couche du dessous, il faut traduire le nom. On dit le **résoudre**.

```echange
titre: Avant d'envoyer la demande
acteurs: Toi | Résolveur DNS | Routeur 1
Toi > Résolveur DNS : www.exemple.fr ? :: Première traduction, du nom de domaine vers l'adresse IP. Ici, ton résolveur est sur ton réseau local, et tu sais déjà le joindre.
Résolveur DNS > Toi : 203.0.113.80 :: Tu connais maintenant la destination finale.
Toi = Prochain saut : 192.0.2.1 :: Deuxième traduction : ta **table de routage** dit à qui confier le paquet. Le serveur est lointain, c'est donc le routeur 1.
Toi > Routeur 1 : ARP : qui a 192.0.2.1 ? :: Troisième traduction, de l'adresse IPv4 vers l'adresse MAC. La question est diffusée à tout le réseau local. Ici, seul le routeur est concerné.
Routeur 1 > Toi : ARP : moi, voici ma MAC :: Tu gardes cette réponse en mémoire pour les paquets suivants.
Toi > Routeur 1 : trame avec ta demande :: Toutes les adresses sont connues : la trame peut partir.
```

Que la destination soit voisine ou lointaine, la couche réseau pose toujours la même question : **quel est le prochain saut ?** Si la destination est sur ton réseau local, le prochain saut est la destination elle-même. Sinon, c'est un routeur.

## Multiplexage et démultiplexage

À l'envoi, plusieurs programmes partagent la même couche : c'est le **multiplexage**. À la réception, il faut remettre chaque contenu au bon destinataire : c'est le **démultiplexage**. Il n'est possible que si l'en-tête contient un identifiant.

```arbre
titre: À qui remettre le contenu d'une trame ?
Trame !
  IPv4 !
    TCP !
      port 80
      port 443 !
    UDP
      port 53
  IPv6
  ARP
```

| Qui trie ? | Identifiant lu | Valeurs |
| --- | --- | --- |
| Ethernet | EtherType | 0x0800 : IPv4, 0x86DD : IPv6 |
| IPv4 | Protocole | 6 : TCP, 17 : UDP |
| TCP, UDP | Port | 443 : web sécurisé, 53 : DNS |

## À retenir

- L'ordre sur le câble est Ethernet, IP, TCP, HTTP : l'en-tête le plus bas est à l'extérieur.
- Sans NAT, les adresses MAC changent à chaque saut et les adresses IP restent les mêmes.
- Avant d'envoyer, on résout : le nom avec DNS, le prochain saut avec la table de routage, l'adresse MAC avec ARP.
- Sans identifiant dans l'en-tête, le récepteur ne saurait pas à qui remettre le contenu.

## Questions types

? Une machine envoie un paquet à une autre, située derrière deux routeurs, sans NAT. Quelles adresses changent en route, et pourquoi ?
! Les adresses MAC changent à chaque saut, car elles désignent les deux voisins d'un même lien. Il y a trois liens, donc trois trames différentes. Les adresses IP désignent les deux extrémités : elles restent les mêmes. Chaque routeur a besoin de la destination pour choisir la route, et le destinataire a besoin de la source pour répondre.

? Ta machine envoie un paquet à un serveur lointain. Quelle adresse MAC de destination écrit-elle, et comment la trouve-t-elle ?
! Celle de son routeur de sortie, pas celle du serveur. La table de routage indique que le prochain saut est ce routeur, et donne son adresse IP. ARP demande ensuite, sur le réseau local, l'adresse MAC qui correspond. L'adresse MAC du serveur reste inconnue, et elle ne servirait à rien sur ce lien.

? Un paquet IPv4 arrive à destination. À quoi sert son champ Protocole ?
! Il sert au démultiplexage. La couche réseau a fini son travail et doit remettre la charge utile à la couche du dessus. Le champ dit à qui : 6 pour TCP, 17 pour UDP. Sans lui, il faudrait deviner en lisant le contenu.

? Pourquoi une couche ne lit-elle pas la charge utile qu'on lui confie ?
! Pour rester indépendante. Si IP devait comprendre HTTP, chaque nouvelle version de HTTP obligerait à modifier IP dans toutes les machines. Comme le contenu est opaque, on peut changer le protocole du dessus sans toucher à la couche.
