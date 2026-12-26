# Préfixes et sous-réseaux

**Un préfixe désigne un bloc d'adresses qui partagent les mêmes premiers bits. Il permet de savoir qui est sur le même réseau que toi.**

:::situation
Ton ordinateur a l'adresse `10.0.5.70/26`. Tu lances une impression vers `10.0.5.130`. Les deux adresses se ressemblent beaucoup : seul le dernier nombre change. Pourtant, ton ordinateur ne peut pas joindre l'imprimante directement et doit passer par un routeur. Comment le sait-il ?
:::

## Les mots à connaître

- **Bit** : un 0 ou un 1. Une adresse IPv4 en contient 32, écrits sous la forme de quatre nombres de 8 bits.
- **Préfixe** : le début fixe d'une adresse. `/26` veut dire « les 26 premiers bits sont fixés ».
- **Sous-réseau** : un groupe de machines qui ont le même préfixe et qui se joignent sans routeur.
- **CIDR** : le nom de cette écriture avec une barre et un nombre.

## Lire une adresse bit par bit

Les trois premiers nombres font 24 bits. Le `/26` va donc 2 bits plus loin, dans le quatrième nombre. C'est lui qu'il faut ouvrir.

```champs
titre: Dans quel bloc se trouve 10.0.5.70/26 ?
Les quatre nombres : 10 | 0 | 5 | 70! :: Chaque nombre vaut 8 bits. Les trois premiers sont entièrement dans le préfixe.
Valeur de chaque bit : 128~ | 64~ | 32~ | 16~ | 8~ | 4~ | 2~ | 1~ :: Dans un nombre de 8 bits, chaque position a une valeur, comme les centaines et les dizaines en décimal.
70 en binaire : 0! | 1! | 0 | 0 | 0 | 1 | 1 | 0 :: On cherche la plus grande valeur qui rentre dans 70 : c'est 64. Il reste 6, soit 4 + 2. On écrit 1 sous 64, 4 et 2, et 0 ailleurs. Les **deux premiers bits**, mis en avant, appartiennent au préfixe. Les six autres sont libres.
Première adresse du bloc, 64 : 0! | 1! | 0 | 0 | 0 | 0 | 0 | 0 :: On garde les bits du préfixe et on met les bits libres à 0.
Dernière adresse du bloc, 127 : 0! | 1! | 1 | 1 | 1 | 1 | 1 | 1 :: On garde les bits du préfixe et on met les bits libres à 1. Le bloc va donc de 64 à 127.
130, l'imprimante : 1 x | 0 x | 0 | 0 | 0 | 0 | 1 | 0 :: 130 = 128 + 2. Les deux premiers bits sont **différents** : l'imprimante est dans un autre bloc.
```

## Compter les adresses

Avec un préfixe `/n`, il reste 32 − n bits libres. Chacun peut valoir 0 ou 1, ce qui donne 2^(32 − n) adresses. Chaque bit ajouté au préfixe **divise le bloc par deux**.

| Préfixe | Adresses | Exemple |
| --- | --- | --- |
| /24 | 256 | 192.168.2.0 à 192.168.2.255 |
| /25 | 128 | 192.168.2.128 à 192.168.2.255 |
| /26 | 64 | 10.0.5.64 à 10.0.5.127 |
| /32 | 1 | Une seule adresse |
| /0 | Toutes | Aucun bit n'est fixé |

Le même préfixe s'écrit aussi avec un **masque** : 32 bits, à 1 pour le préfixe et à 0 pour le reste. Pour un /24, c'est 255.255.255.0. Pour un /26, le dernier nombre vaut 11000000 en binaire, soit 128 + 64 = 192 : le masque est **255.255.255.192**.

```arbre
titre: Couper un /24 en deux, puis encore en deux
192.168.2.0/24 !
  .0/25
    .0/26
    .64/26
  .128/25
    .128/26
    .192/26
```

:::piege
« /25 contient 25 adresses. » Non : 25 est un nombre de **bits fixés**. Plus ce nombre est grand, plus le bloc est **petit**. Un /25 contient 128 adresses, un /26 n'en contient que 64.
:::

## La méthode rapide, sans binaire

```flux
titre: Trouver le bloc de 10.0.5.70/26
Calculer la taille du bloc :: 32 − 26 = 6 bits libres, donc 2^6 = 64 adresses.
Lister les débuts de bloc :: On avance de 64 en 64 : 0, 64, 128, 192.
Placer l'adresse :: 70 est entre 64 et 127. Le bloc est donc 10.0.5.64/26.
```

```champs
titre: Les quatre blocs /26 de 10.0.5.0/24
0 à 63 | 64 à 127 / toi, 70! | 128 à 191 / 130 | 192 à 255
```

:::exemple
Un bureau compte 50 machines. Quel est le plus petit bloc suffisant ?

En IPv4, la **première** adresse du bloc désigne le réseau lui-même. La **dernière** sert au **broadcast** (diffusion), c'est-à-dire à écrire à toutes les machines à la fois. On en retire donc deux. Les très petits blocs, /31 et /32, font exception.

Le routeur du bureau prend lui aussi une adresse du bloc. Il en faut donc 50 + 1 = **51**.

Un /27 contient 2^5 = 32 adresses, dont **30** utilisables : trop peu. Un /26 en contient 2^6 = 64, dont **62** utilisables : cela suffit.
:::

## Local ou lointain ?

Avant chaque envoi, une machine regarde la longueur de **son propre** préfixe, ici 26. Elle compare alors les 26 premiers bits de la destination avec les siens. Elle n'a pas besoin de connaître la longueur du préfixe de l'autre machine.

```reseau
titre: Trois machines, deux sous-réseaux
hauteur: 90
zone -0.6 -0.32 1.55 1.6 10.0.5.64/26
zone 2.45 -0.32 3.6 1.6 10.0.5.128/26
* a pc 0 0.15 Toi / .70
* b pc 0 1 Collègue / .100
* r routeur 2 0.55 Routeur
* sw commutateur 1 0.55
* p serveur 3 0.55 Imprimante / .130
a - sw
b - sw
sw - r
r - p
étape a > sw > b :: Vers `10.0.5.100` : 100 est entre 64 et 127. Même préfixe, donc l'envoi est **direct**. Le switch (commutateur), qui relie les machines d'un même réseau local, relaie la trame. Aucun routeur n'intervient.
étape a > sw > r :: Vers `10.0.5.130` : l'adresse est hors du bloc. Ton ordinateur confie le paquet à son **routeur de sortie**.
étape r > p :: Le routeur a aussi une prise réseau, appelée **interface**, dans l'autre sous-réseau. Il remet le paquet à l'imprimante.
```

:::idee
Tout repose sur une hypothèse : des adresses qui ont le même préfixe se trouvent **au même endroit** du réseau. Un routeur lointain peut alors résumer des milliers de machines en une seule ligne de sa table.
:::

:::analogie
C'est comme un numéro de téléphone fixe : le début indique la région, la fin désigne la personne. L'analogie s'arrête là : un préfixe IP n'a pas de longueur fixe, et il peut tomber au milieu d'un nombre.
:::

## À retenir

- `/n` veut dire que n bits sont fixés. Le bloc contient 2^(32 − n) adresses en IPv4.
- Un bloc commence toujours à un multiple de sa taille.
- La première adresse désigne le réseau et la dernière sert au broadcast.
- Même préfixe : envoi direct. Sinon : envoi au routeur de sortie.

## Questions types

? Une machine a l'adresse 10.0.5.70/26. Peut-elle écrire à 10.0.5.130 sans passer par un routeur ?
! Non. Un /26 laisse 6 bits libres, donc des blocs de 64 adresses : 0 à 63, 64 à 127, 128 à 191, 192 à 255. 70 est dans le deuxième bloc et 130 dans le troisième. Les préfixes sont différents, le paquet doit donc passer par le routeur.

? Tu disposes de 192.168.2.0/24 et tu veux deux sous-réseaux de même taille. Comment faire ?
! On fixe un bit de plus, le 25e. S'il vaut 0, on obtient 192.168.2.0/25, qui va de 0 à 127. S'il vaut 1, on obtient 192.168.2.128/25, qui va de 128 à 255. Chaque moitié contient 128 adresses.

? Combien de machines peut-on numéroter dans un /26 en IPv4, et pourquoi pas 64 ?
! On peut en numéroter 62. Il reste 32 − 26 = 6 bits libres, donc 64 adresses. La première désigne le réseau et la dernière sert au broadcast : on ne les donne pas à des machines.

? Pourquoi un routeur situé à l'autre bout du monde n'a-t-il pas besoin d'une ligne par machine ?
! Parce que les adresses d'un même préfixe se trouvent au même endroit du réseau. Une seule ligne, comme 192.0.2.0/24, indique alors la direction à prendre pour les 256 adresses du bloc.
