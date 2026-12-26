# Attaquer la configuration du réseau

**Une machine qui arrive sur un réseau croit ce qu'on lui dit : son adresse, son routeur de sortie, son résolveur DNS. Celui qui ment à ce moment-là contrôle la suite.**

:::situation
Lundi, 9 heures. Lina branche son ordinateur portable sur une prise de la salle de réunion. En moins d'une seconde, il est connecté, sans qu'elle ait rien réglé. Qui a choisi ces réglages ? Et si la réponse venait d'un petit boîtier caché sous la table, et non du serveur de l'entreprise ?
:::

## Les mots à connaître

- **DHCP** : le protocole qui donne automatiquement ses réglages à une machine qui arrive.
- **Bail** (*lease*) : la durée pendant laquelle la machine peut utiliser l'adresse reçue.
- **Routeur de sortie** (default gateway) : la machine à qui l'on confie tout ce qui quitte le réseau local.
- **Broadcast** (diffusion) : un message envoyé à toutes les machines du réseau local.
- **Port** : ici, une prise du switch (commutateur), et non un port de TCP.
- **HTTPS** : HTTP transporté dans TLS, qui chiffre les échanges. Le navigateur vérifie aussi le **certificat** du site, sa carte d'identité.

## L'arrivée normale, en quatre messages

Au départ, l'ordinateur de Lina ne connaît personne. Il n'a même pas d'adresse IP. Sa seule solution est de poser sa question à tout le monde.

```echange
titre: Une machine obtient ses réglages avec DHCP
acteurs: Ordinateur | Serveur / DHCP
Ordinateur > Serveur DHCP : Discover, en broadcast :: « Y a-t-il un serveur ici ? » Le client ne sait pas à qui parler, donc il s'adresse à toutes les machines.
Serveur DHCP > Ordinateur : Offer : 192.168.1.42 :: Le serveur propose une adresse, un routeur de sortie (aussi appelé passerelle par défaut), un résolveur DNS et une durée de bail.
Ordinateur > Serveur DHCP : Request : je prends celle-ci :: Le client choisit une offre. Il répond aussi en broadcast : les autres serveurs apprennent ainsi que leur offre n'est pas retenue.
Serveur DHCP > Ordinateur : Acknowledge, bail de 8 h :: Le serveur confirme. L'ordinateur peut utiliser ces réglages pendant la durée du bail.
```

Remarque ce qui manque : à aucun moment le serveur ne **prouve** son identité. Dans son usage courant, DHCP n'authentifie personne.

## Le faux serveur gagne la course

Un attaquant installe son propre serveur sur le même réseau local. Il reçoit le broadcast comme tout le monde. Il lui suffit de répondre le premier, car le client garde souvent la première offre reçue.

```echange
titre: Deux serveurs répondent, un seul est honnête
acteurs: Lina | Faux serveur | Vrai serveur
Lina > Vrai serveur : Discover, en broadcast :: La question part vers toutes les machines. Le faux serveur la reçoit donc aussi.
Faux serveur !> Lina : Offer piégée :: Elle est bien formée, mais désigne le routeur ou le résolveur DNS de l'attaquant.
Vrai serveur > Lina : Offer correcte :: Elle arrive un peu plus tard. Rien ne dit à l'ordinateur que c'est la bonne.
Lina > Vrai serveur : Request, en broadcast :: L'ordinateur choisit l'offre arrivée en tête, celle du faux serveur. Ce message part vers toutes les machines : le vrai serveur comprend que son offre n'est pas retenue.
Faux serveur !> Lina : Acknowledge :: La connexion fonctionne, donc Lina ne remarque rien.
```

:::analogie
Tu arrives dans une gare inconnue et tu demandes ton chemin à voix haute. Un inconnu te répond aussitôt, avec assurance. Tu le suis, car tu n'as aucun moyen de savoir qu'il n'est pas un employé de la gare.
:::

## Trois façons de piéger une victime

| Attaque | Effet |
| --- | --- |
| Faux serveur DHCP | Il impose un routeur ou un résolveur DNS piégé. |
| Fausse réponse DNS | Elle donne une mauvaise adresse pour un nom correct. |
| Faux profil de configuration | Il installe un résolveur ou une autorité de certification malveillants. |

- Avec un **routeur** piégé, tout le trafic vers l'extérieur passe par l'attaquant.
- Avec un **résolveur** piégé, l'attaquant choisit l'adresse rendue pour chaque nom.
- Le **profil de configuration** est un fichier de réglages que la personne accepte d'installer. Il est le plus grave : une autorité de certification est un organisme que le navigateur croit pour vérifier les sites. Le navigateur garde une liste de ces organismes, et un profil accepté peut y ajouter un organisme malveillant. DHCP, lui, ne peut pas modifier cette liste.

:::exemple
Lina reçoit un bail piégé de 8 heures à 9 h. L'équipe informatique débranche le faux serveur à 10 h. Le problème est-il réglé ?

Non. Par défaut, un client demande le renouvellement à la **moitié** du bail, donc à 9 h + 4 h = **13 h**. Il s'adresse alors au serveur qui a donné le bail, c'est-à-dire au faux, qui ne répond plus. Aux sept huitièmes du bail, donc à 9 h + 7 h = **16 h**, il s'adresse en broadcast à tous les serveurs, et le vrai peut enfin intervenir. Sans réponse, les mauvais réglages restent jusqu'à la fin du bail, à 9 h + 8 h = **17 h** au plus tard.

Il faut donc aussi reconnecter chaque machine touchée, pour qu'elle demande un nouveau bail.
:::

## Se défendre sur son propre réseau

La machine ne peut pas reconnaître le vrai serveur. Le **switch**, lui, sait par quelle prise chaque message arrive. Le **DHCP snooping** (surveillance des baux) utilise cette information.

```reseau
titre: Le switch n'accepte les offres que d'un seul port
hauteur: 100
* v serveur 0 0 Vrai serveur
* s commutateur 1 0.5 Switch
* l pc 2 0.5 Lina
* f attaquant 0 1 Faux serveur
v - s
f - s
s - l
étape v > s > l  :: L'administrateur a désigné le port du vrai serveur. Les offres qui en viennent sont transmises.
étape ! f > s  :: La prise du faux serveur n'est pas désignée. Une machine ordinaire n'a aucune raison d'envoyer une offre : le switch la jette.
```

En IPv6, une machine apprend son routeur par un autre message, le **Router Advertisement** (annonce de routeur). Un attaquant peut aussi l'imiter. Le switch doit donc filtrer ces messages de la même façon : cette protection se nomme `RA Guard`.

On complète avec des prises protégées, qui exigent une authentification, et un Wi-Fi invité séparé du réseau de travail.

:::piege
« Il suffit de bloquer tous les broadcasts. » Ce serait couper le réseau : DHCP en a besoin, tout comme ARP et la découverte d'imprimantes. On ne bloque pas la question, on filtre les **réponses** selon leur port d'arrivée.
:::

## Se défendre sur un réseau inconnu

À l'hôtel ou dans un train, tu ne contrôles pas le switch. Tu dois donc te méfier de tous les réglages reçus.

```flux
titre: Les bons réflexes loin de chez soi
Activer le VPN d'abord :: Un VPN est un tunnel chiffré vers un serveur de confiance. Si le Wi-Fi impose une page de connexion, passe-la sans saisir de mot de passe important, puis active le VPN avant toute autre activité.
Bloquer ce qui sort du tunnel :: Un faux serveur DHCP peut envoyer des routes plus précises que celle du VPN : une partie du trafic évite alors le tunnel. Garde ton client VPN à jour, et active l'option qui bloque tout trafic hors du tunnel.
Faire passer le DNS dedans :: Sinon, le résolveur local peut encore mentir sur les adresses.
Refuser les profils inconnus :: Aucun Wi-Fi public n'a besoin de modifier tes réglages de confiance.
Écouter les avertissements :: Un certificat refusé peut être le seul signe visible de l'attaque.
```

## À retenir

- DHCP suit quatre messages : Discover (chercher), Offer (proposer), Request (demander), Acknowledge (confirmer).
- Le client ne peut pas vérifier qui lui répond, et garde souvent la première offre.
- Un faux serveur impose un routeur ou un résolveur, mais pas une autorité de certification.
- Sur ton réseau, le switch filtre les offres DHCP et, en IPv6, les Router Advertisements. Ailleurs, active le VPN avant tout, DNS compris.

## Questions types

? Un faux serveur DHCP est branché sur le réseau d'une entreprise. Pourquoi les ordinateurs ne le reconnaissent-ils pas ?
! DHCP n'authentifie pas les serveurs dans son usage courant. L'ordinateur qui arrive ne connaît encore rien du réseau, donc il n'a aucun point de comparaison. Toute offre bien formée lui semble correcte, et il garde souvent la première arrivée.

? Un administrateur propose d'interdire tout broadcast pour empêcher les faux serveurs DHCP. Pourquoi est-ce une mauvaise idée, et que faire à la place ?
! Une machine sans adresse ne peut poser sa question qu'en broadcast. Tout bloquer casserait DHCP, mais aussi ARP et la découverte d'imprimantes. Il vaut mieux filtrer les offres sur le switch : elles ne sont acceptées que du port où se trouve le vrai serveur.

? Un attaquant peut imposer soit son routeur, soit son résolveur DNS. Que gagne-t-il dans chaque cas ?
! Avec le routeur, il voit passer tout le trafic qui sort du réseau local. Avec le résolveur, il choisit l'adresse rendue pour chaque nom, et peut donc envoyer la victime vers une autre machine. Dans les deux cas, un site en HTTPS garde sa protection : sans certificat valable, l'attaquant déclenche un avertissement.

? Pourquoi faut-il activer le VPN avant d'ouvrir sa messagerie sur un Wi-Fi d'hôtel, et non après ?
! Les réglages du réseau viennent d'un inconnu, et tout ce qui part avant le VPN dépend d'eux. Une fois le VPN actif, le trafic qui passe par le tunnel est chiffré jusqu'à un serveur de confiance. Il faut aussi que les requêtes DNS passent dans le VPN, sinon le résolveur local peut encore donner de fausses adresses.
