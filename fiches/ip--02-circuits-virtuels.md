<!-- avancé -->
# Circuits virtuels et MPLS

**On prépare le chemin d'abord. Ensuite, chaque routeur ne lit qu'une étiquette.**

## Commutation de circuits

1. **Établir** le chemin. 2. **Transférer**. 3. **Libérer**.

- Avantage : capacité connue, chemin choisi, relais très simple.
- Inconvénient : délai d'établissement, capacité perdue pendant les silences, circuits à refaire en cas de panne.

Le téléphone classique réservait un circuit physique. Un **circuit virtuel** occupe une ligne dans la table des routeurs, désignée par un numéro (VCID). Il peut aussi réserver de la capacité, mais ce n'est pas obligatoire.

## MPLS

| Élément | Rôle |
| --- | --- |
| LER | En bordure : classe le paquet et pose l'étiquette |
| LSR | À l'intérieur : relaie selon l'étiquette |
| FEC | Ensemble de paquets traités de la même façon |

## L'échange d'étiquettes

Table d'un LSR :

| Entrée | Étiquette | Sortie | Nouvelle étiquette |
| --- | --- | --- | --- |
| Port 1 | 5 | Port 3 | 8 |
| Port 2 | 5 | Port 3 | 9 |

- Une étiquette ne vaut qu'**entre deux voisins** : pas de coordination globale, numéros courts.
- La même étiquette d'arrivée peut désigner deux circuits si les ports diffèrent.

## À quoi cela sert

- Répartir le trafic à sa guise, séparer la voix des gros transferts.
- C'est une technique d'**acheminement** : il faut toujours un protocole de routage pour connaître le réseau.

## Questions types

? Pourquoi ne pas ouvrir un circuit pour chaque échange entre deux machines d'Internet ?
! Les routeurs devraient garder une ligne par échange, et chaque petit message attendrait l'établissement du circuit.

? Avec la table ci-dessus, que devient un paquet reçu sur le port 2 avec l'étiquette 5 ?
! Le routeur cherche la ligne « port d'entrée 2, étiquette 5 ». Elle indique la sortie : port 3, étiquette 9. Il remplace donc l'étiquette 5 par 9 et envoie le paquet par le port 3.
