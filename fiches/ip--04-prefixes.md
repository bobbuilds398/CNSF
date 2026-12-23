# Préfixes et sous-réseaux

**Un préfixe désigne un bloc d'adresses qui partagent les mêmes premiers bits.**

## Lire un préfixe

- `/n` : les n premiers bits sont fixés. Il en reste 32 − n, donc 2^(32 − n) adresses.

| Préfixe | Adresses | Exemple |
| --- | --- | --- |
| /24 | 256 | 192.168.2.0 à 192.168.2.255 |
| /25 | 128 | 192.168.2.128 à 192.168.2.255 |
| /26 | 64 | 10.0.5.64 à 10.0.5.127 |
| /32 | 1 | Une seule adresse |
| /0 | Toutes | Route par défaut |

## Méthode rapide

Pour 10.0.5.70/26 :

1. Taille du bloc : 64.
2. Les blocs commencent à 0, 64, 128, 192.
3. 70 est dans le bloc 64 à 127.

En IPv4, la première adresse du bloc désigne le réseau et la dernière la diffusion : il reste 62 adresses de machines.

## Local ou lointain ?

- Même préfixe que moi : envoi direct sur le lien.
- Sinon : envoi au routeur de sortie.

## L'hypothèse à retenir

Des adresses au même préfixe se trouvent **au même endroit** du réseau. C'est ce qui permet de résumer des milliers de machines en une ligne.

## Questions types

? 10.0.5.70/26 et 10.0.5.130 sont-elles sur le même réseau ?
! Non. Un /26 laisse 6 bits libres, donc des blocs de 64 adresses : 0 à 63, 64 à 127, 128 à 191, 192 à 255. 70 est dans le deuxième bloc, 130 dans le troisième.

? Comment couper 192.168.2.0/24 en deux moitiés ?
! 192.168.2.0/25 (de 0 à 127) et 192.168.2.128/25 (de 128 à 255). Le 25e bit les distingue.
