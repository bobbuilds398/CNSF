# Situer la couche liaison

**La couche liaison transporte des données entre des interfaces raccordées au même lien, et rien de plus. Pour aller plus loin, il faut un routeur.**

:::situation
Léa travaille dans un petit bureau. Son ordinateur est branché sur un commutateur, l'imprimante sur un autre, et les deux commutateurs sont reliés. Elle imprime une page, puis ouvre un site hébergé à 600 km. Dans les deux cas, les données partent par le même câble. Pourtant, la couche liaison fait tout le trajet dans le premier cas, et seulement le début dans le second.
:::

## Les mots à connaître

- **Interface** : le point de raccordement d'une machine au réseau, par exemple sa carte Ethernet ou sa carte Wi-Fi. Un ordinateur peut en avoir plusieurs.
- **Trame** : l'unité qui circule sur un lien. Elle contient un paquet, avec un en-tête devant et un code de contrôle derrière.
- **Médium** : ce qui porte le signal, comme un câble ou l'air.
- **Commutateur** (*switch*) : un boîtier qui relie des machines d'un même lien et transmet leurs trames.
- **Port** : ici, une prise du commutateur. Rien à voir avec le port de TCP, qui désigne un programme.

## Un lien n'est pas un câble

Pour IP, un **lien** est un ensemble d'interfaces qui se joignent **sans passer par un routeur**. Plusieurs commutateurs reliés entre eux, ou un réseau Wi-Fi entier, forment donc un seul lien.

Un indice permet de le vérifier. Chaque routeur retire 1 au TTL du paquet, un compteur qui limite le nombre de routeurs traversés. Sur un même lien, le TTL **ne change pas**.

```reseau
titre: Léa imprime, puis ouvre un site (sur les flèches : le TTL)
hauteur: 88
zone -0.38 -0.3 3.38 0.9 Un seul lien
* pc pc 0 0.3 Léa
* g commutateur 1 0.3
* h commutateur 2 0.3
* i boite 3 0.3 Impr.
* r routeur 2 1.35 Routeur
* w serveur 3 1.35 Site
pc - g
g - h
h - i
h - r
r - w
étape pc > g : 64 :: L'ordinateur de Léa place le paquet dans une trame adressée à l'interface de l'imprimante.
étape g > h > i : 64 :: Les commutateurs transmettent la trame. Ils ne touchent pas au paquet : le TTL reste à 64. Tout s'est passé sur **un seul lien**.
étape pc > g > h > r : 64 :: Pour le site, l'imprimante n'a rien à faire là. La trame est adressée au **routeur**, seule sortie du lien. Le paquet qu'elle contient reste adressé au site.
étape r > w : 63 :: Le routeur ouvre la trame, retire 1 au TTL, puis met le paquet dans une **nouvelle trame**, sur un autre lien. En réalité, d'autres routeurs suivent.
```

## Ses cinq tâches, lues dans une trame

Une trame Ethernet montre presque tout le travail de la couche liaison. Chaque rangée met un champ en avant.

```champs
titre: À quoi sert chaque champ d'une trame Ethernet
Mettre en trame : Vers {1} | De {1} | Type {1} | Paquet IP! {2} | Contrôle {1.5} :: Le paquet devient le contenu d'une **trame**. Le récepteur sait où elle commence et où elle finit.
Désigner les interfaces : Vers! {1} | De! {1} | Type {1} | Paquet IP {2} | Contrôle {1.5} :: Deux **adresses** : l'interface de destination, puis l'interface source. Elles ne valent que sur ce lien.
Dire à qui remettre le contenu : Vers {1} | De {1} | Type! {1} | Paquet IP {2} | Contrôle {1.5} :: Le champ **EtherType** indique le protocole transporté : IPv4, IPv6 ou un autre. Sans lui, la machine ne saurait pas à quel protocole de la couche réseau remettre le contenu.
Détecter les erreurs : Vers {1} | De {1} | Type {1} | Paquet IP {2} | Contrôle! {1.5} :: Le récepteur refait le calcul du **code de contrôle**. Si le résultat diffère, un bit au moins a été abîmé, et la trame est jetée.
```

La cinquième tâche ne se voit pas dans la trame : **régler l'accès au médium** quand il est partagé. Si deux stations Wi-Fi émettent en même temps, leurs signaux se mélangent. Il faut donc une règle pour savoir qui parle, et quand.

## Comment le commutateur choisit le bon port

Personne ne donne au commutateur la liste des machines. Il l'**apprend** en lisant l'adresse source de chaque trame reçue.

```echange
titre: Un commutateur qui vient de démarrer
acteurs: A / port 1 | Commuta- / teur | B / port 2 | C / port 3
A port 1 > Commuta- teur : trame pour C :: A écrit à C. La table du commutateur est encore vide.
Commuta- teur = apprend : A est au port 1 :: Il lit l'adresse **source**, celle de A, et retient le port d'arrivée.
Commuta- teur > B port 2 : copie :: L'adresse de C est inconnue. Le commutateur envoie donc la trame sur tous les ports, sauf celui d'arrivée : c'est l'**inondation**. B reçoit une copie et l'ignore.
Commuta- teur > C port 3 : copie :: C reçoit l'autre copie. Elle lui est adressée, donc elle la garde.
C port 3 > Commuta- teur : réponse pour A :: C répond à A.
Commuta- teur = apprend : C est au port 3 :: Même méthode : l'adresse source de la réponse révèle où se trouve C.
Commuta- teur > A port 1 : un seul port :: A est déjà dans la table. B ne reçoit rien cette fois.
```

Une trame de **diffusion**, destinée à tout le monde, part sur tous les ports du même réseau local, sauf celui d'arrivée.

:::exemple
Un paquet part avec un TTL de 64. Il traverse 4 commutateurs et 2 routeurs, puis arrive.

- Les 4 commutateurs ne changent rien au TTL.
- Les 2 routeurs retirent 1 chacun : 64 − 2 = **62** à l'arrivée.
- Deux routeurs séparent **3 liens**. Le paquet a donc voyagé dans 3 trames successives, avec 3 couples d'adresses de couche liaison.
:::

## « MAC », un mot à manier avec soin

MAC désigne le **contrôle d'accès au médium** : la règle qui dit quand parler. Ce n'est qu'une partie de la couche liaison. Dire « la couche MAC » pour toute la couche est donc imprécis.

L'expression « adresse MAC » l'est aussi, car cette adresse désigne une **interface** et non une règle d'accès. « Adresse de couche liaison » est plus exact, mais l'usage a gardé l'autre.

```duel
titre: Deux adresses, deux rôles
# Adresse MAC
- Désigne une interface sur son lien
- Non hiérarchique : ne dit pas où est la machine
- Reste en général stable sur un réseau donné, même si un téléphone en change souvent d'un Wi-Fi à l'autre
# Adresse IP
- Désigne un réseau, puis une interface
- Hiérarchique : permet de trouver le chemin
- Change quand la machine change de réseau
```

:::piege
« La couche liaison garantit que mes données arrivent. » Non. Elle ne connaît que le lien, pas la destination finale. Et même sur ce lien, Ethernet ne retransmet pas une trame abîmée : il la jette. Si la livraison doit être garantie, une couche supérieure s'en charge, comme TCP.
:::

## À retenir

- Un lien réunit les interfaces qui se joignent sans routeur. Il peut contenir plusieurs commutateurs.
- La couche liaison met en trames, adresse, détecte les erreurs, règle l'accès au médium et indique le protocole transporté.
- À chaque routeur, le paquet change de trame et perd 1 de TTL.
- Le commutateur apprend avec l'adresse **source** et inonde quand la destination est inconnue.

## Questions types

? Deux ordinateurs sont branchés sur deux commutateurs différents, eux-mêmes reliés par un câble. Sont-ils sur le même lien pour IP ?
! Oui, dans un réseau ordinaire. Un commutateur transmet les trames sans modifier le paquet ni son TTL. Les deux ordinateurs se joignent donc sans routeur, et c'est la définition d'un lien. Une exception existe : on peut régler un commutateur pour qu'il sépare ses prises en plusieurs réseaux, les VLAN. Une fiche de sécurité leur est consacrée.

? Un commutateur reçoit une trame pour une adresse qu'il ne connaît pas. Que fait-il, et comment finira-t-il par la connaître ?
! Il envoie la trame sur tous les ports, sauf celui d'arrivée. Si la destination est présente, elle la reçoit. Dès qu'elle émet à son tour, par exemple pour répondre, le commutateur lit son adresse source et retient son port. Les trames suivantes ne partiront que par ce port.

? La couche liaison garantit-elle qu'un paquet atteindra sa destination ?
! Non. D'abord, elle s'arrête au bout du lien, alors que la destination peut se trouver plusieurs routeurs plus loin. Ensuite, elle peut perdre des trames sur le lien lui-même : Ethernet jette une trame corrompue sans la redemander.

? Pourquoi dit-on que l'expression « adresse MAC » est imprécise ?
! Parce que le contrôle d'accès au médium décide qui parle et à quel moment. L'adresse, elle, sert à désigner une interface sur un lien. Elle existe même quand le médium n'est pas partagé, et le nom exact serait « adresse de couche liaison ».
