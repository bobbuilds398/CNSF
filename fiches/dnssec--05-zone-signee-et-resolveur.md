<!-- avancé -->
# Signer une zone, valider avec un résolveur

**D'un côté, la zone publie des signatures. De l'autre, un résolveur les vérifie. Il faut les deux.**

## Mettre en place une zone signée

1. Créer la KSK et la ZSK.
2. Publier les DNSKEY dans la zone et signer les données de la zone (tout, sauf les NS de délégation et les glue records).
3. Vérifier la zone avant de continuer.
4. Transmettre le **DS** au parent, souvent par le bureau d'enregistrement.
5. Surveiller les dates d'expiration des RRSIG.

Tant que le DS est absent, la zone est vue comme **non signée**. Un DS faux est pire : la zone devient injoignable.

## À chaque modification

- Augmenter le numéro de série du SOA.
- Signer de nouveau. Les serveurs récents peuvent le faire automatiquement.
- Garder les clés privées hors des serveurs exposés, quand c'est possible.

## Le résolveur validant

- Il part de l'ancre de confiance de la racine et vérifie chaque maillon.
- Réponse valide : drapeau `ad`. Signature fausse : SERVFAIL. Zone non signée, preuve à l'appui : réponse acceptée sans `ad`.
- Il protège tous ses clients, même ceux qui ne savent pas valider.

## Ce qui reste exposé

- Le trajet **entre le résolveur et l'ordinateur** : une fausse réponse y reste possible. On valide sur la machine, ou on chiffre ce trajet.
- La confidentialité : DNSSEC ne chiffre rien.

## Questions types

? Pourquoi publier le DS en dernier ?
! Dès que le DS existe, les résolveurs exigent une chaîne valide. La zone doit donc déjà être correctement signée.

? Un domaine non signé donne-t-il une erreur sur un résolveur validant ?
! Non, si le parent prouve qu'il n'y a pas de DS. La réponse est acceptée, sans protection.
