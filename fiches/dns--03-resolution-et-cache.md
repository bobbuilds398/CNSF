# Résolution et cache

**Pour trouver une adresse, un résolveur descend l'arbre des noms, de la racine jusqu'au bon serveur. Il garde ensuite la réponse en mémoire pour ne pas refaire tout le chemin.**

:::situation
Tu tapes `www.exemple.fr` dans ton navigateur. Pour ouvrir une connexion, ton ordinateur a besoin d'une adresse IP, pas d'un nom. Aucune machine au monde ne connaît toutes les adresses. Il faut donc savoir **à qui demander**, et dans quel ordre.
:::

## Les mots à connaître

- **Résolveur** : le serveur qui cherche la réponse à ta place. Il est souvent géré par ton fournisseur d'accès ou ton entreprise.
- **Serveur faisant autorité** : le serveur qui détient les vraies données d'une zone, comme `exemple.fr`.
- **Cache** : une mémoire où le résolveur garde les réponses déjà reçues.
- **TTL** : le nombre de secondes pendant lesquelles une réponse peut rester en cache.

## Le voyage d'une question

Le résolveur part de la racine. À chaque étage, il ne reçoit pas la réponse finale, mais le nom d'un serveur **mieux placé**.

```echange
titre: Première recherche de www.exemple.fr, avec un cache vide
acteurs: Toi | Résolveur | Racine | .fr | exemple.fr
Toi > Résolveur : adresse de www.exemple.fr ? :: Ton ordinateur pose une seule question et attend la réponse complète. C'est une requête **récursive** : « débrouille-toi, et donne-moi le résultat ».
Résolveur > Racine : www.exemple.fr ? :: Le résolveur ne sait rien. Il commence par la racine, dont il connaît les adresses à l'avance.
Racine > Résolveur : vois .fr :: La racine ne connaît pas `www.exemple.fr`. Elle connaît seulement les serveurs de `.fr`, et donne leurs noms et leurs adresses.
Résolveur > .fr : www.exemple.fr ? :: Le résolveur repose **la même question** à un serveur de `.fr`.
.fr > Résolveur : vois exemple.fr :: Même principe : `.fr` a délégué `exemple.fr`, donc il renvoie vers les serveurs de cette zone.
Résolveur > exemple.fr : www.exemple.fr ? :: Troisième fois la même question, cette fois au serveur qui fait autorité.
exemple.fr > Résolveur : 192.0.2.17, TTL 3600 :: Voici la vraie réponse, avec sa durée de vie : 3600 secondes, soit une heure.
Résolveur = le résolveur / garde tout :: Le résolveur retient l'adresse dans son cache, mais aussi les renvois vers `.fr` et `exemple.fr`. C'est ce qui rend les recherches suivantes rapides.
Résolveur > Toi : 192.0.2.17 :: Ton ordinateur reçoit sa réponse. Il n'a vu aucune des étapes intermédiaires.
```

Ce schéma montre la méthode d'origine. Pour protéger la vie privée, beaucoup de résolveurs récents ne donnent à chaque serveur que la partie du nom dont il a besoin : seulement `.fr` à la racine, par exemple.

:::analogie
Tu cherches une personne dans une grande entreprise. L'accueil ne la connaît pas, mais t'envoie au bon bâtiment. Le bâtiment t'envoie au bon étage, et l'étage au bon bureau. Un assistant ferait ce trajet pour toi et noterait le numéro du bureau pour la prochaine fois : c'est le résolveur.
:::

## Récursif ou itératif

Deux façons de demander se cachent dans ce schéma.

```duel
titre: Deux types de requêtes
# Récursive
- « Donne-moi la réponse finale. »
- De ton ordinateur vers le résolveur
- Le serveur fait tout le travail
# Itérative
- « Donne-moi ce que tu sais. »
- Du résolveur vers les autres serveurs
- Le serveur répond, ou renvoie ailleurs
```

:::pourquoi
La racine et les TLD refusent la récursion. S'ils devaient chercher à la place de tous les résolveurs du monde, ils seraient débordés. En renvoyant vers le serveur suivant, ils répondent tout de suite et n'ont rien à retenir.
:::

## Ce que le cache change

La deuxième recherche est bien plus courte. Pour un autre nom en `.fr`, le résolveur saute la racine, car il connaît déjà les serveurs de `.fr`.

```echange
titre: Dix minutes plus tard, un voisin cherche le même nom
acteurs: Voisin | Résolveur | exemple.fr
Voisin > Résolveur : www.exemple.fr ? :: Même question, même résolveur, mais une autre personne.
Résolveur = en cache, encore 3000 s :: La réponse a 600 secondes. Son TTL était de 3600, il reste donc 3000 secondes.
Résolveur > Voisin : 192.0.2.17, TTL 3000 :: Aucun serveur extérieur n'a été interrogé. Le TTL affiché est celui qui **reste**.
```

Le TTL est la durée maximale **normale** de conservation. Un cache peut oublier plus tôt. Une seule exception va dans l'autre sens : si les serveurs de la zone ne répondent plus, un résolveur peut servir un temps une donnée expirée. Cette règle est écrite dans la RFC 8767, un des documents numérotés qui décrivent les protocoles d'Internet.

## Changer une adresse sans couper le service

:::exemple
Ton site change d'adresse vendredi à midi. Le TTL vaut 86400 s, soit **24 heures**.

Si tu ne fais rien, un résolveur qui a lu l'ancienne adresse vendredi à 11 h 59 la gardera jusqu'à **samedi 11 h 59**. Ses utilisateurs iront au mauvais endroit pendant presque une journée.

Si tu baisses le TTL à 300 s dès **mercredi**, toutes les copies à 24 heures ont disparu jeudi. Vendredi, personne ne garde l'ancienne adresse plus de **5 minutes**.
:::

```flux
titre: La bonne méthode, dans l'ordre
Baisser le TTL :: Par exemple de 86400 à 300 secondes.
Attendre l'ancien TTL :: Ici 24 heures. Les copies à longue durée finissent d'expirer.
Changer l'adresse :: Les caches se mettent à jour en 5 minutes au plus.
Remonter le TTL :: Quand tout fonctionne, pour soulager les serveurs.
```

:::piege
« Il faut attendre la propagation du DNS. » Rien ne se propage : personne n'envoie la nouvelle adresse aux résolveurs. Ce sont des caches qui **expirent**, chacun à son heure.
:::

## Quand la réponse est « rien »

Un serveur peut répondre que la donnée n'existe pas. Cette réponse négative se garde aussi en cache. Il en existe deux sortes, à ne pas confondre.

| Réponse | Ce qu'elle veut dire | Exemple |
| --- | --- | --- |
| NXDOMAIN | Le nom n'existe pas du tout | `wwww.exemple.fr`, avec une faute de frappe |
| NODATA | Le nom existe, mais pas avec ce type | On demande une adresse IPv6 à un site qui n'a que de l'IPv4 |

Leur durée en cache est la plus petite de deux valeurs : le TTL du SOA et son champ Minimum.

## À retenir

- Le résolveur **descend** : racine, puis TLD, puis serveur de la zone.
- Ton ordinateur demande une réponse complète (récursif). Le résolveur avance de renvoi en renvoi (itératif).
- Le cache garde la réponse **et** les renvois : la racine est rarement sollicitée.
- Avant un changement d'adresse, on baisse le TTL, puis on attend l'**ancien** TTL.

## Questions types

? Le cache du résolveur est vide. Combien de serveurs doit-il interroger pour trouver www.exemple.fr, et lesquels ?
! Trois : un serveur de la racine, un serveur de .fr, puis un serveur de exemple.fr. Les deux premiers donnent un renvoi, le troisième donne l'adresse.

? Le résolveur vient de chercher www.exemple.fr. On lui demande maintenant www.autre.fr. Par où commence-t-il ?
! Par un serveur de .fr. Il a gardé en cache le renvoi donné par la racine, il n'a donc pas besoin de la réinterroger.

? Une adresse change dans trois jours et son TTL est de 86400 secondes. Que faire, et quand ?
! Baisser le TTL à 300 secondes au moins 24 heures avant le changement, car des caches gardent la réponse avec l'ancien TTL. Changer ensuite l'adresse, puis remonter le TTL quand tout fonctionne.

? Un nom possède une adresse IPv4. On demande son adresse IPv6, qui n'existe pas. La réponse est-elle NXDOMAIN ou NODATA ?
! NODATA : le nom existe, il lui manque seulement ce type de donnée. NXDOMAIN voudrait dire que le nom lui-même n'existe pas.
