# Le sablier (hourglass) et le principe end-to-end

**Beaucoup de technologies en bas, beaucoup d'applications en haut, un seul protocole au milieu : IP. Et l'intelligence est placée aux extrémités, pas dans le réseau.**

:::situation
Une équipe invente une nouvelle liaison radio. Une autre invente une nouvelle messagerie. Les deux équipes ne se connaissent pas. Pourtant, dès le premier jour, la messagerie fonctionne sur cette radio, sans que personne n'ait modifié les routeurs du monde entier. Qu'est-ce qui rend cela possible ?
:::

## Les mots à connaître

- **Couche de convergence** : la couche commune par laquelle tout le monde passe pour se comprendre.
- **Extrémités** : les deux machines qui communiquent, par exemple ton téléphone et un serveur.
- **End-to-end** (de bout en bout) : ce qui se fait entre les extrémités, sans compter sur les machines du milieu.

## Le sablier

Dessine les protocoles par couche : le haut est large, le bas aussi, et le milieu est étroit. Cette forme s'appelle le **sablier** (hourglass). Sur le dessin, SMTP est le protocole qui transporte le courrier électronique.

```reseau
titre: Tout passe par IP
hauteur: 66
* h boite 0 0 HTTP
* s boite 1 0 SMTP
* d boite 2 0 DNS
* t boite 0.6 1 TCP
* u boite 1.4 1 UDP
* i boite! 1 2 IP
* e boite 0 3 Ethernet
* w boite 1 3 Wi-Fi
* f boite 2 3 4G / 5G
h - t
s - t
d - u
t - i
u - i
i - e
i - w
i - f
étape h > t > i > w :: Une page web passe par TCP, puis par IP, puis par le Wi-Fi. HTTP ignore quelle liaison sera utilisée.
étape d > u > i > f :: Une question DNS passe souvent par UDP, puis par le même IP. Le chemin est différent en haut et en bas, mais identique au centre.
étape i :: IP est la **partie étroite**, la couche de convergence. Une nouvelle application ou une nouvelle liaison n'a qu'un seul protocole à connaître : lui.
```

:::exemple
Imagine 5 applications et 4 technologies de liaison.

Sans couche commune, chaque application doit être adaptée à chaque liaison : 5 × 4 = **20 adaptations**. Une cinquième liaison en demande 5 de plus.

Avec IP au milieu, chacun s'adapte une seule fois : 5 + 4 = **9 adaptations**. Une cinquième liaison n'en demande qu'**une**.
:::

Ce succès a un revers. Ce qui est au milieu est utilisé par tous, donc très difficile à changer. Le passage d'IPv4 à IPv6 dure depuis des décennies : il touche les machines, les routeurs et les applications, sans qu'on puisse arrêter Internet pendant les travaux.

:::piege
« La partie étroite est TCP, puisque presque tout l'utilise. » Non : le transport offre plusieurs choix, dont TCP et UDP. IP est le seul passage obligé. HTTP est lui aussi très répandu, mais il fait partie du haut, qui est large.
:::

## Le principe end-to-end

Où placer les garanties, comme « tout est bien arrivé » ? La réponse d'Internet est : **dans les machines d'extrémité**. Voici pourquoi un contrôle à chaque saut ne suffit pas.

```echange
titre: Chaque routeur confirme, et pourtant le paquet se perd
acteurs: Toi | Routeur | Serveur
Toi > Routeur : paquet 7 :: Tu envoies un morceau de fichier.
Routeur > Toi : bien reçu :: Le routeur confirme. À son niveau, tout va bien.
Routeur = panne : mémoire effacée :: Il tombe en panne **avant** de transmettre. Le paquet 7 n'existe plus.
--- avec un contrôle end-to-end
Toi = rien reçu du serveur :: Tu attendais une confirmation du **serveur**, pas du routeur. Elle ne vient pas.
Toi > Routeur : paquet 7 encore :: Tu renvoies donc le paquet. Le routeur a redémarré, ou un autre chemin est utilisé.
Routeur > Serveur : paquet 7 :: Cette fois, il est transmis.
Serveur ~> Toi : bien reçu, end-to-end :: Seule cette confirmation prouve l'arrivée. Elle traverse le routeur, qui la relaie sans la lire.
```

Un contrôle sur un lien peut rester utile pour gagner du temps, par exemple en Wi-Fi, où les pertes sont fréquentes. Mais il **ne remplace pas** la vérification finale.

Ce principe apporte trois autres avantages :

- Les routeurs restent simples, donc rapides.
- Un nouveau protocole de transport se déploie en modifiant les extrémités, sans changer les routeurs.
- Chaque application choisit ce dont elle a besoin. Un fichier veut une copie exacte, la voix veut un délai court.

## Pourquoi la voix préfère perdre un paquet

Cinq sons partent, un toutes les 20 ms (millisecondes, ou millièmes de seconde) : à 0, 20, 40, 60 et 80 ms. Chacun met 40 ms à arriver. Le son 3, parti à 40 ms, devrait donc arriver à 80 ms, mais il se perd.

```temps
titre: Ce que l'oreille reçoit, selon le réseau
axe: 0..240 ms
Best effort : 40-60 1 | 60-80 2 | 80-100 3 x | 100-120 4 | 120-140 5 :: Un réseau best effort (au mieux) ne renvoie rien. Le son 3 manque : un trou de 20 ms, à peine audible. La conversation continue à l'heure.
Fiable : 40-60 1 | 60-80 2 | 80-180 attente~ | 180-200 3 | 200-220 4 | 220-240 5 :: Le 4 arrive à 60 + 40 = 100 ms : c'est là que le récepteur remarque le trou. Sa demande met 40 ms, la copie met 40 ms, donc le 3 arrive à 180 ms. Le retard est de 180 − 80 = 100 ms, et tout ce qui suit attend aussi.
```

On peut construire du fiable au-dessus du non fiable : c'est ce que fait TCP. L'inverse est impossible, car une application ne peut pas retirer un délai que le réseau a déjà ajouté.

## Internet a évolué plus qu'il n'a été conçu

```chrono
titre: Quelques repères
1969 : Premier message d'ARPANET, le 29 octobre :: C'est l'ancêtre d'Internet. Le réseau sert alors qu'il est encore en chantier.
1984 : L'argument end-to-end est publié :: Saltzer, Reed et Clark mettent des mots sur un choix déjà pratiqué.
2001 : Un exposé sur le sablier, à l'IETF :: L'image existait déjà. Steve Deering invite à surveiller la « taille » du sablier, sa partie étroite, tenue par IP.
```

Les protocoles ont été utilisés pendant leur mise au point. Certains choix provisoires sont donc restés, faute de pouvoir tout arrêter pour les remplacer.

Un **standard** est un document public qui fixe les règles d'un protocole, pour que toutes les machines se comprennent. Ceux d'Internet sont écrits à l'**IETF**, une organisation ouverte d'ingénieurs. Chacun y participe à titre individuel, et on n'y vote pas. Les textes publiés s'appellent des RFC : chacun porte un numéro, qui sert à le citer.

```flux
titre: Comment un standard est approuvé
Discussion dans un groupe de travail :: Toute personne intéressée peut y participer.
Rough consensus (consensus approximatif) :: Tout le monde n'est pas forcément d'accord, mais les objections sérieuses ont été examinées.
Last Call (dernier appel) :: Le texte est soumis à tout l'IETF pendant au moins deux semaines. Chacun peut encore faire une remarque.
Évaluation par l'IESG :: C'est le petit groupe qui dirige le travail technique. Chaque membre donne une position, par exemple Yes, No Objection ou Discuss. Un Discuss bloque le texte jusqu'à la résolution du point soulevé.
```

## À retenir

- IP est le centre étroit du sablier : on innove en haut et en bas sans y toucher.
- Ce qui est au centre est utilisé par tous, donc très difficile à remplacer.
- Seules les extrémités peuvent vérifier que tout est arrivé.
- On construit du fiable sur du non fiable, mais on ne retire pas un délai déjà ajouté.

## Questions types

? IPv6 existe depuis longtemps, mais IPv4 est toujours là. Pourquoi est-il si difficile de le remplacer ?
! IPv4 est au centre du sablier : toutes les machines s'en servent pour se comprendre. Le remplacer demande de modifier les ordinateurs, les routeurs et une partie des applications, qui appartiennent à des propriétaires différents. Et cela doit se faire sans interrompre le service. Les deux versions doivent donc cohabiter longtemps.

? Un opérateur veut rendre la couche réseau fiable, en renvoyant chaque paquet perdu. Quels sont les deux problèmes ?
! D'abord, les retransmissions ajoutent un délai pour tout le monde, y compris pour la voix, qui préfère perdre un paquet que l'attendre. Ensuite, cela ne suffirait pas : un routeur peut tomber en panne après avoir confirmé un paquet. Un contrôle entre les extrémités resterait nécessaire, et le travail serait fait deux fois.

? Une équipe invente un nouveau protocole de transport. Pourquoi peut-elle le déployer sans demander aux opérateurs de changer leurs routeurs ?
! Un routeur lit l'en-tête IP pour choisir la sortie, et n'a pas besoin de connaître le transport. Il suffit donc que les deux extrémités comprennent le nouveau protocole. En pratique, les boîtiers qui lisent le transport, comme un NAT, peuvent quand même gêner : ils s'écartent de ce principe.

? À l'IETF, un texte plaît à la majorité d'un groupe de travail. Cela suffit-il pour qu'il devienne un standard ?
! Non. L'IETF ne vote pas : il faut un rough consensus, donc que les objections sérieuses aient été examinées, même si elles sont minoritaires. Le texte passe ensuite par un Last Call, ouvert à tous, puis il est évalué par l'IESG. Si l'un de ses membres prend la position Discuss, le texte attend que son point soit résolu.
