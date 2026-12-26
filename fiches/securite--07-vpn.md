# Les VPN

**Un paquet entier voyage dans un autre paquet, chiffré, jusqu'à un serveur qui le remet sur le réseau interne.**

:::situation
Inès travaille chez elle. Elle doit ouvrir un fichier sur le serveur 10.0.0.20 de son entreprise. Cette adresse est **privée** : aucun routeur d'Internet ne sait où elle se trouve. Et le fichier est confidentiel. Il faut donc résoudre deux problèmes : faire arriver le paquet, et le rendre illisible en route.
:::

## Les mots à connaître

- **VPN** : une liaison privée construite à travers un réseau public, comme Internet.
- **Chiffrement** : la transformation d'un message, qui le rend illisible pour qui n'a pas la clé.
- **Tunnel** : le trajet où un paquet voyage à l'intérieur d'un autre.
- **Interface** : le point par lequel un ordinateur envoie ses paquets, comme une carte Wi-Fi. Elle peut aussi être un simple logiciel.
- **Clé symétrique** : un secret commun, qui sert à chiffrer et à déchiffrer.
- **Clé publique** : une clé que tout le monde peut connaître. Elle va avec une clé privée, gardée secrète.

## Un paquet dans un paquet

```champs
titre: Le même paquet, chez Inès puis sur Internet
Paquet d'origine : vers / 10.0.0.20! {2} | demande du fichier {3} :: Inès écrit au serveur interne. Ce paquet ne peut pas voyager tel quel sur Internet.
Chiffré par le client VPN : contenu illisible~ {5} :: Le paquet **entier** est chiffré, y compris son adresse de destination.
Paquet extérieur : vers / 203.0.113.10! {2} | contenu illisible~ {5} :: Un nouvel en-tête est placé devant. Il vise l'adresse publique du serveur VPN, que tous les routeurs savent atteindre.
```

:::analogie
Tu glisses une lettre fermée, adressée à « bureau 20 », dans une grande enveloppe adressée à l'entreprise. La poste ne lit que la grande enveloppe. À l'arrivée, l'accueil l'ouvre et porte la lettre au bureau 20. L'analogie a une limite : une enveloppe se déchire facilement, alors que le chiffrement ne s'ouvre qu'avec la clé.
:::

La destination d'origine n'est pas remplacée, elle est **transportée**. Sinon, le serveur VPN ne saurait pas à qui remettre le paquet.

## Le trajet complet

```echange
titre: Inès ouvre un fichier interne
acteurs: Inès | Client / VPN | Serveur / VPN | 10.0.0.20
Inès > Client VPN : paquet :: À la connexion, le VPN a donné à Inès une adresse interne, par exemple 10.0.0.99. Ce paquet la porte comme adresse source. Le système envoie le paquet vers une interface logicielle. De l'autre côté se trouve non pas un câble, mais le client VPN.
Client VPN = chiffre et emballe :: Il place le tout dans un nouveau paquet, adressé au serveur VPN.
Client VPN > Serveur VPN : par Internet :: Les routeurs transportent ce paquet comme n'importe quel autre. Aucun chemin n'est réservé.
Serveur VPN = vérifie, déchiffre :: Il contrôle que le paquet vient bien d'Inès, puis retrouve le paquet d'origine.
Serveur VPN > 10.0.0.20 : paquet :: Il remet le paquet d'origine sur le réseau interne. Le serveur de fichiers répond à 10.0.0.99, l'adresse interne d'Inès. La réponse repasse donc par le serveur VPN, puis par le tunnel.
```

L'interface logicielle existe en deux versions.

| Interface | Transporte | Niveau |
| --- | --- | --- |
| TUN | Des paquets IP | Réseau |
| TAP | Des trames Ethernet | Liaison |

Aucune des deux ne chiffre : c'est le programme VPN qui s'en charge. TUN suffit dans la plupart des cas. TAP sert quand il faut prolonger le réseau local lui-même, avec ses broadcasts (diffusions).

## Deux sortes de clés

La cryptographie à clé publique permet de vérifier une identité et de convenir d'un secret, même devant des espions. Mais elle est **lente**. On l'utilise donc seulement au début.

```echange
titre: Du premier contact aux données
acteurs: Client | Serveur / VPN
Client > Serveur VPN : début de l'échange de clés :: Chaque machine tire un nombre secret, qu'elle garde. Elle en déduit une valeur publique et l'envoie.
Serveur VPN > Client : sa valeur publique :: Chacune combine son nombre secret avec la valeur reçue, et les deux trouvent **le même résultat** : c'est le secret commun. L'espion voit les deux valeurs publiques, mais il lui manque un nombre secret. Tu peux admettre cette propriété mathématique.
Client > Serveur VPN : preuve d'identité :: Par exemple une signature des valeurs échangées : un code que seule la clé privée peut produire, et que tout le monde peut vérifier avec la clé publique. Sans cette étape, on pourrait parler en secret… à un inconnu.
Serveur VPN > Client : preuve d'identité :: Le client vérifie lui aussi le serveur.
Client > Serveur VPN : données chiffrées :: On passe aux clés **symétriques**, bien plus rapides.
Serveur VPN = renouvelle les clés :: Le client fait de même, à intervalles réguliers. Une clé découverte ne révèle alors qu'une petite partie du trafic.
```

L'ordre exact des messages dépend du protocole, mais l'idée est toujours la même. Avec IPsec, cet échange est confié à un protocole à part, IKE, dont IKEv2 est la version actuelle.

## La table de routage, et son piège

La table de routage dit par quelle interface envoyer chaque paquet. Quand plusieurs lignes conviennent, la plus précise gagne, c'est-à-dire celle dont le préfixe compte le plus de bits. Cette règle s'appelle le **longest prefix match** (plus long préfixe).

:::exemple
Le VPN d'Inès capte tout le trafic. Sa table contient :

| Destination | Sortie |
| --- | --- |
| 0.0.0.0/0 (tout) | Tunnel |
| 203.0.113.10/32 | Wi-Fi, via la box |

1. Elle écrit à 10.0.0.20. Seule la ligne /0 convient. Le paquet entre dans le **tunnel**.
2. Le client VPN l'emballe. Le nouveau paquet vise 203.0.113.10.
3. Les deux lignes conviennent. La ligne /32 est plus précise que /0. Le paquet sort par le **Wi-Fi**.

Une route /32 ne désigne qu'une seule adresse : ici, le serveur VPN.
:::

```reseau
titre: Avec et sans la route particulière
hauteur: 100
* a boite 0 0.3 Paquet
* t boite! 1 0.3 Tunnel
* w boite 2 0.3 Wi-Fi
* s serveur 2 1.3 Serveur VPN
a > t
t > w
w > s
étape a > t : route /0 :: Le paquet d'Inès entre dans le tunnel, où il est chiffré et emballé.
étape t > w > s : route /32 :: Le paquet emballé vise le serveur VPN. La route /32 le fait sortir par le Wi-Fi.
étape ! t : sans /32, une boucle :: Sans la route /32, le paquet emballé suivrait la route /0 et reviendrait dans le tunnel. Il serait emballé encore, sans jamais sortir.
```

La même règle peut servir à un attaquant. Si un faux serveur DHCP ajoute une route plus précise que /0, le paquet suit cette route et évite le tunnel. Un bon client VPN bloque donc ce qui ne passe pas par lui.

## Quelle solution choisir ?

| Solution | À savoir |
| --- | --- |
| IPsec avec IKEv2 | Standard de l'IETF, présent dans beaucoup de systèmes |
| OpenVPN | Logiciel libre, s'appuie sur TLS |
| WireGuard | Récent, peu d'options, code court |
| **PPTP** | **À ne plus utiliser** : son authentification est cassée |

Un code court et peu d'options sont des atouts : il y a moins d'erreurs possibles, et la relecture est plus simple. PPTP, lui, fonctionne encore, mais un attaquant peut retrouver les secrets et entrer sur le réseau.

## Ce qu'un VPN ne fait pas

```duel
titre: Les limites de la protection
# Protégé
- Le trajet entre l'ordinateur et le serveur VPN
- Même sur un Wi-Fi hostile
# Pas protégé
- Un ordinateur déjà compromis
- Le trajet après le serveur VPN
```

:::piege
« J'ai un VPN, donc je suis en sécurité et anonyme. » Le VPN protège le **trajet**, pas la machine. Si l'ordinateur d'Inès est compromis, c'est-à-dire contrôlé par un attaquant, celui-ci entre par le tunnel. De plus, le fournisseur du VPN voit ce qui en sort : la confiance est déplacée, pas supprimée. HTTPS reste donc utile.
:::

L'entreprise doit donc surveiller ces machines et limiter ce qu'elles peuvent atteindre. Inès a besoin du serveur de fichiers, pas de tout le réseau.

## À retenir

- Le paquet d'origine est chiffré en entier, puis placé dans un paquet adressé au serveur VPN.
- TUN transporte des paquets IP, TAP des trames Ethernet.
- La clé publique sert au début, la clé symétrique chiffre les données.
- Une route /32 vers le serveur VPN évite que le tunnel se renvoie ses propres paquets.
- Un VPN protège le trajet, pas l'ordinateur. PPTP est à abandonner.

## Questions types

? Inès envoie un paquet à 10.0.0.20 depuis chez elle. Comment peut-il traverser Internet, qui ne connaît pas cette adresse ?
! Le client VPN chiffre le paquet entier et le place dans un autre, adressé à l'adresse publique du serveur VPN. Les routeurs ne regardent que cette adresse extérieure. À l'arrivée, le serveur déchiffre, retrouve le paquet d'origine et le remet sur le réseau interne.

? Un VPN capte tout le trafic, mais la route particulière vers le serveur VPN a été oubliée. Que se passe-t-il ?
! Le paquet emballé vise le serveur VPN. Sans route /32, il suit la route générale, qui mène au tunnel. Il est donc renvoyé dans le tunnel au lieu de sortir par le Wi-Fi. Rien n'atteint plus le serveur, et la connexion tombe.

? Pourquoi un VPN ne chiffre-t-il pas toutes les données avec une clé publique ?
! Ce serait beaucoup trop lent. La cryptographie à clé publique sert au début, pour vérifier les identités et convenir d'un secret. Les données sont ensuite chiffrées avec des clés symétriques, bien plus rapides. Ces clés sont renouvelées pour limiter les dégâts si l'une d'elles est découverte.

? Un ordinateur relié par VPN est infecté. Pourquoi le chiffrement ne protège-t-il pas le réseau interne ?
! Le chiffrement protège les paquets pendant le trajet, contre quelqu'un de l'extérieur. Ici, l'attaquant est déjà dans l'ordinateur, à l'entrée du tunnel. Ses paquets sont chiffrés et acceptés comme ceux de la personne. Il faut donc surveiller ces machines et limiter ce qu'elles peuvent atteindre.
