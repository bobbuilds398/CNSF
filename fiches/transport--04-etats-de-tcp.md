# Ouvrir et fermer une connexion TCP

**Trois segments pour ouvrir. Un FIN dans chaque sens pour fermer.**

:::situation
Sur un serveur, le site ne répond plus. L'administratrice liste les connexions TCP : 6 000 sont dans l'état TIME-WAIT, et 900 dans l'état CLOSE-WAIT, un nombre qui augmente chaque heure. L'un des deux est normal, l'autre révèle un défaut du programme. Lequel ?
:::

## Les mots à connaître

- **État** : l'étape où en est la connexion, vue d'un côté. Chaque machine note son nom en mémoire. Par exemple, ESTABLISHED veut dire que la connexion est ouverte.
- **Segment** : l'unité envoyée par TCP. Son en-tête porte des **flags** (drapeaux), des bits qui disent à quoi il sert.
- **SYN** : le flag qui ouvre, en annonçant un numéro de départ.
- **ACK** : le flag qui confirme. Le numéro joint est celui du **prochain** octet attendu.
- **FIN** : « je n'ai plus rien à envoyer ».
- **RST** : « cette connexion n'existe pas ici, efface tout ».

## L'ouverture en trois segments

Chaque côté choisit un numéro de départ et doit être sûr que l'autre l'a reçu. Cet échange s'appelle le **three-way handshake** (ouverture en trois temps). Le numéro de départ change à chaque connexion, pour qu'un vieux segment ne soit pas pris pour un nouveau. Il est aussi difficile à deviner, pour gêner un attaquant. Les valeurs 1000 et 5000 sont simplifiées pour l'exemple.

Un serveur prêt attend dans l'état LISTEN.

```echange
titre: Le client ouvre une connexion
acteurs: Client | Serveur
Client > Serveur : SYN, n° 1000 :: Le client annonce son numéro de départ et passe dans l'état SYN-SENT.
Serveur > Client : SYN n° 5000, ACK 1001 :: Le serveur fait deux choses en un segment : il annonce son propre numéro et confirme celui du client. Il passe dans l'état SYN-RECEIVED.
Client = connexion établie :: Le client sait que ses segments passent dans les deux sens. Il est dans l'état ESTABLISHED.
Client > Serveur : ACK 5001 :: Le client confirme le numéro du serveur. À la réception, le serveur passe lui aussi dans l'état ESTABLISHED.
```

**Pourquoi 1001 et non 1000 ?** Le SYN compte pour un numéro, comme s'il était un octet. L'autre côté peut ainsi le confirmer. ACK 1001 veut dire : « j'ai reçu 1000, j'attends 1001 ».

Une fois la connexion ouverte, les deux côtés sont égaux. Ils peuvent même envoyer leur SYN en même temps : TCP a prévu cette ouverture simultanée.

## La fermeture, un sens après l'autre

FIN ne coupe pas la conversation. Il ferme **un seul sens**. L'autre côté peut encore envoyer : la connexion est à moitié fermée.

Suite de l'exemple : le client a envoyé 500 octets, numérotés de 1001 à 1500.

```echange
titre: Le client a fini, le serveur a encore 2000 octets à envoyer
acteurs: Client | Serveur
Client > Serveur : FIN, n° 1501 :: Le client n'a plus rien à envoyer. Il passe dans l'état FIN-WAIT-1.
Serveur > Client : ACK 1502 :: Le FIN compte aussi pour un numéro. Le serveur est en CLOSE-WAIT : il attend que **son programme** ferme à son tour. À la réception, le client passe en FIN-WAIT-2.
Serveur > Client : octets 5001 à 7000 :: Le serveur continue d'envoyer. Le client écoute toujours.
Client > Serveur : ACK 7001 :: Le client confirme ces 2000 octets.
Serveur > Client : FIN, n° 7001 :: Le programme du serveur a fermé. Le serveur passe dans l'état LAST-ACK.
Client > Serveur : ACK 7002 :: Le client confirme et passe en TIME-WAIT. À la réception, le serveur efface tout.
Client = attend 2 × MSL :: Le client garde encore la connexion en mémoire pendant une durée fixée, puis l'efface. Cette durée, 2 × MSL, est expliquée plus bas.
```

Voici les mêmes états vus comme deux chemins. À gauche, le côté qui ferme en premier. À droite, l'autre.

```reseau
titre: Les états de la fermeture
hauteur: 62
* e etat 1 0 ESTABLISHED
* f1 etat 0 1 FIN- / WAIT-1
* f2 etat 0 2 FIN- / WAIT-2
* tw boite! 0 3 TIME- / WAIT
* cw boite! 2 1 CLOSE- / WAIT
* la etat 2 2 LAST- / ACK
* c etat 1 3.6 CLOSED
e > f1
f1 > f2
f2 > tw
tw > c
e > cw
cw > la
la > c
étape e > f1 :: Le programme local ferme. TCP envoie un FIN et passe en **FIN-WAIT-1**.
étape f1 > f2 :: L'ACK de ce FIN arrive : **FIN-WAIT-2**.
étape f2 > tw :: Le FIN de l'autre côté arrive. On y répond par un ACK : **TIME-WAIT**.
étape tw > c :: L'attente de 2 × MSL est finie : **CLOSED**.
étape e > cw :: De l'autre côté, un FIN arrive. TCP y répond par un ACK : **CLOSE-WAIT**.
étape cw > la :: Le programme ferme enfin. TCP envoie son propre FIN : **LAST-ACK**.
étape la > c :: Le dernier ACK arrive : **CLOSED**.
```

Ce schéma montre le chemin le plus courant. Si l'ACK et le FIN de l'autre côté arrivent dans un même segment, on passe directement de FIN-WAIT-1 à TIME-WAIT. Et si les deux côtés ferment en même temps, chacun part de FIN-WAIT-1, passe par l'état CLOSING **à la place** de FIN-WAIT-2, puis arrive dans TIME-WAIT. Dans CLOSING, il a déjà reçu le FIN de l'autre et attend encore l'ACK du sien.

## Pourquoi attendre dans TIME-WAIT

La MSL est la durée de vie maximale d'un segment dans le réseau. Attendre 2 × MSL sert à deux choses :

1. **Pouvoir répondre encore.** Si le dernier ACK se perd, l'autre côté retransmet son FIN. Il faut quelqu'un pour lui répondre.
2. **Laisser mourir les vieux segments.** Un segment en retard pourrait sinon être pris pour celui d'une nouvelle connexion avec les mêmes adresses et les mêmes ports.

:::exemple
La norme fixe la MSL à 2 minutes, donc l'attente à 2 × 2 = **4 minutes**. Des systèmes choisissent moins : Linux attend 60 secondes en tout.

Le serveur de l'administratrice ferme lui-même 100 connexions par seconde. Chacune reste 60 s en TIME-WAIT. On en voit donc 100 × 60 = **6 000** en permanence. Ce nombre est stable et normal.
:::

## Lire un état bloqué

```duel
titre: Deux attentes très différentes
# TIME-WAIT
- Ce côté a fermé en premier
- Se termine tout seul
- Normal
# CLOSE-WAIT
- L'autre côté a fermé en premier
- Attend le programme local
- S'il s'accumule : défaut du programme
```

Les 900 connexions en CLOSE-WAIT sont donc le vrai problème. Le programme oublie de les fermer, et aucun délai ne le fera à sa place. Les délais de TCP servent quand l'autre machine ne répond plus. Ici, elle a répondu : TCP attend seulement un ordre du programme local.

:::piege
« FIN veut dire que je n'écoute plus. » Non : FIN dit seulement « je n'envoie plus ». C'est RST qui interrompt les deux sens d'un coup. On le reçoit surtout quand aucun programme n'écoute sur le port demandé, ou quand l'autre machine a redémarré et ne connaît plus la connexion.
:::

## À retenir

- Ouverture : SYN, puis SYN+ACK, puis ACK. Le serveur réunit deux messages en un.
- SYN et FIN comptent chacun pour **un numéro**.
- Chaque sens se ferme séparément, avec son propre FIN.
- TIME-WAIT est normal. CLOSE-WAIT qui s'accumule accuse le programme local.

## Questions types

? Le client envoie un SYN avec le numéro 1000. Que contient la réponse du serveur, et pourquoi ?
! Elle contient un SYN avec le numéro de départ choisi par le serveur, et un ACK de valeur 1001. Le SYN du client compte pour un numéro : 1001 signifie « j'ai reçu 1000, j'attends 1001 ». Réunir les deux dans un seul segment évite un quatrième envoi.

? Quelle différence y a-t-il entre FIN et RST ?
! FIN ferme proprement un seul sens, après les dernières données. L'autre côté peut continuer à envoyer. RST interrompt immédiatement les deux sens, et chaque côté efface la connexion. Il signale une situation anormale, comme une connexion inconnue après un redémarrage.

? Le dernier ACK d'une fermeture se perd. Que se passe-t-il ?
! Le côté en LAST-ACK ne reçoit pas de confirmation et retransmet son FIN. L'autre côté est encore en TIME-WAIT, il peut donc renvoyer l'ACK. Sans cette attente, il aurait tout oublié et répondrait par un RST.

? De plus en plus de connexions d'un serveur restent en CLOSE-WAIT. Où chercher la cause ?
! Dans le programme du serveur. CLOSE-WAIT signifie que le FIN du client est bien arrivé et que TCP attend l'ordre de fermer. Le réseau et les clients ont fait leur travail : c'est le programme qui oublie de fermer ses connexions.
