<!-- avancé -->
# Token Ring (IEEE 802.5)

**Dans un réseau Token Ring (anneau à jeton), un jeton circule de station en station. Seule celle qui le détient peut émettre : il n'y a donc jamais de collision, et l'attente est bornée.**

:::situation
Une usine relie 50 machines. Chacune doit envoyer ses mesures régulièrement, et aucune ne doit attendre plus d'une demi-seconde. Avec Ethernet partagé, l'attente dépend du hasard : une station malchanceuse peut enchaîner les collisions. Peut-on garantir à chacune que son tour viendra, et à quel moment au plus tard ?
:::

Token Ring a surtout servi dans les années 1980 et 1990. Ethernet, avec ses switches (commutateurs), l'a remplacé. On l'étudie encore, car il montre comment garantir un temps d'attente maximal.

## Les mots à connaître

- **Jeton** : une petite trame spéciale qui donne le droit d'émettre. Il n'y en a qu'un.
- **Anneau** : chaque station reçoit de sa voisine d'un côté et transmet à celle de l'autre côté, toujours dans le même sens.
- **Moniteur actif** : la station chargée de surveiller le bon fonctionnement de l'anneau.

## Le voyage d'une trame

Quatre stations se nomment Ali, Béa, Léo et Dan. Ali veut écrire à Léo.

```reseau
titre: Ali envoie une trame à Léo
hauteur: 74
* a rond 1 0 Ali
* b rond 2 1 Béa
* c rond 1 2 Léo
* d rond 0 1 Dan
a > b
b > c
c > d
d > a
étape d > a :: Le jeton libre tourne sur l'anneau. Dan n'a rien à envoyer et le passe aussitôt à Ali.
étape a :: Ali **capture** le jeton et le transforme en trame, avec ses données et l'adresse de Léo.
étape a > b :: Béa reçoit la trame. Elle ne lui est pas destinée, donc Béa la **répète** simplement vers Léo.
étape b > c :: Léo reconnaît son adresse et **copie** la trame. Deux bits, à la fin, le signalent. Puis Léo la répète aussi.
étape c > d > a :: La trame poursuit son tour et revient à Ali.
étape a :: Ali lit les deux bits : Léo a bien copié la trame. Ali la **retire** de l'anneau.
étape a > b :: Ali libère un nouveau jeton. C'est au tour de Béa, si Béa a quelque chose à dire.
```

C'est le fonctionnement de base. Sur les anneaux rapides, à 16 Mbit/s, une station peut libérer le jeton dès la fin de son émission, sans attendre le retour de sa trame.

:::analogie
Dans une réunion, un bâton de parole passe de main en main. On parle quand on le tient, et on le passe aussitôt si l'on n'a rien à dire. L'image s'arrête là : dans l'anneau, ce que l'on dit fait lui aussi tout le tour avant de revenir à celui qui a parlé.
:::

## Mieux que TDMA quand certains se taisent

Le jeton est un TDMA qui **saute les stations muettes**.

```temps
titre: Ali et Léo ont deux trames, Béa et Dan n'ont rien
axe: 0..8 slots
TDMA : 0-1 Ali! | 1-2 vide_ | 2-3 Léo! | 3-4 vide_ | 4-5 Ali! | 5-6 vide_ | 6-7 Léo! | 7-8 vide_ :: Chaque station garde son slot (tranche de temps). Ceux de Béa et de Dan restent vides : la quatrième trame ne se termine qu'après 7 slots.
Jeton : 0-1 Ali! | 1.2-2.2 Léo! | 2.4-3.4 Ali! | 3.6-4.6 Léo! :: Béa et Dan passent le jeton aussitôt. Il ne reste entre les trames que le temps de le transmettre : tout est fini en moins de 5 slots.
```

:::exemple
Dans l'usine, supposons que chaque station garde la parole 10 ms au plus.

- Au pire, les 49 autres machines parlent toutes avant la nôtre : 49 × 10 = **490 ms**, plus le temps de passage du jeton, supposé ici inférieur à 10 ms. La demi-seconde est respectée.
- Si personne d'autre ne parle, l'attente se réduit au temps que met le jeton pour arriver.

Cette limite est **garantie** tant que l'anneau fonctionne et que toutes les machines ont la même priorité. Ethernet partagé ne peut pas la promettre, car son attente est tirée au hasard.
:::

## L'octet de contrôle d'accès

Un octet du jeton et de la trame suffit pour gérer l'anneau.

```champs
titre: Les 8 bits du contrôle d'accès
Priorité : P! | P! | P! | T | M | R | R | R :: Trois bits **P** donnent le niveau du jeton, de 0 à 7. Une station moins prioritaire que ce niveau ne peut pas le prendre.
Jeton ou trame : P | P | P | T! | M | R | R | R :: Le bit **T** dit si ce qui passe est un jeton libre ou une trame.
Surveillance : P | P | P | T | M! | R | R | R :: Le bit **M** appartient au moniteur actif. Il sert à repérer une trame qui tourne sans fin.
Réservation : P | P | P | T | M | R! | R! | R! :: Dans les trois bits **R**, une station demande que le prochain jeton soit émis à son niveau.
```

La réservation fonctionne ainsi. Une station pressée, de niveau 5, voit passer la trame d'une autre. Elle inscrit 5 dans les bits R. Quand l'émetteur récupère sa trame, il libère un jeton de priorité 5. Seules les stations de niveau **5 ou plus** peuvent le prendre.

## Comment l'émetteur sait que tout va bien

À la fin de la trame, l'état de trame contient deux bits : **A** (adresse reconnue) et **C** (trame copiée). L'émetteur les met à 0, et le destinataire les change au passage. C'est un acquittement rudimentaire, sans message supplémentaire.

| Bit A | Bit C | Ce que l'émetteur comprend |
| --- | --- | --- |
| 0 | 0 | Personne n'a reconnu l'adresse |
| 1 | 0 | La station est là, mais n'a pas copié la trame |
| 1 | 1 | La trame a été copiée |

## Quand quelque chose tourne mal

Si l'émetteur tombe en panne avant de retirer sa trame, elle tourne sans fin et le jeton ne revient jamais. Le moniteur actif s'en charge.

```champs
titre: Le moniteur repère une trame orpheline
Trame émise : M = 0 {1.2} | trame {3} :: L'émetteur laisse toujours le bit M à 0.
1er passage au moniteur : M = 1! {1.2} | trame {3} :: Le moniteur met M à 1. Normalement, la trame est ensuite retirée par son émetteur, et il ne la revoit jamais.
2e passage au moniteur : M = 1 x {1.2} | trame {3} :: Il revoit la trame avec M à 1 : elle a donc fait un tour de trop. Personne ne l'a retirée, il la **supprime** et l'anneau peut repartir.
```

La perte du jeton ou une rupture de l'anneau bloquent aussi tout le monde. Si aucun jeton ne passe pendant un certain temps, le moniteur en crée un nouveau. Si le moniteur lui-même tombe en panne, les autres stations en désignent un autre.

Contre les ruptures, certains réseaux, comme FDDI, ont un **anneau double**. Les deux stations voisines de la coupure renvoient les trames par le second anneau, et la boucle est refermée.

:::piege
« Sans collision, Token Ring est toujours meilleur. » À faible charge, c'est l'inverse. Une station seule à parler doit attendre le passage du jeton, même si l'anneau est vide. Sur Ethernet partagé, elle émet aussitôt.
:::

## À retenir

- Seule la station qui tient le jeton émet : pas de collision, et une attente **bornée**.
- L'émetteur retire lui-même sa trame, puis libère un jeton.
- Les bits A et C servent d'acquittement, le bit M repère les trames orphelines.
- Très bon à forte charge, moins bon à faible charge, et fragile sans surveillance.

## Questions types

? Une trame fait le tour de l'anneau. À quoi sert son bit M ?
! Il sert à repérer une trame orpheline, que son émetteur n'a pas retirée. Le moniteur actif met M à 1 au premier passage. En temps normal, la trame est retirée avant de revenir devant lui. S'il la revoit avec M à 1, elle a donc fait un tour de trop : il la supprime, sinon elle occuperait l'anneau pour toujours.

? En Token Ring, le destinataire n'envoie pas de message de réponse. Comment l'émetteur sait-il que sa trame a été copiée ?
! La trame continue son tour après le destinataire et revient à l'émetteur. Au passage, le destinataire a modifié deux bits : le bit A signale qu'il a reconnu son adresse, et le bit C qu'il a copié la trame. L'émetteur les lit avant de retirer la trame. Si le bit A vaut 1 et le bit C vaut 0, le destinataire est présent mais n'a pas pu copier.

? Dans quel cas Token Ring est-il moins bon qu'Ethernet partagé, et dans quel cas est-il meilleur ?
! Il est moins bon à faible charge : une station seule doit attendre le jeton alors que personne ne parle, tandis qu'Ethernet émettrait aussitôt. Il est meilleur à forte charge : aucune collision ne gaspille le canal, et chaque station est sûre de recevoir le jeton après un temps limité.

? Pourquoi dit-on que le jeton est un TDMA qui saute les stations muettes ?
! Dans les deux cas, les stations parlent chacune à leur tour, sans collision. Mais TDMA réserve un slot fixe, perdu si la station n'a rien à dire. Avec le jeton, une station sans données le passe aussitôt à la suivante. Le temps qu'elle n'utilise pas profite donc aux autres.
