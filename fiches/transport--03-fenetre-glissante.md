# Sliding window (fenêtre glissante) et flow control

**Pour remplir le lien, on envoie plusieurs messages sans attendre, mais jamais plus que ce que le récepteur peut stocker.**

:::situation
Paul envoie un gros fichier à un serveur éloigné. Son lien permet 100 Mbit/s, et un aller-retour dure 40 ms. S'il envoie un message puis attend sa confirmation, le lien reste vide presque tout le temps. S'il envoie tout d'un coup, le serveur risque de déborder. Combien peut-il envoyer d'avance ?
:::

## Les mots à connaître

- **ACK** : la confirmation de réception.
- **Fenêtre** (window) : le nombre maximal de messages envoyés et **pas encore acquittés**.
- **ACK cumulatif** : un ACK qui donne le numéro du **prochain** message attendu. « ACK 6 » veut dire « tout est arrivé jusqu'au 5, j'attends le 6 ».
- **RTT** : la durée d'un aller-retour.
- **Bit et octet** : un octet est un groupe de 8 bits. Les débits se donnent en bits (Mbit/s), les tailles en octets (ko, Mo).

## La fenêtre qui glisse

Cette méthode s'appelle la **sliding window** (fenêtre glissante) : la fenêtre avance quand les ACK arrivent. Voici une fenêtre de 4 messages. En couleur pleine : les messages en route. En blanc avec un cadre : ceux que l'on a le droit d'envoyer. En gris : ceux qui doivent attendre. En pointillés : ceux qui sont acquittés.

```champs
titre: Une fenêtre de 4 messages avance
Au départ : 1 | 2 | 3 | 4 | 5~ | 6~ | 7~ | 8~ | 9~ :: Rien n'est parti. L'émetteur peut envoyer 1, 2, 3 et 4 sans attendre.
Quatre envois : 1! | 2! | 3! | 4! | 5~ | 6~ | 7~ | 8~ | 9~ :: La fenêtre est pleine. L'émetteur garde une copie de chaque message et s'arrête.
ACK 2 arrive : 1_ | 2! | 3! | 4! | 5 | 6~ | 7~ | 8~ | 9~ :: Le message 1 est confirmé, sa copie est effacée. La fenêtre glisse d'une case : le 5 peut partir.
Envoi du 5 : 1_ | 2! | 3! | 4! | 5! | 6~ | 7~ | 8~ | 9~ :: Il y a de nouveau quatre messages en route : 2, 3, 4 et 5.
ACK 5 arrive : 1_ | 2_ | 3_ | 4_ | 5! | 6 | 7 | 8 | 9~ :: Les ACK 3 et 4 se sont perdus, mais ce n'est pas grave : « ACK 5 » confirme tout jusqu'au 4. La fenêtre glisse de trois cases d'un coup.
```

:::piege
Deux conventions existent. Dans le protocole alternating bit (bit alterné), « ACK 0 » confirme le message 0. Ici, comme dans TCP, « ACK 6 » ne confirme **pas** le message 6 : il dit que le 6 est attendu.
:::

## Quand un message se perd

Paul envoie les messages 1 à 6, et seul le 3 se perd. Deux méthodes existent.

```echange
titre: Go-Back-N : on repart du message perdu
pente: 10
acteurs: Émetteur | Récepteur
Émetteur > Récepteur : messages 1 et 2 :: Ils arrivent normalement et sont livrés.
Émetteur x> Récepteur : message 3 :: Il se perd en route.
Émetteur > Récepteur : messages 4, 5 et 6 :: Ils étaient déjà partis, car la fenêtre le permettait.
Récepteur = 4, 5, 6 jetés :: Ce récepteur n'accepte que le message attendu, donc le 3.
Récepteur > Émetteur : ACK 3 :: « J'ai tout jusqu'au 2, j'attends le 3. » Chaque message arrivé **hors séquence**, c'est-à-dire après un trou, provoque ce même ACK.
Émetteur = timeout :: Le timer (minuteur) arrive à zéro : le message 3 n'a jamais été confirmé.
Émetteur > Récepteur : messages 3, 4, 5 et 6 :: L'émetteur renvoie **tout** à partir du 3 : quatre messages pour une seule perte.
Récepteur > Émetteur : ACK 7 :: Tout est arrivé jusqu'au 6.
```

```echange
titre: Selective repeat : on ne renvoie que le trou
pente: 10
acteurs: Émetteur | Récepteur
Émetteur > Récepteur : messages 1 et 2 :: Même début.
Émetteur x> Récepteur : message 3 :: Même perte.
Émetteur > Récepteur : messages 4, 5 et 6 :: Ils arrivent après le trou.
Récepteur = garde 4, 5, 6 :: Il les range en mémoire, sans les livrer encore, car l'ordre compte.
Récepteur > Émetteur : il manque le 3 :: Le récepteur indique ce qu'il a, et donc ce qui lui manque.
Émetteur > Récepteur : message 3 :: Un seul message est renvoyé.
Récepteur > Émetteur : ACK 7 :: Le trou est comblé : 3, 4, 5 et 6 sont livrés d'un coup.
```

Go-Back-N demande un récepteur très simple, mais gaspille du débit. Le **selective repeat** (retransmission sélective) économise le lien, mais demande de la mémoire au récepteur. Le message « il manque le 3 » peut prendre la forme d'un NACK, l'inverse d'un ACK : il signale ce qui n'est **pas** arrivé.

Les numéros finissent par resservir. Avec N numéros différents, la fenêtre peut aller jusqu'à N − 1 avec Go-Back-N, mais seulement N / 2 avec le selective repeat. Avec 8 numéros, cela fait 7 ou 4. Au-delà, une copie pourrait passer pour un nouveau message.

## Quelle taille de fenêtre ?

Jusqu'ici, on a compté la fenêtre en messages. TCP la compte en octets, et l'idée reste la même : c'est la quantité envoyée et pas encore acquittée.

Pour que le lien ne soit jamais vide, il faut continuer d'envoyer jusqu'au retour du premier ACK, donc pendant un RTT : `fenêtre = débit × RTT`.

:::exemple
Paul a un débit de 100 Mbit/s et un RTT de 40 ms, soit 0,04 s.

- 100 Mbit/s × 0,04 s = 4 Mbit.
- Un octet vaut 8 bits : 4 Mbit / 8 = 0,5 Mo, soit **500 ko**. C'est la fenêtre minimale pour occuper le lien.

Avec 64 ko seulement, la limite de TCP sans l'option d'agrandissement, Paul envoie 64 ko par RTT. Cela fait 64 × 8 / 0,04 = 12 800 kbit/s, soit **environ 13 Mbit/s**. Près de 87 % du lien reste inutilisé.
:::

```courbe
titre: Débit obtenu selon la fenêtre, avec 100 Mbit/s et 40 ms
x: 0..800 fenêtre, en ko
y: 0..120 Mbit/s
serie Débit : 0,0 64,12.8 250,50 500,100 800,100
repere 64,12.8 64 ko :: Avec 64 ko, l'émetteur attend presque tout le temps : environ 13 Mbit/s.
repere 250,50 250 ko :: Avec 250 ko, la moitié de la fenêtre idéale, on obtient la moitié du débit : 50 Mbit/s.
repere 500,100 500 ko :: Avec 500 ko, le lien est plein : 100 Mbit/s. Agrandir encore la fenêtre n'apporte plus rien : les données attendraient dans la mémoire des routeurs.
```

## Le flow control

Le récepteur range ce qui arrive dans un **buffer** (tampon), une mémoire d'attente. Le programme y lit à son rythme. Pour éviter le débordement, le récepteur annonce la place qui reste : c'est le **flow control** (contrôle de flux).

```echange
titre: Un récepteur dont le buffer contient 4 messages
acteurs: Émetteur | Récepteur
Récepteur > Émetteur : place libre : 4 :: Le buffer est vide au départ.
Émetteur > Récepteur : messages 1, 2, 3 et 4 :: L'émetteur utilise toute la place annoncée.
Récepteur > Émetteur : ACK 5, place libre : 0 :: Tout est arrivé, mais le programme n'a encore rien lu.
Émetteur = en pause :: Une fenêtre à 0 arrête l'émetteur, même si le réseau est vide.
Récepteur = le programme lit 2 messages :: Deux places se libèrent dans le buffer.
Récepteur > Émetteur : ACK 5, place libre : 2 :: Le même ACK 5, avec une nouvelle fenêtre.
Émetteur > Récepteur : messages 5 et 6 :: L'envoi reprend, dans la limite de deux messages.
```

Si l'annonce de la place libérée se perdait, l'émetteur attendrait pour toujours. Il envoie donc de temps en temps un petit segment pour demander si la place est revenue.

Deux mémoires sont ainsi gérées : les ACK libèrent celle de l'**émetteur**, qui garde des copies. La fenêtre annoncée protège celle du **récepteur**.

## À retenir

- La fenêtre limite la quantité en attente d'ACK. Ce n'est pas un numéro de message.
- Un ACK cumulatif annonce le prochain message attendu et couvre tous les précédents.
- Go-Back-N renvoie tout depuis la perte, le selective repeat ne renvoie que ce qui manque.
- Pour remplir le lien, il faut une fenêtre égale au débit multiplié par le RTT.
- Le flow control protège le récepteur.

## Questions types

? Un émetteur a une fenêtre de 15 messages. Cela veut-il dire que le prochain message portera le numéro 15 ?
! Non. La fenêtre est une quantité : jusqu'à 15 messages peuvent être en attente d'ACK. Le numéro du prochain message dépend de ce qui a déjà été envoyé. Quand un ACK arrive, la fenêtre glisse et de nouveaux messages peuvent partir.

? Le protocole alternating bit est-il une sliding window ?
! Oui, avec une fenêtre de taille 1. Un seul message peut être en attente d'ACK, donc l'émetteur ne passe au suivant qu'après l'avoir reçu. C'est le cas le plus simple, et le plus lent.

? Un émetteur envoie les messages 1 à 6 et seul le 3 se perd. Que renvoie-t-il avec Go-Back-N, et avec le selective repeat ?
! Avec Go-Back-N, il renvoie 3, 4, 5 et 6, car le récepteur a jeté ce qui suivait le trou. Avec le selective repeat, il renvoie seulement le 3, car le récepteur a gardé 4, 5 et 6 en mémoire.

? Un lien offre 50 Mbit/s avec un RTT de 80 ms. Quelle fenêtre faut-il pour l'occuper en permanence ?
! On multiplie le débit par le RTT : 50 Mbit/s × 0,08 s = 4 Mbit. On divise par 8 pour obtenir des octets : 0,5 Mo, soit 500 ko. C'est la même valeur qu'avec 100 Mbit/s et 40 ms, car deux fois moins de débit est compensé par deux fois plus de délai.
