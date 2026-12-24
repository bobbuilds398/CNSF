# De la carte réseau à l'application

**Quand une trame arrive, chaque en-tête répond à deux questions : est-ce pour moi, et à qui remettre le contenu ?**

:::situation
Sur ta machine (`192.0.2.10`), deux navigateurs et un logiciel de messagerie sont ouverts. Une trame arrive sur la carte réseau. Elle contient un morceau de page web pour **un seul** de ces trois programmes. La carte, elle, ne sait même pas ce qu'est un navigateur. Comment le contenu trouve-t-il son chemin ?
:::

## Les mots à connaître

- **EtherType** : le champ de la trame qui indique le protocole transporté.
- **Champ Protocole** : une case de l'en-tête IPv4, qui contient un numéro. Il indique quel protocole de transport doit recevoir la suite. Le mot protocole seul désigne toujours des règles de dialogue.
- **Port** : un numéro qui désigne un programme à l'intérieur d'une machine.
- **Connexion** : un dialogue ouvert par TCP entre deux programmes. Les deux machines retiennent où il en est, du début à la fin.

## Le trajet dans la machine

Le nombre écrit sous un nom est l'identifiant qui mène à cette case. La messagerie a aussi un port, mais il n'est pas écrit, car elle ne sert pas dans cet exemple.

```reseau
titre: Une page web remonte la pile
hauteur: 78
* c boite 1 0 Carte réseau
* e boite 1 1 Ethernet
* a boite~ 0 2 ARP / 0x0806
* i boite 1 2 IPv4 / 0x0800
* v boite~ 2 2 IPv6 / 0x86DD
* t boite 0.6 3 TCP / 6
* u boite~ 1.7 3 UDP / 17
* n1 boite 0.1 4 Navigateur 1 / 50001
* n2 boite 1.02 4 Navigateur 2 / 50002
* m boite~ 1.93 4 Messagerie
c - e
e - a
e - i
e - v
i - t
i - u
t - n1
t - n2
t - m
étape c > e :: **Est-ce pour moi ?** La carte compare l'adresse MAC de destination avec la sienne. C'est la bonne : la trame est gardée. Une diffusion, adressée à tous, serait gardée aussi.
étape e > i :: **À qui remettre ?** L'EtherType vaut 0x0800, ce qui désigne IPv4. On retire l'en-tête Ethernet.
étape i > t :: IPv4 vérifie que l'adresse de destination est bien 192.0.2.10. Puis il lit le champ Protocole : 6 désigne TCP. Avec 17, le contenu irait à UDP.
étape t > n2 :: TCP lit les ports. Le port de destination 50002 appartient à une connexion du navigateur 2. Les données lui sont remises.
```

Les identifiants sont lus de l'extérieur vers l'intérieur : EtherType, puis Protocole, puis port de destination. Aucun essai n'est nécessaire, car chaque en-tête désigne clairement la couche suivante.

| Étape | Est-ce pour moi ? | À qui remettre ? |
| --- | --- | --- |
| Trame | Adresse MAC | EtherType |
| Paquet IPv4 | Adresse IP | Protocole |
| TCP ou UDP | Un programme utilise-t-il ce port ? | Au programme lié à ce port |

:::exemple
Les deux navigateurs lisent le même site, `203.0.113.80`, sur le port 443. Le système donne à chaque connexion un port local différent :

- navigateur 1 : `192.0.2.10`, port **50001** ;
- navigateur 2 : `192.0.2.10`, port **50002**.

Les deux réponses ont la même adresse MAC, la même adresse IP, le même champ Protocole et le même port source, 443, celui du serveur. Une seule valeur diffère : le port de destination. C'est donc lui qui les sépare.
:::

Pour être précis, TCP reconnaît une connexion à **quatre** valeurs : les deux adresses IP et les deux ports. C'est ainsi qu'un serveur distingue des milliers de clients qui écrivent tous à son port 443.

:::piege
« Le port désigne une machine. » Non : l'adresse IP désigne la machine, le port désigne le programme. Deux machines peuvent utiliser le port 50001 au même moment, sans aucune confusion.
:::

## Les noms des unités

Le bloc de données change de nom selon la couche qui le regarde. Bien nommer évite les malentendus : une trame perdue concerne un lien, un segment perdu concerne une connexion.

```champs
titre: Un même envoi, trois noms
Liaison, une trame : En-tête Ethernet! {1.5} | IP~ {.6} | TCP~ {.7} | Données~ {1.2} | CRC! {.7} :: La **trame** est l'unité de la couche liaison, pour Ethernet comme pour le Wi-Fi. Elle se termine par le CRC, le code qui détecte les erreurs.
Réseau, un datagramme IP : En-tête IP! {1.2} | TCP~ {.7} | Données~ {1.2} :: On dit aussi **paquet**. Chacun voyage indépendamment des autres.
Transport, un segment TCP : En-tête TCP! {1.4} | Données {1.2} :: TCP transporte un flux d'octets et le coupe en **segments**. UDP envoie des messages entiers, appelés **datagrammes**.
```

## Qui utilise combien de couches

Un équipement ne traite que les couches utiles à sa fonction. Moins il en traite, plus il est simple et rapide.

```champs
titre: Jusqu'où chaque équipement lit
Commutateur : Liaison! | Réseau~ | Transport~ | Application~ :: Le **commutateur** est le boîtier qui relie par câble les machines d'un même réseau local. Il choisit la prise de sortie grâce à l'adresse MAC. Il ignore les adresses IP.
Routeur : Liaison! | Réseau! | Transport~ | Application~ :: Il reçoit une trame, lit l'adresse IP de destination, puis émet une nouvelle trame.
Ordinateur, serveur, proxy web : Liaison! | Réseau! | Transport! | Application! :: Ils ont besoin de comprendre le contenu. Un **proxy web** lit la demande HTTP d'un client, puis en émet une autre à sa place.
```

## Une entorse au modèle

En théorie, une couche ne regarde pas l'en-tête d'une autre. TCP et UDP le font pourtant. Leur **somme de contrôle**, le nombre qui sert à détecter les erreurs, est calculée aussi sur les adresses IP, le numéro de protocole et la longueur. Ces valeurs forment un **pseudo-en-tête** : il entre dans le calcul, mais n'est pas transmis en plus.

```champs
titre: Ce qui entre dans la somme de contrôle de TCP
Dans le calcul : Pseudo-en-tête : / adresses IP…! {1.4} | En-tête TCP {1} | Données {1}
```

:::pourquoi
Ce choix permet de repérer un segment livré à la mauvaise adresse. Son prix est un **couplage** : les deux couches sont liées, et on ne peut plus changer l'une sans l'autre.
:::

:::exemple
Un NAT remplace l'adresse source `192.168.1.10` par `203.0.113.5`. Pour la somme, on groupe les quatre nombres de l'adresse deux par deux. Dans chaque groupe, on multiplie le premier par 256, puis on ajoute le second.

- Ancienne adresse : 192 × 256 + 168 = 49320, puis 1 × 256 + 10 = 266. Total : **49586**.
- Nouvelle adresse : 203 × 256 + 0 = 51968, puis 113 × 256 + 5 = 28933. Total : 80901.
- La case prévue ne dépasse pas 65535. Quand le total est plus grand, on retire 65535 : 80901 − 65535 = **15366**.
:::

49586 et 15366 sont différents : la somme de contrôle n'est plus la même. Si le NAT ne corrigeait pas la somme dans l'en-tête TCP, le serveur croirait le segment abîmé et le jetterait.

## À retenir

- Chaque en-tête répond à deux questions : est-ce pour moi, et à qui remettre ?
- L'ordre de lecture est EtherType, Protocole, puis port.
- On dit trame en liaison, datagramme ou paquet pour IP, segment pour TCP, datagramme pour UDP.
- Le commutateur s'arrête à la liaison, le routeur au réseau. Le proxy web va jusqu'à l'application.

## Questions types

? Une trame contient un morceau de page web. Quels champs guident ce contenu jusqu'au navigateur, et dans quel ordre ?
! D'abord l'EtherType de la trame : 0x0800 désigne IPv4. Ensuite le champ Protocole de l'en-tête IPv4 : 6 désigne TCP. Enfin le port de destination, dans l'en-tête TCP, qui désigne la connexion du navigateur. L'ordre est imposé par l'encapsulation : on ouvre toujours l'en-tête le plus externe en premier.

? Un NAT remplace seulement une adresse IP. Pourquoi doit-il aussi modifier l'en-tête TCP ?
! La somme de contrôle de TCP inclut les adresses IP, dans un pseudo-en-tête. Si l'adresse change, la somme écrite par l'émetteur ne correspond plus. Le destinataire croirait à une erreur et jetterait le segment. Le NAT doit donc la recalculer.

? Quel équipement traite le plus de couches : un routeur ou un proxy web ?
! Le proxy web. Il doit comprendre la demande HTTP pour y répondre ou la refaire à son nom, donc il traite toutes les couches. Un routeur n'a besoin que de l'adresse IP de destination pour relayer : il s'arrête à la couche réseau.

? Deux navigateurs ouverts sur la même machine consultent le même site. Pourquoi l'adresse IP ne suffit-elle pas à trier les réponses ?
! L'adresse IP désigne la machine, et les deux navigateurs partagent la même. Il faut une information plus fine. Chaque connexion a reçu un port local différent, et les réponses portent ce numéro comme port de destination. TCP sait ainsi à quel programme les remettre.
