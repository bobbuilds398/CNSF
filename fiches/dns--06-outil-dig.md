# Interroger le DNS avec dig

**dig est un petit programme qui s'utilise dans un terminal, la fenêtre où l'on tape des commandes. Il pose une question DNS et montre la réponse complète, drapeaux compris.**

:::situation
À 9 h, Nadia a changé l'adresse de `www.exemple.fr`. À 9 h 30, elle voit le nouveau site. Son collègue Paul, chez lui, voit encore l'ancien. Un navigateur ne dit pas pourquoi. Il faut un outil qui montre **qui** a répondu, **quoi**, et pour **combien de temps** encore.
:::

## Les mots à connaître

- **Résolveur** : le serveur qui cherche la réponse pour toi et la garde en cache.
- **Serveur faisant autorité** : le serveur qui détient les vraies données d'une zone.
- **Récursion** : le fait, pour un serveur, de mener toute la recherche à ta place.
- **Drapeau** : un bit, levé ou non, qui donne une information sur la réponse.

## Lire une réponse

Dans son terminal, Nadia tape `dig www.exemple.fr`. Voici l'essentiel de ce qui s'affiche :

```
status: NOERROR
flags: qr rd ra; ANSWER: 1

;; ANSWER SECTION:
www.exemple.fr.  1140  IN  A  192.0.2.17
```

```flux
titre: Dans quel ordre lire
Le statut :: `NOERROR` : la question a été traitée sans erreur. C'est la première chose à regarder.
Les drapeaux :: `qr rd ra` : ils disent quel genre de serveur a répondu.
Le nombre de réponses :: `ANSWER: 1` : une seule ligne de réponse. Zéro serait aussi une information.
La réponse :: Le nom, le TTL en secondes, la classe, le type et la valeur. Ici, le résolveur peut encore garder l'adresse 1140 secondes.
```

## Les drapeaux

| Drapeau | Sens |
| --- | --- |
| qr | C'est une réponse, et non une question |
| aa | Le serveur fait autorité sur ce nom |
| tc | La réponse est tronquée, il faut recommencer en TCP |
| rd | Le client a demandé la récursion |
| ra | Le serveur propose la récursion |
| ad | Le résolveur a validé la réponse avec DNSSEC |
| cd | Le client a demandé de ne pas valider |

dig affiche toujours les drapeaux levés dans cet ordre.

Le drapeau `rd` vient de **toi** : le serveur le recopie de ta question. Le drapeau `ra` vient du **serveur**. La combinaison permet de reconnaître qui parle.

```champs
titre: Qui a répondu ? Les drapeaux levés sont en couleur
Un résolveur classique : qr! | aa~ | rd! | ra! | ad~ :: Tu as demandé la récursion (`rd`) et il la propose (`ra`). La réponse vient de son cache ou de sa recherche.
Un résolveur qui valide avec DNSSEC : qr! | aa~ | rd! | ra! | ad! :: `ad` s'ajoute : le résolveur a vérifié les signatures.
Un serveur de la zone : qr! | aa! | rd! | ra~ | ad~ :: `aa` indique que la réponse vient de sa zone, et non d'un cache. C'est la donnée de référence.
Un serveur racine ou de premier niveau : qr! | aa~ | rd! | ra~ | ad~ :: Tu as demandé la récursion, mais il ne la propose pas : dig affiche un avertissement. Le serveur te renvoie vers d'autres serveurs.
```

## Les commandes utiles

| Commande | Usage |
| --- | --- |
| `dig www.exemple.fr` | Demander l'adresse IPv4 |
| `dig exemple.fr MX` | Demander un autre type |
| `dig @192.0.2.53 exemple.fr SOA` | Interroger un serveur précis |
| `dig +short www.exemple.fr` | N'afficher que la valeur |
| `dig +trace www.exemple.fr` | Suivre les délégations depuis la racine |
| `dig -x 192.0.2.17` | Chercher le nom d'une adresse |
| `dig +dnssec exemple.fr` | Afficher aussi les signatures |
| `dig +cd exemple.fr` | Demander de ne pas valider |

## Trouver l'étage en panne

Avec `+trace`, dig ne demande plus à un résolveur de tout faire. Il interroge lui-même chaque niveau, l'un après l'autre.

```echange
titre: dig +trace www.exemple.fr
acteurs: dig | Racine | .fr | exemple / .fr
dig > Racine : www.exemple.fr ? :: dig demande d'abord la liste des serveurs racine à ton résolveur habituel, puis il interroge l'un d'eux.
Racine > dig : serveurs de .fr :: Il affiche le renvoi reçu. Ce niveau fonctionne.
dig > .fr : www.exemple.fr ? :: Même question, un étage plus bas.
.fr > dig : serveurs de exemple.fr :: La délégation existe. Si rien ne s'affichait ici, le problème serait dans `.fr`.
dig > exemple .fr : www.exemple.fr ? :: Toujours la même question, au serveur de la zone.
dig = attend, puis abandonne :: Aucune réponse n'arrive. La panne est trouvée : les serveurs de `exemple.fr` sont arrêtés, ou la délégation indique de mauvais serveurs.
```

## Diagnostiquer avec le statut

```reseau
titre: Que faire selon le statut affiché ?
hauteur: 82
* s boite! 1 0 Statut ?
* x boite 0 1 NXDOMAIN
* v boite 1 1 NOERROR, / 0 réponse
* f boite 2 1 SERVFAIL
* n boite~ 0 2 Nom / absent
* t boite~ 1 2 Type / absent
* c boite! 2 2 dig +cd ?
* d boite~ 2 3 Répond : / DNSSEC
* p boite~ 1 3 Échec aussi : / autre panne
s > x
s > v
s > f
x > n
v > t
f > c
c > d
c > p
```

- **NXDOMAIN** : cherche une faute de frappe, ou un nom oublié dans la zone.
- **NOERROR sans réponse**, donné par un résolveur : c'est la réponse NODATA, déjà vue avec le cache. Le nom existe, mais pas avec le type demandé. dig n'affiche jamais le mot NODATA : il affiche `NOERROR` et `ANSWER: 0`. C'est le cas si tu demandes une adresse IPv6 à un site qui n'a que de l'IPv4.
- **SERVFAIL** : le résolveur a échoué. Recommence avec `+cd`, qui lui demande de ne pas valider. Si la réponse arrive, c'est la validation DNSSEC qui échoue. Si l'échec continue, la cause est ailleurs : par exemple, les serveurs de la zone sont arrêtés. Utilise alors `dig +trace`.

Attention si tu interroges directement un serveur racine ou de premier niveau : NOERROR avec zéro réponse y est normal. C'est un renvoi, et les serveurs à contacter sont dans la partie `AUTHORITY`, que dig affiche à part de la partie `ANSWER`.

:::exemple
Retour à Nadia. L'ancienne adresse avait un TTL de 3600 secondes.

Elle interroge le serveur de la zone, avec `@` : il donne la **nouvelle** adresse, avec `aa`. Sa modification est donc bonne. Paul interroge son résolveur : il donne l'**ancienne** adresse, sans `aa`, avec un TTL de 1140.

La copie de Paul a 3600 − 1140 = 2460 secondes, soit **41 minutes**. À 9 h 30, elle date donc de 8 h 49, avant le changement. Elle expirera dans 1140 secondes, soit **19 minutes** : à 9 h 49, le résolveur de Paul ira chercher la nouvelle adresse.
:::

Quand un résolveur et le serveur de la zone donnent des réponses différentes, c'est le plus souvent pour cette raison : un cache n'a pas encore expiré.

:::piege
« Mon résolveur affiche 1140, donc tout le monde verra le nouveau site dans 19 minutes. » Ce nombre ne décrit que **son propre** cache. Un autre résolveur a pu lire l'ancienne adresse à 8 h 59 et la garder jusqu'à 9 h 59. Pour tout le monde, il faut compter un ancien TTL complet, à partir du moment où **tous** les serveurs de la zone sont à jour.
:::

## À retenir

- On lit le statut, puis les drapeaux, puis la réponse et son TTL.
- `aa` signale la donnée de référence. `ra` signale un résolveur.
- `@serveur` choisit qui interroger, et `+trace` montre à quel étage une délégation est cassée.
- SERVFAIL, mais une réponse avec `+cd` : la validation DNSSEC échoue.

## Questions types

? Une réponse porte les drapeaux « qr rd », sans « ra » ni « aa ». Quel genre de serveur a répondu ?
! Le drapeau rd montre que le client a demandé la récursion. L'absence de ra montre que ce serveur ne la propose pas. L'absence de aa montre qu'il ne fait pas autorité sur ce nom. C'est typique d'un serveur racine ou de premier niveau, qui renvoie vers d'autres serveurs.

? Tu viens de modifier un enregistrement. Comment savoir quand la modification sera visible partout ?
! Il faut attendre au plus un TTL complet, compté depuis la mise à jour de tous les serveurs de la zone. C'est l'ancien TTL qui compte, car les caches appliquent celui qu'ils ont reçu avec l'ancienne donnée. Le TTL affiché par un résolveur ne renseigne que sur son propre cache.

? Un nom renvoie SERVFAIL. Avec l'option +cd, le même résolveur donne une adresse. Que faut-il en conclure ?
! L'option +cd demande au résolveur de ne pas valider avec DNSSEC. Puisque la réponse arrive sans validation, les serveurs de la zone répondent bien. C'est la validation qui échoue, par exemple à cause d'une signature expirée. Il faut corriger la zone, et non garder +cd.

? Un site ne répond plus et tu soupçonnes la délégation. Quelle commande utiliser, et que chercher ?
! La commande dig +trace suivie du nom. Elle interroge chaque niveau depuis la racine et affiche les renvois un par un. Il faut repérer le dernier niveau qui répond : la panne se trouve dans son renvoi, ou chez les serveurs qu'il indique.
