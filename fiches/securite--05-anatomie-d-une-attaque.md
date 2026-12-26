# Anatomie d'une attaque

**Une attaque réussie enchaîne des étapes simples et compte aussi sur l'erreur humaine. La bonne nouvelle : bloquer une seule étape suffit souvent à briser la chaîne.**

:::situation
Il est 23 heures. Nadia, en déplacement, doit envoyer un rapport avant minuit depuis le Wi-Fi de son hôtel. Son VPN se coupe pour la quatrième fois. Une fenêtre s'ouvre : « Problème de certificat. Continuer ? » Nadia est fatiguée, et le bouton « Accepter » est juste là. Personne n'a cassé de chiffrement, et pourtant l'attaque est presque réussie.
:::

## Les mots à connaître

- **Sur le chemin** (on-path) : position d'un attaquant qui voit passer les paquets de sa victime.
- **Certificat** : la carte d'identité d'un site, vérifiée par le navigateur.
- **VPN** : un tunnel chiffré entre l'ordinateur et un serveur de confiance.
- **Faille** : une erreur dans un logiciel, qu'un attaquant peut exploiter.
- **Clé publique et clé privée** : deux clés liées. Tout le monde peut chiffrer avec la première. Seul le propriétaire garde la seconde, qui permet de lire et de prouver son identité. Qui la vole peut se faire passer pour lui.

## Le scénario de l'hôtel

L'attaquant commence par créer un Wi-Fi qui porte le même nom que celui de l'hôtel. N'importe qui peut choisir ce nom.

```reseau
titre: Comment l'attaquant s'installe entre Nadia et Internet
hauteur: 105
* n pc 0 0.5 Nadia
* h antenne 1 0 Vrai Wi-Fi
* x attaquant 1 1 Faux Wi-Fi
* i nuage 2 0.5 Internet
n - h
h - i
n ~ x
x ~ i
étape n > h > i  :: Nadia devrait passer par le Wi-Fi de l'hôtel. Son ordinateur ne voit pourtant qu'un nom, et deux points d'accès le portent.
étape ! n > x  :: L'ordinateur se connecte au mauvais. L'attaquant est maintenant **sur le chemin**.
étape ! n > x :: L'attaquant observe. Il repère les serveurs contactés. Même sans lire le contenu, il apprend quel VPN et quels services utilise Nadia.
étape ! x > i  :: L'attaquant laisse passer le reste, mais coupe le VPN à chaque essai. Nadia croit à une panne.
étape ! n > x > i  :: Sans VPN, le trafic passe par lui. Il peut présenter de fausses pages et relayer le vrai site.
```

Voici le même scénario, résumé en cinq actions.

| Action | Moyen employé |
| --- | --- |
| Se placer sur le chemin | Même Wi-Fi ouvert, ou faux point d'accès au même nom |
| Repérer une cible | Observer les serveurs contactés |
| Perturber | Couper ses connexions, bloquer son VPN |
| Rediriger | Fausse configuration ou fausse réponse DNS |
| Rester discret | Relayer le vrai site, en copiant ce qui passe |

Le site relayé est identique à l'original, puisque **c'est** l'original, vu à travers l'attaquant. L'apparence de la page ne prouve donc rien. En HTTPS, l'attaquant n'a pas de certificat valable pour ce site : le navigateur affiche un **avertissement**. Tout repose alors sur la réaction de Nadia.

Il existe un cas **sans avertissement**. Si Nadia arrive sur le site en HTTP, l'attaquant peut l'y maintenir, et parler lui-même en HTTPS avec le vrai site. Avant de saisir un mot de passe, il faut donc vérifier que l'adresse commence bien par `https`. Beaucoup de sites demandent au navigateur de refuser HTTP et tout certificat douteux : c'est HSTS.

:::pourquoi
Pourquoi couper le VPN plutôt que le casser ? Le chiffrement est solide, et une coupure ne révèle pas la clé. Pousser une personne pressée à s'en passer est bien plus facile. L'attaquant vise le maillon le plus faible.
:::

## Pourquoi c'est possible

- **Les protocoles de base n'authentifient pas.** DNS, DHCP, ARP et TCP ont été conçus pour fonctionner, pas pour se méfier. Une réponse bien formée est crue.
- **La sécurité est difficile à ajouter après coup.** Il faut que les anciennes machines continuent de fonctionner. Souvent, la protection reste donc facultative.
- **La monoculture.** Quand tout le monde utilise les mêmes logiciels, une seule faille touche tout le monde.

## Heartbleed : une petite erreur, partout à la fois

En 2014, une faille est découverte dans OpenSSL, un logiciel libre qui assure le chiffrement TLS d'une grande partie des serveurs web. Elle se cache dans une fonction banale, qui vérifie que l'autre machine est toujours là.

Le principe est simple : le client envoie un mot et **annonce sa longueur**. Le serveur renvoie le même mot.

```echange
titre: Une demande honnête, puis une demande menteuse
acteurs: Client | Serveur
Client > Serveur : « chat », 4 octets :: La longueur annoncée est exacte.
Serveur > Client : « chat » :: Le serveur recopie 4 octets et les renvoie. Tout va bien.
Client !> Serveur : « chat », 500 octets :: Le mot fait toujours 4 octets, mais le client en annonce 500.
Serveur = croit l'annonce :: L'erreur est ici. Le serveur ne compare pas l'annonce à la taille du message reçu.
Serveur !> Client : « chat » + 496 octets :: Il recopie 500 octets de sa mémoire. Après « chat », il envoie ce qui se trouvait à côté.
```

```champs
titre: Ce que le serveur recopie depuis sa mémoire
Demande honnête : chat! {1.2} | clé, mots de passe, pages…~ {4} :: Seul le mot est recopié. Le reste ne sort pas.
Demande menteuse : chat! {1.2} | clé, mots de passe, pages… x {4} :: Le contenu voisin part aussi. Il change à chaque fois, selon ce que le serveur vient de traiter.
```

:::exemple
Avec 500 octets annoncés pour un mot de 4, la fuite est de 500 − 4 = **496 octets**.

Une seule demande pouvait faire sortir jusqu'à **64 ko**. En la répétant 100 fois, on obtient jusqu'à 100 × 64 = 6400 ko, soit plus de **6 Mo** de mémoire. Des clés privées pouvaient s'y trouver, et l'opération ne laissait pas de trace visible.
:::

La correction tient en une vérification : si la longueur annoncée dépasse le message reçu, on ignore la demande. Mais elle ne suffisait pas, car les clés privées avaient peut-être déjà fui. Il fallait donc créer de nouvelles clés, obtenir de nouveaux certificats et faire **révoquer** les anciens, c'est-à-dire les déclarer invalides. Ensuite seulement, on changeait les mots de passe.

La faille est restée inaperçue pendant **environ deux ans**, alors que le code était ouvert à tous.

:::piege
« Le code est public, donc quelqu'un l'a forcément vérifié. » Pouvoir lire n'est pas avoir lu. Un code ouvert permet une relecture sérieuse, à condition que des personnes compétentes aient le temps de la faire. Ce n'est pas non plus un argument contre le logiciel libre : une erreur dans un code fermé est encore plus difficile à voir de l'extérieur.
:::

## Couper la chaîne

Chaque étape a besoin de la précédente. Le défenseur n'a donc pas à gagner partout.

```flux
titre: Une protection pour chaque moment
VPN vérifié avant tout :: L'attaquant voit passer du trafic chiffré, sans pouvoir le lire. Si le VPN échoue, on s'arrête, car la panne peut être une attaque. Si le Wi-Fi impose une page de connexion, on la passe d'abord, sans y saisir de mot de passe important.
Avertissements respectés :: Un certificat refusé signale peut-être un relais. On ne continue pas, même si la page paraît normale.
Mises à jour rapides :: Une faille connue est corrigée avant de servir. C'est essentiel dans une monoculture.
Authentification à plusieurs facteurs :: Le site demande deux preuves, par exemple un mot de passe et un code reçu sur le téléphone. Un mot de passe volé ne suffit donc plus. Attention : un relais peut parfois transmettre un code tapé à la main.
```

Nadia a une solution simple : utiliser le partage de connexion de son téléphone, ou prévenir que le rapport arrivera demain. Une bonne organisation accepte cette réponse.

## À retenir

- Une attaque est une **chaîne** : se placer, repérer, perturber, rediriger, rester discret.
- L'attaquant contourne le chiffrement plutôt que de le casser.
- Un VPN qui échoue ou un avertissement est un signal d'arrêt.
- Heartbleed : le serveur croyait la longueur annoncée sans la vérifier.
- La monoculture transforme une seule erreur en problème mondial.

## Questions types

? Sur un Wi-Fi d'hôtel, un attaquant coupe sans cesse le VPN de sa cible. Pourquoi ne cherche-t-il pas plutôt à le déchiffrer ?
! Le chiffrement d'un bon VPN est solide, et une coupure ne donne pas la clé. L'attaquant compte sur la fatigue ou la hâte. Si la personne finit par travailler sans VPN, son trafic devient exploitable, sans aucun calcul difficile.

? La page de connexion d'un site semble parfaitement normale, mais le navigateur affiche un avertissement de certificat. Pourquoi ne faut-il pas continuer ?
! L'attaquant peut relayer le vrai site, donc la page est identique à l'original. L'apparence ne prouve rien. Le certificat est justement ce qu'il ne peut pas imiter. L'avertissement est peut-être le seul signe visible que quelqu'un se trouve entre toi et le site.

? Dans la faille Heartbleed, quelle vérification manquait, et quelle était la conséquence ?
! Le serveur ne comparait pas la longueur annoncée par le client à la taille du message reçu. Il renvoyait donc le mot, puis le contenu voisin de sa mémoire, jusqu'à 64 ko par demande. Des clés privées pouvaient ainsi fuiter, sans que le chiffrement lui-même soit cassé.

? Que montrent Heartbleed et la monoculture sur le choix des logiciels ?
! Heartbleed montre que pouvoir lire un code ne veut pas dire que quelqu'un l'a relu avec soin. La monoculture explique l'ampleur : beaucoup de serveurs web utilisaient OpenSSL. Selon une étude de 2014, entre un quart et la moitié environ des grands sites en HTTPS étaient vulnérables au départ, à cause d'une seule erreur. Il faut des relectures, des mises à jour rapides et, si possible, une certaine diversité.
