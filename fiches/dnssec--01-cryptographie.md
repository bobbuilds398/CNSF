# La cryptographie utile au réseau

**Une empreinte résume un message. Une signature prouve qui l'a produit. Un certificat relie une clé à une identité.**

:::situation
Karim publie une mise à jour de son logiciel. Lina la télécharge depuis un serveur de copie, géré par une troisième personne. Le fichier a traversé dix machines que Lina ne connaît pas. Deux questions se posent : le fichier est-il **intact**, et vient-il **vraiment de Karim** ?
:::

## Les mots à connaître

- **Empreinte** : une courte suite de bits calculée à partir d'un message. On dit aussi « haché » (*hash*).
- **Paire de clés** : deux grands nombres, créés ensemble et liés par un calcul. Ce que l'un signe, seul l'autre permet de le vérifier.
- **Clé privée** : le nombre de la paire que son propriétaire garde secret. Il sert à signer.
- **Clé publique** : l'autre nombre de la paire. Tout le monde peut la connaître. Elle sert à vérifier, et on ne sait pas en déduire la clé privée.
- **Autorité de certification** : une organisation qui atteste qu'une clé publique appartient à un nom.

## L'empreinte, ou hachage

Une fonction de hachage transforme n'importe quel message en une empreinte de **taille fixe**, par exemple 256 bits. Un message de trois mots et un film entier donnent des empreintes de même longueur.

```champs
titre: Un seul bit change dans le message, et toute l'empreinte change
Premier message : Rendez-vous à 14 h | adedbd39…35a94bed! :: L'empreinte complète compte 256 bits, soit 64 chiffres hexadécimaux. On n'en montre ici que le début et la fin.
Second message : Rendez-vous à 15 h | c150875a…3fe73cf8! :: Entre les caractères « 4 » et « 5 », un seul bit est différent. Pourtant, 135 bits de l'empreinte sur 256 ont changé, soit environ la moitié.
```

Une bonne fonction de hachage a quatre propriétés :

- La même entrée donne **toujours** la même empreinte. Sans cela, on ne pourrait rien vérifier.
- Elle est **à sens unique** : on ne sait pas retrouver le message à partir de l'empreinte.
- Deux messages presque identiques donnent des empreintes très différentes.
- On ne sait pas **fabriquer** deux messages qui ont la même empreinte.

:::pourquoi
L'empreinte seule ne suffit pas à protéger Lina. Si un pirate remplace le fichier sur le serveur, il peut aussi remplacer l'empreinte affichée à côté. Il faut un élément que le pirate ne sait pas fabriquer : une signature.
:::

## La signature

Karim signe avec sa clé **privée**. Lina vérifie avec la clé **publique** de Karim. Le serveur de copie n'a jamais la clé privée, donc il ne peut rien signer à la place de Karim.

```echange
titre: Karim signe, Lina vérifie
acteurs: Karim | Serveur / de copie | Lina
Karim = calcule l'empreinte :: Karim calcule l'empreinte du fichier. Elle est bien plus courte que le fichier, donc rapide à signer.
Karim = signe l'empreinte :: Il combine l'empreinte et sa clé **privée**. Le résultat est la signature.
Karim > Serveur de copie : fichier + signature :: Les deux partent ensemble. La clé privée, elle, ne quitte jamais l'ordinateur de Karim.
Serveur de copie > Lina : fichier + signature :: Lina ne fait pas confiance à ce serveur, et elle n'en a pas besoin.
Lina = recalcule l'empreinte :: Elle part du fichier **reçu**, pas de celui que Karim a envoyé.
Lina = vérifie la signature :: Elle utilise trois éléments : son empreinte, la signature et la clé **publique** de Karim. Si un seul bit du fichier a changé, la vérification échoue.
```

Signer l'empreinte revient à signer le message entier, car personne ne sait fabriquer un autre message qui aurait la même empreinte.

```duel
titre: Ce que dit une signature valide
# Elle garantit
- L'origine : seul le détenteur de la clé privée a pu signer
- L'intégrité : rien n'a changé depuis
# Elle ne garantit pas
- Le secret : le message reste lisible par tous
- L'honnêteté de l'auteur
```

:::piege
« Signer, c'est chiffrer. » Non. Un message signé circule **en clair**, avec une signature à côté. Pour cacher le contenu, il faut un autre outil : le chiffrement.
:::

## Le certificat

Il reste un problème : comment Lina sait-elle que cette clé publique est bien celle de Karim ? Un **certificat** répond à cette question. Une autorité y écrit « cette clé appartient à ce nom », souvent un nom de domaine, puis signe le tout avec sa propre clé privée.

```reseau
titre: Pourquoi ton navigateur croit www.exemple.fr
hauteur: 90
* ac boite! 1 0 Autorité de / certification
* nav boite 0 1 Navigateur
* site boite 2 1 Site
ac ~ nav
ac ~ site
site - nav
étape ac > nav :: Les clés publiques des autorités reconnues sont installées **d'avance**, avec le système ou le navigateur.
étape ac > site :: L'autorité vérifie que le demandeur contrôle le nom, puis lui remet un certificat signé.
étape site > nav : certificat :: À chaque visite, le site présente son certificat, qui contient sa clé publique.
étape site > nav : preuve :: Le navigateur vérifie la signature de l'autorité, puis le nom. Le site doit aussi prouver qu'il possède la clé **privée** correspondante.
```

Ce système a un point faible : n'importe quelle autorité reconnue peut certifier **n'importe quel nom**. Une seule autorité compromise suffit donc pour créer un faux certificat. DNSSEC, qui signe les données du DNS, évite ce problème : la clé d'une zone est garantie par sa zone parente. Pour `exemple.fr`, c'est `.fr`. Une zone étrangère, comme `.com`, n'a aucun pouvoir sur elle.

## Choisir et gérer les clés

Une grande clé résiste plus longtemps aux attaques. Mais elle alourdit chaque signature et ralentit les calculs. On cherche donc un compromis.

:::exemple
Avec certains algorithmes courants, une signature a la **même taille que la clé**. Prends une réponse qui contient 3 signatures :

- clé de 1024 bits, soit 1024 / 8 = 128 octets par signature : 3 × 128 = **384 octets** de signatures ;
- clé de 2048 bits : 3 × 256 = **768 octets** ;
- clé de 4096 bits : 3 × 512 = **1536 octets**. Les signatures dépassent à elles seules les 1500 octets que transporte une trame Ethernet classique.

D'autres algorithmes, fondés sur les courbes elliptiques, donnent des signatures de 64 octets seulement.
:::

On prévoit aussi de **renouveler** les clés, surtout une petite clé très utilisée.

Enfin, les calculs avec une paire de clés sont lents. On ne les emploie donc qu'au début de la conversation, pour vérifier l'identité du serveur et convenir d'un secret commun. La suite est chiffrée avec une clé **symétrique**, c'est-à-dire la même clé des deux côtés, bien plus rapide.

```flux
titre: Le début d'une connexion protégée
Convenir d'une clé symétrique :: Les deux machines se mettent d'accord sur un secret commun, sans l'envoyer en clair.
Authentifier le serveur :: Il présente son certificat et prouve qu'il possède la clé privée. Selon le protocole, cette étape peut aussi venir en premier.
Échanger les données :: Tout est chiffré avec cette clé rapide.
```

## À retenir

- L'empreinte a une taille fixe, et on ne peut pas revenir au message.
- On signe avec sa clé **privée**. Tout le monde vérifie avec la clé **publique**.
- Une signature garantit l'origine et l'intégrité, jamais le secret.
- Un certificat vaut ce que vaut l'autorité qui l'a signé.

## Questions types

? Karim envoie un fichier signé à Lina. Avec quelle clé signe-t-il, et avec laquelle vérifie-t-elle ?
! Karim signe l'empreinte du fichier avec sa clé privée, qu'il est seul à posséder. Lina vérifie avec la clé publique de Karim et le fichier reçu. Aucune clé de Lina n'intervient. C'est pourquoi n'importe qui peut faire la même vérification.

? Pourquoi peut-on signer une courte empreinte au lieu du message entier sans perdre en sécurité ?
! Parce qu'on ne sait pas fabriquer deux messages de même empreinte. Un pirate qui voudrait réutiliser la signature devrait trouver un autre message avec exactement cette empreinte. La signature de l'empreinte protège donc tout le message, avec beaucoup moins de calcul.

? Un site affiche un cadenas dans le navigateur. Qu'est-ce qui est réellement prouvé ?
! Le serveur possède la clé privée d'un certificat délivré pour ce nom par une autorité reconnue. Rien n'est dit sur l'honnêteté du site : un escroc peut obtenir un certificat valide pour un nom qui lui appartient.

? Une autorité de certification est piratée. Pourquoi des sites qui ne sont pas ses clients sont-ils aussi menacés ?
! Les navigateurs acceptent un certificat dès qu'une autorité reconnue l'a signé, quel que soit le nom. Le pirate peut donc créer un faux certificat pour un site client d'une autre autorité. Avec DNSSEC, seule la zone parente peut garantir la clé d'une zone, ce qui limite les dégâts.

? On signe une zone DNS. Pourquoi ne pas choisir la plus grande clé possible ?
! Une grande clé est plus solide, mais elle produit des signatures plus grosses et plus lentes à traiter. Chaque réponse signée en paie le prix. On choisit donc une taille suffisante et on prévoit de renouveler la clé.
