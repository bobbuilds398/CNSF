# Vecteur de chemins et BGP

**On annonce le chemin complet. Chacun voit donc s'il y est déjà.**

## Éviter les boucles

- X annonce Z avec le chemin [X, Z]. Y l'enregistre et réannonce [Y, X, Z].
- Si X reçoit cette route, il trouve son propre nom dans la liste et la **rejette**.
- Prix à payer : chaque annonce et chaque ligne contiennent un chemin entier.

## BGP

- C'est le protocole de routage **entre AS**. Le chemin est une liste de numéros d'AS.
- La **politique** passe avant la longueur : on préfère souvent une route qui rapporte, ou qui ne coûte rien.
- À l'intérieur d'un AS, on utilise un IGP, comme OSPF.

## Les liens entre opérateurs

| | Transit | Appairage (*peering*) |
| --- | --- | --- |
| Donne accès à | Tout Internet | Au réseau du partenaire et à ses clients |
| Relation | Client et fournisseur | Partenaires |
| Paiement | Le client paie | Souvent gratuit |

- **Rang 1 (tier 1)** : atteint tout Internet sans acheter de transit, grâce à l'appairage avec ses pairs.
- L'appairage existe à tous les niveaux, pas seulement entre opérateurs de rang 1.

## Questions types

? Pourquoi BGP n'est-il pas sujet au comptage à l'infini classique ?
! Un AS qui se voit dans le chemin reçu rejette la route. La boucle est donc visible tout de suite.

? BGP choisit-il toujours le chemin le plus court ?
! Non. La politique de l'opérateur est examinée d'abord. La longueur du chemin d'AS vient ensuite.
