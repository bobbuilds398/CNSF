# Ethernet (IEEE 802.3)

**Ethernet partagé utilise CSMA/CD 1-persistant, avec un recul exponentiel binaire tronqué.**

## L'algorithme

1. Le canal est libre depuis 96 temps bit : émettre. Sinon, attendre qu'il le soit.
2. Aucune collision pendant l'émission : c'est terminé.
3. Collision : arrêter et envoyer un brouillage (*jam*) de 32 bits (certains ouvrages disent 48).
4. Après la n-ième collision de suite, tirer K dans `{0, …, 2^m − 1}` avec `m = min(n, 10)`, puis attendre `K × 512` temps bit.
5. Après **16 tentatives** infructueuses, abandonner la trame.

| Collision n° | Valeurs possibles de K |
| --- | --- |
| 1 | 0 ou 1 |
| 2 | 0 à 3 |
| 3 | 0 à 7 |
| 10 à 15 | 0 à 1023 |

## Pourquoi 64 octets au minimum

- L'émetteur doit encore émettre quand la collision la plus lointaine lui revient. Il faut donc une durée de trame d'**au moins un aller-retour** de propagation.
- 64 octets = 512 bits, soit 51,2 µs à 10 Mbit/s. Un champ de bourrage complète les trames trop courtes.
- À distance égale, un débit 10 fois plus élevé demanderait une trame minimale 10 fois plus longue.
- La charge utile maximale est de 1500 octets.

## Le codage Manchester

- Une transition au milieu de chaque bit : l'horloge voyage avec les données, au prix d'une bande passante doublée.
- **Piège** : deux conventions opposées existent. Dans celle d'IEEE 802.3, un 1 est une transition **bas vers haut**. Dans celle de G. E. Thomas, c'est l'inverse.

## Aujourd'hui

- Avec des commutateurs et des liens en duplex intégral, il n'y a plus de médium partagé, donc plus de collision : CSMA/CD ne sert plus.

## À retenir

- Ethernet n'acquitte pas les trames. Une trame courte entrée en collision après la fin de son émission serait perdue sans que l'émetteur le sache.

## Questions types

? D'où vient la taille minimale de 64 octets ?
! L'émetteur doit encore émettre quand la collision la plus lointaine lui revient. 512 bits couvrent l'aller-retour maximal prévu à 10 Mbit/s, soit 51,2 µs.

? Après la 3e collision, quelles sont les attentes possibles à 10 Mbit/s ?
! Après la n-ième collision, la station tire un nombre K entre 0 et 2^n − 1. Ici n = 3, donc K va de 0 à 7. Chaque unité vaut 512 temps bit, soit 51,2 µs à 10 Mbit/s. L'attente va donc de 0 à 7 × 51,2 = 358,4 µs.

? Pourquoi CSMA/CD a-t-il disparu des réseaux commutés ?
! Chaque machine a son propre lien en duplex intégral avec le commutateur. Le médium n'est plus partagé.
