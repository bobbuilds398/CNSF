# Protéger le lien local

**Sur un même réseau local, les machines se croient sur parole. C'est au switch (commutateur) de contrôler ce qu'elles disent.**

:::situation
Une entreprise a 40 bureaux et une prise réseau libre dans le couloir. Un visiteur y branche un petit ordinateur. Le pare-feu de l'entreprise est excellent, mais il regarde vers Internet. Le visiteur, lui, est déjà **à l'intérieur**. Que peut-il faire, et qui peut l'en empêcher ?
:::

## Les mots à connaître

- **Adresse MAC** : l'adresse d'une carte réseau sur le lien local.
- **Switch** (commutateur) : l'appareil qui relie les machines et envoie chaque trame vers la bonne prise.
- **Port** : ici, une prise du switch, et non un port de TCP.
- **ARP** : le protocole qui trouve l'adresse MAC correspondant à une adresse IP du même réseau.

## Première attaque : noyer le switch

Le switch apprend tout seul. Quand une trame arrive, il note l'adresse MAC de l'expéditeur et le port d'entrée dans une table. Si une destination est absente de la table, il envoie la trame **partout**, pour être sûr qu'elle arrive. C'est le **flooding** (inondation).

L'attaque nommée **MAC flooding** (inondation d'adresses MAC) exploite ce comportement : l'attaquant envoie des milliers de fausses adresses pour remplir la table.

```reseau
titre: Quand la table est pleine, tout le monde reçoit tout
hauteur: 95
* a pc 0 0 Alice
* s commutateur 1 0.5 Switch
* b serveur 2 0 Serveur
* x attaquant 2 1 Attaquant
a - s
s - b
s - x
étape a > s > b  :: La table est saine. Le switch sait où se trouve le serveur. L'attaquant ne reçoit rien.
étape ! x > s  :: Des milliers d'adresses inventées prennent toutes les places libres. Le switch efface une adresse qu'il n'a pas vue depuis quelques minutes. Quand celle du serveur expire, sa place est aussitôt prise.
étape a > s > b  :: Alice écrit au serveur. L'adresse du serveur n'est plus dans la table, donc la trame part sur tous les ports. Le serveur la reçoit toujours.
étape ! s > x  :: L'attaquant reçoit aussi cette trame. Il peut lire tout ce qui n'est pas chiffré.
```

:::exemple
Un switch de 48 ports peut retenir 8192 adresses. Sans limite, une seule prise peut remplir toute la table.

L'administrateur active la **port security** (limite d'adresses par port) et autorise **2 adresses par port**, par exemple un ordinateur et un téléphone. Au pire, les 48 ports en déclarent 48 × 2 = **96**. La table est alors remplie à 96 ÷ 8192, soit environ **1,2 %**. Le MAC flooding est devenu impossible.
:::

## Deuxième attaque : mentir avec ARP

Pour sortir du réseau, Alice doit connaître l'adresse MAC du routeur. Elle la demande avec ARP, et croit la réponse. Elle accepte même parfois une réponse qu'elle n'a pas demandée.

L'**ARP spoofing** (empoisonnement ARP) consiste à annoncer : « l'adresse du routeur, c'est moi ».

```echange
titre: Le trafic d'Alice passe par l'attaquant
acteurs: Alice | Attaquant | Routeur
Alice > Routeur : qui a 192.168.1.1 ? :: La question ARP part en broadcast (diffusion) sur tout le réseau local. L'attaquant la reçoit aussi.
Routeur > Alice : c'est moi, MAC R :: Alice note la bonne réponse, pour un temps limité.
Attaquant !> Alice : c'est moi, MAC X :: Rien ne prouve que cette réponse est vraie, et rien n'indique qu'elle est fausse. Alice remplace l'adresse notée.
Alice > Attaquant : vers Internet :: Alice croit écrire au routeur. Ses trames portent l'adresse MAC de l'attaquant.
Attaquant !> Routeur : paquets relayés :: L'attaquant transmet les paquets pour que tout semble fonctionner. Il est maintenant **sur le chemin**. Pour voir aussi les réponses, il envoie le même mensonge au routeur : « l'adresse d'Alice, c'est moi ».
```

Les réponses ARP expirent. L'attaquant répète donc son mensonge régulièrement.

:::analogie
Dans un immeuble, quelqu'un colle le nom du gardien sur sa propre boîte aux lettres. Le facteur y dépose le courrier du gardien, car il lit seulement le nom affiché. L'analogie a une limite : ici, l'attaquant remet ensuite chaque lettre au vrai gardien, donc personne ne se plaint.
:::

## Les autres portes d'entrée

| Attaque | Principe | Effet |
| --- | --- | --- |
| Faux serveur DHCP | Répondre avant le vrai | Mauvais routeur, mauvais DNS |
| Prise libre | Se brancher | Accès au réseau interne |

## Le switch contrôle

À chaque attaque correspond une protection, installée là où tout le trafic passe.

| Protection | Ce qu'elle fait |
| --- | --- |
| Port security | Elle limite les adresses par port et bloque le MAC flooding. |
| DHCP snooping (surveillance DHCP) | Il n'accepte les offres que du bon port. |
| ARP inspection (contrôle ARP) | Elle compare les réponses ARP aux baux connus. |
| 802.1X | Il ouvre le port après authentification. |
| Ports inutilisés coupés | Ils suppriment l'accès facile. |

Deux de ces protections travaillent ensemble. Le **DHCP snooping** note quelle adresse IP a été donnée à quelle adresse MAC. L'**ARP inspection** relit ce registre et jette toute annonce qui le contredit.

La norme 802.1X de l'IEEE agit encore plus tôt, avant que la machine ait accès au réseau.

```echange
titre: 802.1X : prouver son identité avant d'entrer
acteurs: Machine | Switch | Serveur / central
Machine > Switch : je me branche :: Le port est relié, mais fermé. Seuls les messages d'authentification passent.
Switch > Machine : qui es-tu ? :: Le switch demande une identité.
Machine > Switch : identité et preuve :: Par exemple un certificat ou un mot de passe.
Switch > Serveur central : est-ce valable ? :: Le switch ne décide pas seul. Un serveur central connaît les comptes de toute l'entreprise.
Serveur central > Switch : oui :: L'identité est vérifiée.
Switch = ouvre le port :: Le trafic ordinaire passe enfin. Sans réponse positive, le port reste fermé.
```

Le Wi-Fi d'entreprise utilise le même principe. Attention : 802.1X vérifie l'entrée, il ne chiffre pas les trames. Le chiffrement relève d'un autre mécanisme.

:::piege
« Je suis sur un switch, donc personne ne voit mon trafic. » C'est vrai seulement si personne ne triche. On peut noyer sa table ou mentir avec ARP. De même, un filtre par adresse MAC seul est faible : une adresse circule sans être chiffrée, donc un voisin peut la lire et la donner à sa propre machine.
:::

Ces protections se complètent, mais aucune n'est parfaite. Chiffrer au-dessus, avec TLS ou un VPN, reste nécessaire : si un attaquant reçoit une copie, il ne peut pas la lire.

## À retenir

- Le switch envoie partout les trames dont il ne connaît pas la destination.
- ARP ne vérifie rien : un menteur peut se faire passer pour le routeur.
- La port security, le DHCP snooping, l'ARP inspection et 802.1X se règlent sur le switch.
- Une adresse MAC n'est pas une preuve d'identité.
- Le chiffrement reste la dernière protection quand le lien local est trompé.

## Questions types

? Un attaquant remplit la table d'un switch avec de fausses adresses MAC. Pourquoi cela lui permet-il d'espionner les autres ?
! Le switch efface les adresses restées silencieuses quelques minutes. Les fausses prennent aussitôt leur place, et les vraies ne peuvent plus revenir dans la table. Quand une trame leur est destinée, le switch ne sait plus par quel port l'envoyer. Il l'envoie donc sur tous les ports, y compris celui de l'attaquant. Limiter le nombre d'adresses par port empêche de remplir la table.

? Alice reçoit une réponse ARP qui annonce une nouvelle adresse MAC pour le routeur. Que vérifie son ordinateur ?
! Rien. ARP ne prévoit aucune preuve, et une machine accepte parfois une réponse sans avoir posé de question. C'est pourquoi le contrôle doit se faire ailleurs : le switch compare l'annonce aux baux DHCP connus et jette celles qui sont fausses.

? Une entreprise autorise seulement une liste d'adresses MAC sur ses prises. Pourquoi 802.1X est-il préférable ?
! Une adresse MAC est visible sur le lien et se copie facilement, donc elle ne prouve rien. Avec 802.1X, la machine doit fournir une preuve, comme un certificat, vérifiée par un serveur central. Le port reste fermé tant que cette vérification n'a pas réussi.

? Toutes ces protections sont en place. Pourquoi continuer à utiliser TLS ou un VPN ?
! Une protection peut être mal réglée ou absente sur un seul équipement, et le trafic sort ensuite du réseau local. Le chiffrement protège les données elles-mêmes. Même si quelqu'un reçoit une copie des trames, il ne peut pas en lire le contenu.
