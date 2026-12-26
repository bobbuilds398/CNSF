<!-- avancé -->
# TCP Vegas

**Reno attend la perte pour ralentir. Vegas surveille le RTT et ralentit avant elle.**

:::situation
Inès envoie un fichier à travers un routeur qui laisse passer 100 segments par seconde. À vide, l'aller-retour dure 100 ms. Avec Reno, sa connexion remplit la file du routeur jusqu'à déborder, perd un segment, ralentit, puis recommence. Peut-on s'arrêter **avant** le débordement, sans aucune aide du routeur ?
:::

## Les mots à connaître

- **RTT** : la durée d'un aller-retour.
- **RTT minimal** : le plus petit RTT observé. Il correspond au chemin quand les files sont vides.
- **Congestion window** (fenêtre de congestion) : le nombre de segments que l'émetteur s'autorise à avoir en route.

## L'idée : le délai prévient avant la perte

Le chemin d'Inès contient 100 segments par seconde × 0,1 s = **10 segments** en vol. Au-delà, chaque segment de plus attend dans la file et ajoute 10 ms, car le routeur en émet un toutes les 10 ms. La file peut garder 10 segments.

```courbe
titre: Le RTT augmente bien avant la première perte
x: 0..24 fenêtre, en segments
y: 0..250 RTT, en ms
serie RTT : 0,100 10,100 20,200
repere 5,100 file vide :: Jusqu'à 10 segments, rien n'attend. Le RTT reste au minimum : 100 ms.
repere 12,120 120 :: Deux segments attendent, donc 20 ms de plus. **Vegas voit déjà ce signal.**
repere 20,200 file pleine :: Dix segments attendent, le RTT a doublé. Un segment de plus est jeté : c'est seulement là que **Reno** réagit.
```

:::analogie
Sur une autoroute, Reno accélère jusqu'à l'accident. Vegas regarde son temps de trajet : s'il s'allonge, la route se remplit, et il lève le pied. L'image a une limite : Vegas ne voit pas la route, il ne connaît que la durée des allers-retours.
:::

## Le calcul

À chaque RTT, Vegas compare deux débits :

- **Débit attendu** = fenêtre / RTT minimal. C'est ce qu'on obtiendrait si rien n'attendait.
- **Débit réel** = fenêtre / RTT mesuré.

En multipliant l'écart par le RTT minimal, on obtient à peu près le nombre de **ses propres** segments **qui attendent dans les files**. Vegas veut en garder quelques-uns, mais pas trop. Prenons les seuils 2 et 4, comptés en segments en attente. Ils n'ont rien à voir avec le seuil `ssthresh` de Tahoe et Reno.

:::exemple
Le RTT minimal est de 0,1 s. Le débit réel vaut 100 segments par seconde dans les trois cas, car c'est la limite du routeur. L'attente est l'écart des débits, multiplié par 0,1.

| Fenêtre et délai | Attendu | Attente | Action |
| --- | --- | --- | --- |
| 10, 100 ms | 100/s | 0 | + 1 |
| 13, 130 ms | 130/s | 3 | Rien |
| 15, 150 ms | 150/s | 5 | − 1 |

Dans le troisième cas : 15 / 0,1 = 150, puis 15 / 0,15 = 100. L'écart est de 50 segments par seconde, et 50 × 0,1 = **5 segments en attente**. C'est logique : 15 segments sont en route, et le chemin vide n'en contient que 10. C'est plus que 4, donc la fenêtre passe à 14.
:::

```flux
titre: La décision de Vegas, à chaque RTT
Attente courte, sous le premier seuil :: Les files sont presque vides. Il reste de la place : fenêtre + 1.
Attente moyenne, entre les deux seuils :: Le lien est plein, et peu de segments attendent. C'est le bon équilibre : on ne change rien.
Attente longue, au-dessus du second seuil :: Les files se remplissent. On recule avant la perte : fenêtre − 1.
```

:::pourquoi
Avec un seul seuil, la fenêtre monterait et descendrait sans arrêt autour de lui. Deux seuils créent une zone calme où Vegas ne bouge plus.
:::

## Reno et Vegas sur le même chemin

Chacun est seul sur le lien et commence à 10 segments, en congestion avoidance (évitement de congestion).

```courbe
titre: Reno en dents de scie, Vegas stable
x: 0..24 RTT
y: 0..25 fenêtre, en segments
serie Reno : 10 11 12 13 14 15 16 17 18 19 20 21 10 11 12 13 14 15 16 17 18 19 20 21 10
serie Vegas : 10 11 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12
repere 8,12 12 :: Vegas gagne 1 par RTT, puis s'arrête à 12. Deux segments attendent alors dans la file : ce n'est plus sous le premier seuil.
repere 11,21 perte à 21 :: Reno a continué. À 21, il faudrait 11 places dans une file qui en a 10 : un segment est jeté.
repere 16,14 14 :: Reno a repris à la moitié : 21 / 2, arrondi à 10, au RTT 12. Puis il remonte vers la perte suivante.
repere 23,21 perte à 21 :: Douze RTT plus tard, tout recommence. Vegas n'a rien perdu.
```

La fenêtre reste toujours d'au moins 10 segments, donc le lien est plein dans les deux cas : environ 100 segments par seconde. Mais Vegas garde un RTT de **120 ms**, alors que celui de Reno monte jusqu'à **200 ms**.

## Ce que Vegas remplace

Vegas change surtout la phase de **congestion avoidance**. Le slow start (démarrage lent) est gardé, sous une forme plus prudente. Les pertes qui surviennent malgré tout sont détectées plus tôt.

## Sa limite : trop poli face à Reno

Inès utilise Vegas avec 10 segments, et son voisin Reno en a 8 sur le même lien. Il y a 18 segments en route, donc le RTT est de 180 ms. Vegas calcule : 10 / 0,1 = 100, puis 10 / 0,18 = 55,6. L'écart est de 44,4 segments par seconde, et 44,4 × 0,1 = **4,4 segments en attente**. C'est plus que 4 : il recule à 9. Reno, lui, n'a vu aucune perte et passe à 9. Il continue d'avancer pendant que Vegas cède la place.

C'est une des raisons du faible déploiement de Vegas.

:::piege
« Un RTT élevé fait reculer Vegas. » Pas forcément. Un serveur lointain a un grand RTT même quand les files sont vides. C'est l'**augmentation** par rapport au minimum qui compte.
:::

## À retenir

- Le RTT augmente quand les files se remplissent, donc **avant** la première perte.
- Vegas compare le débit attendu et le débit réel, grâce au RTT minimal.
- Attente courte : + 1. Attente moyenne : rien. Attente longue : − 1.
- Seul, Vegas est stable et garde un délai court. Face à Reno, il perd sa part du lien.

## Questions types

? Quel signal Vegas utilise-t-il, et pourquoi est-il plus précoce que celui de Reno ?
! Il utilise l'augmentation du RTT. Une file se remplit avant de déborder, et chaque segment en attente allonge l'aller-retour. Le délai augmente donc avant la première perte, alors que Reno attend cette perte pour réagir.

? Le RTT minimal est de 50 ms. La fenêtre est de 20 segments et le RTT mesuré de 80 ms. Les seuils sont 2 et 4 segments. Que fait Vegas ?
! Le débit attendu est 20 / 0,05 = 400 segments par seconde. Le débit réel est 20 / 0,08 = 250. L'écart est de 150, soit 150 × 0,05 = 7,5 segments en attente. C'est plus que 4 : Vegas réduit sa fenêtre à 19.

? Pourquoi Vegas garde-t-il en mémoire le RTT minimal ?
! Il lui sert de référence. C'est la meilleure estimation du trajet sans attente dans les files. Sans elle, Vegas ne saurait pas si un RTT de 150 ms vient d'un chemin long ou d'une file qui se remplit.

? Pourquoi une connexion Vegas obtient-elle peu de débit à côté d'une connexion Reno ?
! Reno augmente sa fenêtre jusqu'à la perte, donc il remplit les files. Vegas voit le RTT monter et réduit sa fenêtre. Reno occupe aussitôt la place libérée, et Vegas recule encore.
