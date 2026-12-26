# Alternating bit (bit alterné)

**Un message à la fois, un numéro qui vaut 0 ou 1 : le protocole alternating bit (bit alterné) est le plus simple des protocoles fiables.**

:::situation
Une sonde envoie ses mesures à un ordinateur par un lien qui perd parfois des messages. Elle envoie « 20 degrés », puis encore « 20 degrés ». L'ordinateur reçoit deux fois le même texte. Est-ce une nouvelle mesure, ou une copie de la première ? Et si rien n'arrive, comment la sonde peut-elle le savoir ?
:::

## Les mots à connaître

- **ACK** : un petit message qui veut dire « j'ai bien reçu ».
- **RTT** : la durée d'un aller-retour entre les deux machines.
- **Timer** (minuteur) : un compte à rebours lancé à chaque envoi. Sa durée s'appelle le RTO.
- **Timeout** (délai expiré) : le moment où le timer arrive à zéro sans ACK. L'émetteur suppose alors une perte.

## Quand tout va bien

L'émetteur envoie un message, attend son ACK, puis passe au suivant. Les numéros alternent : 0, 1, 0, 1.

```echange
titre: Deux messages sans perte
acteurs: Émetteur | Récepteur
Émetteur > Récepteur : message 0 :: L'émetteur envoie, garde une copie et lance son timer.
Récepteur > Émetteur : ACK 0 :: Le récepteur livre le message à l'application, puis confirme : « j'ai reçu le 0 ».
Émetteur > Récepteur : message 1 :: L'ACK est arrivé à temps. L'émetteur efface sa copie du 0 et passe au 1.
Récepteur > Émetteur : ACK 1 :: Même principe. Le message suivant reprendra le numéro 0.
```

## Quand quelque chose se perd

L'émetteur ne voit jamais la perte elle-même. Il voit seulement que l'ACK n'arrive pas. Il **retransmet alors avec le même numéro**.

```echange
titre: Le message se perd, puis un ACK se perd
pente: 10
acteurs: Émetteur | Récepteur
--- Cas 1 : le message se perd
Émetteur x> Récepteur : message 0 :: Le message disparaît. Le récepteur ne sait même pas qu'il a existé.
Émetteur = timeout :: Aucun ACK n'est venu. L'émetteur suppose une perte.
Émetteur > Récepteur : message 0, de nouveau :: Il renvoie sa copie, avec le même numéro.
Récepteur > Émetteur : ACK 0 :: Le récepteur attendait le 0 : il le livre et confirme.
--- Cas 2 : l'ACK se perd
Émetteur > Récepteur : message 1 :: Le message arrive bien. Le récepteur le livre et attend maintenant un 0.
Récepteur x> Émetteur : ACK 1 :: Cette fois, c'est la confirmation qui disparaît.
Émetteur = timeout :: Pour l'émetteur, la situation est la même que dans le cas 1. Il ne peut pas les distinguer.
Émetteur > Récepteur : message 1, de nouveau :: Il renvoie donc un message déjà reçu.
Récepteur = déjà livré : jeté :: Le récepteur attendait un 0 et reçoit un 1. Il reconnaît une copie et ne la livre pas une seconde fois.
Récepteur > Émetteur : ACK 1 :: Il **renvoie quand même l'ACK**. Sans lui, l'émetteur retransmettrait sans fin.
```

:::pourquoi
Un seul bit suffit, car un seul message est en attente à la fois. Le récepteur doit seulement distinguer « le nouveau » du « précédent ». Cela suppose que le lien ne change pas l'ordre des messages : une très vieille copie du 0 pourrait sinon passer pour un nouveau 0.
:::

## Choisir la durée du timer

Le délai doit dépasser le RTT, avec une marge, car le RTT varie.

- **Trop court** : on retransmet alors que l'ACK est déjà en route. Ces copies inutiles chargent le réseau.
- **Trop long** : après une vraie perte, on attend pour rien.

Il faut donc mesurer le RTT. Mais un message retransmis fausse la mesure :

```echange
titre: Un ACK ambigu après une retransmission
acteurs: Émetteur | Récepteur
Émetteur > Récepteur : message, à 0 ms :: L'original part.
Émetteur = 100 ms : timeout :: Aucun ACK n'est arrivé après 100 ms. Le message est-il perdu, ou l'ACK est-il seulement en retard ? L'émetteur ne peut pas le savoir.
Émetteur > Récepteur : copie, à 100 ms :: La copie part, avec le même numéro.
Récepteur > Émetteur : ACK, arrivé à 110 ms :: Répond-il à l'original ou à la copie ? Le RTT vaut 110 ms dans le premier cas, 10 ms dans le second. Rien ne permet de trancher.
```

TCP écarte donc les mesures faites sur un segment retransmis : c'est la **règle de Karn**. Une autre solution, l'**horodatage** (timestamp), lève le doute. L'émetteur écrit l'heure d'envoi dans son message, et le récepteur renvoie cette date telle quelle. L'émetteur compare avec sa propre horloge : **une seule horloge** suffit, les deux machines n'ont pas besoin d'être à la même heure.

À chaque timeout, TCP **double** aussi le délai avant l'essai suivant : 1 s, 2 s, 4 s, 8 s. Si le réseau est saturé, les copies s'espacent au lieu de l'encombrer davantage.

## La limite : on attend presque tout le temps

:::exemple
Déposer tous les bits d'un message sur le lien prend 1 ms. Ensuite, ils voyagent jusqu'au récepteur, puis l'ACK revient : cet aller-retour, le RTT, dure 19 ms. L'ACK est si court qu'on néglige sa durée d'envoi.

- Un cycle complet dure 1 + 19 = **20 ms**.
- Le lien ne travaille que pendant 1 ms.
- Utilisation : 1 / 20 = **5 %**. Les 95 % restants sont de l'attente.

La formule générale est `temps d'envoi / (temps d'envoi + RTT)`.
:::

```temps
titre: Un envoi de 1 ms, puis 19 ms d'attente
axe: 0..40 ms
Lien : 0-1 ! | 1-20 attente~ | 20-21 ! | 21-40 attente~
```

Sur un lien rapide et long, ce gaspillage est énorme. Le remède est d'envoyer plusieurs messages sans attendre : c'est la **sliding window** (fenêtre glissante).

:::piege
« Le récepteur reçoit une copie, il peut l'ignorer en silence. » Non. La copie signale que son ACK s'est sans doute perdu. S'il se tait, l'émetteur reste bloqué sur ce message.
:::

## À retenir

- L'émetteur envoie, attend l'ACK, et retransmet **avec le même numéro** en cas de timeout.
- Le numéro sert à reconnaître une copie. La copie est jetée, mais **toujours acquittée**.
- Le délai doit dépasser le RTT, avec une marge.
- Le protocole est fiable, mais lent : un seul message par aller-retour.

## Questions types

? Pourquoi un numéro sur un seul bit suffit-il dans ce protocole ?
! Un seul message est en attente à la fois. Le récepteur doit donc seulement distinguer le message courant du précédent, ce que deux valeurs permettent. Il faut aussi que le lien garde l'ordre des messages, pour qu'une vieille copie n'arrive pas beaucoup plus tard.

? Le récepteur a livré le message 0 et attend le message 1. Il reçoit de nouveau le message 0. Que fait-il, et pourquoi ?
! Il jette le message, car l'application l'a déjà reçu. Puis il renvoie ACK 0, car son ACK précédent s'est sans doute perdu. Sans cette réponse, l'émetteur continuerait à retransmettre le 0 et n'enverrait jamais le 1.

? L'envoi d'un message prend 2 ms et le RTT est de 38 ms. Quelle part du temps le lien est-il utilisé ?
! Un cycle dure 2 + 38 = 40 ms, dont 2 ms d'envoi. L'utilisation est de 2 / 40, soit 5 %. Pour faire mieux sans changer de lien, il faut envoyer d'autres messages pendant l'attente.

? Pourquoi TCP ne mesure-t-il pas le RTT sur un segment retransmis ?
! Parce qu'il ne sait pas si l'ACK répond à l'original ou à la copie. La mesure pourrait être beaucoup trop longue ou beaucoup trop courte. L'horodatage lève cette ambiguïté, car l'ACK renvoie la date du message qui l'a provoqué.
