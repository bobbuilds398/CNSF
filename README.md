# Révision réseau

**Ouvrir le site : https://bobbuilds398.github.io/CNSF/**

Site de révision en français, pensé pour le téléphone : 59 fiches (dont la liste des acronymes et celle des termes anglais et français) et 261 questions en 9 catégories, sur deux niveaux, bases et avancé. HTML, CSS et JavaScript, sans dépendance. `index.html` s'ouvre aussi directement.

- **Réviser** : une fiche par sujet, construite pour l'apprentissage visuel. Une situation concrète, les mots à connaître, le mécanisme en schémas (250 environ, dont la plupart se lisent étape par étape), un exemple déroulé, le piège fréquent, l'essentiel à retenir et des questions types.
- **Se tester** : choix du niveau, des catégories et du nombre de questions. 4 propositions, une ou plusieurs justes, chaque proposition est justifiée. Une question ratée revient 3 à 5 questions plus tard.
- Chaque nouveau quiz donne la priorité aux questions jamais posées. Les anciennes erreurs reviennent en nombre limité (une sur cinq au maximum), jamais au début. Les questions déjà réussies ne reviennent que lorsqu'il n'y a plus assez de nouvelles.
- L'historique de chaque question est gardé : nombre de fois posée, bonnes et mauvaises réponses du premier coup, date. Une passe finale reprend toutes les questions non trouvées du premier coup, à la fin d'un quiz ou depuis l'accueil.
- Niveau des questions au choix : bases, avancé, ou les deux.
- Un quiz peut être quitté puis repris, même après avoir fermé la page. Chaque question ouvre sa fiche, avec un retour direct au quiz.
- La progression est gardée dans le navigateur, donc propre à chaque appareil.

| Catégorie | Sujets | Bases | Avancé |
| --- | --- | --- | --- |
| Communication et couches | pile, sablier, multiplexage, HTTP, observation du trafic, citer ses sources | 24 | 6 |
| DNS | espace de noms, résolution, cache, faiblesses, spoofing, dig, codes de réponse | 18 | 12 |
| DNSSEC | cryptographie asymétrique, chaîne de confiance, zone signée, résolveur validant | 10 | 13 |
| Couche transport | alternating bit, sliding window, états de TCP, congestion, Tahoe, Reno, Vegas | 15 | 18 |
| Couche réseau | virtual circuits, datagrammes, longest prefix match, adresses, NAT | 12 | 13 |
| Routage | histoire, distance vector, path vector, link state | 11 | 13 |
| Couche liaison | trames, MTU, erreurs, accès au canal, ALOHA, CSMA, Ethernet, Wi-Fi | 13 | 16 |
| Sécurité du réseau | configuration, attaques sur TCP, lien local, VLAN, DMZ, VPN | 12 | 13 |
| Acronymes | sens des sigles | 42 | 0 |

## Publier avec GitHub Pages

Settings > Pages > Deploy from a branch > `main`, dossier `/ (root)`.

## Modifier le contenu

1. Questions : `questions/<catégorie>.json`. Fiches : `fiches/<catégorie>--<NN>-<nom>.md`. Schémas : écrits en texte dans la fiche et dessinés par `tools/schemas.py`, voir [tools/SCHEMAS.md](tools/SCHEMAS.md). `figures/` contient le schéma partagé avec une question. Le champ `fiche` d'une question désigne la fiche qui l'explique, et `fiche_terme` (facultatif) le mot à montrer.
2. Niveau : champ `level` d'une question (`base` ou `avance`). Une fiche avancée commence par `<!-- avancé -->`.
3. Sigles : uniquement dans `data/glossaire.js`. Le développé s'affiche tout seul. `no_expand` le masque dans l'énoncé et les propositions, `glossary` donne un sens propre à une question.
4. Termes techniques : `data/termes.json` fixe ceux qui se disent en anglais et ceux qui restent en français. À la première mention d'une fiche ou d'une question, écrire l'anglais puis le français entre parenthèses. Le script refuse la forme française ailleurs qu'entre parenthèses.
5. Liens : `data/liens.json` associe chaque sigle et chaque terme à la fiche qui l'explique. Les listes de la catégorie Acronymes y mènent directement, à l'endroit de l'explication. Le script refuse un sigle sans fiche, et une fiche qui ne contient pas le terme.
6. Lancer `python3 tools/build.py` (nécessite `pip install markdown`).

Garder les identifiants des questions : la progression enregistrée s'appuie dessus.

Le script refuse : une source vide, un développé écrit en dur, un sigle absent du glossaire, une bonne réponse nettement plus longue que les autres, une explication qui contredit la réponse, une mention interdite, une fiche sans situation, sans résumé ou avec moins de deux schémas, un schéma dont un texte déborde.

Voir [VERIFICATION.md](VERIFICATION.md) pour ce qui a été vérifié et ce qui ne l'a pas été.
