# Le rôle de la couche transport

**Le réseau amène les paquets jusqu'à une machine. Le transport les amène jusqu'au bon programme, avec plus ou moins de garanties selon le protocole choisi.**

:::situation
Léa a deux onglets ouverts sur le même site, et elle passe un appel vocal. Tous les paquets arrivent sur le même ordinateur, à la même adresse IP `192.0.2.10`. Comment l'ordinateur sait-il quel paquet va à quel onglet, et lequel va à l'appel ? Et que faire si un paquet se perd en route ?
:::

## Les mots à connaître

- **Port** : un numéro de 16 bits, donc de 0 à 65535, qui dit à une machine à quel programme remettre les données. Un même programme peut utiliser plusieurs ports, par exemple un par connexion.
- **Socket** : une extrémité de l'échange. Elle réunit une adresse, un port et un protocole.
- **TCP** : le protocole de transport qui livre tout, dans l'ordre.
- **UDP** : le protocole de transport le plus simple. Il envoie chaque message sans rien garantir.
- **ACK** : un accusé de réception, « j'ai bien reçu ».

## De programme à programme

Les routeurs lisent l'adresse IP pour choisir le chemin. Ils ne s'occupent ni des programmes, ni des connexions. Seules les deux machines aux extrémités gèrent le transport : on parle d'une communication **end-to-end** (de bout en bout).

```reseau
titre: Deux onglets, une seule adresse, un seul serveur
hauteur: 92
* a boite 0 0 Onglet 1 / port 50001
* b boite 0 1 Onglet 2 / port 50002
* pc pc 1.1 0.5 Léa
* r routeur 1.9 0.5 Routeur
* s serveur 2.8 0.5 Site / port 443
a - pc
b - pc
pc - r
r - s
étape a > pc > r > s :: L'onglet 1 envoie une demande. Le segment porte le port source 50001 et le port de destination 443.
étape b > pc > r > s :: L'onglet 2 parle au **même** serveur, sur le même port 443. Seul son port source change : 50002.
étape r :: Le routeur lit l'adresse IP de destination et transmet. Il ne sait pas que deux connexions différentes passent par lui.
étape s > r > pc > a :: Le serveur répond vers le port 50001. L'ordinateur de Léa remet donc ces données à l'onglet 1.
```

On suppose ici que chaque onglet ouvre sa propre connexion TCP. C'est une simplification : un navigateur récent fait souvent passer plusieurs onglets du même site dans une seule connexion, et HTTP sépare alors les échanges.

:::analogie
L'adresse IP est l'adresse d'un immeuble, et le port est le numéro de l'appartement. Le facteur amène la lettre à l'immeuble, puis le gardien la glisse dans la bonne boîte. L'image s'arrête là : un port n'est pas attribué pour toujours, le navigateur en prend un nouveau pour chaque connexion.
:::

## Ce qui identifie une connexion

Une connexion TCP est identifiée par **quatre valeurs** : l'adresse et le port de chaque côté.

:::exemple
Le serveur `198.51.100.7` écoute sur le port 443. Trois connexions arrivent :

| Adresse du client | Port du client | Connexion |
| --- | --- | --- |
| 192.0.2.10 | 50001 | Léa, onglet 1 |
| 192.0.2.10 | 50002 | Léa, onglet 2 |
| 192.0.2.20 | 50001 | Un voisin |

La première et la troisième ont le même port, mais pas la même adresse. Les deux premières ont la même adresse, mais pas le même port. Il y a bien **trois connexions distinctes** sur un seul port du serveur.
:::

## Pourquoi plusieurs protocoles

Toutes les applications n'ont pas le même besoin.

```duel
titre: Deux besoins opposés
# Transfert de fichier
- Il faut une copie exacte
- Une perte : on retransmet
- Choix courant : TCP
# Appel vocal
- Il faut un délai court
- Une perte : on l'accepte
- Choix courant : UDP
```

:::pourquoi
Pendant un appel, un son perdu n'est utile que s'il revient avant le moment de le jouer. Imagine 60 ms d'avance en mémoire et un aller-retour de 200 ms. Redemander le son et le recevoir prend au moins **200 ms** : il arriverait 140 ms trop tard. Mieux vaut perdre une syllabe que figer la conversation. L'application ajoute alors elle-même une date et un numéro sur chaque paquet.
:::

:::piege
« La couche transport est fiable. » C'est faux en général. TCP garantit la livraison et l'ordre, UDP ne garantit ni l'une ni l'autre. La fiabilité est le choix d'un protocole, pas une propriété de la couche.
:::

## Ce que l'on trouve dans presque tous les en-têtes

```champs
titre: L'en-tête UDP
Ligne 1 : Port source! | Port destination!
Ligne 2 : Longueur | Checksum!
```

En couleur, les champs que TCP possède aussi. En blanc, la longueur, propre à UDP.

Le **checksum** (somme de contrôle) est un nombre calculé sur le contenu. Le récepteur refait le calcul : un résultat différent révèle une corruption. Le reste dépend du protocole. TCP ajoute par exemple des numéros, pour remettre les données dans l'ordre.

## Les trois phases d'une connexion

```flux
titre: La vie d'une connexion TCP
Établissement :: Trouver l'autre machine, fixer les numéros de départ, réserver de la mémoire.
Transfert :: Échanger les données et les ACK.
Fermeture :: Prévenir l'autre, puis libérer la mémoire.
```

Cette mémoire réservée s'appelle l'**état de la connexion**. UDP n'a que la phase de transfert : il envoie sans prévenir.

Dans chaque phase, l'autre machine peut disparaître, à cause d'une panne ou d'un câble débranché. Il faut donc toujours un **délai maximal** : on attend, on réessaie, puis on abandonne. Sinon, la mémoire ne serait jamais libérée.

TCP abandonne seul quand ses données restent sans ACK. Mais si la connexion est silencieuse, il ne remarque rien. C'est alors au programme de fixer un délai, ou d'activer des messages **keep-alive** (maintien en vie), qui vérifient que l'autre répond encore.

## À retenir

- Le réseau relie des machines, le transport relie des **programmes**.
- Le port mène au bon programme. Quatre valeurs identifient une connexion TCP.
- TCP est fiable et ordonné, UDP ne l'est pas, et c'est parfois préférable.
- L'état d'une connexion est de la mémoire : il faut un délai maximal pour pouvoir la libérer.

## Questions types

? Un collègue affirme que la couche transport garantit une livraison fiable et ordonnée. A-t-il raison ?
! Non, pas en général. Le rôle commun de la couche est de relier deux programmes, de façon end-to-end. TCP ajoute la fiabilité et l'ordre grâce à des numéros et des ACK. UDP n'ajoute rien de tout cela, et il fait pourtant partie de la même couche.

? Deux onglets ouvrent chacun leur connexion TCP vers le même site. Comment TCP distingue-t-il leurs données ?
! Par le port source du navigateur, qui est différent pour chaque connexion. L'adresse du client, l'adresse du serveur et le port du serveur sont identiques. Il suffit qu'une seule des quatre valeurs change pour que la connexion soit différente.

? Pourquoi un appel vocal utilise-t-il souvent UDP plutôt que TCP ?
! Parce qu'un son retransmis arriverait après le moment où il devait être joué. TCP retiendrait aussi les sons suivants en attendant celui qui manque, pour respecter l'ordre. Avec UDP, l'application joue ce qui arrive et ignore une petite perte.

? Un serveur attend la réponse d'un client qui vient de perdre son réseau. Que doit prévoir le protocole, et pourquoi ?
! Un délai au bout duquel il réessaie, puis abandonne. Le client ne peut pas prévenir de sa disparition. Sans délai, le serveur garderait pour toujours la mémoire de cette connexion, et finirait par en manquer. Avec TCP, si le serveur n'a rien à envoyer, c'est au programme de fixer ce délai.
