# Trames, MTU et erreurs

**Pour envoyer des bits sur un lien, il faut savoir où commence chaque trame, ne pas dépasser une taille maximale, et repérer les bits abîmés pendant le trajet.**

:::situation
Nina envoie une photo depuis son bureau. Son réseau Ethernet accepte des paquets de 1500 octets, mais le trajet passe ensuite par une liaison radio qui n'en accepte que 1000. Et la radio est bruitée : de temps en temps, un 0 devient un 1. Trois questions se posent. Où finit une trame ? Que faire d'un paquet trop grand ? Comment savoir qu'un bit est faux ?
:::

## Les mots à connaître

- **Trame** : le bloc de données qui circule sur un lien.
- **MTU** : la plus grande taille de paquet transportable dans une trame. Elle vaut **1500 octets** sur Ethernet ordinaire.
- **Fragmenter** : couper un paquet trop grand en plusieurs paquets plus petits.
- **Redondance** : des bits ajoutés au message, qui servent à contrôler les autres.
- **ICMP** : le protocole des messages de service d'IP, par exemple « paquet trop grand ». Sa version pour IPv6 se nomme ICMPv6.

## Délimiter : où commence la trame ?

Le récepteur voit arriver une suite de bits sans fin. Une méthode courante place un octet spécial, une **borne**, au début et à la fin de la trame. Mais cet octet peut aussi se trouver dans les données. On le fait alors précéder d'un octet d'**échappement**, qui veut dire « le suivant est une donnée ordinaire ». C'est le **byte stuffing** (remplissage d'octets). Certains protocoles modifient en plus l'octet protégé, pour que la borne n'apparaisse jamais dans les données.

```champs
titre: Envoyer des données qui contiennent la borne
Données à envoyer : 25 {0.6} | Borne x {1.2} | 71 {0.6} | Échap. x {1.2} | 08 {0.6} :: Deux octets posent problème : l'un ressemble à la borne, l'autre à l'octet d'échappement.
Trame sur le lien : Borne! {1.2} | 25 {0.6} | Échap.! {1.2} | Borne {1.2} | 71 {0.6} | Échap.! {1.2} | Échap. {1.2} | 08 {0.6} | Borne! {1.2} :: L'émetteur ajoute les cases en couleur : une borne à chaque bout, et un échappement devant **chacun** des deux octets ambigus.
Données rendues : 25 {0.6} | Borne {1.2} | 71 {0.6} | Échap. {1.2} | 08 {0.6} :: Le récepteur retire les échappements et garde l'octet qui suit chacun. Il retrouve exactement les données de départ.
```

Ethernet fait autrement. Un préambule de 8 octets annonce chaque trame. Le silence qui la suit, ou un code spécial, marque sa fin.

## La MTU : pas trop grand

Une taille maximale a deux raisons d'être. Les équipements doivent prévoir la place pour recevoir une trame. Et sur un médium partagé, elle évite qu'une station garde la parole trop longtemps.

En IPv4, un routeur peut couper le paquet trop grand. Chaque morceau reçoit son propre en-tête IP.

```champs
titre: Le paquet de Nina, coupé pour une MTU de 1000 octets
Paquet d'origine, 1500 octets : 20~ {0.5} | 1480 octets de données {6} :: L'en-tête IPv4 occupe 20 octets. Il reste 1480 octets de données.
Fragment 1, 996 octets : 20~ {0.5} | 976 octets! {3.96} | _ {2.04} :: 1000 − 20 = 980 octets possibles. Mais l'en-tête note la position de chaque morceau en blocs de 8 octets, pour que ce nombre tienne dans un petit champ. Or 980 ÷ 8 = 122,5. On garde 122 blocs entiers, soit 122 × 8 = 976 octets.
Fragment 2, 524 octets : 20~ {0.5} | _ {3.96} | 504! {2.04} :: Il reste 1480 − 976 = 504 octets, plus un nouvel en-tête de 20 octets.
```

La **destination** réassemble les morceaux, jamais un routeur : les fragments peuvent prendre des chemins différents. Si un seul se perd, tout le paquet est perdu.

En IPv6, un routeur ne fragmente **jamais**. Il prévient la source, qui adapte sa taille. Voici un autre exemple, avec un lien qui accepte 1400 octets.

```echange
titre: Un paquet IPv6 trop grand
acteurs: Source | Routeur | Destination
Source > Routeur : 1500 octets :: Un paquet de 1500 octets part. La source utilise la MTU de son propre lien. Elle ignore celle des liens suivants.
Routeur = lien suivant : 1400 au plus :: Le paquet ne passe pas. Le routeur le jette.
Routeur > Source : trop grand, / MTU 1400 :: Un message ICMPv6 explique le refus et donne la taille acceptée.
Source > Routeur : 1400 octets :: La source réduit ses paquets. C'est la **path MTU discovery** (découverte de la taille maximale).
Routeur > Destination : 1400 octets :: Cette fois, le paquet passe entier.
```

IPv6 exige que chaque lien accepte des paquets d'au moins 1280 octets. La radio de Nina, limitée à 1000, devrait donc couper et recoller elle-même les paquets IPv6, sous la couche IP.

| Paquet trop grand | IPv4 | IPv6 |
| --- | --- | --- |
| Qui fragmente ? | La source ou un routeur | La source seulement |
| Quand le routeur jette-t-il, en prévenant ? | Si la source a interdit de couper | Toujours |
| Qui réassemble ? | La destination | La destination |

:::piege
« Sur mon routeur, je bloque tous les messages ICMP : un inconnu en apprendra moins sur mon réseau. » Tu bloques aussi « paquet trop grand ». La source ne sait plus qu'elle doit réduire ses paquets : les petits échanges marchent, les gros restent bloqués. La panne est difficile à comprendre.
:::

## La distance de Hamming

Prenons une idée simple : répéter chaque bit trois fois. Pour envoyer 0, on écrit 000. Pour envoyer 1, on écrit 111. Ces suites de bits s'appellent des **mots**, et seuls 000 et 111 sont **valides**.

La **distance de Hamming** entre deux mots est le nombre de bits qui diffèrent : entre 000 et 111, elle vaut 3. La distance d'un code est la plus petite trouvée entre deux de ses mots valides. Ici, c'est donc 3.

```champs
titre: Un code de distance 3, vu de près
Un bit change à chaque case : 000! | 001 | 011 | 111! :: Il faut changer **trois** bits pour passer d'un mot valide à l'autre. Les mots du milieu ne sont pas valides.
Pour détecter : valide | erreur x | erreur x | valide :: Avec 1 ou 2 bits faux, on tombe sur un mot non valide : l'erreur se voit. Avec 3 bits faux, on arrive sur l'autre mot valide, et rien ne se voit.
Pour corriger : on lit 000 {2} | on lit 111 {2} :: On choisit le mot valide le plus proche. C'est juste si **un seul** bit est faux. Avec 2 bits faux, on corrige vers le mauvais mot.
```

Avec une distance `d`, on détecte `d − 1` erreurs, **ou bien** on en corrige `(d − 1) / 2`, arrondi en dessous. Il faut choisir. Si le récepteur lit 011, il ne sait pas si 111 a un bit faux ou si 000 en a deux. S'il corrige, il suppose toujours un seul bit faux. S'il veut repérer à coup sûr 2 bits faux, il doit refuser de corriger.

| Code | Distance | Capacité |
| --- | --- | --- |
| Bit de parité | 2 | Détecte 1 erreur |
| Code de Hamming | 3 | Détecte 2 erreurs, **ou** en corrige 1 |
| CRC de 32 bits | Dépend de la taille de la trame | Détecte tout burst de 32 bits au plus, et presque toutes les autres erreurs |

Un **burst** (rafale) est un groupe de bits faux proches les uns des autres. Le **code de Hamming** place plusieurs bits de parité dans le message : ensemble, ils désignent la position du bit faux.

:::exemple
Le bit de parité rend pair le nombre de 1. Le message 1011001 contient quatre 1, donc on ajoute **0** et on envoie 10110010. Ce calcul s'appelle un XOR : le résultat vaut 1 si le nombre de 1 est impair, 0 sinon.

- Un bit s'inverse : 10**0**10010 contient trois 1. C'est impair, l'erreur est **détectée**, mais on ignore quel bit est faux.
- Deux bits s'inversent : 10**00**0010 contient deux 1. C'est pair, l'erreur **passe inaperçue**.
:::

## Corriger ou retransmettre ?

```duel
titre: Deux réponses aux erreurs
# Corriger à l'arrivée
- Beaucoup de bits ajoutés à chaque trame
- Aucune attente
- Pour des erreurs fréquentes ou un trajet long : radio, satellite
# Détecter et renvoyer
- Peu de bits ajoutés
- Il faut attendre une nouvelle copie
- Pour des erreurs rares : Ethernet classique sur câble
```

Ethernet **jette** la trame fausse sans prévenir personne. Une couche supérieure, comme TCP, retransmettra si besoin. Le Wi-Fi, moins fiable, retransmet lui-même s'il ne reçoit pas d'ACK.

## À retenir

- Un octet d'échappement protège les données qui ressemblent à la borne ou à l'échappement.
- La MTU limite la taille du paquet dans une trame : 1500 octets sur Ethernet ordinaire.
- Un routeur peut fragmenter en IPv4, jamais en IPv6. Seule la destination réassemble.
- Une distance `d` permet de détecter `d − 1` erreurs, ou d'en corriger `(d − 1) / 2`.

## Questions types

? Un paquet IPv4 a été coupé en trois fragments par un routeur. Pourquoi le routeur suivant ne les réassemble-t-il pas ?
! Rien ne garantit que les trois fragments passent par lui, car chacun peut suivre un chemin différent. Il devrait aussi garder les morceaux en mémoire et attendre les absents, ce qui le ralentirait. Seule la destination est sûre d'être au bout de tous les chemins.

? Un code a une distance de Hamming de 5. Combien d'erreurs peut-il détecter, ou corriger, et pourquoi ?
! Deux mots valides diffèrent d'au moins 5 bits. Avec 4 bits faux au plus, on ne peut donc pas tomber sur un autre mot valide : l'erreur se voit. Avec 2 bits faux au plus, le mot d'origine reste le plus proche, à 2 bits, alors que tout autre est à 3 bits au moins : on peut corriger.

? Pourquoi une liaison par satellite préfère-t-elle souvent corriger les erreurs plutôt que renvoyer la trame ?
! Le trajet est très long. Demander une nouvelle copie obligerait à attendre un aller-retour entier, et les erreurs sont assez fréquentes en radio. Il vaut mieux ajouter des bits à chaque trame et réparer tout de suite à l'arrivée.

? Une carte Ethernet reçoit une trame dont le code de contrôle est faux. Que se passe-t-il ensuite ?
! Elle jette la trame sans prévenir l'émetteur, car le CRC sert à détecter et non à corriger, et Ethernet n'a pas d'acquittement. Si les données étaient transportées par TCP, celui-ci remarquera l'absence et retransmettra. Sinon, elles sont perdues.
