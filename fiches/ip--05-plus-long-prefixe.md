# Longest prefix match (plus long préfixe)

**Quand plusieurs lignes de la table correspondent à une destination, la plus précise gagne. C'est la règle du longest prefix match (plus long préfixe).**

:::situation
Nadia travaille dans un café et active son VPN. Tout son trafic doit passer par un tunnel, sauf l'imprimante du café, qui est sur le réseau local. Son ordinateur a maintenant cinq routes, et plusieurs correspondent à la même adresse. Laquelle choisir pour chaque paquet ?
:::

## Les mots à connaître

- **Table de routage** : une liste de lignes « pour ce préfixe, sors par ici ».
- **Route par défaut** : la ligne `0.0.0.0/0`. Elle correspond à toutes les adresses.
- **Next hop** (prochain saut) : le routeur voisin à qui remettre le paquet.
- **Tunnel** : un chemin où chaque paquet voyage enfermé dans un autre paquet.
- **VPN** : un logiciel qui fait passer le trafic par un serveur de confiance, dans un tunnel chiffré. Les autres clients du café ne peuvent pas le lire.

## La table de Nadia

| Ligne | Destination | Sortie |
| --- | --- | --- |
| 1 | 0.0.0.0/0 | Box |
| 2 | 0.0.0.0/1 | Tunnel |
| 3 | 128.0.0.0/1 | Tunnel |
| 4 | 192.168.1.0/24 | Réseau local |
| 5 | 203.0.113.9/32 | Box |

L'adresse `203.0.113.9` est celle du serveur VPN.

## Des blocs plus ou moins précis

Un préfixe long désigne un petit bloc, donc une information **plus précise**. Ce dessin aligne les blocs, sans respecter leur vraie taille.

```champs
titre: Qui couvre quoi, sur l'ensemble des adresses
/0 : de 0.0.0.0 à 255.255.255.255~ :: La ligne 1 couvre tout. Elle correspond toujours, mais ne dit rien de précis.
/1 : 0 à 127 | 128 à 255 :: Les lignes 2 et 3 coupent l'ensemble en deux moitiés, selon le premier nombre de l'adresse. À elles deux, elles couvrent **tout**.
/24 : _{4.4} | 192.168.1.0 / à .255 {2.1} | _{2.3} :: La ligne 4 ne couvre que 256 adresses, à l'intérieur de la seconde moitié.
/32 : _{6.5} | 203.0.113.9! {2.1} | _{0.2} :: La ligne 5 ne couvre qu'une seule adresse. On ne peut pas être plus précis. Elle est aussi dans la seconde moitié, mais **hors** du /24.
```

## La règle

```flux
titre: Choisir une ligne pour un paquet
Garder les lignes qui correspondent :: Ce sont celles dont le préfixe contient la destination.
Appliquer le longest prefix match :: On choisit la ligne qui fixe le plus de bits : /24 l'emporte sur /1, et /1 sur /0.
Départager les ex æquo :: À longueur égale, on prend le coût le plus faible. Le coût est un nombre associé à la route : plus il est petit, plus elle est intéressante.
Si rien ne correspond, jeter :: Sans route, le paquet ne peut aller nulle part.
```

L'ordre des lignes ne compte pas. L'adresse **source** non plus, dans le cas ordinaire.

:::analogie
Un panneau « Toutes directions » convient à tout le monde. Mais si un autre panneau indique le nom de ta ville, tu suis celui-là.
:::

## Trois paquets, trois sorties

```reseau
titre: Où partent les paquets de Nadia ?
hauteur: 92
* n pc 0 1 Nadia
* t boite! 1.1 0 Tunnel
* b routeur 1.1 1 Box
* i pc 1.1 2 Imprimante
* v serveur 2.2 1 Serveur VPN
* w serveur 3.2 1 8.8.8.8
n - t
n - b
n - i
t - b
b - v
v - w
étape n > i :: Vers `192.168.1.20`, l'imprimante : les lignes 1, 3 et 4 correspondent. Le /24 est le plus long, la ligne **4** gagne. Le paquet reste sur le réseau local.
étape n > t :: Vers `8.8.8.8`, sur Internet : les lignes 1 et 2 correspondent. Le /1 bat le /0, la ligne **2** gagne. Le paquet entre dans le tunnel, un logiciel de son ordinateur.
étape t > b > v :: Le tunnel enferme ce paquet dans un **nouveau** paquet, adressé à `203.0.113.9`. Les lignes 1, 3 et 5 correspondent. Le /32 est le plus long, la ligne **5** gagne : il sort par la box.
étape v > w :: Le serveur VPN ouvre l'enveloppe et envoie le paquet d'origine vers `8.8.8.8`.
```

:::pourquoi
Sans la ligne 5, le paquet du tunnel, destiné à `203.0.113.9`, suivrait la ligne 3. Il rentrerait dans le tunnel, serait enfermé de nouveau, et ainsi de suite sans fin. Rien n'atteindrait jamais la box. Seul le réseau local, avec l'imprimante, resterait joignable.
:::

Pourquoi deux /1 au lieu de modifier la route par défaut ? Ensemble, ils couvrent toutes les adresses et passent **devant** la ligne 1, sans l'effacer. Quand le VPN s'arrête, on retire ses lignes et l'ancienne route par défaut sert de nouveau.

## Un exemple sur un routeur

:::exemple
Un routeur possède quatre routes : `10.0.0.0/8` vers A, `10.1.0.0/16` vers B, `10.1.2.0/24` vers C et `10.1.2.128/25` vers D. Il n'a pas de route par défaut.

- `10.1.2.200` : les quatre correspondent, car le /25 couvre de 128 à 255. Le /25 gagne, sortie **D**.
- `10.1.2.5` : le /25 ne correspond pas, car 5 est plus petit que 128. Le /24 gagne, sortie **C**.
- `10.1.9.9` : seuls le /8 et le /16 correspondent. Sortie **B**.
- `192.0.2.1` : aucune ligne ne correspond. Le paquet est **jeté**.
:::

:::piege
« La machine lit la table de haut en bas et prend la première ligne qui convient. » C'est vrai pour beaucoup de **pare-feu**, ces filtres qui autorisent ou bloquent les paquets selon des règles. Ce n'est pas vrai pour une table de routage. Ici, `0.0.0.0/0` est en tête et correspond toujours : si l'ordre comptait, les autres lignes ne serviraient jamais.
:::

## Et ensuite ?

La table donne un next hop, par exemple la box en `192.168.1.1`. Il reste à trouver son adresse MAC, celle qui sert sur le lien local.

```echange
titre: Joindre le next hop
acteurs: Nadia | Box
Nadia > Box : qui a 192.168.1.1 ? :: C'est une question ARP, envoyée à toutes les machines du lien. Elle porte sur la **box**, pas sur la destination finale.
Box > Nadia : moi, voici mon adresse MAC :: Seule la machine qui possède cette adresse répond. Nadia garde la réponse en mémoire.
Nadia > Box : trame pour la box / paquet pour 203.0.113.9 :: La trame est adressée à la box. Le paquet qu'elle contient garde comme destination l'adresse finale.
```

## À retenir

- On garde les lignes qui contiennent la destination, puis on prend la plus précise : c'est le longest prefix match.
- La route par défaut est le préfixe le plus court : elle ne sert qu'en dernier recours.
- Un /32 désigne une seule adresse et bat toutes les autres lignes.
- Aucune ligne ne correspond : le paquet est jeté.

## Questions types

? La ligne 0.0.0.0/0 correspond à toutes les destinations. Pourquoi n'est-elle pas toujours choisie ?
! Parce que le longest prefix match choisit la ligne la plus précise, et que /0 est le préfixe le plus court possible. N'importe quelle autre ligne qui correspond passe donc avant elle. Elle sert seulement quand aucune autre ne convient.

? Avec la table de Nadia, par où part un paquet vers 198.51.100.7 ?
! Les lignes 1 et 3 correspondent, car 128.0.0.0/1 couvre de 128.0.0.0 à 255.255.255.255. Le /1 est plus long que le /0, donc la ligne 3 gagne. Le paquet part par le tunnel.

? On supprime la ligne 203.0.113.9/32 alors que le VPN est actif. Que se passe-t-il ?
! Les paquets fabriqués par le tunnel sont destinés à 203.0.113.9. Sans cette ligne, ils correspondent à 128.0.0.0/1 et repartent dans le tunnel, qui les enferme encore. Ils n'atteignent jamais la box, et la connexion ne fonctionne plus.

? Un routeur connaît 10.1.0.0/16 et 10.1.2.0/24. Laquelle utilise-t-il pour 10.1.2.5, et pourquoi est-ce logique ?
! Les deux contiennent l'adresse, mais il utilise le /24. Ce préfixe décrit 256 adresses, contre 65 536 pour le /16 : l'information est plus précise. Le /16 continue de servir pour le reste du bloc.
