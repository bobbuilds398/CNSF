# Les VLAN

**Un même switch (commutateur) peut se comporter comme plusieurs réseaux locaux séparés. La séparation est faite par logiciel, sans acheter de matériel ni tirer de câbles.**

:::situation
Un hôtel a un seul switch par étage. Y sont branchés les ordinateurs de l'accueil, les téléphones, les caméras et les bornes Wi-Fi des clients. Sans séparation, le portable d'un client est sur le même réseau que la caisse. Faut-il acheter quatre switches par étage ? Non : on crée quatre VLAN.
:::

## Les mots à connaître

- **VLAN** : un réseau local virtuel. Ses machines se voient comme si elles étaient seules sur leur switch.
- **Broadcast** (diffusion) : une trame envoyée à toutes les machines d'un même réseau local.
- **Port** : ici, une prise du switch.
- **Trunk** : un lien qui transporte plusieurs VLAN à la fois.

## Un switch coupé en deux

L'administrateur place chaque port dans un VLAN, désigné par un numéro. Le switch applique alors une règle simple : une trame entrée dans un VLAN ne ressort que par un port du **même** VLAN. Cela vaut aussi pour les broadcasts.

```reseau
titre: Un broadcast reste dans son VLAN
hauteur: 95
* a pc 0 0.35 Accueil
* c serveur 0 1.35 Caisse
* s commutateur 1 0.85 Switch
* p pc 2 0.35 Client 1
* q pc 2 1.35 Client 2
zone -0.35 -0.2 0.35 1.9 VLAN 10
zone 1.65 -0.2 2.35 1.9 VLAN 20
a - s
c - s
s - p
s - q
étape a > s > c  :: L'accueil envoie une trame à tout le monde. Le switch la transmet à la caisse, qui est dans le VLAN 10.
étape p > s > q  :: Un client fait de même. Seul l'autre port du VLAN 20 reçoit la trame.
étape ! p > s  :: Un client tente d'atteindre la caisse. Le switch ne transmet rien directement du VLAN 20 vers le VLAN 10, même si les deux prises sont voisines.
```

On sépare ainsi les invités, les postes de travail, les téléphones, les serveurs et les objets connectés.

:::exemple
Un étage compte 90 machines. Sans VLAN, chaque broadcast est reçu par les **89** autres.

Avec trois VLAN de 30 machines, il n'est plus reçu que par 30 − 1 = **29** machines. Il y a moins de bruit. Surtout, un faux serveur DHCP ou un mensonge ARP ne touche plus que son propre VLAN.
:::

## Passer d'un VLAN à l'autre

Deux VLAN sont deux réseaux locaux distincts. Pour aller de l'un à l'autre, il faut donc un **routeur**, comme entre deux bâtiments. C'est un avantage : ce passage obligé peut filtrer.

Comment le bureau sait-il que l'imprimante est ailleurs ? En pratique, chaque VLAN reçoit son propre préfixe IP, par exemple 10.0.10.0/24 pour le 10 et 10.0.30.0/24 pour le 30. Le bureau compare les préfixes, comme d'habitude. Ils sont différents, donc il passe par le routeur, sans rien savoir des VLAN.

```reseau
titre: Le chemin entre deux VLAN du même switch
hauteur: 105
* r routeur 1 0.3 Routeur
* s commutateur 1 1.3 Switch
* p pc 0 1.3 Bureau
* i serveur 2 1.3 Imprimante
p - s
s - i
r = s
étape p > s : VLAN 10 :: Le bureau écrit à l'imprimante, qui est dans un autre réseau. Il confie donc le paquet à son routeur.
étape s > r : VLAN 10 :: Le switch transmet la trame au routeur.
étape r : autorisé ? :: Le routeur consulte ses règles. Il peut autoriser l'impression et refuser tout le reste.
étape r > s : VLAN 30 :: Le paquet revient, cette fois dans le VLAN de l'imprimante. Le même câble transporte donc les deux VLAN : c'est un trunk, expliqué juste après.
étape s > i : VLAN 30 :: L'imprimante le reçoit, alors que tout le monde est branché sur le même switch.
```

Ce routeur peut être intégré au switch. Le principe ne change pas.

## Relier deux switches

L'hôtel a plusieurs étages. On pourrait tirer un câble par VLAN entre deux switches, mais ce serait vite ingérable. On utilise un seul lien, le trunk. Un problème apparaît alors : quand une trame arrive par ce lien commun, à quel VLAN appartient-elle ?

La norme 802.1Q de l'IEEE répond avec un **tag** (étiquette) de 4 octets, glissé dans la trame.

```champs
titre: Le tag 802.1Q, de la trame jusqu'à ses bits
Trame ordinaire : Dest. {6} | Source {6} | Type {4} | Données {7} | CRC {4} :: Voici la trame envoyée par une machine, avec les adresses MAC de destination et de source. Rien n'y indique un VLAN.
Trame sur le trunk : Dest. {6} | Source {6} | Tag! {4} | Type {4} | Données {7} | CRC {4} :: Le premier switch ajoute le tag après les adresses, qui ne changent pas. Il recalcule aussi le CRC, qui détecte les erreurs.
Détail du tag, 32 bits : 0x8100 / 16 bits {5} | Priorité / 3 + 1 bits {4} | N° de VLAN / 12 bits! {5} :: La valeur 0x8100 annonce un tag (0x indique un nombre écrit en hexadécimal). Trois bits donnent la priorité de la trame. Un quatrième dit si on peut la jeter d'abord quand le lien est saturé. Les 12 derniers donnent le numéro du VLAN.
```

Avec 12 bits, on écrit 2¹² = 4096 numéros. Le 0 signifie « pas de VLAN indiqué, seulement une priorité ». Le 4095 est réservé. Il reste **4094** VLAN utilisables.

```echange
titre: Le voyage d'une trame entre deux étages
acteurs: Poste A | Switch 1 | Switch 2 | Poste B
Poste A > Switch 1 : trame :: Le poste envoie une trame ordinaire. Il ne sait pas qu'il est dans un VLAN.
Switch 1 = port du VLAN 10 :: Le switch connaît le VLAN grâce au port d'arrivée, et non grâce à la machine.
Switch 1 > Switch 2 : tag 10 :: Sur le trunk, le tag indique le VLAN 10.
Switch 2 = lit 10, retire le tag :: Le second switch choisit un port du VLAN 10. Il retire le tag.
Switch 2 > Poste B : trame :: Le poste reçoit une trame ordinaire, identique à celle du départ.
```

| Port | Trames | Relie |
| --- | --- | --- |
| D'accès | Sans tag, un seul VLAN | Une machine |
| Trunk | Avec tag, plusieurs VLAN | Un switch, un routeur |

Une exception est fréquente : sur un trunk, un VLAN dit **natif** circule sans tag. Les deux extrémités doivent choisir le même. Si l'une choisit le 10 et l'autre le 20, une trame du VLAN 10 part sans tag, et l'autre switch la range dans le VLAN 20.

## Les précautions

- **Garder les ports de machines en port d'accès.** Si une prise devient un trunk, la machine branchée choisit elle-même ses tags et atteint plusieurs VLAN.
- **N'autoriser que les VLAN utiles** sur chaque trunk. Un VLAN absent du lien ne peut pas être atteint par ce lien.
- **Filtrer sur le routeur.** Un routeur qui laisse tout passer annule la séparation.

:::piege
« Mes données sont dans un VLAN, donc elles sont protégées. » Un VLAN **sépare**, il ne **chiffre** pas. Le tag contient un simple numéro, lisible par tous ceux qui voient passer la trame. Pour des données sensibles, il faut aussi chiffrer.
:::

## À retenir

- Le VLAN dépend du **port** du switch. Un broadcast n'en sort pas.
- Pour passer d'un VLAN à l'autre, il faut un routeur, qui peut filtrer.
- Sur un trunk, un tag 802.1Q de 4 octets porte le numéro, sur 12 bits.
- Une machine ordinaire ne voit jamais le tag.
- Séparer n'est pas chiffrer.

## Questions types

? Deux machines sont branchées sur le même switch, dans des VLAN différents. Peuvent-elles se parler ?
! Oui, mais pas directement. Chaque VLAN se comporte comme un réseau local séparé, donc le switch ne transmet rien de l'un à l'autre. Il faut passer par un routeur. Celui-ci peut autoriser certains échanges et refuser les autres.

? Deux switches sont reliés par un seul câble qui transporte cinq VLAN. Pourquoi faut-il ajouter un tag aux trames ?
! Sur ses ports ordinaires, un switch reconnaît le VLAN au port d'arrivée. Ici, les cinq VLAN arrivent par le même port, donc cette information ne suffit plus. Le tag 802.1Q porte le numéro du VLAN, et le second switch sait où livrer la trame.

? Pourquoi est-il dangereux de laisser une prise de bureau devenir un trunk ?
! Sur un port d'accès, c'est le switch qui impose le VLAN. Sur un trunk, c'est le tag de la trame qui le désigne. Une machine malveillante pourrait donc écrire les tags de son choix et atteindre des VLAN qui lui sont interdits. On fixe donc la prise en port d'accès.

? D'où vient la limite de 4094 VLAN ?
! Le numéro occupe 12 bits dans le tag, ce qui donne 4096 valeurs, de 0 à 4095. La valeur 0 veut dire « aucun VLAN indiqué » et la valeur 4095 est réservée. Il reste 4094 numéros utilisables.
