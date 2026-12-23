<!-- avancé -->
# Anneau à jeton (IEEE 802.5)

**Un jeton circule de station en station. Seule celle qui le détient peut émettre : il n'y a jamais de collision.**

## Fonctionnement

1. Le jeton tourne sur l'anneau.
2. Une station qui veut émettre le capture et le transforme en trame, avec ses données et une adresse de destination.
3. Chaque station répète la trame. Le destinataire la copie au passage.
4. La trame revient à l'émetteur, qui la retire et libère un jeton.

## Les champs à connaître

- **Contrôle d'accès**, un octet : 3 bits de priorité (P), 1 bit de jeton (T), 1 bit de surveillance (M) et 3 bits de réservation (R).
- **État de trame** : le bit A signale que le destinataire a reconnu son adresse, le bit C qu'il a copié la trame. C'est un acquittement rudimentaire.
- **Moniteur actif** : la station qui surveille l'anneau. Elle met le bit M à 1 au passage d'une trame. Si la trame repasse avec M à 1, personne ne l'a retirée, et le moniteur s'en charge.

## Priorité et réservation

- Une station peut inscrire un niveau dans les bits R d'une trame qui passe.
- Le jeton suivant est émis à cette priorité. Seules les stations de priorité au moins égale peuvent le prendre.

## Forces et limites

- Délai d'attente **borné** et bon comportement à forte charge.
- À faible charge, il faut attendre le jeton même si personne ne parle.
- La perte du jeton ou une rupture de l'anneau bloque tout, d'où le moniteur et les anneaux doubles, comme dans FDDI.

## À retenir

- Le jeton est un TDMA qui saute les stations muettes : une station sans données passe aussitôt le jeton.

## Questions types

? À quoi sert le bit M ?
! À repérer une trame orpheline. Le moniteur le met à 1 au premier passage. S'il revoit la trame avec M à 1, il la retire.

? Comment l'émetteur sait-il que sa trame a été copiée ?
! La trame lui revient. Le bit A indique que l'adresse a été reconnue, le bit C que la trame a été copiée.

? Dans quel cas l'anneau à jeton est-il moins bon qu'Ethernet partagé ?
! À faible charge : il faut attendre le passage du jeton, alors qu'Ethernet émet aussitôt.
