# HTTP, un premier protocole d'application

**Le client envoie une requête, le serveur renvoie une réponse. En version 1.1, la première ligne et les en-têtes se lisent comme du texte.**

## L'échange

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

- HTTP s'appuie sur TCP : port **80**, ou **443** avec TLS. HTTP version 3 utilise UDP avec QUIC.
- Une **ligne vide** sépare les en-têtes du corps.
- **Host** est obligatoire en version 1.1 : une même adresse IP peut héberger plusieurs sites.

## Les codes à connaître

| Code | Sens | Ce que fait le client |
| --- | --- | --- |
| 200 | Succès | Il affiche le corps |
| 301, 302 | Redirection | Il suit l'adresse de l'en-tête Location |
| 304 | Pas de changement | Il utilise sa copie en cache |
| 400 | Requête incorrecte | Erreur du client, par exemple Host manquant |
| 404 | Ressource introuvable | Il affiche la page d'erreur reçue |
| 500 | Erreur du serveur | Il affiche l'erreur |

## À retenir

- Le premier chiffre suffit : 2 succès, 3 redirection, 4 erreur du client, 5 erreur du serveur.
- Un client doit prévoir un délai maximal : le serveur peut ne jamais répondre.

## Questions types

? Comment un serveur sait-il quel site est demandé quand il en héberge dix ?
! Il lit l'en-tête Host de la requête, qui contient le nom du site. L'adresse IP ne suffit pas, puisque les dix sites partagent la même.

? À quoi sert Content-Length ?
! Il donne la taille du corps en octets. TCP transporte un flux sans limites de messages, il faut donc dire où le corps s'arrête.
