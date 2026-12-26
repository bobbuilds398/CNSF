# HTTP, un premier protocole d'application

**Le client envoie une requête, le serveur renvoie une réponse. En version 1.1, la première ligne et les en-têtes se lisent comme du texte.**

:::situation
Tu ouvres `http://www.exemple.fr/index.html`. Le serveur, à l'adresse `192.0.2.80`, héberge **dix sites différents**. Une fois la connexion ouverte, ton navigateur ne dispose que d'un tuyau qui transporte des octets. Comment dire quelle page tu veux, sur quel site ? Et comment savoir que la page est arrivée en entier ?
:::

Les noms et les adresses sont inventés. Ils peuvent changer d'une fiche à l'autre.

## Les mots à connaître

- **Requête** : le message du client, qui demande quelque chose.
- **Réponse** : le message du serveur, qui commence par un **code** de trois chiffres.
- **En-tête HTTP** : une ligne de la forme `Nom: valeur`, qui précise le message.
- **Corps** : le contenu transporté, par exemple la page elle-même.
- **Cache** : l'endroit où le navigateur garde une copie des pages déjà reçues, pour ne pas les télécharger de nouveau.

## Un échange complet

**HTTP** ne transporte rien lui-même. Il s'appuie sur TCP, qui livre les octets dans l'ordre et sans perte.

```echange
titre: Ton navigateur demande une page
acteurs: Navigateur | Serveur
Navigateur > Serveur : ouverture TCP, port 80 :: Le port **80** est celui de HTTP. L'ouverture prend en fait trois messages, réunis ici en une flèche.
Navigateur > Serveur : GET /index.html :: GET veut dire « donne-moi ». Le chemin `/index.html` désigne la page.
Serveur = cherche la page :: Le serveur lit la requête jusqu'à la ligne vide, choisit le site, puis cherche la page.
Serveur > Navigateur : 200 OK, 1256 octets :: Le code 200 annonce un succès. Les en-têtes donnent le type et la taille, puis vient la page.
Navigateur = affiche la page :: Il a compté 1256 octets : la page est complète.
```

Quand l'adresse commence par `https`, on parle de HTTPS : l'échange est chiffré par un protocole nommé TLS, et personne ne peut le lire en route. Le port est alors le **443**.

Voici les deux messages, tels qu'ils circulent :

```
GET /index.html HTTP/1.1
Host: www.exemple.fr
(ligne vide)

HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 1256
(ligne vide)
... contenu de la page ...
```

```champs
titre: Anatomie de la réponse
Première ligne : HTTP/1.1 | 200! | OK :: La version, le code, puis un petit texte pour les humains. Le client se fie au **code**.
En-têtes : Content-Type: / text/html | Content-Length: / 1256 :: Une information par ligne : ici, le type du contenu et sa taille en octets.
Séparation : ligne vide! :: Elle marque la fin des en-têtes. Sans elle, le client ne saurait pas où commence la page.
Corps : 1256 octets de page :: Le contenu. Il peut être du texte, une image, ou n'importe quelle suite d'octets.
```

## Une requête n'a pas de mémoire

**GET** demande une page. **POST** envoie des données, par exemple un formulaire. Chaque requête est indépendante : HTTP ne garde aucun souvenir de la précédente. On dit qu'il est **stateless** (sans état). Pour te reconnaître, un site utilise des **cookies** : de petites valeurs qu'il confie au navigateur, et que celui-ci renvoie à chaque requête.

En version 1.1, une même connexion TCP peut servir à plusieurs requêtes, l'une après l'autre.

## Pourquoi l'en-tête Host

L'adresse IP mène à la bonne machine, pas au bon site. C'est l'en-tête `Host` qui fait la différence.

```reseau
titre: Une adresse, plusieurs sites
hauteur: 50
* n pc 0 1 Navigateur
* s serveur 1 1 192.0.2.80
* a boite 2 0 exemple.fr
* b boite 2 1 blog
* c boite 2 2 boutique
n - s
s - a
s - b
s - c
étape n > s : Host ? :: Le dessin montre trois des dix sites. Pour tous, le navigateur contacte la même adresse et le même port. Rien ne les distingue à ce stade.
étape s > c :: Le serveur lit `Host: boutique.exemple.fr` et ouvre le bon dossier.
étape ! n > s : sans Host :: Sans en-tête Host, une requête en version 1.1 est incorrecte. Le serveur doit répondre **400**.
```

## Les codes à connaître

Le premier chiffre donne la famille, et suffit souvent pour comprendre : 2 pour un succès, 3 pour une redirection, 4 pour une erreur du client, 5 pour une erreur du serveur.

| Code | Sens | Ce que fait le client |
| --- | --- | --- |
| 200 | Succès | Il affiche le corps |
| 301, 302 | Redirection durable, temporaire | Il suit l'en-tête Location |
| 304 | Pas de changement | Il utilise sa copie en cache |
| 400 | Requête incorrecte | Il doit corriger sa requête |
| 404 | Ressource introuvable | Il affiche la page d'erreur reçue |
| 500 | Erreur du serveur | Il affiche l'erreur |

```echange
titre: Une redirection, puis une copie encore bonne
acteurs: Navigateur | Serveur
Navigateur > Serveur : GET /ancien :: Tu suis un vieux lien.
Serveur > Navigateur : 302, Location: /nouveau :: La page est ailleurs. Le serveur donne l'adresse dans l'en-tête **Location**.
Navigateur > Serveur : GET /nouveau :: Le navigateur repart tout seul vers la nouvelle adresse. Tu ne remarques presque rien.
Serveur > Navigateur : 200 OK, avec la page :: La page est affichée, et une copie est gardée en cache.
--- plus tard, même page
Navigateur > Serveur : GET /nouveau, si modifiée :: Le navigateur a déjà une copie. Il demande la page **seulement si elle a changé**.
Serveur > Navigateur : 304, sans la page :: Rien n'a changé. Le navigateur réutilise sa copie, et on économise le transfert.
```

## Savoir où le message s'arrête

TCP transporte un **flux** d'octets, sans marquer la limite des messages. Un programme peut donc recevoir une réponse en plusieurs morceaux, coupés n'importe où. `Content-Length` règle le problème en annonçant la taille du corps. Si le serveur ne connaît pas cette taille à l'avance, la version 1.1 permet aussi d'envoyer le corps en morceaux, chacun précédé de sa propre taille.

:::exemple
Un programme lit au plus 1000 octets à la fois. Supposons que toute la réponse est déjà arrivée sur sa machine. Chaque ligne se termine par deux octets, qui marquent sa fin.

- Avant la page : la première ligne occupe 15 + 2 = 17 octets, `Content-Type` 23 + 2 = 25, `Content-Length` 20 + 2 = 22, et la ligne vide 2. Total : 17 + 25 + 22 + 2 = **66** octets.
- Première lecture : 1000 octets, dont 66 d'en-têtes. Il a donc 1000 − 66 = **934** octets de page.
- Il en attend 1256. Il en manque 1256 − 934 = **322**.
- Deuxième lecture : 322 octets. Le compte est bon, il peut s'arrêter.

Cette taille compte des **octets**, pas des caractères. En `UTF-8`, la façon la plus courante d'enregistrer du texte, une lettre accentuée française pèse 2 octets et une lettre simple 1 octet. Le mot « Été » a donc 3 lettres, mais pèse 2 + 1 + 2 = 5 octets.
:::

:::piege
« J'ai reçu des données, donc j'ai toute la réponse. » C'est une erreur classique : le programme marche avec de petites pages, puis coupe les grandes. Il faut lire **jusqu'à la taille annoncée**. Il faut aussi prévoir un délai maximal, car un serveur peut ne jamais répondre.
:::

## Et les autres versions ?

Les versions 2 et 3 transportent les mêmes informations, mais sous forme **binaire**, plus compacte et illisible à l'œil nu. La version 3 remplace aussi TCP par QUIC, un protocole de transport construit sur UDP.

## À retenir

- Une requête, une réponse. En version 1.1, une ligne vide sépare les en-têtes du corps.
- L'en-tête Host est obligatoire en version 1.1. S'il manque, la réponse est 400.
- Le premier chiffre du code suffit : 2 succès, 3 redirection, 4 erreur du client, 5 erreur du serveur.
- Content-Length donne la taille du corps en octets, car TCP ne marque pas la fin des messages.

## Questions types

? Un serveur héberge dix sites sur une seule adresse IP. Comment sait-il lequel est demandé, et que se passe-t-il si l'information manque ?
! Il lit l'en-tête Host de la requête, qui contient le nom du site. L'adresse IP ne suffit pas, puisque les dix sites partagent la même. En version 1.1, cet en-tête est obligatoire : s'il manque, le serveur doit répondre 400, requête incorrecte. Le code commence par 4, car l'erreur vient du client.

? Un programme reçoit une réponse HTTP en trois morceaux. À quoi lui sert l'en-tête Content-Length ?
! Il donne la taille du corps en octets. TCP livre un flux sans limites de messages, donc le nombre de morceaux n'indique rien. Le programme cherche la ligne vide, qui marque le début du corps, puis lit jusqu'à avoir reçu le nombre d'octets annoncé.

? Un navigateur reçoit une fois le code 302, une autre fois le code 304. Que fait-il dans chaque cas ?
! Avec 302, la page se trouve temporairement ailleurs : il envoie une nouvelle requête à l'adresse donnée par l'en-tête Location. Avec 304, la page n'a pas changé depuis sa dernière visite : il affiche la copie gardée en cache, sans rien télécharger de plus. Les deux codes commencent par 3, mais seul 302 change d'adresse.

? Tu vois un code 404, puis un code 500. Dans chaque cas, de quel côté chercher le problème ?
! Pour 404, regarde d'abord la requête : le serveur fonctionne, mais l'adresse demandée ne correspond à rien, par exemple à cause d'une faute de frappe ou d'un lien périmé. Pour 500, la requête peut être correcte : c'est le serveur qui a échoué en la traitant. Il faut chercher dans ses journaux, les fichiers où le serveur note ce qu'il fait et ses erreurs.
