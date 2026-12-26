# DNSSEC : la chaîne de confiance

**DNSSEC signe les données du DNS. Un résolveur vérifie chaque signature en partant d'une seule clé connue d'avance, celle de la racine.**

:::situation
Nadia ouvre le site de son association, `www.exemple.fr`. Son résolveur demande l'adresse, qui est 192.0.2.17. Un attaquant glisse une fausse réponse : 203.0.113.66. Dans le DNS d'origine, rien ne prouve laquelle des deux réponses est la vraie, et Nadia arrive chez l'attaquant. Comment le résolveur peut-il **reconnaître** la vraie ?
:::

## Les mots à connaître

- **RRset** : tous les enregistrements qui ont le même nom et le même type. Par exemple, les deux adresses IPv4 de `www.exemple.fr`.
- **RRSIG** : l'enregistrement qui contient la signature d'un RRset.
- **DNSKEY** : l'enregistrement qui publie une clé publique de la zone.
- **DS** : l'empreinte d'une clé de la zone fille, publiée chez le **parent**.
- **Résolveur validant** : un résolveur qui vérifie les signatures.

Pour t'y retrouver, retiens trois rôles. Le RRSIG est une signature. Le DNSKEY est une clé publique. Le DS est l'empreinte d'une clé, gardée chez le parent.

## Ce que DNSSEC ajoute à une réponse

La zone signe ses données avec une clé privée. La réponse reste lisible, et une signature l'accompagne.

```champs
titre: La même réponse, sans puis avec DNSSEC
Sans DNSSEC : www A 192.0.2.17 {2} | rien_ {1} :: Le résolveur doit croire ce qu'il reçoit. Il n'a aucun moyen de vérifier.
Avec DNSSEC : www A 192.0.2.17 {2} | RRSIG! {1} :: La signature porte sur le RRset **entier**, jamais sur un enregistrement isolé. Si l'adresse change, la signature ne correspond plus.
```

| Garanti | Non garanti |
| --- | --- |
| L'origine des données | Le secret : tout reste en clair |
| L'intégrité des données | La disponibilité, face à un déni de service |
| La preuve qu'un nom n'existe pas | L'honnêteté du site derrière l'adresse |

Pour cacher les noms demandés, il existe d'autres outils : DNS sur TLS et DNS sur HTTPS. Quant au déni de service, qui consiste à inonder une machine de demandes pour la bloquer, les réponses signées sont plus grosses et peuvent même aggraver certaines attaques.

## Deux clés par zone

La plupart des zones séparent les rôles entre une KSK, qui signe les clés, et une ZSK, qui signe les données.

La zone publie ses deux clés publiques, chacune dans un enregistrement DNSKEY. Ces deux enregistrements ont le même nom et le même type : ils forment donc un RRset, qu'on appelle ici **l'ensemble DNSKEY**. La KSK signe cet ensemble d'un seul coup. Elle garantit ainsi la ZSK, qui s'y trouve.

| | KSK | ZSK |
| --- | --- | --- |
| Signe | L'ensemble DNSKEY | Les autres données de la zone |
| Nombre affiché dans le champ Flags du DNSKEY | 257 | 256 |
| Connue du parent | Oui, par le DS | Non |
| À changer | Rarement | Facilement |

Ce nombre permet de reconnaître la clé quand on lit la zone.

:::pourquoi
Changer la KSK oblige à prévenir le parent, car le DS doit changer aussi. Changer la ZSK reste une affaire **interne** : la KSK signe la nouvelle, et le parent n'en sait rien. Cette séparation est une **convention**, pas une obligation. Une clé unique peut jouer les deux rôles.
:::

## De la racine à la réponse

Une clé trouvée dans une zone ne prouve rien toute seule : un attaquant pourrait publier la sienne. Il faut que quelqu'un la garantisse. C'est le rôle du parent, étage après étage.

Sur le schéma, une flèche pleine veut dire « signe ». Une flèche en pointillé veut dire « contient l'empreinte de » : elle relie le parent à sa zone fille.

```reseau
titre: La chaîne de confiance de www.exemple.fr
hauteur: 105
zone -0.33 -0.15 2.33 0.62 Zone racine
zone -0.33 0.85 2.33 1.62 Zone .fr
zone -0.33 1.85 2.33 2.62 Zone exemple.fr
* k0 boite! 0 0.3 KSK
* z0 boite 1 0.3 ZSK
* d0 boite 2 0.3 DS de .fr
* k1 boite 0 1.3 KSK
* z1 boite 1 1.3 ZSK
* d1 boite 2 1.3 DS de / exemple
* k2 boite 0 2.3 KSK
* z2 boite 1 2.3 ZSK
* a2 boite 2 2.3 A www
k0 > z0
z0 > d0
d0 ~> k1
k1 > z1
z1 > d1
d1 ~> k2
k2 > z2
z2 > a2
étape k0 :: Le résolveur possède déjà la KSK de la racine, ou son empreinte. C'est l'**ancre de confiance**, la seule donnée nécessaire à l'avance.
étape k0 > z0 : signe :: La KSK signe l'ensemble DNSKEY de la racine. La ZSK en fait partie, donc elle devient digne de confiance.
étape z0 > d0 : signe :: La ZSK de la racine signe le DS de `.fr`.
étape d0 > k1 :: Le DS est l'**empreinte** de la KSK de `.fr`. Le résolveur calcule l'empreinte de la clé reçue et compare. C'est le passage d'une zone à l'autre.
étape k1 > z1 > d1 : signe :: Le même travail recommence dans `.fr`, jusqu'au DS de `exemple.fr`.
étape d1 > k2 :: Nouvelle comparaison d'empreinte. La KSK de `exemple.fr` est garantie par `.fr`.
étape k2 > z2 > a2 : signe :: Au dernier étage, la ZSK valide la donnée demandée : l'adresse de `www`. La chaîne est complète.
```

La fausse adresse 203.0.113.66 n'a pas de signature valide, car l'attaquant n'a pas la clé privée de `exemple.fr`. Le résolveur la rejette.

:::analogie
Chaque parent se porte garant de son enfant, comme une suite de personnes qui se présentent l'une l'autre. Il te suffit de connaître la première. L'image s'arrête là : le parent garantit la **clé** de la zone fille, pas sa bonne conduite.
:::

:::exemple
Combien de vérifications pour `www.exemple.fr`, avec un cache vide ?

- Racine : l'ensemble DNSKEY et le DS de `.fr`, soit 2 signatures.
- `.fr` : l'ensemble DNSKEY et le DS de `exemple.fr`, soit 2 signatures.
- `exemple.fr` : l'ensemble DNSKEY et l'adresse, soit 2 signatures.

Total : **6 signatures**, plus **2 comparaisons** entre un DS et une KSK. Pour `www.autre.fr`, demandé juste après, le cache contient déjà les clés de `.fr`. Il reste **3 signatures** (DS, DNSKEY, adresse) et **1 comparaison**.
:::

## Ce qui n'est pas signé

Une zone signe seulement les données sur lesquelles elle fait **autorité**. À la frontière entre `.fr` et `exemple.fr`, cela donne un partage précis.

```champs
titre: En couleur, ce qui est signé pour exemple.fr
Chez le parent, .fr : DS! | NS~ | glue~ :: Les NS de **délégation** et les **glue records** (enregistrements de rattachement) ne sont pas signés, car `.fr` n'a pas autorité sur eux. Le DS, lui, appartient au parent, qui le signe.
Au sommet de exemple.fr : DNSKEY! | NS! | SOA! :: Les mêmes NS existent aussi dans la zone fille. Là, ils sont signés, car elle fait autorité.
```

Un attaquant peut donc modifier un renvoi. Mais il ne pourra pas fournir de données valides pour une zone fille signée.

:::piege
« Le DS de `exemple.fr` se trouve dans `exemple.fr`. » Il en porte le nom, mais il se trouve chez le **parent**. Sinon, la zone se garantirait elle-même, et un attaquant pourrait en faire autant.
:::

## À retenir

- On signe un **RRset** entier, jamais un enregistrement isolé.
- La KSK signe les clés, la ZSK signe les données.
- Le DS est l'empreinte de la KSK de la fille. Il est publié et signé par le **parent**.
- Une seule clé est connue d'avance : la KSK de la racine.

## Questions types

? La zone exemple.fr est signée. Qui signe son DS, et où se trouve-t-il ?
! Le DS se trouve dans la zone .fr, qui le signe, en général avec sa ZSK. Le parent garantit ainsi la clé de sa fille. Si exemple.fr signait son propre DS, elle se garantirait elle-même, ce qui ne prouverait rien.

? Un résolveur reçoit la ZSK de exemple.fr. Comment devient-elle digne de confiance ?
! La ZSK fait partie de l'ensemble DNSKEY, et cet ensemble est signé par la KSK de exemple.fr. Cette KSK correspond à l'empreinte contenue dans le DS, que .fr a signé. On remonte ainsi jusqu'à la racine, dont la clé est connue d'avance.

? Un observateur surveille la connexion de Nadia. DNSSEC l'empêche-t-il de voir quels noms sont demandés ?
! Non. DNSSEC signe les données, il ne les chiffre pas : les questions et les réponses restent lisibles. DNS sur TLS ou DNS sur HTTPS répondent à ce besoin.

? Une zone veut changer la clé qui signe ses données. Pourquoi est-ce plus simple avec deux clés ?
! Le parent ne connaît que la KSK, par le DS. La zone peut donc remplacer sa ZSK et faire signer la nouvelle par sa KSK, sans contacter le parent. Avec une clé unique, chaque changement obligerait à modifier aussi le DS.
