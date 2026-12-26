# Le DNS : origine et place dans la pile

**Le DNS est une base de données répartie. C'est un protocole d'application, qui utilise UDP et TCP.**

:::situation
Imagine un réseau de 1000 machines, sans DNS. Pour joindre une machine par son nom, chacune consulte son exemplaire d'une même liste, tenue par un centre unique. Aujourd'hui, 20 machines changent d'adresse. Combien de copies faut-il refaire ? Les 1000. Et demain, il faudra recommencer.
:::

## Les mots à connaître

- **Couche application** : l'étage le plus haut du réseau, celui des programmes, comme le Web ou le courrier.
- **Couche transport** : l'étage juste en dessous. UDP et TCP y transportent les messages des applications.
- **Port** : un numéro qui désigne l'application à qui remettre un message. Celui du DNS est le 53.

## Avant le DNS : un seul fichier

Cette liste a vraiment existé. Elle s'appelait `hosts.txt`, et donnait l'adresse de chaque machine. Voici ce qui se passait quand une adresse changeait.

```echange
titre: Une copie périmée dès le lendemain
acteurs: Centre | Machine A | Machine B
Centre > Machine A : fichier hosts.txt entier :: Lundi, la machine A copie le fichier. Il indique l'ancienne adresse de B.
Machine B = change d'adresse :: Mardi, B déménage. Personne ne le sait encore.
Machine B > Centre : ma nouvelle adresse :: B prévient le centre, seul autorisé à modifier le fichier.
Centre = corrige le fichier :: Le fichier du centre est juste. La copie de A, elle, est fausse.
Machine A x> Machine B : message à l'ancienne adresse :: A échoue, et échouera jusqu'à sa prochaine copie du fichier **entier**.
```

Ce système a cessé de convenir pour trois raisons :

- **la charge** : tout le monde téléchargeait le fichier entier, même pour une seule ligne modifiée ;
- **la cohérence** : les copies étaient souvent déjà périmées à leur arrivée ;
- **les conflits** : deux machines pouvaient demander le même nom.

:::exemple
Supposons une ligne par machine, et une copie complète par machine.

- Avec 1000 machines, on transmet 1000 copies × 1000 lignes = **1 million** de lignes.
- Avec 10 000 machines, on transmet 10 000 × 10 000 = **100 millions** de lignes.

Le réseau est 10 fois plus grand, mais le travail est **100 fois** plus lourd.
:::

```courbe
titre: Lignes transmises pour une mise à jour de toutes les copies
x: 0..10 milliers de machines
y: 0..100 millions de lignes
serie hosts.txt : 0 1 4 9 16 25 36 49 64 81 100
repere 1,1 1 million
```

Le fichier `/etc/hosts`, présent sur ton ordinateur, est la trace de cette époque. Il ne contient plus que quelques lignes locales.

## L'idée du DNS : répartir la base

Le DNS garde l'idée d'une liste, mais la découpe. Chaque organisation gère sa partie, appelée **zone**. Tout le monde peut la lire, et on ne demande que la ligne dont on a besoin.

```duel
titre: Du fichier unique à la base répartie
# hosts.txt
- Un centre modifie tout
- On copie la liste entière
- Des noms en vrac, donc des conflits
# DNS
- Chacun modifie sa zone
- On demande une seule ligne
- Des noms en arbre, uniques par construction
```

L'arbre règle les conflits. Deux entreprises peuvent avoir une machine `www`, car les noms complets sont différents : `www.exemple.fr` et `www.example.com`.

Dans cette base, on cherche avec un **nom hiérarchique**. On obtient des **enregistrements**. Chacun a un nom, un type, une valeur et un TTL, sa durée de conservation en secondes. Une adresse IP n'est qu'un type de réponse parmi d'autres : le DNS donne aussi, par exemple, les serveurs de courrier d'un domaine.

## Où le DNS se place dans la pile

Un protocole se place selon les services qu'il **utilise**. Suivons une question au moment où elle quitte ton ordinateur.

```champs
titre: Une question DNS descend la pile
Application : Question DNS! {4} :: Le DNS prépare sa question : « quelle est l'adresse de `www.exemple.fr` ? » C'est lui, l'application.
Transport : UDP! {2} | Question DNS {4} :: Il la confie à UDP, qui ajoute le port de destination 53. Le DNS est donc **au-dessus** du transport.
Réseau : IP! {1.4} | UDP~ {2} | Question DNS {4} :: IP ajoute l'adresse du serveur à joindre. C'est cette couche, et non le DNS, qui achemine le paquet.
```

:::piege
« Le DNS fournit des adresses IP, donc il est dans la couche réseau. » Non : fournir une adresse n'est pas acheminer un paquet. Un annuaire donne des numéros de téléphone, mais il ne transporte pas les appels. De même, le port 53 ne place pas le DNS dans le transport : un numéro de port sert justement à désigner une application.
:::

## Pourquoi UDP, et quand TCP

UDP envoie un message sans rien préparer. TCP ouvre d'abord une connexion, ce qui coûte un aller-retour de plus. Si un aller-retour dure 20 ms, une question simple prend 20 ms avec UDP, et 40 ms avec TCP. Avec UDP, le serveur n'a en plus aucune connexion à garder en mémoire pour chaque client.

UDP est donc le choix habituel. Mais la taille d'un message y est limitée. À l'origine, un message DNS en UDP ne dépassait pas 512 octets. Avec l'extension EDNS, le client annonce la taille qu'il accepte, souvent 1232 octets. Si la réponse dépasse cette limite, le serveur la **tronque**, c'est-à-dire qu'il la coupe.

```echange
titre: Une réponse trop longue fait passer à TCP
acteurs: Résolveur | Serveur
Résolveur > Serveur : question, en UDP :: On commence normalement par UDP, sur le port 53.
Serveur > Résolveur : réponse tronquée, TC :: La réponse est trop longue. Le serveur la coupe et lève le flag TC. Un **flag** (drapeau) est un bit du message, qu'on met à 1 pour signaler quelque chose. Ici, il veut dire « il en manque ».
--- le résolveur recommence en TCP
Résolveur > Serveur : SYN :: Le résolveur ouvre une connexion TCP, toujours vers le port 53.
Serveur > Résolveur : SYN, ACK :: Le serveur accepte. Cet aller-retour est le prix de TCP.
Résolveur > Serveur : même question, en TCP :: Il repose exactement la même question.
Serveur > Résolveur : réponse complète :: TCP découpe et remet dans l'ordre les longues données. Rien ne manque.
```

L'autre cas courant est le **transfert de zone** : un serveur secondaire copie la zone entière du serveur primaire. La copie peut être volumineuse et doit être complète, donc elle passe par TCP. Pour ces raisons, tout serveur DNS **doit** accepter TCP.

On croit parfois que certaines questions exigent TCP, par exemple sur un nom qui n'existe pas, ou sur une zone protégée par DNSSEC, dont les réponses signées sont plus longues. Ce n'est pas le cas. Pour une question ordinaire posée en UDP, c'est la troncature qui fait passer à TCP. Un client peut aussi choisir TCP dès le départ, par exemple pour chiffrer ses questions avec TLS.

## À retenir

- Le fichier unique a échoué pour trois raisons : la charge, la cohérence et les conflits de noms.
- Le DNS répartit la base : chacun gère sa zone, tout le monde peut la lire.
- Il appartient à la couche application, car il s'appuie sur UDP et TCP.
- UDP est le choix habituel. TCP sert après une réponse tronquée et pour les transferts de zone.

## Questions types

? Le DNS donne des adresses IP. Pourquoi n'est-il pas dans la couche réseau ?
! On place un protocole selon les services qu'il utilise, pas selon l'usage qu'on fait de ses réponses. Le DNS n'achemine aucun paquet. Il confie ses messages à UDP ou à TCP, comme n'importe quelle application. Il est donc au-dessus du transport, dans la couche application.

? Quels problèmes du fichier unique hosts.txt le partage en zones règle-t-il ?
! D'abord les mises à jour : chaque organisation modifie sa zone sans passer par un point central. Ensuite la charge : on demande une ligne au lieu de copier le fichier entier. Enfin les conflits : chaque organisation nomme ses machines sous son propre domaine, donc deux organisations ne peuvent pas se disputer un même nom.

? Un pare-feu laisse passer le port 53 en UDP, mais le bloque en TCP. La plupart des sites fonctionnent, quelques-uns non. Pourquoi ?
! La plupart des réponses DNS sont courtes et tiennent dans un message UDP. Quand une réponse est trop longue, le serveur la tronque et lève le flag TC. Le résolveur doit alors recommencer en TCP, ce que le pare-feu empêche. Seuls les noms dont la réponse est longue échouent.
