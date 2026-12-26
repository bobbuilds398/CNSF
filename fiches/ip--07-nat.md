# Adresses privées et NAT

**Il n'y a pas assez d'adresses IPv4 pour tout le monde. Un réseau utilise donc des adresses privées en interne, et le NAT lui permet de partager une seule adresse publique.**

:::situation
Chez Léa, il y a trois ordinateurs, quatre téléphones, une télévision et une imprimante. L'opérateur n'a fourni qu'**une** adresse IPv4 publique : `198.51.100.7`. Pourtant, tous ces appareils naviguent en même temps, et chaque page revient au bon écran. Comment la box s'y retrouve-t-elle ?
:::

## Les mots à connaître

- **Adresse privée** : une adresse utilisable librement dans un réseau interne, mais jamais routée sur Internet.
- **Port** : un numéro qui distingue les échanges d'une même machine. On écrit `adresse:port`.
- **NAT** : la traduction d'adresses faite par le routeur de sortie.
- **NAPT** : la forme courante du NAT, qui traduit aussi les ports. C'est celle d'une box.

## Les adresses à reconnaître

Une adresse IPv4 fait 32 bits, ce qui donne environ 4,3 milliards de possibilités. Pour économiser, on a mis de côté des blocs que chacun peut réutiliser chez soi.

| Bloc | Étendue | Usage |
| --- | --- | --- |
| 10.0.0.0/8 | 10.0.0.0 à 10.255.255.255 | Privé |
| 172.16.0.0/12 | 172.16.0.0 à 172.31.255.255 | Privé |
| 192.168.0.0/16 | 192.168.0.0 à 192.168.255.255 | Privé |
| 100.64.0.0/10 | 100.64.0.0 à 100.127.255.255 | Partagé, chez un opérateur |

Pour le /12, le premier nombre fixe 8 bits et le deuxième en fixe 4. Il reste 4 bits libres dans ce deuxième nombre, soit 16 valeurs : de 16 à 31.

Les trois premiers blocs viennent de la RFC 1918, le dernier de la RFC 6598. Ta box et celle de ton voisin peuvent toutes deux utiliser `192.168.1.10` : ces adresses ne se croisent jamais.

## Le voyage d'une requête à travers la box

Deux ordinateurs contactent le même serveur, et ont choisi par hasard le même port source, 50000.

```echange
titre: Deux machines, une seule adresse publique
acteurs: PC .10 | PC .11 | Box | Serveur
PC .10 > Box : de 192.168.1.10:50000 :: Le premier ordinateur écrit au serveur `203.0.113.80`. Son adresse source est privée : le serveur ne pourrait pas y répondre.
Box > Serveur : de 198.51.100.7:40001 :: La box remplace l'adresse **et** le port source. Elle note la correspondance : 40001 veut dire `192.168.1.10:50000`.
PC .11 > Box : de 192.168.1.11:50000 :: Le second ordinateur fait la même chose, avec le même port source.
Box > Serveur : de 198.51.100.7:40002 :: La box choisit un **autre** port public. Les deux échanges restent distincts.
Serveur > Box : vers 198.51.100.7:40002 :: Le serveur répond à l'adresse qu'il a vue. Il ignore qu'un réseau privé se cache derrière.
Box = 40002 : c'est .11 :: La box lit le port de **destination** et retrouve la ligne dans sa table.
Box > PC .11 : vers 192.168.1.11:50000 :: Elle rétablit l'adresse et le port internes, puis remet la réponse à la bonne machine.
```

Voici la table de la box à ce moment.

| Côté interne | Côté public |
| --- | --- |
| 192.168.1.10:50000 | 198.51.100.7:40001 |
| 192.168.1.11:50000 | 198.51.100.7:40002 |

## Ce qui change dans le paquet

```champs
titre: Les champs traduits, à l'aller et au retour
Aller, avant la box : Source / 192.168.1.11 : 50000 | Destination / 203.0.113.80 : 443 :: Le paquet vient de quitter l'ordinateur.
Aller, après la box : Source / 198.51.100.7 : 40002! | Destination / 203.0.113.80 : 443 :: À l'aller, la box remplace la **source**. La destination ne change pas.
Retour, avant la box : Source / 203.0.113.80 : 443 | Destination / 198.51.100.7 : 40002 :: Le serveur a inversé les deux rôles.
Retour, après la box : Source / 203.0.113.80 : 443 | Destination / 192.168.1.11 : 50000! :: Au retour, la box remplace la **destination**. La source reste celle du serveur.
```

À chaque traduction, la box recalcule le checksum (somme de contrôle) d'IP, et celui de TCP ou d'UDP, car ils dépendent des champs modifiés.

:::analogie
La box est comme le standard d'une entreprise qui n'a qu'un numéro public. Vers l'extérieur, tout le monde semble appeler du même numéro. Le port public joue le rôle du numéro de poste, noté par le standard pour savoir à qui passer la réponse.
:::

## Quand l'opérateur fait aussi du NAT

Certains opérateurs n'ont plus une adresse publique par abonné. Ils ajoutent un second NAT, le CGN.

```reseau
titre: Deux traductions à la suite
hauteur: 70
* p pc 0 0 PC / 192.168.1.10
* b routeur 1 0 Box / 100.64.0.9
* c routeur 2 0 CGN / 198.51.100.7
* s serveur 3 0 Serveur
p > b
b > c
c > s
étape p > b :: Le paquet part avec l'adresse privée `192.168.1.10`.
étape b > c :: La box met à la place son adresse côté opérateur, `100.64.0.9`. Elle n'est pas publique : elle appartient au bloc `100.64.0.0/10`.
étape c > s :: Le CGN traduit à son tour, vers une adresse publique partagée par de nombreux abonnés.
```

:::pourquoi
Pourquoi un bloc à part, et non `10.0.0.0/8` ? Parce qu'un abonné utilise peut-être déjà ce bloc chez lui. Sa box aurait alors les mêmes adresses des deux côtés et ne saurait plus où envoyer les paquets.
:::

## Ce que le NAT coûte

- L'adresse vue par le serveur n'identifie plus une machine précise.
- La box garde un **état** par échange. Si elle redémarre, la table est perdue et les connexions en place peuvent tomber.
- Certains protocoles écrivent une adresse IP dans leurs **données**. Le NAT de base ne traduit que les en-têtes : le correspondant reçoit une adresse privée, inutilisable. Certaines box savent corriger les données de quelques protocoles, mais pas si elles sont chiffrées.

:::piege
« Le NAT est un pare-feu. » Un pare-feu est un filtre qui décide, selon des règles choisies, quels paquets ont le droit de passer. Le NAT bloque bien les paquets entrants inattendus, mais seulement parce qu'il ne trouve **aucune correspondance** dans sa table. Il n'applique aucune règle de sécurité : il ne juge pas ce qui sort, ni ce qui revient par une correspondance ouverte.
:::

## Avec IPv6, plus de pénurie

:::exemple
Un particulier reçoit souvent un préfixe IPv6 en **/56**. Chaque sous-réseau est un /64, dont les 64 derniers bits désignent une machine.

Il reste 64 − 56 = 8 bits pour numéroter les sous-réseaux, soit 2^8 = **256 sous-réseaux**. On n'en retire aucun. Chaque appareil peut avoir sa propre adresse publique, sans NAT. Un pare-feu dans la box reste nécessaire : c'est lui qui bloque les connexions entrantes non voulues.
:::

```champs
titre: Les 128 bits d'une adresse IPv6 chez un particulier
Fixé par l'opérateur {5} | Sous-réseau! {3.6} | Machine {5}
56 bits {5} | 8 bits! {3.6} | 64 bits {5}
```

## À retenir

- Trois blocs privés : 10.0.0.0/8, 172.16.0.0/12 et 192.168.0.0/16.
- À l'aller, le NAPT remplace l'adresse et le port source. Au retour, il remplace l'adresse et le port de destination.
- Le port public désigne la bonne ligne de la table.
- Le NAT garde un état, gêne certains protocoles et ne remplace pas un pare-feu.

## Questions types

? Une machine a l'adresse 172.20.5.1, une autre 172.32.0.1. Sont-elles privées ?
! La première, oui : le bloc 172.16.0.0/12 va de 172.16.0.0 à 172.31.255.255, et 20 est entre 16 et 31. La seconde, non : 32 se trouve juste après la fin du bloc.

? Une box partage une adresse publique entre plusieurs machines. Pourquoi doit-elle traduire aussi les ports ?
! Deux machines internes peuvent utiliser le même port source vers le même serveur. Si la box ne changeait que l'adresse, les deux échanges seraient identiques vus de l'extérieur. Au retour, elle ne saurait pas à qui rendre la réponse. Un port public différent pour chacun lève le doute.

? Une réponse arrive d'Internet sur la box. Quels champs remplace-t-elle, et pourquoi pas la source ?
! Elle remplace l'adresse et le port de destination, qui la désignent elle, par ceux de la machine interne trouvée dans sa table. La source est l'adresse du serveur : la machine interne doit la voir telle quelle pour reconnaître la réponse qu'elle attend.

? Une application écrit son adresse IP dans ses messages. Pourquoi peut-elle échouer derrière un NAT ?
! Le NAT de base ne traduit que les en-têtes. L'adresse écrite dans les données reste donc privée, par exemple 192.168.1.10. Le correspondant essaie de l'utiliser, mais elle n'est pas routée sur Internet. Certaines box corrigent aussi les données de protocoles connus, mais ce n'est jamais garanti.
