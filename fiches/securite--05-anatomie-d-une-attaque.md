# Anatomie d'une attaque

**Une attaque réussie enchaîne des étapes simples et compte aussi sur l'erreur humaine.**

## Un scénario : le Wi-Fi d'un hôtel

| Étape | Moyen |
| --- | --- |
| 1. Se placer sur le chemin | Même Wi-Fi ouvert, ou faux point d'accès au même nom |
| 2. Repérer une cible | Observer les serveurs contactés |
| 3. Perturber | Couper ses connexions, bloquer son VPN |
| 4. Détourner | Fausse configuration ou fausse réponse DNS |
| 5. Rester discret | Relayer le vrai site, en copiant ce qui passe |

La personne, fatiguée ou pressée, finit par travailler sans VPN et cliquer sur « Accepter ».

## Pourquoi c'est possible

- Les protocoles de base n'authentifient pas : DNS, DHCP, ARP, TCP.
- **Monoculture** : tout le monde utilise les mêmes logiciels. Une faille touche tout le monde.
- Ajouter la sécurité après coup est difficile.

## Heartbleed, un exemple

- Le client envoie un mot et sa longueur. Le serveur renvoie le mot.
- Le serveur **ne vérifiait pas** la longueur annoncée : il renvoyait aussi la mémoire voisine, jusqu'à 64 ko.
- Des clés privées pouvaient fuiter. La faille est restée inaperçue pendant environ deux ans, dans un code ouvert à tous.

## Couper la chaîne

Il suffit de bloquer une étape : VPN vérifié, avertissements respectés, mises à jour, authentification à plusieurs facteurs.

## Questions types

? Pourquoi l'attaquant coupe-t-il le VPN au lieu de le casser ?
! Le chiffrement est solide. Pousser la personne à s'en passer est bien plus facile.

? Que montre Heartbleed sur le logiciel ouvert ?
! Pouvoir lire le code ne veut pas dire que quelqu'un l'a relu avec soin.
