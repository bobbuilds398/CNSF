# Qui attribue les adresses IP ?

**De l'IANA jusqu'à l'abonné, chaque niveau reçoit de grands blocs et en délègue une partie au niveau suivant.**

:::situation
Une entreprise de Lyon ouvre un service en ligne et a besoin de 16 adresses IPv4 publiques. Elle ne peut pas en choisir au hasard : si deux organisations utilisaient la même adresse, les routeurs ne sauraient plus où envoyer les paquets. À qui doit-elle s'adresser ? Et peut-elle encore obtenir un grand bloc ?
:::

## Les mots à connaître

- **Adresse publique** : une adresse unique au monde, que l'on peut joindre depuis tout Internet.
- **IANA** : la fonction qui répartit les adresses au niveau mondial. Elle est assurée par l'ICANN.
- **RIR** : un registre régional, responsable d'une grande partie du monde.
- **LIR** : une organisation membre d'un registre régional, souvent un opérateur, qui reçoit des blocs et les distribue.
- **Annoncer un préfixe** : dire aux autres réseaux « pour joindre ces adresses, passez par moi ».

## La chaîne de délégation

Les adresses de ce dessin sont des exemples.

```reseau
titre: Du bloc mondial à l'adresse d'un serveur
hauteur: 74
* i boite! 1.1 0 IANA
* r boite 1.1 1 RIPE NCC
* x boite~ 0 1 4 autres / registres
* l boite 1.1 2 Opérateur
* c boite 1.1 3 Entreprise
* y boite~ 0 3 Autres / clients
* m serveur 2.2 3 Serveur / 203.0.113.34
i > r
i > x
r > l
l > c
l > y
c > m
étape i > r : grands blocs :: L'IANA est au sommet. Elle confie de grands blocs aux **cinq** registres régionaux. En IPv4, c'étaient des /8, et elle n'en a plus à distribuer.
étape r > l : 203.0.113.0/24 :: Le RIPE NCC couvre l'Europe, le Moyen-Orient et une partie de l'Asie centrale. Il attribue des blocs à ses membres, les LIR.
étape l > c : 203.0.113.32/28 :: L'opérateur découpe son bloc et confie 16 adresses à l'entreprise. Si elles forment un seul sous-réseau, 14 peuvent servir à des machines, routeur compris.
étape c > m :: L'entreprise choisit elle-même quelle machine reçoit quelle adresse.
```

Chaque niveau note ce qu'il délègue. Une adresse publique n'est donc jamais donnée deux fois.

:::piege
« Mon bureau d'enregistrement, l'entreprise chez qui j'ai acheté mon nom de domaine, peut me fournir un bloc d'adresses. » Non. Les **noms** et les **adresses** suivent deux chaînes séparées. L'ICANN est au sommet des deux, mais les registres régionaux ne s'occupent que des numéros. Les États ne font pas non plus partie de la chaîne.
:::

## Pourquoi une hiérarchie ?

Pour garder des tables de routage courtes. Si les adresses d'un opérateur se suivent, une seule ligne les résume toutes. C'est l'**agrégation** de routes.

```reseau
titre: Quatre clients, une seule annonce
hauteur: 62
* a boite 0.3 0 .0/26
* b boite 0.3 1 .64/26
* c boite 0.3 2 .128/26
* d boite 0.3 3 .192/26
* o boite! 1.7 1.5 Opérateur
* w nuage 3.4 1.5 Internet
a - o
b - o
c - o
d - o
o - w
étape o > a :: Le premier client utilise `203.0.113.0/26`, un quart du bloc de l'opérateur. Les trois autres quarts vont aux trois autres clients. L'opérateur connaît ce détail.
étape o > w : 1 route :: Vers l'extérieur, il annonce seulement `203.0.113.0/24`. Le reste du monde n'a pas besoin d'en savoir plus.
étape w > o > c :: Un paquet pour `203.0.113.130` arrive d'abord chez l'opérateur, grâce à cette annonce. L'opérateur choisit ensuite la sortie du troisième client.
```

:::exemple
Un opérateur possède un /22, soit 2^10 = **1 024 adresses**. Chaque client reçoit un /28, soit 2^4 = **16 adresses**. Il peut donc servir 1 024 ÷ 16 = **64 clients**.

Avec l'agrégation, il annonce **1** route. Sans elle, il en annoncerait 64, et chaque routeur du cœur d'Internet devrait les stocker toutes.
:::

## Deux sortes d'adresses pour une entreprise

```duel
titre: À qui sont liées les adresses ?
# Liées à l'opérateur
- Prises dans son bloc
- Résumées dans son annonce
- À rendre si l'on change d'opérateur
# Indépendantes de l'opérateur
- Attribuées pour l'entreprise
- Conservées en cas de changement
- Une route de plus dans tout Internet
```

Le premier choix suffit à la plupart des entreprises. Le second évite de renuméroter tous ses serveurs en changeant d'opérateur, ou permet d'être relié à deux opérateurs à la fois. Le coût est partagé par tous : aucun opérateur ne peut résumer ce bloc avec les siens.

En IPv4, un bloc indépendant doit compter en pratique au moins 256 adresses, soit un /24 : la plupart des opérateurs refusent les annonces plus petites. Avec 16 adresses, l'entreprise de Lyon prend donc celles de son opérateur.

:::analogie
Une adresse liée à l'opérateur ressemble à un bureau dans un immeuble loué : si tu déménages, ton adresse change. Une adresse indépendante ressemble à une boîte postale à ton nom, que tu gardes partout, mais que la poste doit suivre à part.
:::

## La pénurie d'IPv4

Une adresse IPv4 fait 32 bits. Il en existe donc 2^32, soit environ 4,3 milliards : moins d'une par être humain.

La frise cite une RFC, un document numéroté qui décrit une règle ou un protocole d'Internet. Malgré son nom, « demande de commentaires », elle sert souvent de norme.

```chrono
titre: L'épuisement des adresses IPv4
1981 : IPv4 est décrit dans la RFC 791 :: Les adresses font 32 bits. À l'époque, très peu de machines sont reliées.
2011 : L'IANA distribue ses derniers grands blocs :: Il ne reste que les réserves des registres régionaux.
2019 : Le RIPE NCC épuise sa réserve libre :: Cela arrive le 25 novembre. Il reste une liste d'attente, pour de petits blocs récupérés.
```

Il reste trois solutions :

- **Racheter ou louer** des adresses à une organisation qui en possède.
- **Partager** une adresse entre plusieurs machines, grâce à un NAT.
- **Passer à IPv6**, dont les adresses de 128 bits restent faciles à obtenir.

La première déplace les adresses et la deuxième les économise. Seule la troisième supprime vraiment la pénurie, mais il faut encore pouvoir joindre les réseaux restés en IPv4.

## À retenir

- L'ordre est : IANA, registre régional, opérateur, abonné.
- Il existe cinq registres régionaux. Le RIPE NCC sert l'Europe.
- La hiérarchie permet de résumer beaucoup d'adresses en une seule route.
- Des adresses indépendantes suivent l'entreprise, mais ajoutent une route dans Internet.
- Les réserves libres d'IPv4 sont épuisées en Europe depuis 2019.

## Questions types

? Un opérateur a des milliers de clients. Pourquoi est-il utile que leurs adresses viennent toutes de son bloc ?
! Il peut annoncer un seul préfixe pour tous. Les autres réseaux ne gardent qu'une ligne, au lieu d'une par client. Les tables de routage restent plus petites, et un changement chez un client reste invisible de l'extérieur.

? Une nouvelle entreprise européenne veut un grand bloc IPv4 à elle. Peut-elle l'obtenir auprès du RIPE NCC ?
! Non. Sa réserve libre est épuisée depuis le 25 novembre 2019, et la liste d'attente ne concerne que de petits blocs récupérés. L'entreprise doit acheter ou louer des adresses à une organisation qui en possède. L'IPv6, lui, reste disponible.

? Une entreprise utilise des adresses liées à son opérateur et décide d'en changer. Quelle conséquence doit-elle prévoir ?
! Elle doit rendre ces adresses, car elles font partie du bloc de l'opérateur. Elle reçoit donc de nouvelles adresses et doit mettre à jour ses serveurs, ses règles de pare-feu et ses enregistrements DNS. Avec des adresses indépendantes, elle les aurait gardées.

? Pourquoi ne donne-t-on pas des adresses indépendantes à toutes les entreprises ?
! Chaque bloc indépendant ajoute une route dans les tables d'Internet, car aucun opérateur ne peut le résumer avec les siens. Si toutes les entreprises le faisaient, ces tables deviendraient énormes, et chaque routeur du cœur du réseau devrait les stocker.
