# Les codes de réponse DNS

**Chaque réponse DNS porte un code, le RCODE. Il dit si la question a été traitée, si le nom n'existe pas, ou si le serveur a échoué ou refusé.**

:::situation
Nadia tape trois noms dans son terminal. Le premier donne NXDOMAIN, le deuxième SERVFAIL, le troisième REFUSED. Dans son navigateur, les trois cas se ressemblent : « site introuvable ». Pourtant, les causes n'ont rien à voir. Le premier nom contient une faute de frappe, le deuxième a une zone en panne, et la troisième question a été posée au mauvais serveur.
:::

## Les mots à connaître

- **RCODE** : le code placé dans chaque réponse DNS. L'outil dig l'affiche après le mot `status`.
- **Résolveur** : le serveur qui cherche la réponse pour toi et la garde en cache.
- **Serveur faisant autorité** : le serveur qui détient les vraies données d'une zone.
- **SOA** : l'enregistrement qui décrit la zone. Il fixe aussi la durée de vie d'une réponse négative.

## Où se trouve le code

Une question et une réponse DNS commencent par le même en-tête. Après l'identifiant viennent 16 bits de réglages, et le code occupe les 4 derniers.

```champs
titre: Les 16 bits qui suivent l'identifiant
Rôle : qr {1.6} | Type {3} | aa tc rd ra {4.4} | Divers~ {2.6} | RCODE! {3.4}
Bits : 1 {1.6} | 4 {3} | 4 {4.4} | 3~ {2.6} | 4! {3.4}
```

Le bit `qr` indique si le message est une question ou une réponse. Quatre bits donnent 16 valeurs, de 0 à 15. Tu n'en croiseras que quelques-unes.

## Les codes à connaître

| Code | Valeur | Sens |
| --- | --- | --- |
| NOERROR | 0 | La question a été traitée sans erreur |
| FORMERR | 1 | Le serveur n'a pas compris le message, mal formé à ses yeux |
| SERVFAIL | 2 | Le serveur n'a pas réussi à traiter la question |
| NXDOMAIN | 3 | Le nom demandé n'existe pas |
| NOTIMP | 4 | Le serveur ne sait pas faire ce type d'opération |
| REFUSED | 5 | Le serveur refuse, à cause de ses règles |

La grande majorité des réponses portent NOERROR. Parmi les erreurs, NXDOMAIN est la plus courante. SERVFAIL et REFUSED sont les deux autres que tu rencontreras en cherchant une panne. FORMERR et NOTIMP sont plus rares : ils viennent souvent d'un logiciel ancien ou mal réglé.

## NOERROR ne veut pas dire « voici l'adresse »

NOERROR a trois visages. Il faut donc toujours regarder ce qui l'accompagne.

| Ce que contient la réponse | Ce que cela veut dire |
| --- | --- |
| Une ligne dans `ANSWER` | Le cas ordinaire : voici la donnée demandée |
| Rien dans `ANSWER`, mais un SOA | C'est NODATA : le nom existe, mais pas avec ce type. Exemple : une adresse IPv6 demandée à un site qui n'a que de l'IPv4 |
| Rien dans `ANSWER`, mais des NS | C'est un renvoi, donné par un serveur racine ou de premier niveau : « demande plutôt à ces serveurs » |

NODATA n'est donc pas un code. C'est le nom d'une situation, qu'il faut deviner en lisant toute la réponse.

## NXDOMAIN ou SERVFAIL ?

Ces deux codes sont faciles à confondre, car le résultat est le même pour le visiteur : pas d'adresse.

```duel
titre: Un « non » sûr, ou un échec
# NXDOMAIN
- « J'ai cherché : ce nom n'existe pas »
- La résolution a fonctionné
- Cause : faute de frappe, nom oublié dans la zone, domaine expiré
- À faire : vérifier le nom
# SERVFAIL
- « Je n'ai pas réussi à savoir »
- La résolution a échoué
- Cause : serveurs de la zone en panne, délégation fausse, signature DNSSEC invalide
- À faire : chercher où cela bloque
```

:::analogie
Tu demandes un numéro à un standard téléphonique. NXDOMAIN, c'est « personne ne porte ce nom ici ». SERVFAIL, c'est « mon annuaire est inaccessible, je ne peux pas te dire ». REFUSED, c'est « je ne renseigne que les employés ».
:::

## Le code dépend de qui parle

Ton résolveur ne recopie pas toujours le code qu'il reçoit. S'il n'obtient rien d'utile, il résume tous ses échecs par SERVFAIL.

Voici un cas classique. L'entreprise a changé d'hébergeur DNS, mais `.fr` renvoie encore vers les anciens serveurs, qui ne connaissent plus la zone.

```echange
titre: Un REFUSED caché derrière un SERVFAIL
acteurs: Nadia | Résolveur | .fr | Ancien / serveur
Nadia > Résolveur : www.exemple.fr ? :: Nadia pose une question ordinaire à son résolveur.
Résolveur > .fr : www.exemple.fr ? :: Le résolveur connaît déjà les serveurs de `.fr`. Il commence donc par eux.
.fr > Résolveur : NOERROR, renvoi :: Aucune erreur ici. La réponse donne les serveurs de `exemple.fr`, mais la liste est **périmée**.
Résolveur > Ancien serveur : www.exemple.fr ? :: Le résolveur suit le renvoi, sans savoir qu'il est faux.
Ancien serveur !> Résolveur : REFUSED :: Ce serveur ne fait plus autorité sur la zone, et il ne cherche pas pour les autres. Il refuse.
Résolveur = aucun autre serveur :: Le résolveur essaie les autres serveurs de la liste. Tous refusent. Il n'a aucune donnée utile.
Résolveur !> Nadia : SERVFAIL :: Il ne peut pas dire « ce nom n'existe pas », car il n'en sait rien. Il annonce donc un **échec**.
```

Pour voir le REFUSED d'origine, Nadia doit interroger elle-même l'ancien serveur, avec `dig @serveur`, ou suivre les renvois avec `dig +trace`.

## Quand reçoit-on REFUSED ?

REFUSED est un choix du serveur, pas une panne. Les cas courants :

- Tu demandes une recherche complète à un résolveur **réservé à d'autres**, par exemple celui d'un opérateur dont tu n'es pas client. Il évite ainsi d'être un open resolver (résolveur ouvert), que des attaquants pourraient utiliser.
- Tu interroges un serveur faisant autorité sur une zone **qu'il ne gère pas**.
- Tu demandes une copie de toute la zone, un **transfert**, sans y être autorisé.

## Une précision en plus : EDE

SERVFAIL ne donne pas la cause. Une extension, appelée EDE, permet au serveur d'ajouter un numéro plus précis, et parfois un texte. Elle accompagne le RCODE, elle ne le remplace pas.

| Numéro EDE | Sens |
| --- | --- |
| 7 | Les signatures DNSSEC ont expiré |
| 9 | Aucune clé ne correspond au DS du parent |
| 15 | Le nom est bloqué par la politique du résolveur |
| 18 | Ce client n'a pas le droit d'interroger ce serveur |
| 22 | Aucun serveur faisant autorité n'a pu être joint |

Les versions récentes de dig affichent cette précision sur une ligne qui commence par `EDE`. Tous les serveurs ne l'envoient pas.

:::exemple
Un code d'erreur se garde aussi en cache. À **10 h 00**, Paul demande `blog.exemple.fr`, qui n'existe pas encore : NXDOMAIN. À **10 h 05**, Nadia crée ce nom. Paul reçoit toujours NXDOMAIN. Jusqu'à quand ?

Le résolveur garde le « non » pendant la plus petite de deux durées, lues dans la réponse : le TTL du SOA, ici **3600** secondes, et son champ Minimum, ici **900** secondes. La plus petite est 900 secondes, soit **15 minutes**.

L'erreur disparaît donc à 10 h 00 + 15 min = **10 h 15**. Nadia aurait évité l'attente en créant le nom avant que quelqu'un le demande.
:::

Un échec est gardé moins longtemps : au moins 1 seconde, et **5 minutes** au plus. Après une réparation, SERVFAIL peut donc persister quelques minutes.

:::piege
« dig affiche qu'aucun serveur n'a répondu, quel est le code ? » Il n'y en a **pas**. Un code se trouve dans une réponse. Si rien ne revient, dig abandonne après un timeout (délai expiré). Il faut alors vérifier l'adresse du serveur, le réseau et le pare-feu, et non la zone.
:::

## À retenir

- NOERROR : question traitée. Vérifie quand même s'il y a une réponse.
- NXDOMAIN : le nom n'existe pas. C'est une réponse sûre, gardée en cache.
- SERVFAIL : le serveur n'a pas pu savoir. La panne est souvent plus loin que lui.
- REFUSED : le serveur ne veut pas te répondre. Vérifie que tu interroges le bon.
- Pas de réponse du tout : pas de code. Cherche du côté du réseau.

## Questions types

? Un visiteur ne peut pas ouvrir un site. Son résolveur répond NXDOMAIN pour ce nom. Que vérifier en premier, et pourquoi ?
! Il faut vérifier l'écriture du nom, puis sa présence dans la zone. NXDOMAIN signifie que la recherche a abouti et que le nom n'existe pas. Les serveurs DNS fonctionnent donc. Si le nom vient d'être créé, un ancien NXDOMAIN peut aussi rester en cache, pendant la durée fixée par le SOA.

? Quelle est la différence entre SERVFAIL et REFUSED ?
! SERVFAIL est un échec : le serveur a voulu traiter la question et n'y est pas arrivé, par exemple parce que les serveurs de la zone ne répondent pas. REFUSED est une décision : le serveur applique ses règles et ne traite pas la question, par exemple parce que le client n'est pas autorisé.

? Tous les serveurs d'une zone répondent REFUSED à un résolveur. Quel code reçoit le client, et pourquoi ?
! En général, il reçoit SERVFAIL. Le résolveur n'a obtenu aucune donnée utile. Il ne sait pas si le nom existe, donc il ne peut pas répondre NXDOMAIN. Il signale son propre échec. Pour trouver la vraie cause, on interroge directement les serveurs de la zone.

? La réponse à une requête porte NOERROR, mais ne contient aucune adresse. Est-ce une panne ?
! Pas forcément. Si un résolveur donne cette réponse, le nom existe mais n'a pas le type demandé : c'est NODATA. Si elle vient d'un serveur racine ou de premier niveau, c'est un renvoi, et les serveurs à contacter figurent dans la partie AUTHORITY.
