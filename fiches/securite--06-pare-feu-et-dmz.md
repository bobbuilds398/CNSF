# Pare-feu et DMZ

**Ce qui est joignable depuis Internet est placé à part, entre deux barrières. Si ce serveur tombe, le reste du réseau tient encore.**

:::situation
Une boutique vend des lampes en ligne. Son serveur web doit être ouvert au monde entier. Sa base de 20 000 clients, elle, ne doit l'être à personne. Si les deux machines sont côte à côte, celui qui pirate le site atteint aussitôt la base. Où placer chaque machine, et qui a le droit de parler à qui ?
:::

## Les mots à connaître

- **Pare-feu** (*firewall*) : un équipement, souvent un routeur, qui applique des règles choisies par l'administrateur. Il peut jeter un paquet correct, simplement parce qu'elles l'interdisent. L'ensemble de ces règles s'appelle la **politique** de sécurité.
- **DMZ** : une zone intermédiaire, ni tout à fait dehors, ni tout à fait dedans.
- **Compromis** : se dit d'une machine dont un attaquant a pris le contrôle.
- **Proxy** : un serveur qui fait les demandes à la place des autres machines.

## Deux sortes de pare-feu

Un simple filtre juge chaque paquet **séparément**, d'après ses adresses et ses ports. Un pare-feu **stateful** (à états) **se souvient** des connexions. Il reconnaît donc une réponse attendue.

```echange
titre: Un pare-feu stateful suit les connexions
acteurs: Poste interne | Pare-feu | Internet
Poste interne > Pare-feu : SYN :: Un poste ouvre une connexion vers le site 203.0.113.9. La politique l'autorise.
Pare-feu = note la connexion :: Il retient les deux adresses et les deux ports dans sa table de connexions.
Pare-feu > Internet : SYN transmis :: Le paquet continue sa route.
Internet > Pare-feu : SYN et ACK :: Une réponse arrive de 203.0.113.9.
Pare-feu > Poste interne : attendu, transmis :: Elle correspond à une connexion notée. Elle passe, sans règle spéciale.
Internet !> Pare-feu : ACK d'un inconnu :: Un inconnu, 198.51.100.7, envoie un paquet qui ressemble à une réponse.
Pare-feu = aucune trace, jeté :: Personne n'a rien demandé à cette adresse. Le paquet est refusé.
```

```duel
titre: Ce que voit chaque pare-feu
# Simple filtre
- Un paquet à la fois
- Il juge les adresses et les ports
- Une fausse réponse bien écrite peut passer
# Pare-feu stateful
- La connexion entière
- Il admet les réponses attendues
- Il admet aussi les nouvelles connexions autorisées
```

## La DMZ : une pièce entre deux portes

```reseau
titre: Le réseau de la boutique
hauteur: 100
* i nuage 0 0.4 Internet
* f parefeu 1 0.4 Pare-feu 1
* w serveur 2 0.4 Site web
* g parefeu 2 1.6 Pare-feu 2
* b serveur 1 1.6 Base
zone 1.65 -0.2 2.35 0.9 DMZ
i - f
f - w
w - g
g - b
étape i > f > w :: Un client visite le site. Le premier pare-feu ne laisse passer que ce service.
étape f > w :: Le serveur web est seul dans sa zone. Il est surveillé, car c'est lui qui prend les coups.
étape ! i > f :: Une demande directe vers l'intérieur est refusée dès la première barrière.
étape ! w > g :: Même si le site est compromis, il ne peut pas ouvrir de connexion vers l'intérieur. La seconde barrière tient.
étape b > g > w :: Le réseau interne peut contacter la DMZ, seulement pour ce qui est nécessaire.
```

On peut utiliser deux pare-feu, ou un seul équipement avec trois connexions : Internet, DMZ et interne. Les règles restent les mêmes.

| Sens de l'ouverture | Règle |
| --- | --- |
| Internet vers DMZ | Seulement les services publiés |
| Internet vers interne | **Interdit** |
| DMZ vers interne | **Interdit**, sauf exception justifiée |
| Interne vers DMZ | Seulement ce qui est nécessaire |
| Interne vers Internet | De préférence par un proxy de la DMZ |

Ces règles parlent de qui **ouvre** la connexion. Une fois qu'elle est ouverte dans le sens permis, les réponses reviennent normalement, grâce au suivi des connexions.

:::analogie
Pense au guichet d'une banque. Le public entre dans le hall, mais le coffre est derrière une autre porte. C'est un employé qui sort du coffre pour apporter quelque chose au hall. Le hall, lui, n'a pas la clé du coffre.
:::

## La boutique : pousser, puis venir chercher

Le site a besoin du catalogue, et l'intérieur a besoin des commandes. Comment faire, si la DMZ ne peut rien ouvrir vers l'intérieur ? C'est la machine interne qui fait toujours le premier pas.

```echange
titre: Les commandes entrent sans ouvrir de porte
acteurs: Machine / interne | Site (DMZ) | Client
Machine interne > Site (DMZ) : catalogue :: L'intérieur **pousse** les pages et les prix. La connexion part du bon côté.
Client > Site (DMZ) : commande :: Le client achète une lampe. Il ne parle qu'au site.
Site (DMZ) = chiffre et enregistre :: Le site utilise une **clé publique**, que tout le monde peut connaître. Elle permet de chiffrer, mais pas de relire.
Machine interne > Site (DMZ) : des commandes ? :: À intervalles réguliers, l'intérieur vient voir.
Site (DMZ) > Machine interne : les voici :: Les commandes partent chiffrées. C'est une réponse à une demande interne, donc le pare-feu l'admet. La clé privée, qui permet de lire, n'existe qu'à l'intérieur.
Machine interne > Site (DMZ) : efface-les :: Les commandes ne restent pas sur la machine exposée.
```

:::exemple
La boutique reçoit 576 commandes par jour, réparties régulièrement. La machine interne passe toutes les 5 minutes.

- Une journée compte 24 × 60 = 1440 minutes, donc 1440 ÷ 5 = **288** passages.
- Entre deux passages, il arrive 576 ÷ 288 = **2** commandes. Le site n'en garde donc pas plus de 2 à la fois.
- Sans effacement, il en aurait 576 × 365 = **210 240** au bout d'un an.

Un pirate trouverait donc au plus 2 commandes stockées, et chiffrées, au lieu de 210 240. Il pourrait encore voir les **nouvelles** commandes arriver, tant que personne ne l'a détecté. D'où l'importance de surveiller.
:::

## Surveiller ce qui sort

Un serveur web **répond** à des demandes. Il a peu de raisons d'ouvrir lui-même des connexions. S'il commence à contacter des machines inconnues, il est peut-être compromis. On filtre donc aussi le trafic sortant de la DMZ, et on déclenche une alerte s'il est inhabituel. De même, l'administration du serveur, par exemple avec SSH, un accès chiffré à la ligne de commande, ne doit pas être ouverte à tout Internet.

Des organismes publics donnent des conseils détaillés : le NIST aux États-Unis, et l'ANSSI en France, qui a publié des recommandations pour relier un SI à Internet.

:::piege
« J'ai activé la DMZ de ma box, je suis protégé. » C'est souvent l'inverse. Sur une box, ce mot désigne en général une simple redirection : tout ce qui arrive d'Internet est envoyé vers **une** machine, qui reste sur ton réseau local. Il n'y a pas de seconde barrière.
:::

Autre confusion : un NAT n'est pas un pare-feu. Il traduit des adresses pour partager une connexion. Il gêne les entrées non demandées, mais c'est un effet secondaire, et non une politique que tu as choisie.

## À retenir

- La DMZ accueille ce qui doit être joignable depuis Internet, **pas** les données sensibles.
- Un pare-feu stateful suit les connexions et reconnaît les réponses attendues.
- La règle centrale : la DMZ n'ouvre pas de connexion vers l'intérieur.
- L'intérieur pousse le contenu et vient chercher les données.
- La « DMZ » d'une box et un NAT ne remplacent pas un pare-feu.

## Questions types

? Une boutique en ligne a un site public et une base de clients. Où placer chaque machine, et pourquoi ?
! Le site va dans la DMZ, car il doit être joignable depuis Internet et risque donc d'être attaqué. La base reste dans le réseau interne, derrière la seconde barrière. La DMZ ne garde que ce qui est indispensable, le moins longtemps possible. Ainsi, pirater le site ne donne pas accès à la base.

? Le site doit transmettre ses commandes au réseau interne. Pourquoi ne pas lui permettre d'écrire directement dans la base ?
! Si le site est compromis, l'attaquant utilise le même accès et atteint la base. Il vaut mieux qu'une machine interne vienne chercher les commandes à intervalles réguliers. Aucune connexion ne part alors de la DMZ vers l'intérieur.

? Un paquet arrive d'Internet et ressemble à une réponse. Comment un pare-feu stateful décide-t-il, et que ferait un simple filtre ?
! Le pare-feu stateful cherche dans sa table une connexion ouverte avec ces adresses et ces ports. S'il n'en trouve pas, et si aucune règle n'autorise ce paquet, il le jette. Un simple filtre ne connaît pas le passé : il juge seulement les adresses et les ports, et peut donc laisser passer une fausse réponse.

? Pourquoi surveiller aussi le trafic qui sort de la DMZ ?
! Un serveur web répond normalement à des demandes. S'il ouvre lui-même des connexions inhabituelles, un attaquant le contrôle peut-être et cherche à envoyer des données ailleurs. Filtrer et surveiller les sorties permet de le remarquer et de limiter les dégâts.
