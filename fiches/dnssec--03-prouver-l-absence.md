<!-- avancé -->
# Prouver qu'un nom n'existe pas

**Une réponse vide ne contient rien à signer. DNSSEC signe donc les intervalles entre les noms existants.**

## NSEC

- Chaque nom pointe vers le **suivant** dans l'ordre de la zone, avec la liste des types qu'il possède.
- Si `alpha` pointe vers `delta`, alors `bravo` n'existe pas. L'enregistrement est signé à l'avance : la clé n'a pas besoin d'être en ligne.
- Inconvénient : en suivant les liens, on lit **toute la zone**. C'est l'énumération de zone.

## NSEC3

- Même principe, mais avec des **empreintes** des noms à la place des noms.
- L'énumération devient plus difficile, pas impossible : on peut tester un dictionnaire hors ligne.
- **Opt-out** : les délégations non signées peuvent être omises. Utile pour une très grande zone comme `.com`.
- Recommandations de la RFC 9276 : **0 itération supplémentaire** et pas de sel. Et si l'on n'a pas besoin de NSEC3, préférer NSEC.

## Une réponse négative complète

- NSEC ou NSEC3, avec leur RRSIG : la preuve. Pour NXDOMAIN, elle montre que le nom n'existe pas **et** qu'aucun joker (`*`) ne pouvait répondre à sa place. Il faut donc parfois plusieurs enregistrements.
- SOA, avec son RRSIG : la durée de cache, `min(TTL du SOA, champ Minimum)`.

## Une zone fille non signée

- Le parent prouve, avec NSEC ou NSEC3, qu'il n'y a **pas de DS**.
- La zone est alors **non sécurisée** (*insecure*) : ses réponses sont acceptées, sans garantie. C'est différent d'une zone **invalide** (*bogus*).

## À retenir

- Sans cette preuve signée, un attaquant pourrait supprimer le DS et faire passer une zone signée pour une zone qui ne l'est pas.

## Questions types

? Que prouve un NSEC de alpha vers delta ?
! Qu'aucun nom n'existe entre alpha et delta dans l'ordre de la zone, par exemple bravo.

? Pourquoi NSEC3 ne supprime-t-il pas l'énumération ?
! On peut récolter les empreintes, puis calculer hors ligne celles d'une liste de noms probables et les comparer.

? Différence entre une zone non sécurisée et une zone invalide ?
! Non sécurisée : le parent prouve qu'il n'y a pas de DS, les réponses sont acceptées sans garantie. Invalide : la chaîne devrait fonctionner mais échoue, d'où SERVFAIL.
