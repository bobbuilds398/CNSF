<!-- avancé -->
# Signer une zone, valider avec un résolveur

**D'un côté, la zone publie des signatures. De l'autre, un résolveur les vérifie. Il faut les deux.**

:::situation
Inès gère `exemple.fr`, hébergée sur deux serveurs DNS. Elle veut que personne ne puisse falsifier l'adresse de son site. Elle signe sa zone un lundi. Le mardi, elle interroge un résolveur validant : il répond, mais il traite toujours sa zone comme **non signée**. Que manque-t-il ?
:::

## Les mots à connaître

- **KSK et ZSK** : la KSK signe les clés de la zone, la ZSK signe ses données.
- **DNSKEY** : l'enregistrement qui publie une clé publique.
- **RRSIG** : l'enregistrement qui contient une signature.
- **DS** : l'empreinte de la KSK, publiée par la zone **parente**.
- **Bureau d'enregistrement** : l'entreprise où l'on a réservé le nom de domaine. Elle transmet les demandes au parent.

## Mettre en place une zone signée

La signature ajoute des enregistrements à la zone, sans modifier ceux qui existent.

```champs
titre: La zone exemple.fr, avant et après la signature
Avant : SOA | NS | A de www :: La zone ordinaire, avec ses données.
Après, les données d'origine : SOA | NS | A de www :: Rien n'a changé ici. Un résolveur qui ignore DNSSEC lit la zone comme avant.
Après, les ajouts : DNSKEY! | RRSIG! | NSEC! :: Les clés publiques, une signature par ensemble d'enregistrements, et les preuves qu'un nom n'existe pas.
```

La zone signe tout ce dont elle est responsable. Elle ne signe pas les NS qui délèguent une sous-zone, ni les *glue records* (enregistrements de rattachement) qui les accompagnent.

```flux
titre: Les cinq étapes, dans l'ordre
Créer la KSK et la ZSK :: Les clés privées restent secrètes.
Publier les DNSKEY et signer la zone :: Chaque ensemble d'enregistrements reçoit son RRSIG.
Vérifier la zone, puis attendre :: On contrôle les signatures sur **tous** les serveurs de la zone, tant qu'une erreur ne gêne encore personne. On attend ensuite au moins le plus long TTL de l'ancienne zone, pour que les copies sans signature quittent les caches.
Transmettre le DS au parent :: Souvent par le bureau d'enregistrement.
Surveiller :: Les RRSIG ont une date de fin. Il faut signer de nouveau avant.
```

Inès s'est arrêtée à la troisième étape. Sans DS, la chaîne de confiance s'arrête à `.fr` : rien ne prouve que les clés de `exemple.fr` sont les bonnes. Les NS suffisent à **trouver** la zone, le DS sert à la **garantir**.

Voici ce que voit un résolveur validant selon l'état du DS :

| DS | La zone est vue comme | Le site |
| --- | --- | --- |
| Absent | Non signée | Joignable, sans protection |
| Juste | Validée | Joignable et protégé |
| Faux | Invalide | Injoignable : SERVFAIL |

:::pourquoi
Le DS se publie en **dernier** parce qu'il engage la zone. Dès qu'il existe, les résolveurs exigent une chaîne valide. La zone doit donc déjà être correctement signée, sur tous ses serveurs et dans tous les caches.
:::

:::exemple
Inès transmet un DS qui contient une erreur. Le parent le publie à **10 h 00**, avec un TTL de 3600 s, soit une heure. Elle s'en aperçoit et le parent publie le bon DS à **10 h 20**.

Un résolveur qui a lu le DS faux à 10 h 19 peut le garder jusqu'à **11 h 19**. La panne peut donc durer 1 h 19 en tout, alors que l'erreur n'a été en ligne que 20 minutes. Vérifier avant de publier coûte bien moins cher.
:::

## À chaque modification

Inès change l'adresse de `www`. L'ancienne signature ne correspond plus à la nouvelle donnée.

```echange
titre: Modifier une zone signée à la main
acteurs: Inès | Serveur / primaire | Serveur / secondaire
Inès = change l'adresse :: La donnée change, donc son ancien RRSIG devient faux.
Inès = augmente le n° de série :: Ce numéro est le champ Serial du SOA. Il indique la version de la zone.
Inès = signe de nouveau :: Elle signe **après** avoir changé le numéro, car le SOA est signé lui aussi.
Inès > Serveur primaire : zone signée :: La clé privée ne fait pas partie de l'envoi. Elle reste chez Inès.
Serveur secondaire > Serveur primaire : quel numéro ? :: Le secondaire compare le numéro du primaire avec le sien.
Serveur primaire > Serveur secondaire : nouvelle zone :: Le numéro a augmenté, donc il copie la zone. Sans cela, il garderait l'ancienne version.
```

Les serveurs récents peuvent signer automatiquement. C'est plus sûr contre les oublis, mais la clé privée doit alors être accessible au serveur qui signe. Quand c'est possible, on la garde hors des serveurs exposés à Internet.

## Le résolveur validant

Une signature que personne ne vérifie ne protège personne. Le résolveur validant part de l'**ancre de confiance**, la clé de la racine qu'il connaît d'avance, et vérifie chaque maillon.

```reseau
titre: Que faire d'une réponse ?
hauteur: 80
* q boite! 1 0 Réponse reçue
* ds boite 1 1 Le parent a / un DS ?
* sig boite 1 2 Chaîne / valide ?
* ins etat 0 1 Sans ad
* ok etat 1 3 Avec ad
* ko etat 2 2 SERVFAIL
q > ds
ds > ins : non
ds > sig : oui
sig > ok : oui
sig > ko : non
étape q > ds :: Le résolveur cherche d'abord si la zone est censée être signée.
étape ds > ins :: Le parent **prouve** qu'il n'y a pas de DS. La zone n'est pas signée. La réponse est acceptée, sans garantie et sans le drapeau `ad`.
étape ds > sig :: Un DS existe. La zone doit donc fournir des clés et des signatures correctes.
étape sig > ok :: Tout correspond. Le résolveur active le drapeau `ad`, qui veut dire « j'ai validé ».
étape ! sig > ko :: Une signature est fausse, expirée ou absente. Le résolveur bloque la réponse et renvoie SERVFAIL.
```

Un seul résolveur validant protège **tous ses clients**, même un vieux téléphone qui ne sait rien de DNSSEC.

:::piege
« La réponse contient un RRSIG, donc elle est validée. » Non : la signature est là, mais rien ne dit que quelqu'un l'a **vérifiée**. L'indice à chercher avec `dig +dnssec` est le drapeau `ad`.
:::

## Ce qui reste exposé

La validation s'arrête au résolveur. Le dernier trajet, jusqu'à ton ordinateur, n'est pas protégé par DNSSEC.

```reseau
titre: Où s'arrête la protection
hauteur: 100
* z serveur 0 0 Zone signée
* r serveur 0.8 0 Résolveur
* w boite~ 1.42 0 Wi-Fi
* o pc 2 0 Ordinateur
* x attaquant 1.42 1 Attaquant
z > r
r > w
w > o
x !> w
étape z > r : vérifié :: Toute modification serait détectée grâce aux signatures.
étape r > w > o :: Ce trajet n'est **pas vérifié**. Ton ordinateur croit la réponse et le drapeau `ad`, sans pouvoir les contrôler.
étape ! x > w :: Un attaquant placé sur ce trajet, par exemple sur un Wi-Fi public, peut envoyer une fausse réponse à la place du résolveur. Il n'a pas besoin de pirater l'ordinateur.
```

Il existe deux solutions : valider les signatures **sur la machine** elle-même, ou **chiffrer** le trajet jusqu'à un résolveur de confiance. Ce chiffrement apporte aussi le secret sur ce trajet. DNSSEC, lui, ne cache rien : les noms demandés restent lisibles.

## À retenir

- Une zone signée sans DS est vue comme une zone non signée.
- On signe, on vérifie tous les serveurs, on attend l'expiration des anciennes copies, et **seulement ensuite** on publie le DS.
- Après chaque modification, on augmente le numéro de série, puis on signe de nouveau.
- Le drapeau `ad` signale une réponse validée. SERVFAIL signale une chaîne cassée.
- Le trajet entre le résolveur et l'ordinateur reste à protéger.

## Questions types

? Tu actives DNSSEC sur une zone. Pourquoi publier le DS en dernier ?
! Dès que le DS existe chez le parent, les résolveurs validants exigent une chaîne valide. Si la zone n'est pas encore bien signée, ils répondent SERVFAIL et le site devient injoignable. Avant cela, une erreur de signature ne gêne personne, car la zone est vue comme non signée. On attend aussi que les anciennes copies sans signature aient quitté les caches, sinon elles seraient rejetées à leur tour.

? Un domaine n'utilise pas DNSSEC. Un résolveur validant renvoie-t-il une erreur ?
! Non, si le parent prouve qu'il n'y a pas de DS. Le résolveur sait alors que l'absence de signature est normale. Il accepte la réponse, sans protection et sans le drapeau ad.

? Une zone est signée à la main. On modifie une adresse et on oublie de signer de nouveau. Que se passe-t-il ?
! L'ancien RRSIG ne correspond plus à la nouvelle adresse. Si le DS est publié, les résolveurs validants détectent l'écart et répondent SERVFAIL. Il fallait augmenter le numéro de série du SOA, puis signer de nouveau avant de publier.

? Ton résolveur valide DNSSEC. Pourquoi une fausse adresse peut-elle encore atteindre ton ordinateur sur un Wi-Fi public ?
! La vérification a lieu dans le résolveur. Entre lui et ton ordinateur, la réponse voyage sans protection, et un attaquant peut la remplacer. Pour l'éviter, l'ordinateur doit valider lui-même les signatures ou chiffrer ses échanges avec le résolveur.
