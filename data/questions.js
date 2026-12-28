// Fichier généré par tools/build.py. Ne pas éditer.
window.QUIZ_QUESTIONS = [
 {
  "id": "cou-01",
  "category": "couches",
  "theme": "Principe des couches",
  "question": "Un navigateur et un serveur web échangent des messages. Sur chacune des deux machines, une pile de couches est au travail. Dans ce modèle, qu'appelle-t-on un protocole ?",
  "explanation": "Pense à deux directeurs qui s'écrivent, chacun avec son secrétaire. Les règles communes aux deux directeurs, comme la langue et les formules, sont le protocole. La façon dont un directeur confie sa lettre à son secrétaire est le service. TCP dialogue avec TCP, IP avec IP. Mais aucun message ne passe directement de l'un à l'autre : il descend toute la pile d'un côté et la remonte de l'autre.",
  "source": "RFC 1122, section 1.1.3",
  "level": "base",
  "options": [
   "Les règles du dialogue entre deux couches de même niveau, situées sur deux machines",
   "Le logiciel qui réunit toutes les couches d'une même machine",
   "Les règles d'appel entre deux couches voisines, situées sur une même machine",
   "Le format physique du signal qui circule entre deux machines voisines"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : c'est l'interaction horizontale : par exemple, TCP sur ta machine dialogue avec TCP sur le serveur.",
   "Faux : il s'agit de la pile elle-même. Elle met en œuvre plusieurs protocoles, un ou plusieurs par couche.",
   "Faux : c'est l'interaction verticale, appelée interface de service. Par exemple, le navigateur demande à TCP d'envoyer des données.",
   "Faux : le signal ne concerne que la couche la plus basse. Un protocole existe à chaque niveau."
  ],
  "fiche": "couches--01-modele-en-couches"
 },
 {
  "id": "cou-02",
  "category": "couches",
  "theme": "Principe des couches",
  "question": "Un ordinateur portable passe d'un câble Ethernet au Wi-Fi. Pourquoi le navigateur n'a-t-il pas besoin d'être modifié ?",
  "explanation": "Le navigateur parle à TCP, TCP parle à IP, et IP parle à la couche liaison. Quand tu débranches le câble, seule cette dernière change. Elle fait autrement, mais rend toujours le même service. Tout ce qui est au-dessus peut donc rester identique. C'est comme changer de transporteur : si le colis arrive de la même façon, le contenu du colis n'a pas à changer. En pratique, l'adresse IP peut changer et des connexions être rouvertes, mais le programme reste le même.",
  "source": "RFC 1122, section 1.1.3",
  "level": "base",
  "options": [
   "Le navigateur contient un pilote pour chaque type de carte réseau",
   "Ethernet et le Wi-Fi utilisent la même méthode d'accès au canal",
   "La couche transport convertit les trames Ethernet en trames Wi-Fi",
   "Le service rendu par la couche liaison reste le même"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : le pilote de la carte réseau est dans le système. Une application ne sait pas quelle carte est utilisée.",
   "Faux : leurs règles pour partager le canal sont différentes. Mais le navigateur ne les voit pas, donc cela ne le gêne pas.",
   "Faux : la couche transport ne manipule pas de trames. Elle ignore aussi si le lien est un câble ou une onde.",
   "Juste : dans les deux cas, cette couche rend le même service à IP : porter un paquet jusqu'à la machine voisine."
  ],
  "fiche": "couches--01-modele-en-couches"
 },
 {
  "id": "cou-03",
  "category": "couches",
  "theme": "Modèle TCP/IP",
  "question": "Quel service la couche réseau d'Internet rend-elle à la couche transport ?",
  "explanation": "Exemple : tu envoies les paquets 1, 2 et 3. Le 2 est jeté par un routeur saturé, et le 3 arrive avant le 1. IP n'a commis aucune faute, car il n'avait rien promis. Si le programme a besoin de tout recevoir dans l'ordre, il utilise TCP, qui remarque le trou et fait renvoyer le 2. Si un petit manque est acceptable, comme dans un appel vocal, il utilise UDP.",
  "source": "RFC 1122, section 1.1.3",
  "level": "base",
  "options": [
   "Un envoi ordonné, avec retransmission des paquets perdus",
   "Un circuit réservé entre les deux machines pendant l'échange",
   "Une liaison directe entre deux machines reliées par le même câble",
   "Un envoi de proche en proche, sans garantie de livraison ni d'ordre"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : IP ne garde pas de copie et ne renvoie rien. C'est TCP, au-dessus, qui ajoute l'ordre et la retransmission.",
   "Faux : IP ne réserve rien. Chaque paquet est relayé séparément, comme une lettre dans une boîte.",
   "Faux : le service réseau relie des machines éloignées, à travers des routeurs. Le même câble concerne la couche liaison.",
   "Juste : IP fait de son mieux pour chaque paquet, sans rien promettre. C'est le service best effort (au mieux)."
  ],
  "fiche": "couches--01-modele-en-couches"
 },
 {
  "id": "cou-04",
  "category": "couches",
  "theme": "Modèle TCP/IP",
  "question": "Quelles fonctions TCP assure-t-il, contrairement à UDP ?",
  "explanation": "Imagine un fichier envoyé en trois morceaux, dont le deuxième se perd. Avec TCP, le récepteur signale ce qu'il attend, l'émetteur renvoie le morceau, et le fichier est livré complet et dans l'ordre. Avec UDP, le programme reçoit les morceaux 1 et 3, et rien ne lui signale le trou. UDP apporte seulement les ports et un checksum (somme de contrôle), qui permet de jeter un message abîmé.",
  "source": "RFC 9293, section 2.2",
  "level": "base",
  "options": [
   "La remise des données dans l'ordre d'émission",
   "La distinction des applications grâce aux numéros de port",
   "Le choix de la route suivie par les paquets",
   "La retransmission des données perdues"
  ],
  "answers": [
   0,
   3
  ],
  "options_explanations": [
   "Juste : TCP numérote chaque octet. À l'arrivée, il remet les données dans l'ordre des numéros avant de les livrer.",
   "Faux : UDP utilise aussi des ports. Ce n'est donc pas une différence entre eux.",
   "Faux : TCP et UDP ne choisissent pas la route. Les routeurs s'en chargent, avec l'adresse IP de destination.",
   "Juste : l'émetteur garde une copie. Si aucun acquittement n'arrive, il la renvoie."
  ],
  "fiche": "transport--01-role"
 },
 {
  "id": "cou-05",
  "category": "couches",
  "theme": "Modèle TCP/IP",
  "question": "Quelles couches un routeur doit-il mettre en œuvre pour relayer un paquet IP ordinaire ?",
  "explanation": "Un routeur ressemble à un centre de tri postal : il lit l'adresse sur l'enveloppe, choisit la prochaine étape, mais n'ouvre pas la lettre. Il monte donc jusqu'à la couche réseau, puis redescend. Un NAT fait exception : pour partager une adresse publique, il doit aussi lire et modifier les ports, dans l'en-tête de transport.",
  "source": "RFC 1812, section 2.2",
  "level": "base",
  "options": [
   "Réseau et transport",
   "Liaison seulement",
   "Liaison, réseau, transport et application",
   "Liaison et réseau"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : il a besoin de la couche liaison pour recevoir et émettre. Il peut en revanche ignorer le transport.",
   "Faux : c'est le cas d'un switch (commutateur), qui utilise l'adresse MAC. Le routeur doit lire l'adresse IP.",
   "Faux : le routeur transmet le contenu sans le lire. Seules les deux extrémités ont besoin du transport et de l'application.",
   "Juste : il reçoit une trame, l'ouvre, lit l'adresse IP de destination, puis fabrique une trame pour le lien suivant."
  ],
  "fiche": "couches--01-modele-en-couches"
 },
 {
  "id": "cou-06",
  "category": "couches",
  "theme": "Encapsulation",
  "question": "Un paquet IP part de ton ordinateur et traverse deux routeurs avant d'arriver au serveur. Il n'y a pas de NAT. Que deviennent les adresses inscrites dans ses en-têtes ?",
  "explanation": "Suivons-le. Lien 1 : de ta carte à celle du routeur 1. Lien 2 : du routeur 1 au routeur 2. Lien 3 : du routeur 2 au serveur. À chaque étape, le routeur jette l'ancien en-tête de trame et en écrit un nouveau. L'en-tête IP, lui, dit toujours « de toi au serveur ». Seuls quelques champs évoluent, comme la durée de vie, qui baisse de 1 à chaque routeur.",
  "source": "RFC 1812, section 5.2.1 ; RFC 826",
  "level": "base",
  "options": [
   "Les adresses IP changent à chaque saut, les adresses MAC restent les mêmes",
   "Les adresses MAC et IP changent toutes deux à chaque saut",
   "Les adresses MAC changent à chaque saut, les adresses IP restent les mêmes",
   "Aucune adresse ne change entre la source et la destination"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : c'est l'inverse. Les adresses IP désignent le départ et l'arrivée du voyage, qui ne changent pas.",
   "Faux : les adresses MAC changent bien, mais pas les adresses IP : le serveur a besoin de la tienne pour te répondre.",
   "Juste : il y a trois liens, donc trois trames avec chacune ses adresses MAC. Le paquet transporté reste le même.",
   "Faux : une adresse MAC ne sert que sur un lien. Au lien suivant, il faut écrire celles des deux nouveaux voisins."
  ],
  "fiche": "couches--02-encapsulation"
 },
 {
  "id": "cou-07",
  "category": "couches",
  "theme": "Encapsulation",
  "question": "Ton navigateur envoie une requête HTTP non chiffrée, dans une trame Ethernet. Chaque couche a placé un en-tête devant les données. En lisant la trame depuis son début, dans quel ordre rencontre-t-on ces en-têtes ?",
  "explanation": "Les checksums (sommes de contrôle) ne changent pas cet ordre. Ceux d'IPv4 et de TCP sont des champs situés à l'intérieur de leurs en-têtes. Ethernet, lui, place son code de contrôle, un CRC de 4 octets, tout à la fin de la trame, dans un champ nommé Frame Check Sequence. C'est un trailer (fin de trame), pas un en-tête. La trame complète est donc : en-tête Ethernet, en-tête IP, en-tête TCP, requête HTTP, puis CRC.",
  "source": "IEEE 802.3, clause 3 (format de trame) ; RFC 894 ; RFC 791, section 3.1 ; RFC 9293, section 3.1",
  "level": "base",
  "options": [
   "IP, Ethernet, TCP, HTTP",
   "Ethernet, TCP, IP, HTTP",
   "HTTP, TCP, IP, Ethernet",
   "Ethernet, IP, TCP, HTTP"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : la trame Ethernet contient le paquet IP. Son en-tête est donc le premier.",
   "Faux : IP transporte TCP, et non l'inverse. L'en-tête IP est donc avant celui de TCP.",
   "Faux : c'est l'ordre dans lequel les couches ajoutent leurs en-têtes. Le dernier ajouté se retrouve devant.",
   "Juste : Ethernet contient le paquet IP, qui contient le segment TCP, qui contient la requête HTTP."
  ],
  "fiche": "couches--02-encapsulation"
 },
 {
  "id": "cou-08",
  "category": "couches",
  "theme": "Démultiplexage",
  "question": "Un paquet IPv4 arrive à destination. Comment la couche réseau sait-elle s'il faut le remettre à TCP ou à UDP ?",
  "explanation": "À chaque étage, l'en-tête porte une étiquette qui dit à qui remettre la suite. La trame dit « ceci est de l'IPv4 ». Le paquet IPv4 dit « ceci est du TCP », avec le numéro 6. Le segment TCP dit « ceci est pour le port 443 ». C'est le démultiplexage. Sans ces numéros, chaque couche devrait deviner à qui donner le contenu.",
  "source": "RFC 791, section 3.1 ; registre IANA « Protocol Numbers »",
  "level": "base",
  "options": [
   "Elle lit le champ Protocole de l'en-tête IPv4",
   "Elle lit le numéro de port de destination",
   "Elle lit l'EtherType de la trame reçue",
   "Elle essaie TCP, puis UDP si le checksum (somme de contrôle) est faux"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : ce champ contient un numéro : 6 pour TCP, 17 pour UDP. Il suffit de le lire.",
   "Faux : le port est dans l'en-tête de TCP ou d'UDP. Il faut donc déjà savoir lequel des deux ouvrir.",
   "Faux : l'EtherType a servi juste avant, pour choisir entre IPv4 et IPv6. Il ne dit rien du transport.",
   "Faux : aucun essai n'est nécessaire : l'en-tête indique clairement le protocole."
  ],
  "fiche": "couches--02-encapsulation"
 },
 {
  "id": "cou-09",
  "category": "couches",
  "theme": "Démultiplexage",
  "question": "Tu ouvres le même site dans deux navigateurs, sur le même ordinateur. Les deux réponses arrivent presque ensemble. Qu'est-ce qui permet de remettre chacune au bon navigateur ?",
  "explanation": "Cherche ce qui diffère entre les deux réponses. L'adresse IP ? La même. L'adresse MAC ? La même. Le port du serveur ? 443 dans les deux cas. Seul le port de destination change : 50001 ou 50002. L'adresse IP est l'immeuble, le port est l'appartement. Pour être précis, TCP compare quatre valeurs : les deux adresses et les deux ports.",
  "source": "RFC 9293, section 3.1 ; RFC 768",
  "level": "base",
  "options": [
   "Le champ Protocole de l'en-tête IP",
   "Le numéro de port de destination",
   "L'adresse IP de destination",
   "L'adresse MAC de destination"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : il indique TCP dans les deux réponses. Il ne permet donc pas de les séparer.",
   "Juste : le système a donné à chaque connexion un port local différent, par exemple 50001 et 50002. La réponse porte ce numéro.",
   "Faux : les deux navigateurs sont sur la même machine. L'adresse IP est donc la même dans les deux réponses.",
   "Faux : elle désigne la carte réseau, commune aux deux navigateurs."
  ],
  "fiche": "couches--03-de-l-interface-a-l-application"
 },
 {
  "id": "cou-10",
  "category": "couches",
  "theme": "Résolution d'adresses",
  "question": "Une machine veut envoyer un paquet IPv4 à une voisine du même réseau local. Elle connaît son adresse IP. Que doit-elle encore découvrir ?",
  "explanation": "L'adresse IP dit à qui le paquet est destiné. Mais la carte réseau de la voisine ne garde que les trames qui portent son adresse MAC, ou l'adresse spéciale qui veut dire « à tous ». Il faut donc traduire. Ta machine demande à tous, avec cette adresse spéciale : « qui a 192.168.1.20 ? » La voisine répond : « moi, voici mon adresse MAC ». Ta machine garde la réponse en mémoire pour les paquets suivants.",
  "source": "RFC 826",
  "level": "base",
  "options": [
   "Son numéro de port, avec TCP",
   "Son adresse MAC, avec ARP",
   "Son routeur de sortie, avec RIP",
   "Son nom de domaine, avec DNS"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : le port est choisi par le programme. Il n'aide pas à livrer la trame sur le câble.",
   "Juste : la trame doit porter l'adresse MAC de la voisine. ARP demande à tout le réseau local : « qui a cette adresse IP ? »",
   "Faux : deux voisines se parlent directement, sans routeur. RIP sert aux routeurs entre eux.",
   "Faux : le DNS sert à trouver une adresse IP à partir d'un nom. Ici, l'adresse IP est déjà connue."
  ],
  "fiche": "couches--02-encapsulation"
 },
 {
  "id": "cou-11",
  "category": "couches",
  "theme": "Résolution d'adresses",
  "question": "Ton ordinateur envoie un paquet à un serveur situé à l'autre bout d'Internet. Il doit d'abord placer ce paquet dans une trame. Quelle adresse MAC de destination y écrit-il ?",
  "explanation": "Il y a deux adresses, avec deux portées. L'adresse IP de destination reste celle du serveur, du début à la fin. L'adresse MAC désigne seulement l'étape suivante. C'est comme un voyage en train : ta destination est Marseille, mais ton premier geste est d'aller à la gare du quartier. Le routeur ouvre la trame, lit l'adresse IP, puis fait la même chose pour l'étape d'après.",
  "source": "RFC 1122, section 3.3.1.1",
  "level": "base",
  "options": [
   "Celle de son routeur de sortie",
   "L'adresse de broadcast (diffusion) du réseau local",
   "Celle de la machine finale",
   "Celle du serveur DNS configuré"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : la trame ne voyage que jusqu'au premier voisin utile, le next hop (prochain saut). Ici, c'est le routeur.",
   "Faux : toutes les machines voisines seraient dérangées, et aucune n'est chargée de relayer un tel paquet.",
   "Faux : le serveur n'est pas sur ton lien. Son adresse MAC est inconnue, et aucun voisin ne réagirait à cette trame.",
   "Faux : le DNS a déjà servi à trouver l'adresse IP du serveur. Il ne transporte pas tes paquets."
  ],
  "fiche": "couches--02-encapsulation"
 },
 {
  "id": "cou-12",
  "category": "couches",
  "theme": "Architecture d'Internet",
  "question": "Une application envoie un fichier à une autre machine, à travers plusieurs routeurs. Selon le principe end-to-end (de bout en bout), où placer la vérification finale que tout est bien arrivé ?",
  "explanation": "Supposons que chaque lien soit vérifié. Le fichier peut encore être abîmé dans la mémoire d'un routeur, ou perdu quand il redémarre. Il faut donc de toute façon vérifier à l'arrivée. Et si l'on vérifie à l'arrivée, les contrôles intermédiaires ne sont plus indispensables. Ils restent utiles pour aller plus vite, par exemple en Wi-Fi, où l'on renvoie tout de suite une trame perdue.",
  "source": "RFC 1958, section 2.3",
  "level": "avance",
  "options": [
   "Dans le premier routeur du chemin",
   "Dans les machines situées aux extrémités",
   "Dans chaque routeur du chemin",
   "Dans les switches (commutateurs) du réseau local"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : il voit partir les paquets, mais ne sait pas ce qui leur arrive plus loin.",
   "Juste : seule la machine d'arrivée sait si le fichier est complet et correct une fois remis au programme.",
   "Faux : un routeur peut confirmer un paquet, puis tomber en panne avant de l'avoir transmis. Sa confirmation ne prouve rien.",
   "Faux : ils ne voient que le réseau local, soit une petite partie du trajet."
  ],
  "fiche": "couches--04-sablier-et-bout-en-bout"
 },
 {
  "id": "cou-13",
  "category": "couches",
  "theme": "Architecture d'Internet",
  "question": "Les adresses IP sont distribuées par blocs : un opérateur reçoit un grand bloc, puis en donne des morceaux à ses clients. Quel est le principal bénéfice de cette attribution hiérarchique ?",
  "explanation": "C'est l'agrégation. Une école possède 200 machines, toutes dans le bloc 203.0.113.0/24. Un routeur lointain n'a pas besoin de 200 lignes. Une seule suffit : « tout ce qui commence par 203.0.113 est par là ». C'est comme le tri du courrier : à Marseille, on lit « Paris » et on envoie vers Paris. Le nom de la rue n'intéresse que le facteur parisien.",
  "source": "RFC 4632, sections 3 et 4.1",
  "level": "avance",
  "options": [
   "Les adresses MAC deviennent inutiles sur le réseau local",
   "Un seul préfixe annonce un site entier aux routeurs lointains",
   "Chaque machine garde la même adresse quand elle change de réseau",
   "Les paquets sont chiffrés à l'intérieur d'un même préfixe"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : sur le réseau local, il faut toujours une adresse MAC pour livrer chaque trame.",
   "Juste : de loin, une seule ligne suffit pour tout un site. Les tables des routeurs restent donc petites.",
   "Faux : c'est l'inverse : l'adresse dépend de l'endroit où l'on se branche. En changeant de réseau, on change d'adresse.",
   "Faux : une adresse sert à acheminer un paquet. Elle ne cache pas son contenu."
  ],
  "fiche": "ip--06-attribution-des-adresses"
 },
 {
  "id": "cou-14",
  "category": "couches",
  "theme": "Modèle OSI",
  "question": "Le modèle OSI compte 7 couches, le modèle TCP/IP en compte 4. Quelles couches d'OSI n'ont pas de couche à elles dans TCP/IP ?",
  "explanation": "Pose les deux piles côte à côte. En haut, l'application de TCP/IP couvre trois couches d'OSI : application, présentation et session. Au milieu, transport et réseau se correspondent directement. En bas, la couche liaison de TCP/IP couvre la liaison et la couche physique. Le compte est bon : 3 + 1 + 1 + 2 = 7.",
  "source": "ISO 7498-1:1994, section 6",
  "level": "base",
  "options": [
   "Réseau",
   "Session",
   "Transport",
   "Présentation"
  ],
  "answers": [
   1,
   3
  ],
  "options_explanations": [
   "Faux : elle existe dans les deux modèles. IP en est le cœur.",
   "Juste : organiser un long dialogue, par exemple reprendre un échange là où il s'est arrêté, est aussi laissé à l'application.",
   "Faux : elle existe dans les deux modèles. TCP et UDP en font partie.",
   "Juste : traduire ou coder les données, par exemple choisir l'écriture des caractères, est laissé à chaque application."
  ],
  "fiche": "couches--01-modele-en-couches"
 },
 {
  "id": "cou-15",
  "category": "couches",
  "theme": "Architecture d'Internet",
  "question": "On compare souvent l'architecture d'Internet à un sablier (hourglass). Que désigne sa partie la plus étroite ?",
  "explanation": "Le sablier est large en haut, large en bas, étroit au milieu. L'intérêt est d'éviter les combinaisons. Avec 20 applications et 10 types de liens, il faudrait sinon 200 adaptations. Ici, chaque application apprend à passer par IP, et chaque lien apprend à porter IP. Un nouveau type de lien marche donc tout de suite avec toutes les applications. L'inconvénient est que le centre, lui, est très difficile à changer.",
  "source": "S. Deering, Watching the Waist of the Protocol Hourglass, IETF 51, 2001",
  "level": "base",
  "options": [
   "IP, le protocole commun à presque tous les réseaux et toutes les applications",
   "HTTP, le protocole qui transporte la plupart des contenus consultés",
   "Ethernet, la technologie de liaison la plus répandue dans les entreprises",
   "TCP, le protocole de transport le plus utilisé par les applications"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : on passe par lui dans presque tous les échanges, quels que soient le programme en haut et le lien en bas.",
   "Faux : en haut, les applications sont nombreuses : web, courrier, jeux, appels. C'est l'autre partie large.",
   "Faux : en bas, les technologies sont nombreuses : Ethernet, Wi-Fi, fibre, réseau mobile. C'est la base large du sablier.",
   "Faux : le transport offre plusieurs choix, comme TCP et UDP. Le passage n'est donc pas unique à cet endroit."
  ],
  "fiche": "couches--04-sablier-et-bout-en-bout"
 },
 {
  "id": "cou-16",
  "category": "couches",
  "theme": "Architecture d'Internet",
  "question": "Dans Internet, le transport est assuré par les machines d'extrémité, pas par les routeurs. Quels arguments justifient ce choix ?",
  "explanation": "Compare deux programmes. Un téléchargement veut tout recevoir, même avec un peu de retard. Un appel vocal veut du son tout de suite, même avec un petit trou. Si le réseau imposait la fiabilité à tous, l'appel en souffrirait. En laissant ce choix aux extrémités, chacune prend ce qui lui convient, et les routeurs restent simples et rapides.",
  "source": "J. Saltzer, D. Reed et D. Clark, End-to-End Arguments in System Design, ACM TOCS, 1984",
  "level": "avance",
  "options": [
   "Les machines d'extrémité connaissent mieux que les routeurs le chemin suivi par les paquets",
   "Une fiabilité imposée par le réseau gênerait les applications qui préfèrent un délai court",
   "Un nouveau protocole de transport peut être déployé sans changer les routeurs",
   "Les routeurs n'ont pas le droit de jeter un paquet sans prévenir son émetteur"
  ],
  "answers": [
   1,
   2
  ],
  "options_explanations": [
   "Faux : une machine d'extrémité ne connaît en général que son premier routeur. Et chaque routeur choisit seulement le next hop (prochain saut).",
   "Juste : dans un appel, un son renvoyé une seconde plus tard ne sert à rien. Il vaut mieux passer au suivant.",
   "Juste : un routeur ne lit pas l'en-tête de transport. Il relaie le nouveau protocole comme les autres.",
   "Faux : ils peuvent le faire, par exemple quand leur file est pleine. C'est le principe du service best effort (au mieux)."
  ],
  "fiche": "couches--04-sablier-et-bout-en-bout"
 },
 {
  "id": "cou-17",
  "category": "couches",
  "theme": "Démultiplexage",
  "question": "Une trame Ethernet contient un morceau de page web. Sur ta machine, trois champs disent, l'un après l'autre, à qui remettre le contenu, de la carte réseau jusqu'au navigateur. Lesquels, et dans quel ordre ?",
  "explanation": "Suivons la trame. L'EtherType vaut 0x0800 : c'est de l'IPv4, on donne le contenu à IP. Le champ Protocole vaut 6 : c'est du TCP, on donne le contenu à TCP. Le port de destination vaut 50001 : c'est la connexion du navigateur. L'ordre suit l'encapsulation, car on ne peut lire un en-tête qu'après avoir retiré celui qui l'entoure.",
  "source": "RFC 894 ; RFC 791, section 3.1 ; RFC 9293, section 3.1",
  "level": "base",
  "options": [
   "EtherType, puis port de destination, puis Protocole",
   "Adresse MAC, puis adresse IP, puis numéro de séquence",
   "EtherType, puis Protocole, puis port de destination",
   "Port de destination, puis Protocole, puis EtherType"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : le champ Protocole est dans l'en-tête IP, que l'on ouvre avant celui de TCP, où se trouve le port.",
   "Faux : les adresses répondent à « est-ce pour moi ? », et le numéro de séquence à « où ranger ces octets ? ». Aucun ne dit à quel composant remettre la suite.",
   "Juste : la trame désigne IP, le paquet IP désigne TCP, et le segment TCP désigne le programme.",
   "Faux : l'ordre est inversé. On ouvre d'abord l'enveloppe la plus externe, celle d'Ethernet."
  ],
  "fiche": "couches--03-de-l-interface-a-l-application"
 },
 {
  "id": "cou-18",
  "category": "couches",
  "theme": "Principe des couches",
  "question": "Quels équipements traitent les messages jusqu'à la couche application pour faire leur travail ?",
  "explanation": "Demande-toi ce que l'équipement doit comprendre. Pour livrer sur un réseau local, une adresse MAC suffit. Pour choisir une route, une adresse IP suffit. Pour répondre à « donne-moi cette page » ou « garde ce message pour Marc », il faut lire le contenu, donc monter jusqu'à l'application. Moins un équipement monte, plus il est simple et rapide.",
  "source": "RFC 1812, section 2.2 ; RFC 9110, section 3.7",
  "level": "base",
  "options": [
   "Un proxy HTTP",
   "Un serveur de messagerie",
   "Un routeur, quand il relaie un paquet",
   "Un switch (commutateur) Ethernet"
  ],
  "answers": [
   0,
   1
  ],
  "options_explanations": [
   "Juste : il lit la requête web du client, puis en émet une autre à sa place vers le vrai serveur.",
   "Juste : il doit comprendre à qui un courrier est destiné pour le ranger ou le faire suivre.",
   "Faux : il lui suffit de lire l'adresse IP de destination. Il s'arrête donc à la couche réseau.",
   "Faux : il choisit la prise de sortie avec l'adresse MAC. Il s'arrête donc à la couche liaison."
  ],
  "fiche": "couches--03-de-l-interface-a-l-application"
 },
 {
  "id": "cou-19",
  "category": "couches",
  "theme": "Principe des couches",
  "question": "TCP calcule son checksum (somme de contrôle) en y incluant les adresses IP. Pourquoi est-ce une entorse au modèle en couches ?",
  "explanation": "En théorie, TCP ne devrait connaître que son propre en-tête et ses données. Il ajoute pourtant à son calcul les adresses IP, pour repérer un segment livré à la mauvaise machine. Le prix se voit avec un NAT : il remplace 192.168.1.10 par une adresse publique, dans l'en-tête IP. S'il ne corrigeait pas aussi le checksum de TCP, le serveur croirait le segment abîmé et le jetterait. Les deux couches sont donc liées.",
  "source": "RFC 9293, section 3.1 ; RFC 768",
  "level": "avance",
  "options": [
   "Le réseau vérifie lui-même le checksum à chaque saut",
   "Le transport modifie l'en-tête réseau avant l'envoi du paquet",
   "Le transport dépend d'informations qui appartiennent à l'en-tête réseau",
   "Le réseau doit lire l'en-tête du transport pour choisir la route"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : un routeur ne vérifie pas le checksum de TCP. Seule la machine de destination le fait.",
   "Faux : TCP lit ces adresses pour son calcul, mais il ne les modifie pas.",
   "Juste : si une adresse IP change en route, le checksum de TCP devient faux, alors que rien n'a changé dans le segment.",
   "Faux : la route dépend de l'adresse IP de destination. L'en-tête de TCP n'intervient pas."
  ],
  "fiche": "couches--03-de-l-interface-a-l-application"
 },
 {
  "id": "cou-20",
  "category": "couches",
  "theme": "Vocabulaire",
  "question": "Le même bloc de données change de nom selon la couche qui le traite. Quelle association entre une couche et ce nom est exacte ?",
  "explanation": "Retiens l'emboîtement : une trame contient un paquet, qui contient un segment ou un datagramme UDP. Le bon mot évite les malentendus. « J'ai perdu une trame » parle d'un seul lien, par exemple ton Wi-Fi. « J'ai perdu un segment » parle d'une connexion complète, et TCP va le renvoyer.",
  "source": "RFC 1122, section 1.1.3 ; RFC 9293, section 2.2",
  "level": "base",
  "options": [
   "Couche transport avec UDP : trame",
   "Couche transport avec TCP : trame",
   "Couche réseau : segment",
   "Couche liaison : trame"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : UDP envoie des messages entiers et séparés, appelés datagrammes.",
   "Faux : TCP découpe un flux d'octets : il en obtient des segments, comme on coupe un ruban.",
   "Faux : IP transporte des datagrammes, appelés aussi paquets. Le segment appartient à TCP.",
   "Juste : une trame va d'une machine à sa voisine, sur Ethernet ou en Wi-Fi."
  ],
  "fiche": "couches--03-de-l-interface-a-l-application"
 },
 {
  "id": "cou-21",
  "category": "couches",
  "theme": "HTTP",
  "question": "Une requête HTTP version 1.1 arrive sans en-tête Host. Que doit répondre le serveur ?",
  "explanation": "Un même serveur, avec une seule adresse IP, héberge souvent des dizaines de sites. La requête « donne-moi la page /contact » est ambiguë : le contact de quel site ? L'en-tête « Host: www.exemple.fr » lève le doute. C'est comme écrire le nom sur une enveloppe, en plus de l'adresse de l'immeuble.",
  "source": "RFC 9112, section 3.2",
  "level": "base",
  "options": [
   "404, ressource introuvable",
   "400, requête incorrecte",
   "500, erreur interne du serveur",
   "302, redirection vers l'accueil"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : 404 veut dire que le serveur a cherché la page sans la trouver. Ici, il ne sait même pas sur quel site chercher.",
   "Juste : Host est obligatoire en version 1.1. Sans lui, la requête est mal formée, et la faute vient du client.",
   "Faux : les codes qui commencent par 5 signalent une faute du serveur. Ici, c'est la requête qui est incomplète.",
   "Faux : le serveur ne doit pas deviner le site voulu. La norme demande de signaler l'erreur."
  ],
  "fiche": "couches--05-http"
 },
 {
  "id": "cou-22",
  "category": "couches",
  "theme": "HTTP",
  "question": "Un navigateur demande une page web, et le serveur répond avec le code HTTP 302. Que fait en général le navigateur ?",
  "explanation": "Exemple : tu ouvres /mon-compte sans être connecté. Le serveur répond « 302, Location: /connexion ». Le navigateur demande aussitôt /connexion, et tu vois la page d'identification sans avoir rien cliqué. Le premier chiffre donne toujours le sens général : 2 succès, 3 redirection ou copie encore valable, 4 erreur du client, 5 erreur du serveur.",
  "source": "RFC 9110, sections 15.4.3 et 10.2.2",
  "level": "base",
  "options": [
   "Il répète la même requête après un court délai",
   "Il utilise la copie de la page gardée en cache",
   "Il demande l'adresse indiquée dans l'en-tête Location",
   "Il affiche une page d'erreur et arrête le chargement"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : la même question donnerait la même réponse. Il faut suivre la nouvelle adresse.",
   "Faux : c'est le code 304 qui dit « ta copie est encore bonne ».",
   "Juste : 302 veut dire « ce que tu cherches est pour l'instant à une autre adresse ». Location donne cette adresse.",
   "Faux : 302 n'est pas une erreur. Les erreurs commencent par 4 ou par 5."
  ],
  "fiche": "couches--05-http"
 },
 {
  "id": "cou-23",
  "category": "couches",
  "theme": "Normalisation",
  "question": "À l'IETF, comment l'approbation d'un standard est-elle décidée ?",
  "explanation": "L'IETF travaille par rough consensus (consensus approximatif). L'unanimité n'est pas exigée, mais chaque objection sérieuse doit être examinée. Exemple : 50 personnes sont d'accord et une seule signale une faille réelle. On ne passe pas outre parce qu'elle est seule, on répond à sa remarque. Avant la décision de l'IESG, un Last Call (dernier appel) laisse toute la communauté réagir. Une position « Discuss » bloque le texte jusqu'à ce que le point soit réglé.",
  "source": "RFC 2026, section 6.1.2 ; RFC 7282 ; IESG, Ballot Procedures for Documents, 2025",
  "level": "avance",
  "options": [
   "Vote pondéré des entreprises membres, selon leur cotisation annuelle",
   "Décision de l'ICANN, après une consultation des opérateurs",
   "Rough consensus du groupe de travail, puis évaluation par l'IESG",
   "Vote à la majorité des participants, puis validation par les États"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : on y participe à titre personnel, sans adhésion ni cotisation d'entreprise. Il n'y a pas de voix à acheter.",
   "Faux : l'ICANN coordonne les noms et les numéros. Elle n'approuve pas les protocoles.",
   "Juste : le groupe de travail cherche d'abord un accord. Ensuite, chaque membre de l'IESG prend position, par exemple Yes, No Objection ou Discuss.",
   "Faux : l'IETF ne compte pas les voix, et les États n'ont pas à valider ses textes."
  ],
  "fiche": "couches--04-sablier-et-bout-en-bout"
 },
 {
  "id": "cou-24",
  "category": "couches",
  "theme": "Communication",
  "question": "Une personne parle à une autre par l'intermédiaire d'un interprète en langue des signes. Dans une lecture en couches, que change l'interprète ?",
  "explanation": "Découpons la conversation. En haut, les idées. En dessous, la langue. En bas, le moyen physique : la voix ou les gestes. L'interprète agit sur les deux niveaux du bas, la langue et le moyen physique, et laisse les idées intactes. C'est l'intérêt des couches : en réseau, on passe de la même façon d'un câble au Wi-Fi sans toucher à la page web transportée.",
  "source": "RFC 1122, section 1.1.3",
  "level": "base",
  "options": [
   "Le nombre de couches nécessaires chez chaque personne",
   "Le rôle des couches, qui s'échangent entre les personnes",
   "La langue et le moyen de transmission, sans changer les idées",
   "Les idées échangées, sans changer la langue ni le moyen de transmission"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : chaque personne a toujours une idée, une langue et un moyen de l'exprimer. Le nombre de niveaux ne change pas.",
   "Faux : la personne qui parle garde ses idées, et le support reste en bas. Aucun rôle ne s'échange.",
   "Juste : la voix devient des gestes, et la langue change aussi. Mais l'idée transmise reste la même.",
   "Faux : un interprète qui change les idées travaille mal. Son rôle est de garder le sens."
  ],
  "fiche": "couches--01-modele-en-couches"
 },
 {
  "id": "cou-25",
  "category": "couches",
  "theme": "Encapsulation",
  "question": "Sur ta machine, TCP confie un segment à IP pour qu'il l'envoie. De façon générale, comment une couche traite-t-elle ce qu'elle reçoit de la couche du dessus ?",
  "explanation": "À l'envoi, les enveloppes s'ajoutent : HTTP, puis TCP autour, puis IP autour, puis Ethernet autour. À la réception, on les ouvre dans l'autre sens, et chaque couche lit seulement l'en-tête écrit par son équivalent sur l'autre machine. Comme le contenu est opaque, on peut inventer une nouvelle application sans rien changer à IP.",
  "source": "RFC 1122, section 1.1.3",
  "level": "base",
  "options": [
   "Comme un en-tête à remplacer, dont elle garde les champs utiles",
   "Comme un payload (charge utile) opaque, auquel elle ajoute son en-tête",
   "Comme un message à chiffrer, avant de le passer plus bas",
   "Comme un message à analyser, dont elle adapte le contenu"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : l'en-tête du dessus est nécessaire à l'arrivée. Chaque couche ajoute le sien et garde les autres.",
   "Juste : elle met le tout dans son enveloppe, sans regarder à l'intérieur. IP ne sait pas s'il transporte une page web ou un appel.",
   "Faux : le chiffrement est possible à certains niveaux, par exemple avec TLS. Il n'est pas imposé à chaque couche.",
   "Faux : si IP devait comprendre chaque application, il faudrait le modifier à chaque nouveauté."
  ],
  "fiche": "couches--02-encapsulation"
 },
 {
  "id": "cou-26",
  "category": "couches",
  "theme": "Démultiplexage",
  "question": "Une machine reçoit des paquets destinés à plusieurs protocoles et programmes. Qu'appelle-t-on le démultiplexage ?",
  "explanation": "À l'envoi, le navigateur, la messagerie et un jeu partagent la même carte réseau : c'est le multiplexage, plusieurs flux dans un seul. À l'arrivée, il faut faire l'inverse et rendre à chacun ce qui lui revient : c'est le démultiplexage. Il n'est possible que si une étiquette a été écrite au départ, comme le numéro de port.",
  "source": "RFC 1122, section 3.1 ; RFC 791, section 3.1",
  "level": "base",
  "options": [
   "Le découpage d'un grand message en plusieurs morceaux",
   "Le partage d'un même canal entre plusieurs stations",
   "Le tri des paquets selon leur ordre d'émission",
   "Le choix du composant à qui remettre le contenu, parmi plusieurs"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : c'est la segmentation ou la fragmentation : un seul message devient plusieurs morceaux.",
   "Faux : c'est l'accès au médium : décider qui a le droit d'émettre à un moment donné.",
   "Faux : c'est la remise en ordre, faite par TCP grâce aux numéros de séquence.",
   "Juste : exemple : IP reçoit un paquet et doit choisir entre TCP et UDP. TCP choisit ensuite entre plusieurs programmes."
  ],
  "fiche": "couches--02-encapsulation"
 },
 {
  "id": "cou-27",
  "category": "couches",
  "theme": "HTTP",
  "question": "Dans une réponse HTTP version 1.1, qu'est-ce qui sépare les en-têtes du corps du message ?",
  "explanation": "Lis la réponse comme une lettre. Première ligne : la version et le code, par exemple 200. Puis les en-têtes, un par ligne : « Content-Type: text/html », « Content-Length: 1200 ». Puis une ligne vide. Puis les 1200 octets de la page. Le navigateur lit donc ligne après ligne jusqu'à la ligne vide, et sait que la suite est le contenu. Les versions 2 et 3 transportent les mêmes informations, mais sous forme binaire.",
  "source": "RFC 9112, sections 2.1 et 6",
  "level": "base",
  "options": [
   "La fermeture de la connexion",
   "Le code de statut",
   "Une ligne vide",
   "L'en-tête Content-Length"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : elle peut indiquer où le corps se termine. Elle n'indique pas où il commence.",
   "Faux : le code, par exemple 200, est sur la toute première ligne, avant les en-têtes.",
   "Juste : chaque en-tête occupe une ligne de texte. Une ligne sans rien veut dire « les en-têtes sont finis, voici le contenu ».",
   "Faux : cet en-tête dit combien d'octets lire, par exemple 1200. Il ne dit pas où commencer à les compter."
  ],
  "fiche": "couches--05-http"
 },
 {
  "id": "cou-28",
  "category": "couches",
  "theme": "Citer ses sources",
  "question": "Dans un travail, on réutilise une fonction trouvée sur un site, après l'avoir un peu modifiée. Que faut-il faire ?",
  "explanation": "Le plagiat consiste à présenter comme sien le travail d'un autre. Le problème n'est donc pas de réutiliser, mais de le cacher. En pratique, un commentaire suffit souvent : l'adresse de la page, le nom de l'auteur, la licence, et ce que tu as changé. Sans licence indiquée, le code n'est pas libre pour autant : il vaut mieux demander l'autorisation. En cas de doute, cite.",
  "source": "Code de la propriété intellectuelle, articles L. 122-4 et L. 122-5",
  "level": "base",
  "options": [
   "Rien de plus, puisque le code a été modifié",
   "Tout réécrire, car la réutilisation est interdite",
   "Respecter la licence, citer la source et ses modifications",
   "Rien de plus, puisque le site est public"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : changer quelques lignes ou des noms de variables ne fait pas de toi l'auteur du reste.",
   "Faux : réutiliser est souvent permis. Il faut simplement respecter la licence et citer la source.",
   "Juste : la licence dit ce qui est permis. La citation dit d'où vient le code, et ce qui vient de toi.",
   "Faux : une page visible par tous a quand même un auteur, qui garde ses droits."
  ],
  "fiche": "couches--07-citer-ses-sources"
 },
 {
  "id": "cou-29",
  "category": "couches",
  "theme": "Observer le trafic",
  "question": "Tu as capturé une minute de trafic avec Wireshark. Des milliers de paquets sont affichés. Quel filtre d'affichage montre seulement les échanges DNS ?",
  "explanation": "Il existe deux filtres, à deux moments. Le filtre de capture agit avant : il décide de ce qui est enregistré, par exemple « port 53 ». Ce qui est écarté est perdu. Le filtre d'affichage agit après : il cache des paquets sans les supprimer. En effaçant « dns », tu retrouves tout. Pour débuter, capture large et filtre ensuite à l'affichage.",
  "source": "Wireshark User's Guide, parties 4 et 6",
  "level": "base",
  "no_expand": [
   "DNS"
  ],
  "options": [
   "dns",
   "port = dns",
   "show dns",
   "192.168.1.53"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : un filtre d'affichage peut être simplement le nom du protocole, écrit en minuscules.",
   "Faux : cette écriture mélange deux syntaxes. On pourrait écrire udp.port == 53, avec deux signes égal.",
   "Faux : Wireshark n'attend pas une commande, mais une condition que chaque paquet remplit ou non.",
   "Faux : une adresse seule n'est pas un filtre. Il faut dire quel champ comparer : ip.addr == 192.168.1.53."
  ],
  "fiche": "couches--06-observer-le-trafic"
 },
 {
  "id": "cou-30",
  "category": "couches",
  "theme": "Observer le trafic",
  "question": "Un ordinateur branché sur un switch (commutateur) lance Wireshark. Pourquoi ne voit-il pas les échanges de ses voisins entre eux ?",
  "explanation": "Ton ordinateur reçoit trois choses : ses propres échanges, les messages adressés à tous, comme une question ARP, et ceux d'un groupe. Une conversation entre deux voisins passe directement d'une prise à l'autre. Pour l'observer légitimement, l'administrateur configure sur le switch une prise qui reçoit une copie des trames. C'est le port mirroring (recopie de port).",
  "source": "Wireshark User's Guide, partie 4 ; IEEE 802.1D-2004, article 7.7",
  "level": "avance",
  "options": [
   "Le switch n'envoie ces trames que vers les prises concernées",
   "Les échanges entre voisins sont toujours chiffrés sur un réseau filaire",
   "Wireshark cache par défaut les paquets des autres machines",
   "La carte réseau efface les trames des autres après lecture"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : le switch sait sur quelle prise se trouve chaque machine. Il n'envoie donc pas à ton ordinateur ce qui concerne deux autres. Seule exception, passagère : tant qu'il ignore où est le destinataire, il envoie la trame partout.",
   "Faux : Ethernet ne chiffre rien par défaut. Si les trames arrivaient, on pourrait les lire.",
   "Faux : Wireshark montre tout ce que la carte lui donne. Le tri a eu lieu avant, dans le switch.",
   "Faux : ces trames n'arrivent même pas jusqu'à la carte. Elle n'a rien à effacer."
  ],
  "fiche": "couches--06-observer-le-trafic"
 },
 {
  "id": "dns-01",
  "category": "dns",
  "theme": "Espace de noms",
  "question": "Une entreprise possède exemple.fr. Elle confie labo.exemple.fr à son équipe de recherche, qui gère ces noms sur ses propres serveurs DNS : c'est une délégation. Quelle différence y a-t-il alors entre le domaine exemple.fr et la zone exemple.fr ?",
  "explanation": "Le domaine est une question de nom : tout ce qui se termine par exemple.fr en fait partie. La zone est une question de gestion : c'est ce que l'entreprise écrit elle-même dans son fichier. Elle y met www.exemple.fr, par exemple. Pour labo, elle écrit seulement « voir les serveurs de l'équipe de recherche ». La zone exemple.fr s'arrête donc là où commence la délégation. Sans aucune délégation, le domaine et la zone contiendraient les mêmes noms.",
  "source": "RFC 9499, section 7",
  "level": "base",
  "options": [
   "Le domaine comprend les noms de labo.exemple.fr, la zone ne les comprend pas",
   "Le domaine est géré par l'ICANN, la zone est gérée par l'entreprise",
   "Le domaine est visible sur Internet, la zone n'est visible que dans l'entreprise",
   "Le domaine contient seulement les noms, la zone contient seulement les adresses IP"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : pc1.labo.exemple.fr se termine par exemple.fr, il est donc dans le domaine. Mais il est écrit dans le fichier de l'équipe de recherche, donc dans une autre zone.",
   "Faux : l'ICANN coordonne le sommet du DNS, pas chaque nom. L'entreprise gère exemple.fr, qui lui a été délégué par .fr.",
   "Faux : les serveurs de la zone répondent à tout Internet. Sinon, aucun visiteur ne trouverait www.exemple.fr.",
   "Faux : une même zone contient les deux. Une ligne de son fichier associe par exemple le nom www.exemple.fr à une adresse IP."
  ],
  "fiche": "dns--01-espace-de-noms"
 },
 {
  "id": "dns-02",
  "category": "dns",
  "theme": "Espace de noms",
  "question": "Tu gères la zone exemple.fr. Dans son fichier, tu ajoutes une ligne pour ton site et tu écris « www.exemple.fr », sans point final. Quel nom as-tu réellement créé ?",
  "explanation": "Dans un fichier de zone, un nom sans point final est relatif, comme un chemin de fichier : il est complété par le nom de la zone, l'origine. « www » devient www.exemple.fr. et c'est pratique. Mais « www.exemple.fr » devient www.exemple.fr.exemple.fr. et les visiteurs de www.exemple.fr ne trouvent rien. Il faut écrire « www », ou bien « www.exemple.fr. » avec le point.",
  "source": "RFC 1035, section 5.1",
  "level": "base",
  "options": [
   "www.exemple.fr.exemple.fr.",
   "www.exemple.fr.",
   "Aucun : le serveur refuse de charger le fichier",
   "www."
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : sans point final, le serveur croit que le nom est incomplet. Il ajoute donc le nom de la zone derrière, même s'il y est déjà.",
   "Faux : tu aurais obtenu ce nom en écrivant le point final, qui signifie « ce nom est complet, n'ajoute rien ».",
   "Faux : rien n'est interdit dans cette ligne. Le fichier se charge sans erreur, et c'est ce qui rend ce piège difficile à repérer.",
   "Faux : le serveur ajoute le nom de la zone, il n'enlève jamais ce qui dépasse."
  ],
  "fiche": "dns--01-espace-de-noms"
 },
 {
  "id": "dns-03",
  "category": "dns",
  "theme": "Délégation",
  "question": "Dans le DNS, la zone .fr confie la gestion de exemple.fr à d'autres serveurs de noms : c'est une délégation. Dans quel cas la zone .fr doit-elle aussi donner l'adresse IP de ces serveurs, dans un glue record (enregistrement de rattachement) ?",
  "explanation": "Suivons un résolveur. Il demande www.exemple.fr à .fr, qui répond : « demande à ns1.exemple.fr ». Quelle est l'adresse de ns1.exemple.fr ? Seule la zone exemple.fr le sait, et c'est ns1.exemple.fr qui la sert. Le cercle est fermé. Pour l'ouvrir, .fr joint l'adresse IP à sa réponse : c'est le glue record.",
  "source": "RFC 9499, section 7 ; RFC 1034, section 4.2.1",
  "level": "base",
  "options": [
   "Le serveur de noms est géré par une autre organisation",
   "Le serveur de noms porte un nom situé dans la zone déléguée",
   "La zone déléguée contient plus d'un serveur de noms",
   "La zone déléguée est signée avec DNSSEC"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : c'est le nom du serveur qui compte, pas son propriétaire. S'il s'appelle ns1.hebergeur.com, on trouve son adresse en passant par .com.",
   "Juste : pour joindre ns1.exemple.fr, il faudrait déjà interroger exemple.fr, donc ns1.exemple.fr lui-même. Sans l'adresse, la résolution tournerait en rond.",
   "Faux : avec deux ou trois serveurs, chacun est examiné séparément. Leur nombre ne crée pas de cercle.",
   "Faux : une zone signée a besoin d'un DS chez son parent. C'est une autre donnée, qui ne dit pas où joindre le serveur."
  ],
  "fiche": "dns--01-espace-de-noms"
 },
 {
  "id": "dns-04",
  "category": "dns",
  "theme": "Enregistrements",
  "question": "Dans le DNS, un CNAME fait d'un nom l'alias d'un autre nom. Pourquoi ne peut-on pas en placer un sur exemple.fr lui-même, le sommet de la zone ?",
  "explanation": "Un CNAME dit : « pour tout ce qui concerne ce nom, va voir l'autre nom ». Si exemple.fr portait à la fois un CNAME et ses propres NS, un résolveur ne saurait pas laquelle des deux indications suivre. En revanche, www.exemple.fr n'a ni SOA ni NS : il peut être un alias. Pour le sommet, certains hébergeurs proposent un faux type d'alias. Ils calculent eux-mêmes l'adresse de la cible et publient de simples enregistrements A et AAAA.",
  "source": "RFC 1034, section 3.6.2 ; RFC 1912, section 2.4",
  "level": "base",
  "options": [
   "Un CNAME ne peut désigner que des noms de la même zone",
   "Un CNAME n'est jamais conservé par les caches",
   "Le sommet d'une zone doit désigner une adresse IPv4 fixe",
   "Le sommet porte déjà un SOA et des NS, incompatibles avec un CNAME"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : un alias peut viser un nom de n'importe quelle zone, par exemple www.exemple.fr vers un nom chez un hébergeur.",
   "Faux : il est gardé en cache pendant son TTL, comme les autres enregistrements.",
   "Faux : rien n'oblige à mettre une adresse au sommet. Une zone sans aucun enregistrement A reste valable.",
   "Juste : un nom qui porte un CNAME ne doit porter aucune autre donnée. Or le sommet d'une zone porte toujours un SOA et des NS."
  ],
  "fiche": "dns--02-enregistrements"
 },
 {
  "id": "dns-05",
  "category": "dns",
  "theme": "Enregistrements",
  "question": "Un domaine publie deux enregistrements MX, qui désignent ses serveurs de courrier : « 10 mx1 » et « 20 mx2 ». Que fait un serveur qui veut lui envoyer un message ?",
  "explanation": "Le serveur qui envoie trie les MX du plus petit nombre au plus grand, puis essaie dans cet ordre. Il tente mx1. Si mx1 est en panne, il tente mx2, qui garde le courrier ou le traite. Pour répartir la charge entre deux serveurs, on leur donne le même nombre : l'expéditeur choisit alors au hasard.",
  "source": "RFC 5321, section 5.1",
  "level": "base",
  "options": [
   "Il essaie mx2, puis mx1 si mx2 ne répond pas",
   "Il envoie deux tiers des messages à mx2 et un tiers à mx1",
   "Il envoie chaque message aux deux serveurs à la fois",
   "Il essaie mx1, puis mx2 si mx1 ne répond pas"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : un plus grand nombre n'est pas une meilleure note. C'est comme un classement : le plus petit passe en premier.",
   "Faux : les nombres donnent un ordre d'essai, pas une proportion. Tant que mx1 répond, mx2 ne reçoit rien.",
   "Faux : une seule remise réussie suffit. Envoyer aux deux donnerait le même message en double.",
   "Juste : le nombre est un rang : 10 passe avant 20. mx2 ne sert que de secours."
  ],
  "fiche": "dns--02-enregistrements"
 },
 {
  "id": "dns-06",
  "category": "dns",
  "theme": "Enregistrements",
  "question": "Une zone DNS est copiée d'un serveur primaire vers des serveurs secondaires. L'administrateur la modifie sur le primaire, mais oublie de changer le Serial du SOA. Que se passe-t-il ?",
  "explanation": "Le Serial est le numéro de version de la zone. Exemple : le primaire et les secondaires sont en version 42. Tu changes l'adresse de www, mais tu laisses 42. Les secondaires demandent « quelle version ? », lisent 42 et gardent l'ancienne adresse. Les visiteurs reçoivent alors l'ancienne ou la nouvelle adresse, selon le serveur interrogé. Il fallait passer à 43.",
  "source": "RFC 1034, section 4.3.5 ; RFC 1035, section 3.3.13",
  "level": "avance",
  "options": [
   "Le serveur primaire refuse toutes les requêtes",
   "La zone parente supprime la délégation",
   "Les résolveurs vident leur cache pour cette zone",
   "Les serveurs secondaires gardent l'ancienne version"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : il a bien chargé la nouvelle version et la sert normalement. Le problème est chez les autres serveurs.",
   "Faux : le parent connaît seulement les noms des serveurs de la zone. Il n'en suit pas les versions.",
   "Faux : un résolveur vide son cache selon le TTL de chaque donnée. Il ne regarde pas ce numéro.",
   "Juste : chaque secondaire compare son Serial à celui du primaire. Les deux numéros sont égaux, il en déduit que rien n'a changé et ne copie rien."
  ],
  "fiche": "dns--02-enregistrements"
 },
 {
  "id": "dns-07",
  "category": "dns",
  "theme": "Enregistrements",
  "question": "Un domaine publie en DNS un enregistrement SPF, la liste des serveurs autorisés à envoyer son courrier. Que signifie « ~all » à la fin ?",
  "explanation": "Un SPF se lit de gauche à droite : d'abord les serveurs autorisés, puis « all », qui veut dire « tous les autres ». Le signe placé devant all donne le verdict pour ces autres serveurs. Avec « ~all », un message venu d'un serveur inconnu est souvent accepté, mais marqué comme suspect ou placé dans les indésirables. C'est un réglage prudent, quand on n'est pas sûr d'avoir listé tous ses serveurs.",
  "source": "RFC 7208, sections 2.6 et 5.1",
  "level": "avance",
  "options": [
   "Un serveur absent de la liste n'est probablement pas autorisé",
   "Le domaine ne se prononce pas sur les autres serveurs",
   "Un serveur absent de la liste n'est assurément pas autorisé",
   "Tous les serveurs sont autorisés à envoyer pour ce domaine"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : le signe ~ exprime un doute, un échec modéré : « ce serveur n'est sans doute pas à nous ».",
   "Faux : ce serait « ?all ». Le domaine ne donne alors aucun avis, ni bon ni mauvais.",
   "Faux : ce serait « -all ». Le signe moins exprime un échec net : le message peut être rejeté.",
   "Faux : ce serait « +all ». La liste ne servirait alors plus à rien, puisque tout le monde serait accepté."
  ],
  "fiche": "dns--02-enregistrements"
 },
 {
  "id": "dns-08",
  "category": "dns",
  "theme": "Résolution",
  "question": "Un résolveur ne connaît encore rien de .fr. Il demande l'adresse de www.exemple.fr à un serveur racine. Que reçoit-il ?",
  "explanation": "Chaque niveau connaît seulement le niveau du dessous. Le résolveur demande donc trois fois. À la racine : « va voir les serveurs de .fr ». À .fr : « va voir les serveurs de exemple.fr ». À exemple.fr : « voici l'adresse ». Il garde ces réponses en cache. La prochaine fois, il pourra s'adresser directement à .fr ou à exemple.fr.",
  "source": "RFC 1034, section 4.3.1 ; RFC 9499, section 4",
  "level": "base",
  "options": [
   "La liste des serveurs qui font autorité pour .fr",
   "La liste des serveurs qui font autorité pour exemple.fr",
   "Une erreur, car la racine ne traite que les TLD",
   "L'adresse de www.exemple.fr, trouvée par la racine"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : la racine ne connaît pas la réponse, mais elle sait qui peut avancer. Cette réponse s'appelle un renvoi.",
   "Faux : la racine connaît seulement les TLD, comme .fr ou .com. Elle ignore si exemple.fr existe.",
   "Faux : la question est normale pour elle. Elle y répond par un renvoi, pas par une erreur.",
   "Faux : la racine ne cherche jamais à la place des autres : elle ne fait pas de récursion."
  ],
  "fiche": "dns--03-resolution-et-cache"
 },
 {
  "id": "dns-09",
  "category": "dns",
  "theme": "Résolution",
  "question": "Pour trouver l'adresse d'un site, un ordinateur, son résolveur et des serveurs de noms s'échangent des requêtes DNS. Qui fait habituellement une requête récursive, et à qui ?",
  "explanation": "Récursive veut dire : « donne-moi le résultat ». Itérative veut dire : « donne-moi au moins l'étape suivante ». Ton ordinateur pose une seule question à son résolveur et attend. Le résolveur fait alors le travail : il interroge la racine, puis .fr, puis exemple.fr, et te rend l'adresse. C'est comme confier une recherche à un bibliothécaire, qui va lui-même de rayon en rayon.",
  "source": "RFC 9499, section 6",
  "level": "base",
  "options": [
   "Le résolveur, à un serveur racine",
   "La machine de l'utilisateur, à son résolveur",
   "Un serveur racine, à un serveur de TLD",
   "Le serveur primaire, à ses serveurs secondaires"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : la racine lui répond par un renvoi vers .fr, par exemple. C'est une étape itérative : au résolveur de continuer.",
   "Juste : elle demande une réponse finale : « trouve-moi l'adresse, je ne veux pas chercher moi-même ».",
   "Faux : un serveur racine répond à partir de ses propres données. Il ne pose pas de question à d'autres.",
   "Faux : entre eux, ils copient la zone entière par un transfert. Ils ne cherchent pas un nom pour un client."
  ],
  "fiche": "dns--03-resolution-et-cache"
 },
 {
  "id": "dns-10",
  "category": "dns",
  "theme": "Cache",
  "question": "L'adresse IP d'un site doit changer dans trois jours. Les résolveurs gardent l'ancienne en cache 24 heures (son TTL). Comment réduire la durée pendant laquelle certains visiteurs iront encore à l'ancienne adresse ?",
  "explanation": "Un cache applique le TTL reçu avec sa copie. Il n'apprend une baisse qu'à la copie suivante. Exemple : lundi, tu passes le TTL de 24 heures à 5 minutes. Mardi, toutes les anciennes copies ont expiré et chaque résolveur a repris une copie valable 5 minutes. Jeudi, tu changes l'adresse : au bout de 5 minutes environ, tout le monde a la nouvelle. Tu peux ensuite remonter le TTL.",
  "source": "RFC 1034, section 3.6 ; RFC 2181, section 8",
  "level": "base",
  "options": [
   "Baisser le TTL au moins 24 heures avant le changement",
   "Demander à la racine de vider ses caches",
   "Baisser le TTL au moment même du changement",
   "Augmenter le TTL juste avant le changement"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : au moment du changement, toutes les copies gardées 24 heures auront déjà été remplacées par des copies de courte durée.",
   "Faux : chaque cache appartient à son résolveur. La racine ne peut pas les vider, et tu ne peux pas vider tous ceux du monde.",
   "Faux : c'est trop tard : une copie prise une heure avant porte encore l'ancien TTL et reste en cache 23 heures.",
   "Faux : les caches garderaient l'ancienne adresse encore plus longtemps, c'est l'effet inverse."
  ],
  "fiche": "dns--03-resolution-et-cache"
 },
 {
  "id": "dns-11",
  "category": "dns",
  "theme": "Cache",
  "question": "Le nom exemple.fr a une adresse IPv4, mais pas d'adresse IPv6. Que répond le serveur à une requête AAAA ?",
  "explanation": "Il faut distinguer deux absences. « Ce nom n'existe pas » donne NXDOMAIN. « Ce nom existe, mais pas avec ce type » donne NOERROR et zéro réponse. La différence compte : après un NXDOMAIN, le résolveur considère que le nom n'a rien, même pas d'adresse IPv4, et le site deviendrait inaccessible. La réponse contient aussi le SOA de la zone, qui dit combien de temps garder cette absence en cache.",
  "source": "RFC 2308, sections 2 et 5",
  "level": "avance",
  "options": [
   "SERVFAIL, avec une réponse vide",
   "NXDOMAIN, avec le SOA de la zone",
   "NOERROR, avec l'adresse IPv4 à la place",
   "NOERROR, avec une réponse vide"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : SERVFAIL signale que la recherche a échoué. Ici, elle a réussi : la réponse est « il n'y en a pas ».",
   "Faux : NXDOMAIN voudrait dire que exemple.fr n'existe pas du tout. C'est faux, puisqu'il a une adresse IPv4.",
   "Faux : le client a demandé un AAAA. S'il veut l'adresse IPv4, il pose une autre question, de type A.",
   "Juste : le nom existe, mais pas avec ce type. On appelle ce cas NODATA, mais ce n'est pas un code : le serveur répond NOERROR, sans aucune ligne de réponse."
  ],
  "fiche": "dns--07-codes-de-reponse"
 },
 {
  "id": "dns-12",
  "category": "dns",
  "theme": "DNS inverse",
  "question": "Le DNS inverse sert à trouver un nom à partir d'une adresse IP. Quel nom interroge-t-on pour trouver le PTR de 192.0.2.17 ?",
  "explanation": "Un nom de domaine va du particulier au général : www, puis exemple, puis fr. Une adresse IP va dans l'autre sens : 192 désigne un grand bloc, 17 désigne une seule machine. On la retourne donc pour l'écrire comme un nom. L'avantage : celui qui possède le bloc 192.0.2 reçoit la zone 2.0.192.in-addr.arpa. par délégation, et gère lui-même les noms de toutes ses machines.",
  "source": "RFC 1035, section 3.5",
  "level": "avance",
  "options": [
   "192.0.2.17.arpa.",
   "17.2.0.192.in-addr.arpa.",
   "192.0.2.17.in-addr.arpa.",
   "17.2.0.192.ip6.arpa."
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : il manque in-addr, et les nombres sont dans le mauvais ordre.",
   "Juste : on inverse les quatre nombres, puis on ajoute in-addr.arpa, le domaine réservé aux adresses IPv4.",
   "Faux : les nombres doivent être inversés, car un nom DNS commence par la partie la plus précise.",
   "Faux : ip6.arpa est le domaine des adresses IPv6. Une adresse IPv4 n'y figure pas."
  ],
  "fiche": "dns--04-inverse-et-attaques"
 },
 {
  "id": "dns-13",
  "category": "dns",
  "theme": "DNS inverse",
  "question": "Tu loues un serveur chez un hébergeur et tu possèdes le domaine exemple.fr. Un enregistrement PTR associe un nom à l'adresse IP du serveur. Qui peut le créer ?",
  "explanation": "Il y a deux sens, donc deux zones et deux propriétaires. Du nom vers l'adresse : la zone exemple.fr, qui est à toi. De l'adresse vers le nom : la zone inverse, qui est à l'hébergeur. Tu lui demandes donc de créer le PTR, souvent par un réglage de son interface. C'est important pour un serveur de courrier : beaucoup de destinataires se méfient d'une adresse sans nom.",
  "source": "RFC 1035, section 3.5 ; RFC 2317",
  "level": "avance",
  "options": [
   "Le bureau d'enregistrement où exemple.fr a été acheté",
   "Le registre de .fr, sur demande du titulaire du nom",
   "Toi-même, en ajoutant une ligne dans la zone exemple.fr",
   "Le détenteur du bloc d'adresses, en général l'hébergeur"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : il t'a vendu un nom. Il n'a aucun droit sur l'adresse IP de ton serveur.",
   "Faux : .fr gère des noms en .fr. Or le nom interrogé se termine par in-addr.arpa.",
   "Faux : personne n'irait le lire là. Pour l'adresse 192.0.2.17, un résolveur interroge 17.2.0.192.in-addr.arpa., pas exemple.fr.",
   "Juste : le nom interrogé est construit avec l'adresse IP. La zone inverse appartient donc à celui qui détient les adresses."
  ],
  "fiche": "dns--04-inverse-et-attaques"
 },
 {
  "id": "dns-14",
  "category": "dns",
  "theme": "Attaques",
  "question": "Un attaquant tente de faire garder une fausse adresse à un résolveur DNS, en lui envoyant de fausses réponses. Quelles mesures rendent ce cache poisoning (empoisonnement de cache) plus difficile ?",
  "explanation": "Le résolveur accepte la première réponse qui a la bonne question, le bon identifiant et le bon port. L'attaquant doit donc deviner, avant l'arrivée de la vraie réponse. L'identifiant seul n'offre que 65 536 possibilités, ce qui est peu. Un port tiré au hasard multiplie ce nombre par plusieurs dizaines de milliers. DNSSEC va plus loin : même bien devinée, une fausse réponse n'a pas la bonne signature.",
  "source": "RFC 5452, sections 3, 6 et 9.2",
  "level": "avance",
  "options": [
   "Garder toutes les réponses en cache plus longtemps que leur TTL",
   "Accepter les requêtes récursives de tout Internet",
   "Ignorer les données sans rapport avec le domaine interrogé",
   "Choisir un port source imprévisible pour chaque requête"
  ],
  "answers": [
   2,
   3
  ],
  "options_explanations": [
   "Faux : une fausse réponse déjà en cache y resterait plus longtemps. De plus, la norme demande de respecter le TTL.",
   "Faux : l'attaquant pourrait alors déclencher lui-même autant de recherches qu'il veut, et tenter sa chance à chaque fois.",
   "Juste : une réponse sur exemple.fr pourrait ajouter en passant « et voici l'adresse de banque.fr ». Le résolveur doit jeter cet ajout.",
   "Juste : la fausse réponse doit arriver sur le bon port. S'il change à chaque requête, l'attaquant doit le deviner en plus de l'identifiant."
  ],
  "fiche": "dns--04-inverse-et-attaques"
 },
 {
  "id": "dns-15",
  "category": "dns",
  "theme": "Origine",
  "question": "Avant le DNS, un fichier central, hosts.txt, associait les noms et les adresses de toutes les machines. Quels défauts ont conduit à le remplacer ?",
  "explanation": "Imagine un annuaire papier unique, que chaque habitant recopie en entier à chaque déménagement. Cela marche pour un village, pas pour un pays. Le DNS supprime la copie complète : chaque organisation tient à jour sa propre partie, et on lui pose une question seulement quand on en a besoin.",
  "source": "RFC 1034, section 2.1",
  "level": "base",
  "options": [
   "Les copies étaient souvent déjà périmées à leur arrivée",
   "Sa distribution demandait trop de trafic quand le réseau grandissait",
   "Il ne pouvait contenir qu'un seul nom par adresse",
   "Il empêchait d'utiliser un nom sans connexion permanente"
  ],
  "answers": [
   0,
   1
  ],
  "options_explanations": [
   "Juste : pendant qu'on distribuait une version, des machines avaient déjà changé de nom ou d'adresse.",
   "Juste : chaque nouvelle machine allongeait le fichier, et augmentait aussi le nombre de copies à envoyer. Le trafic grandissait donc deux fois.",
   "Faux : une machine pouvait avoir plusieurs noms, il suffisait de les écrire sur sa ligne.",
   "Faux : au contraire, chacun gardait une copie du fichier. On pouvait donc y chercher un nom sans connexion."
  ],
  "fiche": "dns--05-place-dans-la-pile"
 },
 {
  "id": "dns-16",
  "category": "dns",
  "theme": "Place dans la pile",
  "question": "Dans la pile de protocoles TCP/IP, à quelle couche appartient le DNS, et pourquoi ?",
  "explanation": "Pour classer un protocole, demande-toi sur quoi il s'appuie. Une requête DNS est transportée par UDP, lui-même transporté par IP, lui-même transporté par Ethernet ou par le Wi-Fi. Le DNS est donc tout en haut. Ce qui trompe, c'est qu'il aide le réseau. Mais c'est un service ordinaire, rendu par des programmes sur des serveurs ; les routeurs relaient les paquets sans lui.",
  "source": "RFC 1034, section 2.4 ; RFC 1035, section 4.2",
  "level": "base",
  "options": [
   "Liaison, car il sert avant tout envoi",
   "Transport, car il utilise le port 53",
   "Réseau, car il fournit des adresses IP",
   "Application, car il s'appuie sur UDP et TCP"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : l'ordre dans le temps ne donne pas la couche. La requête DNS doit elle-même traverser transport, réseau et liaison.",
   "Faux : le port 53 désigne justement un programme placé au-dessus du transport. Un protocole de transport n'a pas de port à lui.",
   "Faux : il fournit des adresses, mais il n'achemine aucun paquet. C'est ce travail qui définit la couche réseau.",
   "Juste : il confie ses questions à UDP ou à TCP, comme le fait un navigateur. Il est donc au-dessus de la couche transport."
  ],
  "fiche": "dns--05-place-dans-la-pile"
 },
 {
  "id": "dns-17",
  "category": "dns",
  "theme": "Place dans la pile",
  "question": "Dans quels cas une requête DNS passe-t-elle par TCP ?",
  "explanation": "Par défaut, le DNS choisit UDP : une question, une réponse, sans ouvrir de connexion. C'est rapide. Mais un message UDP a une taille limitée. Si la réponse dépasse, le serveur envoie ce qui tient, avec le bit TC (réponse tronquée). Le client ouvre alors une connexion TCP et repose la même question. Un serveur doit donc accepter TCP, et un pare-feu qui bloque le port 53 en TCP provoque des pannes étranges.",
  "source": "RFC 7766, sections 1, 4 et 5",
  "level": "avance",
  "options": [
   "La zone demandée est signée par DNSSEC",
   "Le nom demandé n'existe pas",
   "Un serveur secondaire copie une zone entière",
   "La réponse UDP est arrivée tronquée"
  ],
  "answers": [
   2,
   3
  ],
  "options_explanations": [
   "Faux : une signature allonge la réponse, mais elle tient souvent encore dans UDP. Seule une réponse tronquée impose TCP.",
   "Faux : « ce nom n'existe pas » est une réponse courte. Elle tient en général dans UDP.",
   "Juste : copier une zone, c'est transférer des milliers de lignes sans en perdre une seule. TCP le garantit, pas UDP.",
   "Juste : UDP n'a pas pu tout transporter. Le bit TC de la réponse le signale, et le client recommence avec TCP."
  ],
  "fiche": "dns--05-place-dans-la-pile"
 },
 {
  "id": "dns-18",
  "category": "dns",
  "theme": "Résolution",
  "question": "L'outil dig interroge un serveur DNS. Sa réponse affiche « flags: qr rd », mais pas « ra ». Que peut-on en conclure sur ce serveur ?",
  "explanation": "Les flags se lisent comme un court dialogue. qr : ce message est une réponse. rd : le client voulait que le serveur cherche à sa place. ra absent : le serveur ne propose pas ce service. Il donne donc seulement ce qu'il sait, en général un renvoi vers d'autres serveurs. C'est ce que tu vois en interrogeant un serveur racine ou un serveur de .fr. Ton résolveur habituel, lui, affiche ra.",
  "source": "RFC 1035, section 4.1.1 ; RFC 9499, section 6",
  "level": "avance",
  "options": [
   "Le client a posé la question deux fois et reçu une seule réponse",
   "Le serveur propose la récursion, mais le client ne l'a pas demandée",
   "Le serveur fait autorité sur la zone, donc la récursion est inutile",
   "Le client a demandé la récursion, mais ce serveur ne la propose pas"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : ces lettres ne comptent rien. qr signifie seulement « ceci est une réponse ».",
   "Faux : c'est l'inverse : rd est la demande du client, et elle est bien présente.",
   "Faux : l'autorité est signalée par aa. Ce flag n'est pas affiché, on ne peut donc pas conclure cela.",
   "Juste : rd vient de la question : « cherche pour moi ». ra viendrait du serveur : « je sais le faire ». Il est absent."
  ],
  "fiche": "dns--06-outil-dig"
 },
 {
  "id": "dns-19",
  "category": "dns",
  "theme": "Attaques",
  "question": "Un attaquant est sur le même Wi-Fi ouvert que sa victime. Pourquoi peut-il facilement falsifier une réponse DNS ?",
  "explanation": "Voici la scène. La victime demande l'adresse de banque.fr. L'attaquant voit passer la question et répond aussitôt avec sa propre adresse, en recopiant l'identifiant et le port. La victime accepte la première réponse qui correspond à sa question. La vraie arrive quelques millisecondes plus tard et elle est ignorée. À distance, l'attaquant devrait deviner ces valeurs. Ici, il les lit.",
  "source": "RFC 3833, sections 2.1 et 2.2",
  "level": "avance",
  "options": [
   "Il peut modifier la zone sur le serveur faisant autorité",
   "Il voit la requête et peut répondre avant le vrai résolveur",
   "Il peut réduire le TTL de la réponse envoyée par le résolveur",
   "Il connaît la clé privée qui protège les réponses DNS"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : la vraie zone est sur un serveur lointain. Partager le Wi-Fi de la victime ne donne aucun accès à ce serveur.",
   "Juste : il lit dans la requête l'identifiant et le port à imiter. Il est aussi tout proche, donc sa réponse arrive la première.",
   "Faux : il ne touche pas à la vraie réponse. Il en fabrique une autre, qui arrive avant.",
   "Faux : il n'y a pas de clé à connaître : une réponse DNS classique n'est ni signée ni chiffrée."
  ],
  "fiche": "dns--04-inverse-et-attaques"
 },
 {
  "id": "dns-20",
  "category": "dns",
  "theme": "Outil dig",
  "question": "L'outil dig interroge un serveur DNS et affiche les flags (drapeaux) de la réponse. Que signale le flag « aa » ?",
  "explanation": "aa veut dire authoritative answer (réponse faisant autorité). Si tu interroges ton résolveur habituel, tu ne le vois presque jamais : il te donne une copie, peut-être ancienne. Pour connaître la valeur actuelle, demande-la à la source : « dig @ns1.exemple.fr www.exemple.fr ». Si aa apparaît, la réponse vient bien d'un serveur responsable de la zone. C'est utile pour vérifier un changement tout récent.",
  "source": "RFC 1035, section 4.1.1 ; manuel de dig (BIND 9)",
  "level": "base",
  "options": [
   "La réponse contient plusieurs adresses",
   "Le serveur accepte les requêtes récursives",
   "La réponse a été vérifiée avec DNSSEC",
   "Le serveur qui répond fait autorité sur le nom demandé"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : aucun flag ne l'indique. dig affiche ce nombre à côté, après le mot ANSWER.",
   "Faux : ce serait le flag ra, comme recursion available (récursion disponible).",
   "Faux : ce serait le flag ad, posé par un résolveur qui a validé les signatures.",
   "Juste : il répond à partir du fichier de la zone, dont il est responsable. Ce n'est pas une copie gardée en cache."
  ],
  "fiche": "dns--06-outil-dig"
 },
 {
  "id": "dns-21",
  "category": "dns",
  "theme": "Outil dig",
  "question": "Un nom de domaine ne répond plus. Quelle commande permet de suivre les délégations DNS une à une, depuis la racine ?",
  "explanation": "L'affichage montre la chaîne : la racine renvoie vers .fr, .fr renvoie vers les serveurs de exemple.fr, qui donnent l'adresse. Si la chaîne s'arrête, on sait où chercher. Exemple : .fr renvoie vers ns1.ancien-hebergeur.com, qui ne répond plus. La panne est donc dans la délégation, à corriger auprès du bureau d'enregistrement, et non dans la zone elle-même.",
  "source": "manuel de dig (BIND 9) ; RFC 1034, section 5.3.3",
  "level": "base",
  "options": [
   "dig +trace www.exemple.fr",
   "dig +short www.exemple.fr",
   "dig @8.8.8.8 www.exemple.fr",
   "dig -x www.exemple.fr"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : dig interroge lui-même la racine, puis .fr, puis exemple.fr, et affiche chaque réponse.",
   "Faux : cette option raccourcit l'affichage : seule la réponse finale est montrée, sans les étapes.",
   "Faux : cette commande pose la question à un seul résolveur, ici celui de Google. On voit son résultat, pas son chemin.",
   "Faux : cette option attend une adresse IP et cherche le nom qui lui correspond."
  ],
  "fiche": "dns--06-outil-dig"
 },
 {
  "id": "dns-22",
  "category": "dns",
  "theme": "Rôle",
  "question": "Quelle description du DNS est la plus juste ?",
  "explanation": "Une base de données : on pose une question précise, un nom et un type, et on reçoit une valeur. Répartie : la racine connaît les TLD, .fr connaît ses domaines, exemple.fr connaît ses machines. Chaque enregistrement a un nom, un type, une valeur et un TTL, par exemple : www.exemple.fr, type A, 192.0.2.17, à garder 3600 secondes.",
  "source": "RFC 1034, sections 2.2 et 3.6",
  "level": "base",
  "options": [
   "Un annuaire tenu par les opérateurs, qui associe des adresses IP à leurs abonnés",
   "Une base de données centrale, qui associe chaque machine à une adresse IP",
   "Une base de données répartie, qui associe des noms à des enregistrements de plusieurs types",
   "Un protocole de routage, qui associe chaque nom à un chemin dans le réseau"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : c'est le rôle d'un registre d'adresses. Le DNS part en général d'un nom, pas d'un abonné.",
   "Faux : aucun serveur ne contient tout. Chaque organisation garde ses propres données sur ses serveurs.",
   "Juste : pour un même nom, on trouve par exemple une adresse avec le type A, ou un serveur de courrier avec le type MX.",
   "Faux : le DNS donne l'adresse d'arrivée. Trouver le chemin jusqu'à elle est le travail des routeurs."
  ],
  "fiche": "dns--01-espace-de-noms"
 },
 {
  "id": "dns-23",
  "category": "dns",
  "theme": "Codes de réponse",
  "question": "Un résolveur DNS répond SERVFAIL quand on lui demande l'adresse de www.exemple.fr. Que sait-on alors de ce nom ?",
  "explanation": "Compare avec un appel à un standard. NXDOMAIN : « cette personne ne travaille pas ici ». SERVFAIL : « le service ne décroche pas, je ne peux rien vous dire ». Les causes courantes sont des serveurs de la zone en panne, une délégation vers de mauvais serveurs, ou une signature DNSSEC invalide. Le nom peut donc très bien exister et fonctionner de nouveau plus tard.",
  "source": "RFC 1035, section 4.1.1 ; RFC 9520, section 2",
  "level": "base",
  "options": [
   "Rien de sûr, car le résolveur n'a pas réussi à obtenir la réponse",
   "Il existe, mais il n'a pas d'adresse du type demandé au résolveur",
   "Il existe, mais le résolveur a pour règle de ne pas le donner",
   "Il n'existe pas, car le serveur de la zone l'a confirmé au résolveur"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : SERVFAIL parle de la recherche, pas du nom. Le résolveur dit seulement : « je n'ai pas réussi ».",
   "Faux : ce serait NOERROR sans aucune réponse. Là aussi, il aurait fallu joindre la zone.",
   "Faux : un refus volontaire donne plutôt REFUSED.",
   "Faux : ce serait NXDOMAIN. Il faut pour cela une réponse claire d'un serveur de la zone."
  ],
  "fiche": "dns--07-codes-de-reponse"
 },
 {
  "id": "dns-24",
  "category": "dns",
  "theme": "Codes de réponse",
  "question": "Depuis chez toi, tu demandes l'adresse d'un site au résolveur DNS d'un opérateur dont tu n'es pas client. Il répond REFUSED. Quelle est l'explication la plus probable ?",
  "explanation": "REFUSED est une décision, pas une panne. Le résolveur fonctionne, mais il réserve son service à ses clients. Il a une bonne raison : un open resolver (résolveur ouvert), accessible à tout Internet, peut servir dans une attaque. L'attaquant lui envoie de petites questions au nom de sa victime, qui reçoit de grosses réponses. Pour toi, la solution est simple : utilise le résolveur de ton propre opérateur, ou un résolveur public.",
  "source": "RFC 1035, section 4.1.1 ; RFC 8914, section 4.19",
  "level": "base",
  "options": [
   "Ce résolveur ne sert que les clients de son opérateur",
   "Les serveurs du site demandé sont en panne",
   "Le nom du site n'existe pas ou n'existe plus",
   "Ta question est arrivée abîmée jusqu'au résolveur"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : il reconnaît que ton adresse ne vient pas de son réseau et refuse aussitôt, sans chercher le nom.",
   "Faux : il aurait cherché, puis constaté l'échec : le code serait SERVFAIL.",
   "Faux : pour répondre NXDOMAIN, il aurait dû faire la recherche. Ici, il ne l'a même pas commencée.",
   "Faux : pour un message illisible, le code prévu est FORMERR."
  ],
  "fiche": "dns--07-codes-de-reponse"
 },
 {
  "id": "dns-25",
  "category": "dns",
  "theme": "Codes de réponse",
  "question": "Un site web ne s'affiche pas. L'outil dig interroge le DNS et montre « status: NOERROR » et une adresse IP. Que peut-on en conclure ?",
  "explanation": "Pour afficher un site, il faut trouver son adresse, puis joindre le serveur, puis recevoir la page. NOERROR avec une adresse valide la première étape seulement. On vérifie donc la suite : l'adresse est-elle la bonne ? Elle peut être ancienne si elle vient d'un cache. Le serveur répond-il ? Le port 443 est-il ouvert ? C'est comme avoir le bon numéro de téléphone : cela ne prouve pas que quelqu'un va décrocher.",
  "source": "RFC 1035, section 4.1.1",
  "level": "base",
  "options": [
   "La réponse est authentique, car elle a été validée par DNSSEC",
   "Le serveur web fonctionne, la panne vient donc du navigateur",
   "Le nom est mal écrit, mais le DNS a proposé le plus proche",
   "La résolution du nom fonctionne, il faut chercher la panne ailleurs"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : NOERROR ne dit rien de l'authenticité. Une validation DNSSEC se voit au flag ad.",
   "Faux : le DNS donne l'adresse du serveur web sans jamais le contacter. Le serveur peut être éteint.",
   "Faux : le DNS ne corrige pas les fautes. Un nom mal écrit donne en général NXDOMAIN.",
   "Juste : dig a reçu une adresse : le DNS a fait son travail. La suite dépend du réseau et du serveur web."
  ],
  "fiche": "dns--07-codes-de-reponse"
 },
 {
  "id": "dns-26",
  "category": "dns",
  "theme": "Codes de réponse",
  "question": "Un vieux serveur DNS reçoit un message dont il ne comprend pas la structure. Quel code de réponse est prévu pour ce cas ?",
  "explanation": "Classe ces codes selon le moment du blocage. Je n'arrive pas à lire : FORMERR. J'ai lu, mais je ne sais pas faire cette opération : NOTIMP. Je sais faire, mais je ne veux pas : REFUSED. Je veux bien, mais j'ai échoué : SERVFAIL. Un FORMERR révèle souvent un logiciel ancien, qui ne comprend pas une extension récente du DNS, ou un équipement qui abîme les messages en route.",
  "source": "RFC 1035, section 4.1.1 ; RFC 8906, sections 3.1.3 et 3.1.4",
  "level": "base",
  "options": [
   "REFUSED",
   "SERVFAIL",
   "FORMERR",
   "NOTIMP"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : le serveur a compris la question, mais ses règles lui interdisent d'y répondre.",
   "Faux : le serveur a compris la question, mais un problème l'empêche de trouver la réponse.",
   "Juste : ce code annonce une erreur de format : le serveur n'arrive pas à découper le message pour le lire.",
   "Faux : le serveur a compris le message, mais l'opération demandée n'existe pas chez lui."
  ],
  "fiche": "dns--07-codes-de-reponse",
  "no_expand": [
   "FORMERR",
   "NOTIMP",
   "REFUSED",
   "SERVFAIL"
  ]
 },
 {
  "id": "dns-27",
  "category": "dns",
  "theme": "Codes de réponse",
  "question": "L'outil dig interroge un serveur DNS, attend quelques secondes, puis affiche qu'aucun serveur n'a pu être joint. Quel code de réponse le serveur a-t-il donné ?",
  "explanation": "Il faut séparer deux situations. Le serveur répond, même mal : le problème est dans le DNS, et le code aide à le trouver. Rien ne répond : la question ou la réponse n'est pas passée, ou le serveur DNS est arrêté. On vérifie alors l'adresse du serveur, son fonctionnement, la connexion, et le pare-feu qui bloque peut-être le port 53. Dans le premier cas dig affiche « status: », dans le second il affiche seulement qu'aucun serveur n'a pu être joint.",
  "source": "RFC 1035, section 4.1.1 ; manuel de dig (BIND 9)",
  "level": "base",
  "options": [
   "Aucun, car un code n'existe que dans une réponse reçue",
   "SERVFAIL, car le serveur a échoué à traiter la question",
   "REFUSED, car le serveur a ignoré volontairement la question",
   "NXDOMAIN, car le nom demandé n'a été trouvé nulle part"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : un code est écrit dans l'en-tête d'une réponse. Aucune réponse n'est arrivée, il n'y a donc aucun code.",
   "Faux : pour annoncer son échec, le serveur doit envoyer une réponse. Ici, il n'a rien envoyé, ou rien n'est arrivé.",
   "Faux : un serveur qui refuse avec ce code le dit dans une réponse. Le silence est autre chose.",
   "Faux : il faut qu'un serveur ait cherché, puis répondu : « ce nom n'existe pas »."
  ],
  "fiche": "dns--07-codes-de-reponse"
 },
 {
  "id": "dns-28",
  "category": "dns",
  "theme": "Codes de réponse",
  "question": "La zone .fr renvoie vers d'anciens serveurs, qui ne gèrent plus exemple.fr. Interrogés par un résolveur, ils répondent tous REFUSED. Quel code le résolveur donne-t-il normalement à son client ?",
  "explanation": "Cette panne arrive souvent après un changement d'hébergeur : la zone a déménagé, mais .fr indique toujours les anciens serveurs. On parle de délégation cassée. Le client voit SERVFAIL, qui ne dit pas pourquoi. Pour trouver la cause, on interroge soi-même un des serveurs indiqués, avec « dig @serveur exemple.fr ». On voit alors le REFUSED d'origine. Il faut faire corriger la liste des serveurs chez le bureau d'enregistrement.",
  "source": "RFC 9520, section 2.2 ; RFC 8914, section 4.21",
  "level": "avance",
  "options": [
   "NXDOMAIN, car aucun serveur ne connaît le nom",
   "REFUSED, car il recopie le code des serveurs",
   "NOERROR, car la zone .fr a répondu sans erreur",
   "SERVFAIL, car il n'a obtenu aucune donnée utile"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : ces serveurs disent « je ne m'occupe pas de cette zone », et non « ce nom n'existe pas ».",
   "Faux : les serveurs ont refusé la question du résolveur, pas celle du client. Le client a le droit d'utiliser ce résolveur : lui répondre REFUSED serait trompeur.",
   "Faux : .fr a seulement dit où chercher. La question du client reste sans réponse.",
   "Juste : il a frappé à toutes les portes sans obtenir de donnée. Il annonce donc son propre échec."
  ],
  "fiche": "dns--07-codes-de-reponse"
 },
 {
  "id": "dns-29",
  "category": "dns",
  "theme": "Codes de réponse",
  "question": "À 10 h 00, un résolveur reçoit NXDOMAIN pour blog.exemple.fr. Le SOA joint à la réponse a un TTL de 3600 secondes et un champ Minimum de 900. Le nom est créé à 10 h 05. Jusqu'à quand ce résolveur peut-il encore répondre NXDOMAIN ?",
  "explanation": "Une absence se garde en cache, elle aussi. Déroulons l'heure. 10 h 00 : « ce nom n'existe pas », gardé 15 minutes. 10 h 05 : tu crées le nom, mais le résolveur ne le sait pas. Jusqu'à 10 h 15, il répète sa réponse de 10 h 00. Ensuite, il repose la question et trouve le nom. Conseil pratique : crée un nom avant de l'essayer ou de le donner, sinon tu mets toi-même son absence en cache.",
  "source": "RFC 2308, sections 3 et 5",
  "level": "avance",
  "options": [
   "Jusqu'à 10 h 05",
   "Jusqu'à 11 h 00",
   "Jusqu'à 10 h 20",
   "Jusqu'à 10 h 15"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : personne ne prévient les caches quand un nom est créé. Le résolveur ignore ce changement.",
   "Faux : ce serait avec 3600 secondes. On retient la plus petite des deux valeurs, pas la plus grande.",
   "Faux : ce serait 15 minutes après la création. Or le compte part du moment où la réponse a été reçue, à 10 h 00.",
   "Juste : la durée de garde est la plus petite des deux valeurs : 900 secondes, soit 15 minutes, comptées depuis 10 h 00."
  ],
  "fiche": "dns--07-codes-de-reponse"
 },
 {
  "id": "dns-30",
  "category": "dns",
  "theme": "Codes de réponse",
  "question": "Un résolveur DNS répond SERVFAIL et ajoute une information EDE qui porte le numéro 7, « signature expirée ». À quoi sert cette information ?",
  "explanation": "Beaucoup de pannes différentes donnent le même SERVFAIL : serveurs éteints, délégation fausse, signature expirée. L'EDE ajoute un numéro qui précise la cause. Avec le numéro 7, l'administrateur sait tout de suite qu'il doit refaire signer sa zone, au lieu de vérifier le réseau et les serveurs. L'information peut accompagner n'importe quel code, même NOERROR, par exemple pour signaler une réponse ancienne servie depuis un cache.",
  "source": "RFC 8914, sections 2 et 3",
  "level": "avance",
  "options": [
   "À prouver au client que la réponse est authentique",
   "À préciser la cause, en complément du code SERVFAIL",
   "À remplacer le code SERVFAIL par un code plus récent",
   "À demander au client de recommencer sans validation"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : cette information n'est pas signée. Il ne faut pas s'y fier comme à une preuve, seulement comme à un indice.",
   "Juste : SERVFAIL seul ne dit pas pourquoi. Le numéro 7 ajoute : la signature DNSSEC a expiré.",
   "Faux : le code reste SERVFAIL dans l'en-tête. L'information voyage à part, dans une option de la réponse.",
   "Faux : elle explique ce qui s'est passé. Elle ne dit pas au client ce qu'il doit faire."
  ],
  "fiche": "dns--07-codes-de-reponse"
 },
 {
  "id": "sec-01",
  "category": "dnssec",
  "theme": "Objectifs",
  "question": "Un domaine active DNSSEC sur sa zone. Qu'est-ce que cela apporte à ceux qui l'interrogent avec un résolveur validant ?",
  "explanation": "DNSSEC, c'est une lettre ouverte avec un sceau : tout le monde peut la lire, mais personne ne peut la modifier sans briser le sceau. Exemple : un attaquant remplace l'adresse de banque.fr par la sienne. Le résolveur vérifie la signature, elle ne correspond pas, il refuse la réponse. Pour cacher les noms demandés, il faut un autre outil, comme DNS sur TLS ou DNS sur HTTPS.",
  "source": "RFC 4033, sections 3 et 4",
  "level": "base",
  "options": [
   "La confidentialité des noms demandés par l'utilisateur",
   "La preuve que les données n'ont pas été modifiées",
   "La protection des serveurs contre le déni de service",
   "La preuve que les données viennent bien de la zone"
  ],
  "answers": [
   1,
   3
  ],
  "options_explanations": [
   "Faux : DNSSEC signe, mais ne chiffre pas. Quelqu'un qui observe le réseau voit toujours quels noms tu demandes.",
   "Juste : si un seul caractère change en route, la signature ne correspond plus. C'est l'intégrité.",
   "Faux : une signature n'arrête pas une avalanche de requêtes. Les réponses signées, plus grosses, peuvent même aggraver une amplification.",
   "Juste : la réponse porte une signature que seule la zone a pu produire. C'est l'authentification de l'origine."
  ],
  "fiche": "dnssec--02-chaine-de-confiance"
 },
 {
  "id": "sec-02",
  "category": "dnssec",
  "theme": "Clés",
  "question": "Une zone DNSSEC utilise deux clés, la KSK et la ZSK, avec des rôles séparés. Que signe la KSK ?",
  "explanation": "La vérification suit un chemin. Le parent publie l'empreinte de la KSK : on sait donc que la KSK est la bonne. La KSK signe la liste des clés : on sait donc que la ZSK est la bonne. La ZSK signe l'adresse de www : on sait donc que l'adresse est la bonne. Dans cette organisation, le parent ne connaît que la KSK. On peut donc changer la ZSK sans le prévenir.",
  "source": "RFC 9499, section 10 ; RFC 6781, section 3.1",
  "level": "base",
  "options": [
   "L'ensemble des DNSKEY de la zone",
   "Les enregistrements A, MX et TXT",
   "Le DS publié dans la zone parente",
   "La seule ZSK, isolée des autres clés"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : la ZSK fait partie de cet ensemble. En le signant, la KSK dit : « voici les clés officielles de la zone ».",
   "Faux : les données de la zone sont signées par la ZSK. C'est le travail quotidien, laissé à cette clé.",
   "Faux : le DS est dans la zone parente. C'est donc le parent qui le signe, avec sa propre clé.",
   "Faux : on ne signe pas une clé isolée. La signature porte sur tout l'ensemble DNSKEY, KSK comprise."
  ],
  "fiche": "dnssec--02-chaine-de-confiance"
 },
 {
  "id": "sec-03",
  "category": "dnssec",
  "theme": "Clés",
  "question": "En DNSSEC, une zone peut utiliser une seule clé, ou bien deux clés aux rôles séparés, la KSK et la ZSK. Quel est l'intérêt d'en avoir deux ?",
  "explanation": "Une clé qui sert tous les jours est plus exposée, on veut donc pouvoir la changer facilement. C'est le cas de la ZSK. Changer la KSK est plus lourd : il faut transmettre un nouveau DS au parent, puis attendre. On la garde donc plus longtemps, mieux protégée. Avec une clé unique, chaque changement passerait par le parent. Certaines zones font pourtant ce choix, car il est plus simple au quotidien.",
  "source": "RFC 6781, section 3.1",
  "level": "avance",
  "options": [
   "Permettre au parent de signer les données de la zone fille",
   "Changer la clé qui signe les données sans rien demander au parent",
   "Utiliser un algorithme différent pour chaque type de donnée",
   "Garder secrète la clé publique qui vérifie les données"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : le parent signe le DS, dans sa propre zone. Il ne signe jamais les données de la zone fille.",
   "Juste : le parent connaît seulement la KSK. On peut donc changer la ZSK, qui signe les données, quand on veut.",
   "Faux : une clé signe la liste des clés, l'autre signe toutes les données. On ne choisit pas une clé par type : A et MX sont signés par la même ZSK.",
   "Faux : une clé publique est faite pour être publiée. Ce sont les clés privées qu'il faut cacher."
  ],
  "fiche": "dnssec--02-chaine-de-confiance"
 },
 {
  "id": "sec-04",
  "category": "dnssec",
  "theme": "DS",
  "question": "En DNSSEC, un enregistrement DS sert à faire confiance à la zone exemple.fr. Où se trouve-t-il, et qui le signe ?",
  "explanation": "Une garantie n'a de valeur que si elle vient de quelqu'un d'autre, déjà reconnu. Une carte d'identité est crédible parce que l'État la délivre, pas parce que tu l'as écrite. Ici, la racine garantit .fr, et .fr garantit exemple.fr. Le DS est donc une exception notable : il porte le nom de la zone fille, mais il appartient au parent.",
  "source": "RFC 4034, section 5 ; RFC 4035, section 2.4",
  "level": "base",
  "options": [
   "Dans la zone .fr, signé par exemple.fr",
   "Dans la zone exemple.fr, signé par exemple.fr",
   "Dans la zone .fr, signé par .fr",
   "Dans la zone racine, signé par la racine"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : exemple.fr n'a pas la clé de .fr. Une zone signe toujours ses propres données.",
   "Faux : la zone se garantirait elle-même. Un attaquant pourrait en faire autant avec sa propre clé.",
   "Juste : c'est .fr qui affirme : « la clé de exemple.fr a cette empreinte ». Sa signature engage donc .fr.",
   "Faux : la racine garantit ses propres filles, comme .fr et .com. Elle ne connaît pas exemple.fr."
  ],
  "fiche": "dnssec--02-chaine-de-confiance"
 },
 {
  "id": "sec-05",
  "category": "dnssec",
  "theme": "DS",
  "question": "En DNSSEC, un enregistrement DS relie une zone à sa zone parente. Quelle donnée contient-il ?",
  "explanation": "Le résolveur s'en sert comme d'un contrôle. Il reçoit la clé publique de exemple.fr, en calcule l'empreinte, puis la compare à celle du DS publié par .fr. Si les deux sont égales, la clé est la bonne. Si elles diffèrent, quelqu'un a pu glisser une fausse clé. Le DS indique aussi le key tag (étiquette de la clé), l'algorithme et le type d'empreinte, pour savoir quelle clé vérifier et comment.",
  "source": "RFC 4034, section 5.1.4",
  "level": "base",
  "options": [
   "La clé publique complète de la zone parente",
   "La signature des données de la zone fille",
   "L'empreinte d'une clé publique de la zone fille",
   "La clé privée de la zone fille, chiffrée par le parent"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : le parent publie sa propre clé dans son DNSKEY. Le DS parle de la clé de la fille.",
   "Faux : les signatures sont dans les RRSIG, à côté des données qu'elles protègent.",
   "Juste : une empreinte est un résumé court et fixe. Elle est calculée à partir du nom de la zone et du contenu de sa clé publique.",
   "Faux : une clé privée ne quitte jamais son propriétaire, même chiffrée. Avec elle, on pourrait tout signer."
  ],
  "fiche": "dnssec--02-chaine-de-confiance"
 },
 {
  "id": "sec-06",
  "category": "dnssec",
  "theme": "Chaîne de confiance",
  "question": "Un résolveur valide avec DNSSEC l'adresse de www.exemple.fr. De quelle donnée doit-il disposer à l'avance ?",
  "explanation": "Chaque niveau garantit le suivant. La clé de la racine permet de vérifier le DS de .fr, donc la clé de .fr. La clé de .fr permet de vérifier le DS de exemple.fr, donc sa clé, donc l'adresse de www. Mais qui garantit la racine ? Personne au-dessus d'elle. Il faut donc connaître sa clé à l'avance, et une seule suffit pour toutes les zones signées.",
  "source": "RFC 4035, section 5",
  "level": "base",
  "options": [
   "Le certificat TLS du site www.exemple.fr",
   "La KSK de .fr et celle de exemple.fr",
   "La KSK de la racine, ou son empreinte",
   "La ZSK de exemple.fr"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : ce certificat sert plus tard, quand le navigateur se connecte au site. DNSSEC ne l'utilise pas.",
   "Faux : il les reçoit pendant la recherche. Le DS du parent lui permet de vérifier chacune d'elles.",
   "Juste : c'est l'ancre de confiance, le point de départ. Elle est installée avec le logiciel du résolveur.",
   "Faux : il la trouve dans la zone exemple.fr et la vérifie grâce à la KSK de cette zone."
  ],
  "fiche": "dnssec--02-chaine-de-confiance"
 },
 {
  "id": "sec-07",
  "category": "dnssec",
  "theme": "Chaîne de confiance",
  "question": "La zone .fr est signée avec DNSSEC. Elle contient plusieurs lignes au sujet de sa fille exemple.fr : c'est la délégation. Lesquelles ne sont pas signées par .fr ?",
  "explanation": "La règle est simple : une zone signe ce dont elle est responsable. .fr répond du DS, pas de la liste des serveurs de exemple.fr. Un attaquant peut donc falsifier cette liste et envoyer le résolveur vers son propre serveur. Mais ce serveur devra fournir des données signées avec la clé annoncée par le DS. Il ne l'a pas, donc le résolveur rejette ses réponses.",
  "source": "RFC 4035, section 2.2",
  "level": "avance",
  "options": [
   "Les glue records (enregistrements de rattachement)",
   "La preuve qu'une délégation n'a pas de DS",
   "Les NS de la délégation",
   "Le DS de exemple.fr"
  ],
  "answers": [
   0,
   2
  ],
  "options_explanations": [
   "Juste : ces adresses sont une aide pour joindre les serveurs. .fr n'en est pas responsable non plus.",
   "Faux : dire « cette zone n'a pas de DS » est aussi une affirmation de .fr. Elle est signée, avec NSEC ou NSEC3.",
   "Juste : .fr les recopie pour orienter le résolveur, mais seule la zone exemple.fr en est responsable.",
   "Faux : le DS est la garantie donnée par .fr sur la clé de sa fille. Il est donc signé."
  ],
  "fiche": "dnssec--02-chaine-de-confiance"
 },
 {
  "id": "sec-08",
  "category": "dnssec",
  "theme": "Preuve d'absence",
  "question": "En DNSSEC, NSEC et NSEC3 servent à prouver qu'un nom n'existe pas. Quel inconvénient de NSEC a conduit à créer NSEC3 ?",
  "explanation": "Exemple avec NSEC : on demande un nom au hasard et le serveur répond « entre admin et blog, il n'y a rien ». On vient d'apprendre deux noms. On recommence juste après blog, et ainsi de suite. NSEC3 fait la même chose avec des empreintes : « entre 3a7f et 9c02, il n'y a rien ». Les noms ne sont plus lisibles directement. Mais on peut encore calculer l'empreinte de noms courants, comme admin ou test, et comparer.",
  "source": "RFC 4034, section 4 ; RFC 5155, section 1.1",
  "level": "avance",
  "options": [
   "On peut lister tous les noms de la zone",
   "La clé privée doit rester sur chaque serveur",
   "Les réponses négatives ne vont pas en cache",
   "Les réponses négatives ne sont pas signées"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : chaque NSEC dit « après ce nom, le suivant est celui-là ». En suivant la chaîne, on obtient toute la liste.",
   "Faux : les NSEC sont signés à l'avance. La clé privée peut donc rester à l'abri, loin des serveurs.",
   "Faux : elles vont en cache dans les deux cas, pour une durée calculée avec le SOA.",
   "Faux : elles sont signées dans les deux cas. C'est même le but de NSEC et de NSEC3."
  ],
  "fiche": "dnssec--03-prouver-l-absence"
 },
 {
  "id": "sec-09",
  "category": "dnssec",
  "theme": "Preuve d'absence",
  "question": "En DNSSEC, NSEC3 prouve qu'un nom n'existe pas à l'aide d'empreintes des noms. On peut répéter le calcul plusieurs fois (les itérations) et y ajouter une valeur, le sel. Quels réglages la RFC 9276 recommande-t-elle ?",
  "explanation": "Le but espéré était de ralentir quelqu'un qui essaie de deviner les noms. Mais son ordinateur calcule des milliards d'empreintes par seconde, et les noms courants sont vite trouvés. Le résolveur, lui, paie ce calcul à chaque preuve d'absence. Le coût est réel, la protection est faible : on règle donc tout à zéro. La même RFC conseille même NSEC, plus simple, si l'on n'a pas de raison précise d'utiliser NSEC3.",
  "source": "RFC 9276, section 3.1",
  "level": "avance",
  "options": [
   "500 itérations et un sel changé chaque jour",
   "100 itérations et un sel de 8 octets",
   "Aucune itération supplémentaire et aucun sel",
   "Aucune itération, mais un sel secret"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : un tel nombre fatigue les résolveurs. Certains traitent alors la zone comme non sécurisée, ou refusent de répondre.",
   "Faux : c'est une ancienne habitude. On la croyait utile, elle est désormais déconseillée.",
   "Juste : ces réglages font travailler les serveurs et les résolveurs, sans gêner vraiment un attaquant.",
   "Faux : le sel est publié dans la zone, car il faut le connaître pour faire le calcul. Il ne peut donc pas être secret."
  ],
  "fiche": "dnssec--03-prouver-l-absence"
 },
 {
  "id": "sec-10",
  "category": "dnssec",
  "theme": "Validation",
  "question": "La zone .fr est signée et prouve que exemple.fr n'a pas de DS. Comment un résolveur validant traite-t-il exemple.fr ?",
  "explanation": "Beaucoup de zones ne sont pas signées, et il faut bien pouvoir les joindre. Mais le résolveur doit distinguer deux cas. « Cette zone n'est pas signée » : c'est normal, on accepte. « Quelqu'un a effacé le DS pour me tromper » : c'est une attaque, on refuse. La preuve signée par .fr fait la différence. L'attaquant ne peut pas la fabriquer, car il n'a pas la clé de .fr.",
  "source": "RFC 4035, section 5.2 ; RFC 9499, section 11",
  "level": "avance",
  "options": [
   "Comme une zone inexistante : il répond NXDOMAIN au client",
   "Comme une zone validée : il active le flag (drapeau) AD",
   "Comme une zone non signée : il accepte ses réponses",
   "Comme une zone invalide : il répond SERVFAIL au client"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : la zone existe : .fr a bien une délégation vers ses serveurs. Il lui manque seulement le DS.",
   "Faux : AD annonce des signatures vérifiées. Ici, il n'y avait rien à vérifier.",
   "Juste : le parent prouve que exemple.fr n'a pas de protection. C'est l'état insecure (non sécurisé) : rien n'est vérifié, rien n'est bloqué.",
   "Faux : c'est l'état bogus (invalide). Il concerne une zone qui devrait être valide, mais dont une signature est fausse."
  ],
  "fiche": "dnssec--03-prouver-l-absence"
 },
 {
  "id": "sec-11",
  "category": "dnssec",
  "theme": "Pannes",
  "question": "Un résolveur qui valide DNSSEC renvoie SERVFAIL pour un nom. La même requête avec « dig +cd », qui désactive la validation, donne une adresse. Quelle est la cause la plus probable ?",
  "explanation": "C'est un test par élimination. La même question est posée deux fois et une seule chose change, la validation. Si le résultat change aussi, la validation est en cause. Il reste à trouver l'erreur : une signature RRSIG expirée, ou un DS chez le parent qui ne correspond plus aux DNSKEY de la zone, souvent après un changement de clé ou d'hébergeur. Attention, +cd sert au diagnostic, pas à contourner le problème : l'adresse obtenue n'est pas vérifiée.",
  "source": "RFC 4035, sections 3.2.2 et 5.5",
  "level": "avance",
  "options": [
   "La validation DNSSEC échoue",
   "Le serveur de la zone est arrêté",
   "Le nom n'existe pas",
   "Le TTL de l'adresse est trop court"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : sans validation, l'adresse arrive. Le nom et les serveurs vont donc bien, c'est la vérification qui bloque.",
   "Faux : sans serveur, il n'y aurait pas non plus d'adresse avec +cd, sauf si une copie se trouve en cache.",
   "Faux : un nom absent donnerait NXDOMAIN, avec ou sans validation.",
   "Faux : un TTL court oblige à redemander plus souvent. Il ne provoque pas d'échec."
  ],
  "fiche": "dnssec--04-exploitation-et-pannes"
 },
 {
  "id": "sec-12",
  "category": "dnssec",
  "theme": "Pannes",
  "question": "Une zone signée avec DNSSEC fonctionnait bien. Personne n'y touche pendant deux mois, et elle devient injoignable pour les résolveurs validants. Que s'est-il passé ?",
  "explanation": "Une signature DNSSEC ressemble à un ticket daté. Elle est souvent valable quelques semaines. Pourquoi une date ? Pour qu'un attaquant ne puisse pas ressortir une vieille réponse signée, avec une ancienne adresse. Le prix : il faut signer de nouveau régulièrement, même sans modification. On automatise donc cette tâche et on surveille les dates. Les résolveurs qui ne valident pas, eux, ne remarquent rien.",
  "source": "RFC 4034, section 3.1.5 ; RFC 4035, section 5.3.1",
  "level": "avance",
  "options": [
   "Son DS a expiré chez le parent",
   "Son SOA a expiré chez le parent",
   "Ses clés DNSKEY ont expiré",
   "Ses signatures ont expiré"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : un DS a un TTL, qui règle sa durée en cache, mais pas de date de fin.",
   "Faux : le SOA se trouve dans la zone elle-même, pas chez le parent.",
   "Faux : un DNSKEY ne contient aucune date. C'est la signature posée sur lui qui en a une.",
   "Juste : chaque RRSIG porte une date de fin. Si personne ne signe de nouveau, elle est dépassée, même si rien n'a changé."
  ],
  "fiche": "dnssec--04-exploitation-et-pannes"
 },
 {
  "id": "sec-13",
  "category": "dnssec",
  "theme": "Changement de clé",
  "question": "Une zone DNSSEC remplace sa KSK et fait mettre à jour le DS chez le parent. Pourquoi garder encore l'ancienne clé un certain temps ?",
  "explanation": "Le danger est de changer la serrure alors que des gens ont encore l'ancienne clé. L'ordre sûr est celui-ci. D'abord, on publie la nouvelle KSK à côté de l'ancienne. On attend le TTL des DNSKEY, pour que tous les caches connaissent la nouvelle clé. Ensuite, le parent remplace le DS. Puis on attend le TTL de l'ancien DS, par exemple une journée, le temps que toutes les copies disparaissent. Enfin, on retire l'ancienne KSK. À chaque instant, tout résolveur trouve ainsi une clé qui correspond à son DS.",
  "source": "RFC 6781, section 4.1.2 ; RFC 7583, section 3.3.1",
  "level": "avance",
  "options": [
   "Des résolveurs ont encore l'ancien DS en cache",
   "Le parent signe encore avec l'ancienne clé",
   "L'ancienne clé sert à chiffrer la nouvelle",
   "La nouvelle clé reste inactive pendant 30 jours"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : un résolveur qui a gardé l'ancien DS cherche la clé correspondante. S'il ne la trouve plus, il rejette toute la zone.",
   "Faux : le parent signe avec ses propres clés. Il ne possède pas celles de la zone fille.",
   "Faux : les clés publiques sont publiées telles quelles. DNSSEC ne chiffre rien.",
   "Faux : ce délai existe, mais pour les ancres de confiance suivies avec la RFC 5011, comme la clé de la racine."
  ],
  "fiche": "dnssec--04-exploitation-et-pannes"
 },
 {
  "id": "sec-14",
  "category": "dnssec",
  "theme": "Clé de la racine",
  "question": "Les résolveurs validants font confiance à une clé KSK de la racine du DNS. Quel événement a eu lieu dans la zone racine le 11 octobre 2026 ?",
  "explanation": "La clé de la racine est le point de départ de toute la validation. Un résolveur qui ne connaît pas la nouvelle clé ne peut plus rien valider. On avance donc lentement : publier la nouvelle clé, attendre que les résolveurs l'enregistrent, puis signer avec elle, et enfin retirer l'ancienne. C'est le deuxième changement de ce type, après celui du 11 octobre 2018.",
  "source": "IANA, Root KSK Rollover ; RFC 5011, section 2.4.1",
  "level": "avance",
  "options": [
   "La zone racine a été signée pour la première fois",
   "La KSK-2017 a été révoquée et retirée de la zone racine",
   "La KSK-2024 est apparue dans la zone racine pour la première fois",
   "La KSK-2024 a commencé à signer à la place de la KSK-2017"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : la racine est signée depuis 2010.",
   "Faux : cette étape vient après. La révocation est prévue en 2027.",
   "Faux : elle est apparue bien avant, le 11 janvier 2025, pour laisser aux résolveurs le temps de l'apprendre.",
   "Juste : les deux clés étaient déjà publiées. Ce jour-là, la nouvelle a pris le relais. Son key tag (étiquette) est 38696, celui de l'ancienne est 20326."
  ],
  "fiche": "dnssec--04-exploitation-et-pannes"
 },
 {
  "id": "sec-15",
  "category": "dnssec",
  "theme": "Objectifs",
  "question": "Une réponse DNS a été validée avec DNSSEC. Quel risque reste possible ?",
  "explanation": "Un escroc peut acheter banque-securite.fr, signer sa zone correctement, et y publier l'adresse de son faux site. DNSSEC dira, à juste titre : « oui, c'est bien l'adresse de banque-securite.fr ». C'est comme un annuaire exact : il te donne le bon numéro, pas un avis sur la personne qui répond. Il faut donc encore vérifier le nom du site soi-même.",
  "source": "RFC 4033, section 4",
  "level": "base",
  "options": [
   "L'adresse a été modifiée avant d'arriver au résolveur",
   "La réponse vient d'une zone qui n'est pas signée",
   "Le site situé à cette adresse est malveillant",
   "La réponse a été forgée par un tiers sans la clé de la zone"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : la signature ne correspondrait plus, et la validation échouerait.",
   "Faux : sans signature, il n'y aurait rien eu à valider. Or la réponse a été validée.",
   "Juste : DNSSEC garantit que l'adresse est bien celle publiée par la zone. Il ne dit rien du site qui se trouve à cette adresse.",
   "Faux : sans la clé privée de la zone, il ne peut pas produire une signature valide."
  ],
  "fiche": "dnssec--02-chaine-de-confiance"
 },
 {
  "id": "sec-16",
  "category": "dnssec",
  "theme": "Validation",
  "question": "Un ordinateur ne valide pas lui-même les signatures DNSSEC. Il fait confiance au résolveur, qui les valide pour lui. Quelle partie du trajet reste sans protection ?",
  "explanation": "Le résolveur a vérifié, puis il dit à ton ordinateur : « c'est bon », avec un simple flag dans la réponse. Ce flag n'est pas signé. Sur un Wi-Fi hostile, un attaquant peut donc écrire « c'est bon » sur une fausse réponse. Il y a deux solutions. L'ordinateur valide lui-même les signatures, ou bien il parle au résolveur dans un canal protégé, comme DNS sur TLS.",
  "source": "RFC 4035, sections 3.2.1 et 4.9 ; RFC 3225",
  "level": "avance",
  "options": [
   "Entre le serveur primaire et le secondaire",
   "Entre le résolveur et l'ordinateur",
   "Entre le résolveur et le serveur faisant autorité",
   "Entre le résolveur et la racine"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : si une copie était modifiée chez un secondaire, sa signature ne correspondrait plus. Le résolveur le verrait.",
   "Juste : l'ordinateur croit la réponse qu'il reçoit. Quelqu'un placé sur ce trajet, par exemple sur le Wi-Fi, peut la remplacer.",
   "Faux : c'est justement la partie protégée : le résolveur vérifie chaque signature.",
   "Faux : le résolveur vérifie les données de la racine avec la clé qu'il connaît déjà."
  ],
  "fiche": "dnssec--05-zone-signee-et-resolveur"
 },
 {
  "id": "sec-17",
  "category": "dnssec",
  "theme": "Signature",
  "question": "On reçoit un message accompagné d'une signature numérique. Comment vérifie-t-on cette signature ?",
  "explanation": "Alice signe. Elle calcule l'empreinte de son message, puis applique sa clé privée : c'est la signature. Bob vérifie. Il calcule lui-même l'empreinte du message reçu, puis contrôle avec la clé publique d'Alice que la signature correspond. Si le message a changé, l'empreinte change aussi et le contrôle échoue. Signer demande la clé privée, qu'une seule personne possède. Vérifier demande la clé publique, que tout le monde peut avoir.",
  "source": "RFC 4034, section 3.1.8.1 ; NIST FIPS 186-5",
  "level": "base",
  "no_expand": [
   "FIPS"
  ],
  "options": [
   "Avec une clé secrète partagée par les deux correspondants",
   "Avec la clé publique du signataire et les données reçues",
   "Avec la clé privée du signataire et les données reçues",
   "Avec la clé publique du destinataire et l'empreinte reçue"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : avec une clé partagée, chacun des deux aurait pu écrire le message. On ne saurait donc pas prouver lequel l'a fait.",
   "Juste : la clé publique permet de contrôler que cette signature va avec ces données, et avec ce signataire.",
   "Faux : la clé privée sert à signer. Si tu en avais besoin pour vérifier, tu pourrais aussi signer à sa place.",
   "Faux : la signature prouve qui envoie. Les clés du destinataire servent à autre chose, comme chiffrer un message pour lui."
  ],
  "fiche": "dnssec--01-cryptographie"
 },
 {
  "id": "sec-18",
  "category": "dnssec",
  "theme": "Cryptographie",
  "question": "Une fonction de hachage cryptographique transforme un fichier en une courte empreinte. Quelles propriétés attend-on d'elle ?",
  "explanation": "Une empreinte identifie un contenu, comme une empreinte digitale identifie une personne. Elle permet de signer vite : au lieu de signer un gros fichier, on signe ses 256 bits. C'est sûr à une condition : on ne doit pas savoir fabriquer un autre fichier qui a la même empreinte. Sinon, la signature du premier vaudrait aussi pour le second.",
  "source": "NIST FIPS 180-4 ; RFC 4949, entrée « cryptographic hash »",
  "level": "base",
  "no_expand": [
   "SHA",
   "FIPS"
  ],
  "options": [
   "Deux entrées proches donnent des empreintes proches",
   "L'empreinte grandit avec la taille de l'entrée",
   "On ne sait pas retrouver l'entrée à partir de l'empreinte",
   "La même entrée donne toujours la même empreinte"
  ],
  "answers": [
   2,
   3
  ],
  "options_explanations": [
   "Faux : un seul bit changé donne une empreinte complètement différente. Une empreinte presque identique ne dit donc pas qu'on est proche du bon fichier.",
   "Faux : l'empreinte a une taille fixe. SHA-256, très utilisée, donne toujours 256 bits, pour un mot comme pour un film entier.",
   "Juste : la fonction est à sens unique : facile à calculer, impossible en pratique à remonter.",
   "Juste : pour vérifier un fichier, on recalcule son empreinte et on compare. Si le résultat variait, la comparaison n'aurait aucun sens."
  ],
  "fiche": "dnssec--01-cryptographie"
 },
 {
  "id": "sec-19",
  "category": "dnssec",
  "theme": "Cryptographie",
  "question": "Un site web présente un certificat délivré par une autorité de certification. Que prouve ce certificat ?",
  "explanation": "Sans certificat, un serveur pourrait dire « je suis la banque, voici ma clé », et tu n'aurais aucun moyen de vérifier. Le certificat ajoute un témoin : une autorité que ton navigateur connaît déjà. Tout repose donc sur ce témoin. Si une autorité est piratée, elle peut signer de fausses associations, et ton navigateur y croira.",
  "source": "RFC 5280, sections 3.2 et 4.1",
  "level": "base",
  "options": [
   "Qu'un serveur possède une adresse IP donnée",
   "Qu'un contenu est exact et sans danger",
   "Qu'une clé privée a été transmise sans être lue",
   "Qu'un tiers a associé une clé publique à une identité"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : le certificat d'un site porte en général sur un nom, comme www.exemple.fr. L'adresse IP peut changer.",
   "Faux : l'autorité ne lit pas le site. Un site malhonnête peut obtenir un certificat pour son propre nom.",
   "Faux : le certificat contient la clé publique. La clé privée reste sur le serveur et n'a pas à être transmise.",
   "Juste : l'autorité a vérifié que le demandeur contrôle ce nom, puis elle a signé : « cette clé publique va avec ce nom »."
  ],
  "fiche": "dnssec--01-cryptographie"
 },
 {
  "id": "sec-20",
  "category": "dnssec",
  "theme": "Cryptographie",
  "question": "En DNSSEC, on choisit la taille de la clé qui signe une zone. Pourquoi ne pas prendre la plus grande possible ?",
  "explanation": "Une réponse trop grosse ne tient plus dans un message UDP. Il faut alors recommencer avec TCP, ce qui ralentit la résolution. Une grosse réponse intéresse aussi les attaquants, qui peuvent la faire envoyer à une victime. On cherche donc une clé assez solide, mais pas plus. Certains algorithmes récents aident beaucoup : ils offrent la même solidité avec des signatures bien plus courtes.",
  "source": "RFC 6781, section 3.4",
  "level": "avance",
  "options": [
   "Les grandes clés ne peuvent pas être publiées dans le DNS",
   "Les grandes clés doivent être changées plus souvent que les petites",
   "Les grandes clés sont plus faciles à deviner que les petites",
   "Les signatures et les réponses deviennent plus grosses et plus lentes à traiter"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : elles peuvent l'être. Les réponses sont seulement plus lourdes.",
   "Faux : plus une clé est solide, plus on peut la garder longtemps.",
   "Faux : c'est l'inverse : avec le même algorithme, une clé plus grande est plus difficile à casser.",
   "Juste : chaque réponse signée transporte une signature plus longue, et chaque résolveur doit faire un calcul plus lourd."
  ],
  "fiche": "dnssec--01-cryptographie"
 },
 {
  "id": "sec-21",
  "category": "dnssec",
  "theme": "Zone signée",
  "question": "Une zone DNS est signée avec DNSSEC par une commande lancée à la main. On y modifie un enregistrement. Que faut-il faire avant de la publier ?",
  "explanation": "Imagine que tu oublies l'une des deux étapes. Sans nouveau numéro, les secondaires croient que rien n'a changé et servent l'ancienne adresse. Sans nouvelle signature, l'ancienne signature accompagne la nouvelle adresse : elles ne vont pas ensemble, et les résolveurs validants répondent SERVFAIL. Les serveurs récents font les deux automatiquement. La clé privée reste, si possible, sur une machine qui n'est pas exposée à Internet.",
  "source": "RFC 6781, sections 3 et 4 ; RFC 4035, section 2",
  "level": "avance",
  "options": [
   "Vider le cache des résolveurs qui valident les signatures",
   "Demander au parent de signer l'enregistrement modifié",
   "Augmenter le numéro de série du SOA et signer de nouveau la zone",
   "Créer une nouvelle KSK et transmettre son DS au parent"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : tu ne peux pas vider les caches de tous les résolveurs. Les anciennes copies partiront à la fin de leur TTL.",
   "Faux : le parent signe le DS, et rien d'autre. Il ne connaît pas le contenu de ta zone.",
   "Juste : deux choses dépendent du contenu : le numéro de version, que lisent les secondaires, et la signature de la ligne modifiée.",
   "Faux : la clé est la même, seul le contenu change. On signe de nouveau avec la clé actuelle."
  ],
  "fiche": "dnssec--05-zone-signee-et-resolveur"
 },
 {
  "id": "sec-22",
  "category": "dnssec",
  "theme": "Zone signée",
  "question": "Une zone est signée avec DNSSEC, mais son DS n'a pas été transmis au parent. Que voit un résolveur validant ?",
  "explanation": "Signer sa zone sans donner le DS au parent, c'est installer une alarme sans la brancher. Tout fonctionne, mais rien n'est protégé, et aucun message d'erreur ne le signale. Le NS dit où se trouve la zone. Le DS dit quelle clé croire. Il faut les deux. L'ordre compte aussi : on signe d'abord la zone, on transmet le DS ensuite. Dans l'autre sens, la zone deviendrait injoignable pour les résolveurs validants.",
  "source": "RFC 4035, sections 4.3 et 5.2",
  "level": "avance",
  "options": [
   "Une zone ordinaire, sans protection DNSSEC",
   "Une zone en erreur, qu'il refuse de résoudre",
   "Une zone inconnue, car le parent ne la délègue pas",
   "Une zone validée, car ses signatures sont correctes"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : le parent prouve qu'il n'y a pas de DS. Le résolveur en conclut que la zone n'est pas protégée, et l'accepte sans vérifier.",
   "Faux : il refuserait la zone si un DS existait sans correspondre à aucune clé. Ici, il n'y a pas de DS du tout.",
   "Faux : la délégation repose sur les NS, et ils sont bien présents. On trouve donc la zone normalement.",
   "Faux : les signatures sont peut-être correctes, mais avec quelle clé ? Personne ne garantit que c'est la bonne."
  ],
  "fiche": "dnssec--05-zone-signee-et-resolveur"
 },
 {
  "id": "sec-23",
  "category": "dnssec",
  "theme": "Validation",
  "question": "On demande une adresse à un résolveur DNS de confiance avec « dig +dnssec ». Quel indice montre qu'il a validé la réponse ?",
  "explanation": "Ne confonds pas « voici la signature » et « j'ai vérifié la signature ». L'option +dnssec demande la première : tu vois les lignes RRSIG. Le flag ad annonce la seconde. Mais ce flag est une simple parole du résolveur, il n'est pas signé. Il ne vaut quelque chose que si tu fais confiance au résolveur et au chemin qui mène à lui.",
  "source": "RFC 4035, section 3.2.3 ; manuel de dig (BIND 9)",
  "level": "base",
  "no_expand": [
   "AD"
  ],
  "options": [
   "La réponse contient un RRSIG",
   "Le flag (drapeau) ad est présent",
   "Le statut est NOERROR",
   "Le flag (drapeau) aa est présent"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : la signature est jointe, mais personne n'affirme l'avoir contrôlée. Un document signé n'est pas un document vérifié.",
   "Juste : le résolveur le pose seulement après avoir vérifié toutes les signatures, de la racine jusqu'au nom.",
   "Faux : NOERROR dit que la recherche a réussi. Un nom non signé donne le même statut.",
   "Faux : aa dit que le serveur est responsable de la zone. Il ne dit rien d'une vérification."
  ],
  "fiche": "dnssec--05-zone-signee-et-resolveur"
 },
 {
  "id": "tra-01",
  "category": "transport",
  "theme": "Rôle du transport",
  "question": "Dans la pile TCP/IP, la couche transport est placée entre la couche réseau et les applications. Quel est son rôle ?",
  "explanation": "La couche réseau livre à la bonne machine. Mais sur cette machine, dix programmes sont ouverts. La couche transport termine le travail : elle livre au bon programme, grâce aux ports. TCP ajoute en plus l'ordre et la retransmission. UDP n'ajoute presque rien. Ne confonds donc pas la couche avec TCP, qui n'est qu'un de ses protocoles.",
  "source": "RFC 1122, section 1.1.3 ; RFC 768 ; RFC 9293",
  "level": "base",
  "options": [
   "Répartir l'accès au lien entre les machines d'un même réseau",
   "Offrir aux applications une communication end-to-end (de bout en bout)",
   "Offrir à toutes les applications une livraison fiable et ordonnée",
   "Acheminer les paquets de routeur en routeur jusqu'à la destination"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : c'est le rôle de la couche liaison : décider qui peut émettre sur le câble ou sur le canal radio.",
   "Juste : elle relie deux programmes, situés sur deux machines. Les routeurs entre eux n'ont pas à s'en occuper.",
   "Faux : c'est ce que fait TCP, mais pas UDP. Or les deux sont des protocoles de transport.",
   "Faux : c'est le rôle de la couche réseau : amener un paquet jusqu'à la bonne machine."
  ],
  "fiche": "transport--01-role"
 },
 {
  "id": "tra-02",
  "category": "transport",
  "theme": "Rôle du transport",
  "question": "Pourquoi un appel vocal utilise-t-il souvent UDP plutôt que TCP ?",
  "explanation": "Avec TCP, un segment perdu bloque la suite : les sons déjà arrivés attendent que le trou soit comblé, et tu entends un silence, puis un retard. Avec UDP, le programme joue ce qu'il a et masque le trou de quelques millièmes de seconde. Il doit seulement ajouter ce qui lui manque : un numéro et une date sur chaque paquet, pour jouer les sons dans l'ordre et au bon rythme.",
  "source": "RFC 768 ; RFC 3550, section 1",
  "level": "base",
  "options": [
   "TCP ne sait pas transporter des données non textuelles",
   "UDP remet les paquets dans l'ordre plus vite que TCP",
   "Un son retransmis arriverait trop tard pour être utile",
   "UDP réserve une partie du débit pour la voix"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : TCP transporte n'importe quels octets : du son, des images ou du texte.",
   "Faux : UDP ne remet rien dans l'ordre. Il livre chaque message dès son arrivée.",
   "Juste : si une syllabe se perd, la conversation a déjà avancé quand la copie arrive. On préfère un petit trou à une pause.",
   "Faux : ni UDP ni TCP ne réservent de débit. Ils prennent ce que le réseau leur laisse."
  ],
  "fiche": "transport--01-role"
 },
 {
  "id": "tra-03",
  "category": "transport",
  "theme": "Ports et sockets",
  "question": "Qu'est-ce qui identifie une connexion TCP de façon unique ?",
  "explanation": "Exemple : deux navigateurs, sur le même ordinateur, ouvrent le même site. Adresse du serveur : la même. Port du serveur : 443 dans les deux cas. Ton adresse : la même. Seul ton port change, 50001 pour l'un et 50002 pour l'autre. Cela suffit à séparer les deux connexions. Une adresse et un port forment ensemble une extrémité, appelée socket. Une connexion relie deux sockets.",
  "source": "RFC 9293, sections 3.1 et 4 ; RFC 6056, section 2",
  "level": "base",
  "options": [
   "L'adresse IP et le port du serveur",
   "Les adresses MAC et IP des deux machines",
   "Le numéro de séquence initial du client",
   "Les adresses IP et les ports des deux machines"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : un serveur web reçoit des milliers de clients sur la même adresse et le même port 443. Ils seraient tous confondus.",
   "Faux : le serveur ne voit pas l'adresse MAC d'un client lointain. De plus, elle change à chaque saut.",
   "Faux : ce numéro est tiré au hasard. Deux connexions peuvent donc avoir le même.",
   "Juste : deux connexions diffèrent toujours par au moins une de ces quatre valeurs."
  ],
  "fiche": "transport--01-role"
 },
 {
  "id": "tra-04",
  "category": "transport",
  "theme": "Phases d'une connexion",
  "question": "Pourquoi TCP commence-t-il par une phase d'établissement, contrairement à UDP ?",
  "explanation": "TCP numérote les octets. Les deux machines doivent donc se mettre d'accord sur les numéros de départ avant d'envoyer des données. C'est comme un appel téléphonique : « allô, tu m'entends ? », « oui, et toi ? », « oui ». Ensuite on parle, puis on se dit au revoir, et la mémoire est libérée. UDP ressemble à une carte postale : on l'envoie sans prévenir. Il n'a rien à préparer, car il ne suit rien.",
  "source": "RFC 9293, sections 3.3.2 et 3.5",
  "level": "base",
  "options": [
   "Pour vérifier l'identité des deux machines avec un certificat",
   "Pour fixer les numéros de séquence initiaux et préparer la mémoire",
   "Pour mesurer le débit maximal avant l'envoi des données",
   "Pour réserver un chemin fixe dans les routeurs traversés"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : TCP ne vérifie aucune identité. C'est TLS, au-dessus, qui utilise des certificats.",
   "Juste : chaque machine annonce son premier numéro et réserve une place en mémoire pour suivre l'échange.",
   "Faux : TCP ne mesure pas le débit d'avance. Il part doucement et accélère pendant le transfert.",
   "Faux : rien n'est réservé dans les routeurs. Ils ne savent même pas qu'une connexion existe."
  ],
  "fiche": "transport--01-role"
 },
 {
  "id": "tra-05",
  "category": "transport",
  "theme": "Phases d'une connexion",
  "question": "Un protocole de transport ouvre une connexion, échange des données, puis la ferme. À chaque phase, il attend des réponses de l'autre machine. Que faut-il toujours prévoir ?",
  "explanation": "Pour une machine, « l'autre est lente » et « l'autre a disparu » se ressemblent : dans les deux cas, rien n'arrive. La seule réponse est de fixer un délai. À la fin, on réessaie. Après plusieurs échecs, on abandonne et on libère la mémoire. Attention : si une connexion TCP est ouverte mais silencieuse, TCP ne remarque pas la disparition. C'est alors au programme de fixer sa propre limite.",
  "source": "RFC 1122, section 4.2.3.5 ; RFC 9293, sections 3.8.3 et 3.8.4",
  "level": "base",
  "options": [
   "Un blocage de toute autre connexion jusqu'à la réponse",
   "Un délai au-delà duquel on réessaie, puis on abandonne",
   "Un message qui demande au routeur l'état de la destination",
   "Un second chemin réseau prêt à remplacer le premier"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : un navigateur ouvre des dizaines de connexions à la fois. Chacune vit de son côté.",
   "Juste : l'autre machine peut s'éteindre à tout moment, sans prévenir. Sans limite, on attendrait pour toujours.",
   "Faux : un routeur relaie des paquets. Il ne sait pas si la machine d'arrivée est encore allumée.",
   "Faux : choisir le chemin est le travail de la couche réseau. Un second chemin ne réveille pas une machine éteinte."
  ],
  "fiche": "transport--01-role"
 },
 {
  "id": "tra-06",
  "category": "transport",
  "theme": "Alternating bit",
  "question": "Dans le protocole alternating bit (bit alterné), l'émetteur envoie un message, attend son ACK, puis passe au suivant. Chaque message porte le numéro 0 ou 1. À quoi sert ce numéro ?",
  "explanation": "Voici le cas à éviter. Le message « ajoute 10 euros » arrive, mais son ACK se perd. L'émetteur croit à un échec et renvoie le message. Sans numéro, le récepteur ajouterait 10 euros deux fois. Avec le numéro, il reconnaît la copie et la jette. Pourquoi deux valeurs suffisent-elles ? Un seul message est en attente à la fois : ce qui arrive est donc soit le précédent, soit le suivant. Il faut seulement que le lien ne change pas l'ordre des messages.",
  "source": "K. Bartlett, R. Scantlebury et P. Wilkinson, A Note on Reliable Full-Duplex Transmission over Half-Duplex Links, CACM, 1969 ; L. Peterson et B. Davie, Computer Networks: A Systems Approach, section 2.5",
  "level": "base",
  "options": [
   "À signaler au récepteur si le message est corrompu",
   "À distinguer un nouveau message d'une copie du précédent",
   "À indiquer si le message contient des données ou un ACK",
   "À compter les retransmissions déjà faites par l'émetteur"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : les erreurs se repèrent avec un checksum (somme de contrôle), calculé sur le contenu.",
   "Juste : si le récepteur voit deux fois le numéro 0, il sait que c'est une copie, et non un nouveau message.",
   "Faux : on distingue autrement un message de données et un ACK. Le numéro existe dans les deux.",
   "Faux : le nombre d'essais reste chez l'émetteur. Une copie porte exactement le même numéro que l'original."
  ],
  "fiche": "transport--02-bit-alterne"
 },
 {
  "id": "tra-07",
  "category": "transport",
  "theme": "Alternating bit",
  "question": "Dans le protocole alternating bit (bit alterné), un récepteur a déjà livré le message 0 et attend le 1. Il reçoit de nouveau le message 0. Que fait-il ?",
  "explanation": "Déroulons la scène. L'émetteur envoie 0. Le récepteur le livre et renvoie l'ACK 0, qui se perd. L'émetteur attend, puis renvoie 0. Le récepteur doit faire deux choses à la fois. Pour son application, éviter le doublon : il jette la copie. Pour l'émetteur, le débloquer : il renvoie l'ACK 0. L'émetteur peut alors envoyer le message 1. Attention : dans ce protocole, l'ACK porte le numéro du message reçu. Dans TCP, il porte le numéro du prochain octet attendu.",
  "source": "K. Bartlett, R. Scantlebury et P. Wilkinson, A Note on Reliable Full-Duplex Transmission over Half-Duplex Links, CACM, 1969 ; L. Peterson et B. Davie, Computer Networks: A Systems Approach, section 2.5",
  "level": "avance",
  "options": [
   "Il le garde jusqu'à l'arrivée du message 1",
   "Il le jette et renvoie l'ACK 0",
   "Il le livre et renvoie l'ACK 0",
   "Il le jette sans rien répondre"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : ce contenu a déjà été livré. Le garder ne sert à rien, et l'émetteur resterait bloqué.",
   "Juste : s'il revoit le message 0, c'est que l'émetteur n'a pas reçu l'ACK 0. Il faut donc le renvoyer.",
   "Faux : l'application a déjà reçu ce contenu. Elle le recevrait en double.",
   "Faux : l'émetteur attend toujours l'ACK 0. Sans réponse, il renverrait le même message sans fin."
  ],
  "fiche": "transport--02-bit-alterne"
 },
 {
  "id": "tra-08",
  "category": "transport",
  "theme": "Délai de retransmission",
  "question": "Un émetteur retransmet un message si aucun ACK n'arrive avant la fin d'un délai. Pourquoi ce délai doit-il dépasser le RTT ?",
  "explanation": "Avec un RTT de 100 ms et un délai de 50 ms, chaque message est renvoyé alors que son ACK est déjà en route. Tout part au moins deux fois, pour rien. Avec un délai de 5 secondes, on évite ces copies, mais une vraie perte bloque l'échange pendant 5 secondes. Il faut donc viser un peu au-dessus du RTT. Comme le RTT varie, TCP le mesure en permanence et ajoute une marge, plus grande quand les mesures sont irrégulières.",
  "source": "RFC 6298, sections 2 et 5",
  "level": "base",
  "options": [
   "Sinon, les horloges des deux machines se décalent",
   "Sinon, les messages arrivent dans le désordre",
   "Sinon, le récepteur n'a pas le temps de livrer les données",
   "Sinon, on retransmet des messages dont l'ACK est déjà en route"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : une seule horloge sert ici, celle de l'émetteur. Il n'y a rien à synchroniser.",
   "Faux : le désordre vient des chemins différents et des files d'attente, pas de ce délai.",
   "Faux : le récepteur livre les données quand elles arrivent. Il ne connaît pas le délai de l'émetteur.",
   "Juste : l'ACK met un RTT à revenir. Si le délai est plus court, il se termine toujours avant l'arrivée de l'ACK."
  ],
  "fiche": "transport--02-bit-alterne"
 },
 {
  "id": "tra-09",
  "category": "transport",
  "theme": "Délai de retransmission",
  "question": "TCP mesure le RTT entre l'envoi d'un segment et l'arrivée de son ACK. Il ignore pourtant les segments retransmis. Pourquoi, en l'absence d'autre information ?",
  "explanation": "Un segment part à 0 ms, une copie part à 300 ms, et l'ACK arrive à 350 ms. Répond-il à l'original ? Le RTT vaut 350 ms. Répond-il à la copie ? Le RTT vaut 50 ms. L'écart est énorme, et une mauvaise valeur fausserait le délai des prochains envois. On préfère donc ignorer cette mesure : c'est la règle de Karn. Avec l'option d'horodatage, l'ACK recopie l'heure du segment reçu, et l'ambiguïté disparaît.",
  "source": "RFC 6298, section 3",
  "level": "avance",
  "options": [
   "L'ACK d'une copie est envoyé avec un délai volontaire",
   "On ignore si l'ACK répond à l'original ou à la copie",
   "Le récepteur refuse de dater les segments retransmis",
   "La copie suit forcément un chemin plus long que l'original"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : l'ACK d'une copie part comme les autres. Rien ne permet de le reconnaître.",
   "Juste : l'ACK dit ce qui est arrivé, pas quel envoi l'a provoqué. On ne sait donc pas depuis quand compter.",
   "Faux : il ne refuse rien. L'horodatage de TCP permet même de lever ce doute, quand il est utilisé.",
   "Faux : la copie est relayée comme n'importe quel paquet. Elle n'a pas de chemin spécial."
  ],
  "fiche": "transport--02-bit-alterne"
 },
 {
  "id": "tra-10",
  "category": "transport",
  "theme": "Sliding window",
  "question": "Un émetteur attend l'ACK de chaque message avant d'envoyer le suivant. L'envoi d'un message dure 1 ms et le RTT est de 19 ms. Quelle part du temps le lien est-il utilisé ?",
  "explanation": "Imagine un magasin qui t'envoie un colis, puis attend ton accusé de réception avant d'envoyer le suivant. Son camion est presque toujours à l'arrêt. Ici, un cycle dure 1 + 19 = 20 ms, pour 1 ms d'envoi. On a supposé un ACK très court. Plus la distance est grande, pire c'est. La solution est d'envoyer d'autres messages pendant l'attente : avec 20 messages en route, le lien serait occupé en permanence. C'est l'idée de la sliding window (fenêtre glissante).",
  "source": "L. Peterson et B. Davie, Computer Networks: A Systems Approach, section 2.5",
  "level": "avance",
  "options": [
   "Environ 5 %",
   "Environ 50 %",
   "Environ 95 %",
   "Environ 19 %"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : le lien travaille 1 ms, puis attend 19 ms. Cela fait 1 ms utile sur 20, soit 5 %.",
   "Faux : on aurait 50 % si l'attente durait autant que l'envoi, donc avec un RTT de 1 ms.",
   "Faux : c'est la part du temps perdue à attendre : 19 ms sur 20.",
   "Faux : 19 est une durée en millisecondes. Il faut la comparer au cycle complet pour obtenir un pourcentage."
  ],
  "fiche": "transport--02-bit-alterne"
 },
 {
  "id": "tra-11",
  "category": "transport",
  "theme": "Sliding window",
  "question": "Avec une sliding window (fenêtre glissante), un émetteur envoie plusieurs messages sans attendre chaque ACK. Que signifie une fenêtre d'émission de 15 messages ?",
  "explanation": "Avec une fenêtre de 15, l'émetteur envoie les messages 1 à 15 sans s'arrêter. Il doit ensuite attendre. L'ACK du message 1 arrive : une place se libère, et le 16 peut partir. L'ACK du 2 arrive : le 17 part. La fenêtre couvre d'abord les messages 1 à 15, puis 2 à 16, et ainsi de suite. Il faut aussi garder une copie de ces 15 messages, au cas où l'un d'eux serait à renvoyer.",
  "source": "L. Peterson et B. Davie, Computer Networks: A Systems Approach, section 2.5",
  "level": "base",
  "options": [
   "Jusqu'à 15 messages peuvent être en attente d'ACK",
   "Un ACK est envoyé tous les 15 messages reçus",
   "Un message est abandonné après 15 essais",
   "Le prochain message envoyé portera le numéro 15"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : c'est le nombre maximal de messages partis dont on n'a pas encore reçu l'ACK. Au seizième, l'émetteur attend.",
   "Faux : c'est le récepteur qui décide quand envoyer ses ACK. La fenêtre concerne l'émetteur.",
   "Faux : le nombre d'essais avant l'abandon est un autre réglage, sans lien avec la fenêtre.",
   "Faux : la fenêtre compte des messages en route. Elle ne donne pas le numéro du prochain."
  ],
  "fiche": "transport--03-fenetre-glissante"
 },
 {
  "id": "tra-12",
  "category": "transport",
  "theme": "Sliding window",
  "question": "Un récepteur confirme les messages avec des ACK cumulatifs, qui portent le numéro du prochain message attendu. Que signifie « ACK 6 » ?",
  "explanation": "Lis « ACK 6 » comme : « j'ai tout jusqu'à 5, envoie-moi le 6 ». Cette façon de compter résiste bien aux pertes. Supposons que ACK 4 et ACK 5 se perdent, et que ACK 6 arrive. Ce dernier suffit, car il couvre aussi les messages précédents. TCP utilise le même principe, mais il compte des octets au lieu de messages.",
  "source": "RFC 9293, section 3.4 ; L. Peterson et B. Davie, Computer Networks: A Systems Approach, section 2.5",
  "level": "base",
  "options": [
   "Tous les messages jusqu'au 5 sont bien arrivés",
   "Le message 6 est arrivé, mais le 5 manque peut-être",
   "Seul le message 6 est arrivé",
   "Il reste 6 messages à envoyer"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : 6 est le prochain attendu. Tout ce qui précède est donc arrivé, et l'émetteur peut effacer ses copies.",
   "Faux : si le 5 manquait, le récepteur demanderait encore le 5. Il ne peut pas passer à 6 en laissant un trou.",
   "Faux : 6 est le message qui manque encore, pas le dernier reçu.",
   "Faux : le récepteur ne sait pas combien de messages l'émetteur doit encore envoyer."
  ],
  "fiche": "transport--03-fenetre-glissante"
 },
 {
  "id": "tra-13",
  "category": "transport",
  "theme": "Sliding window",
  "question": "Un émetteur utilise une sliding window (fenêtre glissante) avec la méthode Go-Back-N. Il envoie les messages 1 à 6, et seul le 3 est perdu. Que retransmet-il ?",
  "explanation": "Le nom dit la règle : Go-Back-N, « retourne au numéro N ». Ici, on retourne au 3 et on reprend tout. Le récepteur est très simple, car il ne garde rien d'avance. Mais trois messages déjà arrivés voyagent une seconde fois. Le selective repeat ne renverrait que le 3. En échange, le récepteur doit ranger le 4, le 5 et le 6 en mémoire en attendant.",
  "source": "L. Peterson et B. Davie, Computer Networks: A Systems Approach, section 2.5",
  "level": "avance",
  "options": [
   "Les messages 4, 5 et 6",
   "Les messages 3, 4, 5 et 6",
   "Les messages 1 à 6",
   "Le message 3 seulement"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : il manquerait toujours le 3, sans lequel rien ne peut être livré dans l'ordre.",
   "Juste : le récepteur attendait le 3. Il a jeté le 4, le 5 et le 6, arrivés trop tôt. Il faut donc tout renvoyer depuis le 3.",
   "Faux : 1 et 2 sont arrivés et acquittés. Les renvoyer ne sert à rien.",
   "Faux : ce serait le selective repeat (retransmission sélective) : le récepteur garde ce qui arrive trop tôt."
  ],
  "fiche": "transport--03-fenetre-glissante"
 },
 {
  "id": "tra-14",
  "category": "transport",
  "theme": "Flow control",
  "question": "Dans TCP, un mécanisme s'appelle le flow control (contrôle de flux). À quoi sert-il ?",
  "explanation": "Un serveur rapide envoie un film à un vieux téléphone, qui lit lentement. Sans limite, la mémoire du téléphone déborderait et les données seraient jetées. Le téléphone annonce donc : « il me reste 64 000 octets », puis 20 000, puis 0. À 0, le serveur se met en pause. Quand le programme a lu une partie des données, le téléphone annonce de la place, et l'envoi reprend.",
  "source": "RFC 9293, sections 3.1 et 3.8.6",
  "level": "base",
  "options": [
   "À empêcher la perte de segments sur un lien radio",
   "À garantir le même débit à toutes les connexions",
   "À ne pas dépasser ce que le récepteur peut stocker",
   "À ne pas dépasser ce que les routeurs peuvent absorber"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : il n'empêche pas les erreurs sur un lien. TCP retransmet ensuite ce qui manque.",
   "Faux : TCP ne garantit aucun débit. Une connexion peut aller bien plus vite qu'une autre.",
   "Juste : le récepteur annonce sa place libre dans chaque segment. L'émetteur ne dépasse jamais ce nombre.",
   "Faux : protéger les routeurs est le rôle du congestion control (contrôle de congestion)."
  ],
  "fiche": "transport--03-fenetre-glissante"
 },
 {
  "id": "tra-15",
  "category": "transport",
  "theme": "Flow control",
  "question": "Un émetteur TCP utilise un lien de 100 Mbit/s, avec un RTT de 40 ms. Quelle fenêtre lui faut-il au minimum pour occuper le lien en permanence ?",
  "explanation": "L'émetteur doit pouvoir envoyer sans s'arrêter jusqu'au retour du premier ACK, qui prend 40 ms. Imagine un tuyau : la fenêtre doit contenir toute l'eau qui se trouve dedans. Le calcul est toujours le même : débit × RTT. C'est le produit du débit par le délai. Si la fenêtre est plus petite, l'émetteur s'arrête et attend, et le lien rapide ne sert à rien.",
  "source": "RFC 7323, section 1.1",
  "level": "avance",
  "options": [
   "500 ko",
   "250 ko",
   "4 Mo",
   "64 ko"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : 100 Mbit/s pendant 0,04 s font 4 Mbit en route. On divise par 8 pour avoir des octets : 0,5 Mo, soit 500 ko.",
   "Faux : c'est le résultat avec 20 ms. Il faut compter l'aller et le retour, soit 40 ms.",
   "Faux : on trouve 4 Mbit, et non 4 Mo. Un octet compte 8 bits, il faut donc diviser par 8.",
   "Faux : c'est la limite de TCP sans l'option d'agrandissement. Avec elle, le lien resterait vide presque 90 % du temps."
  ],
  "fiche": "transport--03-fenetre-glissante"
 },
 {
  "id": "tra-16",
  "category": "transport",
  "theme": "Ouverture TCP",
  "question": "Dans quel ordre les segments d'ouverture d'une connexion TCP sont-ils échangés ? Le signe + réunit deux flags (drapeaux) dans un même segment.",
  "explanation": "SYN veut dire « voici mon numéro de départ ». ACK veut dire « j'ai bien reçu le tien ». Exemple. Client : SYN, je commence à 1000. Serveur : SYN+ACK, je commence à 5000, et j'attends ton 1001. Client : ACK, j'attends ton 5001. Chaque côté a annoncé son numéro et sait que l'autre l'a reçu. Il faut quatre informations, mais le serveur en réunit deux : trois segments suffisent.",
  "source": "RFC 9293, section 3.5",
  "level": "base",
  "options": [
   "SYN, puis SYN, puis ACK",
   "SYN, puis ACK, puis SYN+ACK",
   "ACK, puis SYN, puis SYN+ACK",
   "SYN, puis SYN+ACK, puis ACK"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : le client ne saurait pas si son SYN est arrivé. Le serveur doit l'acquitter.",
   "Faux : le serveur n'a pas besoin de deux segments. Il met son accord et sa proposition dans le même.",
   "Faux : au départ, rien n'a encore été reçu. Il n'y a donc rien à acquitter.",
   "Juste : le client propose, le serveur accepte et propose à son tour, le client accepte."
  ],
  "fiche": "transport--04-etats-de-tcp"
 },
 {
  "id": "tra-17",
  "category": "transport",
  "theme": "Numéros de séquence",
  "question": "Un client envoie un SYN avec le numéro 1000. La connexion s'établit, puis il envoie 500 octets. Quel numéro d'acquittement recevra-t-il ensuite ?",
  "explanation": "Compte étape par étape. SYN : numéro 1000, et il compte pour un. Premier octet de données : 1001. Cinq centième octet : 1000 + 500 = 1500. L'ACK veut dire « j'attends le numéro suivant », donc 1501. Pourquoi le SYN compte-t-il ? Pour qu'on puisse l'acquitter clairement : l'ACK 1001 dit « ton SYN est arrivé ». Le FIN compte aussi pour un, pour la même raison.",
  "source": "RFC 9293, sections 3.4 et 3.5",
  "level": "avance",
  "options": [
   "1002",
   "501",
   "1500",
   "1501"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : on obtiendrait 1002 si le segment comptait pour un. TCP compte les octets.",
   "Faux : le compte part du numéro annoncé dans le SYN, pas de zéro.",
   "Faux : 1500 est le numéro du dernier octet reçu. L'ACK donne toujours le suivant.",
   "Juste : le SYN occupe le numéro 1000. Les 500 octets vont donc de 1001 à 1500, et le prochain attendu est 1501."
  ],
  "fiche": "transport--08-tcp-en-resume"
 },
 {
  "id": "tra-18",
  "category": "transport",
  "theme": "Fermeture TCP",
  "question": "Deux machines ont une connexion TCP ouverte. L'une envoie un segment FIN. Que signifie-t-il ?",
  "explanation": "Une connexion TCP contient deux flux, un dans chaque sens. Chacun se ferme séparément. Exemple : ton programme envoie une demande, puis FIN : « c'est tout pour moi ». Le serveur prépare sa réponse et l'envoie. Tu la reçois normalement. Ensuite, il envoie son propre FIN. Entre les deux FIN, la connexion est à moitié fermée.",
  "source": "RFC 9293, section 3.6",
  "level": "base",
  "options": [
   "« La connexion a échoué, efface-la »",
   "« Je n'ai plus de données à envoyer »",
   "« J'ai bien reçu toutes tes données »",
   "« Arrête d'envoyer, je n'écoute plus »"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : une fermeture brutale utilise RST. FIN est la fermeture normale, sans erreur.",
   "Juste : FIN ferme un seul sens. L'autre machine peut encore envoyer la fin de ses données.",
   "Faux : confirmer la réception est le rôle d'un ACK. FIN parle de ce qu'on envoie, pas de ce qu'on a reçu.",
   "Faux : celui qui envoie FIN continue d'écouter. C'est lui qui a fini de parler, pas l'autre."
  ],
  "fiche": "transport--04-etats-de-tcp"
 },
 {
  "id": "tra-19",
  "category": "transport",
  "theme": "Fermeture TCP",
  "question": "Une machine vient de fermer une connexion TCP. Pourquoi reste-t-elle encore un moment dans l'état TIME-WAIT ?",
  "explanation": "Celui qui ferme en premier envoie aussi le tout dernier ACK. Il ne saura jamais si cet ACK est arrivé, car personne ne l'acquitte. Il attend donc un moment, au cas où l'autre répéterait son FIN. La norme fixe cette attente à deux fois la MSL, la durée de vie maximale d'un segment : le temps pour un dernier message d'aller et pour une répétition de revenir. Voir beaucoup de TIME-WAIT est donc normal, ce n'est pas une panne.",
  "source": "RFC 9293, sections 3.3.2, 3.4.2 et 3.6.1",
  "level": "avance",
  "options": [
   "Pour répondre si l'autre retransmet son FIN",
   "Pour laisser l'application lire les dernières données",
   "Pour mesurer le RTT avant la prochaine connexion",
   "Pour écarter les vieux segments encore en route"
  ],
  "answers": [
   0,
   3
  ],
  "options_explanations": [
   "Juste : si le dernier ACK se perd, l'autre renvoie son FIN. Il faut encore quelqu'un pour lui répondre.",
   "Faux : les données reçues restent lisibles par l'application, sans avoir besoin de cet état.",
   "Faux : aucune mesure n'est faite ici. Le RTT se mesure pendant l'échange.",
   "Juste : un vieux segment peut arriver en retard. Si une nouvelle connexion utilisait déjà les mêmes adresses et ports, il s'y mêlerait."
  ],
  "fiche": "transport--04-etats-de-tcp"
 },
 {
  "id": "tra-20",
  "category": "transport",
  "theme": "Fermeture TCP",
  "question": "Sur un serveur, de plus en plus de connexions TCP restent dans l'état CLOSE-WAIT. Quelle est la cause la plus probable ?",
  "explanation": "CLOSE-WAIT veut dire : « l'autre a fini, à nous de fermer ». TCP ne peut pas le décider seul, car le programme a peut-être encore des données à envoyer. Si le programme oublie de fermer, la connexion reste là, sans limite de temps. Chaque visiteur en laisse une de plus, jusqu'à ce que le serveur ne puisse plus en accepter. Il faut donc corriger le programme, pas le réseau.",
  "source": "RFC 9293, sections 3.3.2 et 3.6",
  "level": "avance",
  "options": [
   "Le serveur ferme toujours la connexion en premier",
   "Les clients ne répondent plus aux segments du serveur",
   "Le programme du serveur ne ferme pas ses connexions",
   "Le réseau perd les derniers ACK envoyés par les clients"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : s'il fermait le premier, il passerait par TIME-WAIT, pas par CLOSE-WAIT.",
   "Faux : le FIN des clients est bien arrivé, puisque c'est lui qui fait entrer dans cet état.",
   "Juste : le client a envoyé son FIN. TCP attend que le programme du serveur ferme à son tour, et il ne le fait pas.",
   "Faux : cette perte bloque le serveur dans un autre état, LAST-ACK, après l'envoi de son propre FIN."
  ],
  "fiche": "transport--04-etats-de-tcp"
 },
 {
  "id": "tra-21",
  "category": "transport",
  "theme": "En-tête TCP",
  "question": "Pourquoi l'en-tête TCP contient-il le champ Data Offset ?",
  "explanation": "Le récepteur voit une suite d'octets sans séparation. Data Offset lui dit : « les données commencent ici ». Ce champ compte par groupes de 4 octets. La valeur 5 donne 5 × 4 = 20 octets, un en-tête sans option. La valeur 8 donne 32 octets, donc 12 octets d'options. Le maximum est 15, soit 60 octets. Sans ce champ, des options seraient prises pour le début de la page web.",
  "source": "RFC 9293, section 3.1",
  "level": "avance",
  "options": [
   "Les données peuvent être urgentes, il faut savoir où elles s'arrêtent",
   "Les segments arrivent dans le désordre, il faut savoir où les ranger",
   "Les options ont une longueur variable, il faut savoir où commencent les données",
   "Les données peuvent être fragmentées, il faut savoir où les recoller"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : un autre champ, peu utilisé, signale des données urgentes. Il ne dit pas où finit l'en-tête.",
   "Faux : pour ranger les segments, TCP utilise le numéro de séquence.",
   "Juste : l'en-tête fait 20 octets sans option, et jusqu'à 60 avec. Le récepteur doit savoir où il s'arrête.",
   "Faux : la fragmentation est l'affaire d'IP. TCP reçoit un segment déjà recollé."
  ],
  "fiche": "transport--08-tcp-en-resume"
 },
 {
  "id": "tra-22",
  "category": "transport",
  "theme": "Congestion",
  "question": "TCP limite sa vitesse pour deux raisons différentes : le flow control (contrôle de flux) et le congestion control (contrôle de congestion). Quelle est la différence ?",
  "explanation": "Tu remplis un verre avec un tuyau d'arrosage. Si le verre est petit, tu ralentis pour ne pas le faire déborder : c'est le flow control. Si le tuyau est étroit, tu ne peux pas y pousser plus d'eau : c'est le congestion control. Le récepteur annonce lui-même la taille du verre. Personne n'annonce la largeur du tuyau : TCP la devine d'après les pertes ou les retards. Il respecte ensuite la plus petite des deux limites.",
  "source": "RFC 9293, section 3.8.6 ; RFC 5681, sections 2 et 3.1",
  "level": "base",
  "options": [
   "Le premier protège le récepteur, le second protège le réseau",
   "Le premier concerne UDP, le second concerne TCP",
   "Le premier protège le réseau, le second protège le récepteur",
   "Le premier est fait par les routeurs, le second par les machines"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : l'un regarde la place libre à l'arrivée. L'autre regarde si les routeurs du chemin sont saturés.",
   "Faux : les deux appartiennent à TCP. UDP n'offre ni l'un ni l'autre.",
   "Faux : les rôles sont inversés. Pense au mot congestion : il s'agit d'embouteillages, donc du réseau.",
   "Faux : les deux sont assurés par les machines d'extrémité. Les routeurs se contentent de relayer ou de jeter."
  ],
  "fiche": "transport--05-congestion"
 },
 {
  "id": "tra-23",
  "category": "transport",
  "theme": "Congestion",
  "question": "Un émetteur TCP a déjà envoyé 5 segments, pas encore acquittés. La fenêtre annoncée par le récepteur est de 20 segments, la congestion window (fenêtre de congestion) de 8. Combien de segments peut-il encore envoyer ?",
  "explanation": "Deux gardiens surveillent l'envoi. Le récepteur dit : « pas plus de 20 en route ». La congestion window dit : « pas plus de 8 en route ». Pour satisfaire les deux, on s'arrête à 8. Comme 5 segments attendent encore leur ACK, il reste 3 places. La formule générale : min(fenêtre du récepteur, congestion window) − segments en route.",
  "source": "RFC 5681, sections 2 et 3.1",
  "level": "base",
  "options": [
   "8",
   "3",
   "15",
   "23"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : 8 est le total permis en route. Les 5 déjà partis occupent une partie de cette place.",
   "Juste : la limite est la plus petite des deux fenêtres, 8. Il y a déjà 5 segments en route : 8 − 5 = 3.",
   "Faux : 20 − 5 = 15 respecte le récepteur, mais oublie le réseau, qui n'accepte que 8.",
   "Faux : les deux fenêtres sont deux limites à respecter ensemble. On ne les additionne pas."
  ],
  "fiche": "transport--05-congestion"
 },
 {
  "id": "tra-24",
  "category": "transport",
  "theme": "Congestion",
  "question": "Tous les émetteurs retransmettent les paquets perdus sans jamais ralentir. Par quel mécanisme cela provoque-t-il un congestion collapse (effondrement de congestion) ?",
  "explanation": "Déroulons le cercle vicieux. Une file déborde et des paquets sont jetés. Les émetteurs renvoient ces paquets, en plus des nouveaux. Il y a donc encore plus de paquets, et encore plus de pertes. À la fin, les liens transportent surtout des copies. C'est arrivé sur Internet en octobre 1986 : entre deux sites proches, le débit est tombé de 32 000 à 40 bit/s. Le remède de TCP est de prendre une perte comme un signal pour ralentir.",
  "source": "V. Jacobson et M. Karels, Congestion Avoidance and Control, novembre 1988, version révisée de l'article de SIGCOMM 1988",
  "level": "avance",
  "options": [
   "Les files se vident trop vite, et les liens restent inutilisés entre deux envois",
   "Les récepteurs refusent les copies, ce qui ferme toutes les connexions en même temps",
   "Les routeurs perdent leurs routes, les paquets font demi-tour et saturent la source",
   "Les files débordent, les pertes causent des copies, et ces copies remplissent les files"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : c'est l'inverse : les files restent pleines en permanence.",
   "Faux : une copie est simplement jetée par le récepteur. Elle ne ferme pas la connexion.",
   "Faux : les routes restent bonnes. Ce sont les files d'attente qui débordent.",
   "Juste : chaque perte provoque une copie, qui allonge les files et provoque d'autres pertes. Le réseau est plein, mais presque rien d'utile n'arrive."
  ],
  "fiche": "transport--05-congestion"
 },
 {
  "id": "tra-25",
  "category": "transport",
  "theme": "Congestion",
  "question": "Un routeur reçoit durablement plus de paquets qu'il ne peut en envoyer. Pourquoi une file d'attente immense ne règle-t-elle pas cette congestion ?",
  "explanation": "Compare avec une caisse de magasin. Si 12 clients arrivent chaque minute et que la caisse en sert 10, la file grandit de 2 par minute. Agrandir la salle d'attente ne fait qu'allonger l'attente. En réseau, c'est pire : après une longue attente, l'émetteur renvoie le paquet, et la file reçoit des copies inutiles. Une file aide pour une pointe courte. Pour une surcharge durable, il faut que les émetteurs ralentissent.",
  "source": "RFC 970 ; RFC 896",
  "level": "avance",
  "options": [
   "L'attente s'allonge jusqu'à déclencher des retransmissions inutiles",
   "Les paquets sont jetés dès que la file dépasse la moitié",
   "Les paquets sortent dans un ordre aléatoire quand la file est longue",
   "Les paquets les plus anciens sont renvoyés à leur émetteur"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : la file ne se vide jamais. Un paquet y attend si longtemps que son émetteur le croit perdu et le renvoie.",
   "Faux : une file ordinaire accepte des paquets jusqu'à être pleine. Elle ne jette rien à la moitié.",
   "Faux : dans une file simple, le premier arrivé est le premier servi, même si la file est longue.",
   "Faux : un routeur transmet ou jette un paquet. Il ne le renvoie pas à l'expéditeur."
  ],
  "fiche": "transport--05-congestion"
 },
 {
  "id": "tra-26",
  "category": "transport",
  "theme": "Tahoe et Reno",
  "question": "Au début d'une connexion, TCP est en slow start (démarrage lent). Comment évolue sa congestion window (fenêtre de congestion) tant qu'aucun segment ne se perd ?",
  "explanation": "La fenêtre vaut 1, puis 2, puis 4, puis 8, puis 16. En 10 RTT, on dépasserait 1000 segments. Pourquoi l'appeler « lent » ? Parce qu'on part de très bas, au lieu d'envoyer toute la fenêtre du récepteur d'un seul coup. TCP ne connaît pas encore le réseau : il commence prudemment, mais accélère vite. Il s'arrête au premier signe de congestion, ou quand la fenêtre atteint une limite retenue par TCP, le seuil. Les versions récentes partent de 10 segments environ au lieu de 1, mais le doublement reste le même.",
  "source": "RFC 5681, section 3.1",
  "level": "avance",
  "options": [
   "Elle garde sa valeur jusqu'à la première perte",
   "Elle est divisée par deux à chaque RTT",
   "Elle double environ à chaque RTT",
   "Elle augmente d'un segment à chaque RTT"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : TCP cherche au contraire la limite du réseau. Il doit donc augmenter pour la trouver.",
   "Faux : la fenêtre diminue après une perte. Sans perte, elle grandit.",
   "Juste : chaque ACK ajoute un segment à la fenêtre. Si 4 segments sont acquittés, on passe de 4 à 8.",
   "Faux : cette croissance régulière est la phase suivante, la congestion avoidance (évitement de congestion)."
  ],
  "fiche": "transport--06-tahoe-et-reno"
 },
 {
  "id": "tra-27",
  "category": "transport",
  "theme": "Tahoe et Reno",
  "question": "Une connexion TCP Reno a une congestion window (fenêtre de congestion) de 16 segments, tous en route. Le délai de retransmission se termine sans ACK : c'est un timeout (délai expiré). Le seuil est la taille de fenêtre à partir de laquelle TCP cesse de doubler et augmente lentement. Que deviennent le seuil et la fenêtre ?",
  "explanation": "Pendant un timeout, plus aucun ACK n'arrive : TCP suppose que le réseau est très encombré. Il repart donc de zéro ou presque. Le seuil garde un souvenir : « à 16, cela n'allait plus, sois prudent à partir de 8 ». La fenêtre passe à 1, 2, 4, 8, donc vite. Ensuite, elle augmente d'un segment par RTT : 9, 10, 11. Vite en terrain connu, lentement en terrain risqué.",
  "source": "RFC 5681, section 3.1",
  "level": "avance",
  "options": [
   "Seuil à 8, fenêtre à 8",
   "Seuil à 8, fenêtre à 1",
   "Seuil à 16, fenêtre à 1",
   "Seuil à 1, fenêtre à 8"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : ce serait la réaction à trois duplicate ACK, des ACK répétés. Un timeout est jugé plus grave.",
   "Juste : le seuil prend la moitié de 16, soit 8. La fenêtre repart de 1 : c'est un nouveau slow start (démarrage lent).",
   "Faux : 16 vient de provoquer un problème. Garder ce seuil y ramènerait la connexion tout de suite.",
   "Faux : les deux valeurs sont inversées. C'est la fenêtre qui repart de 1."
  ],
  "fiche": "transport--06-tahoe-et-reno"
 },
 {
  "id": "tra-28",
  "category": "transport",
  "theme": "Tahoe et Reno",
  "question": "Un émetteur TCP détecte une perte de deux façons : trois duplicate ACK, c'est-à-dire des ACK répétés, ou un timeout (délai expiré). Pourquoi les duplicate ACK sont-ils moins inquiétants ?",
  "explanation": "Les segments 1, 3, 4 et 5 arrivent, le 2 est perdu. À chaque arrivée, le récepteur répète : « j'attends le 2 ». Trois répétitions, c'est donc trois segments arrivés après le trou : le réseau fonctionne encore. Avec un timeout, c'est le silence complet, bien plus inquiétant. Reno adapte sa réaction : il renvoie le 2 et réduit sa fenêtre de moitié, au lieu de repartir de 1.",
  "source": "RFC 5681, section 3.2",
  "level": "avance",
  "options": [
   "Ils prouvent que des segments continuent d'arriver",
   "Ils prouvent que les routeurs ont réservé du débit",
   "Ils prouvent que le segment n'est pas vraiment perdu",
   "Ils prouvent que le récepteur a de la place en mémoire"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : le récepteur envoie un ACK répété à chaque segment qui arrive après le trou. Des données passent donc encore.",
   "Faux : les routeurs ne réservent rien pour TCP. Ces ACK ne parlent pas d'eux.",
   "Faux : après trois ACK répétés, on considère bien le segment comme perdu, et on le renvoie sans attendre.",
   "Faux : la place en mémoire est annoncée dans un autre champ, la fenêtre du récepteur."
  ],
  "fiche": "transport--06-tahoe-et-reno"
 },
 {
  "id": "tra-29",
  "category": "transport",
  "theme": "Tahoe et Reno",
  "question": "Lors d'un envoi TCP, un seul segment est perdu et les suivants arrivent. L'émetteur reçoit donc trois duplicate ACK, c'est-à-dire des ACK répétés. Comment réagissent Tahoe et Reno ?",
  "explanation": "Avec une fenêtre de 16, Tahoe retombe à 1, puis doit remonter par 2, 4 et 8. Reno passe à 8 : il ralentit de moitié environ, mais ne repart pas de 1. Les deux renvoient le segment perdu dès le troisième ACK répété. La différence vient après : Reno ajoute le fast recovery (récupération rapide), qui évite le nouveau slow start (démarrage lent). Après un timeout, les deux repartent de 1.",
  "source": "K. Fall et S. Floyd, Simulation-based Comparisons of Tahoe, Reno, and SACK TCP, 1996",
  "level": "avance",
  "no_expand": [
   "SACK"
  ],
  "options": [
   "Tahoe garde sa fenêtre, Reno la réduit de moitié",
   "Tahoe réduit la fenêtre de moitié, Reno repart de 1",
   "Tahoe et Reno repartent tous les deux de 1",
   "Tahoe repart d'une fenêtre de 1, Reno la réduit de moitié"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : Tahoe réagit lui aussi, et même plus fort que Reno.",
   "Faux : c'est l'inverse. Reno est la version plus récente et plus souple.",
   "Faux : c'est vrai après un timeout (délai expiré). Ici, des ACK arrivent encore.",
   "Juste : Tahoe traite toute perte de la même façon, en repartant de 1. Reno voit que des segments passent encore et ralentit moins."
  ],
  "fiche": "transport--06-tahoe-et-reno"
 },
 {
  "id": "tra-30",
  "category": "transport",
  "theme": "Vegas",
  "question": "TCP Vegas ajuste sa congestion window (fenêtre de congestion) sans attendre une perte de paquet. Quel signal surveille-t-il ?",
  "explanation": "Quand un routeur se charge, il se passe deux choses, dans cet ordre. D'abord la file s'allonge, et le RTT augmente. Ensuite la file déborde, et des paquets se perdent. Reno réagit au second signal, donc trop tard. Vegas réagit au premier. C'est comme voir la circulation ralentir et lever le pied, au lieu d'attendre l'embouteillage. Exemple : le RTT minimal est de 50 ms, il passe à 80 ms. Vegas en déduit que 30 ms se passent en file d'attente.",
  "source": "L. Brakmo et L. Peterson, TCP Vegas: End to End Congestion Avoidance on a Global Internet, IEEE JSAC, 1995",
  "level": "avance",
  "no_expand": [
   "JSAC"
  ],
  "options": [
   "Un message envoyé par les routeurs",
   "L'augmentation du RTT",
   "Le nombre de segments perdus",
   "La fenêtre annoncée par le récepteur"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : aucun routeur ne l'aide. Vegas mesure tout lui-même, avec ses propres segments et leurs ACK.",
   "Juste : si les paquets mettent plus de temps qu'au mieux, c'est qu'ils attendent dans les files des routeurs.",
   "Faux : Tahoe et Reno attendent ce signal. Vegas veut agir avant qu'une file déborde.",
   "Faux : cette fenêtre parle de la mémoire du récepteur, pas de l'état du réseau."
  ],
  "fiche": "transport--07-vegas"
 },
 {
  "id": "tra-31",
  "category": "transport",
  "theme": "Vegas",
  "question": "TCP Vegas compare le débit attendu (fenêtre / RTT minimal) au débit réel (fenêtre / RTT mesuré). L'écart devient grand. Que fait-il ?",
  "explanation": "Prenons une fenêtre de 20 segments et un RTT minimal de 100 ms. Le débit attendu est de 200 segments par seconde. Mais le RTT mesuré est de 125 ms : le débit réel n'est que de 160. L'écart est de 40 segments par seconde, soit 40 × 0,1 = 4 segments en attente dans les files. Si c'est plus que le seuil haut, Vegas réduit. Si c'est moins que le seuil bas, il augmente. Entre les deux, il ne change rien, ce qui évite les oscillations.",
  "source": "L. Brakmo et L. Peterson, TCP Vegas: End to End Congestion Avoidance on a Global Internet, IEEE JSAC, 1995",
  "level": "avance",
  "no_expand": [
   "JSAC"
  ],
  "options": [
   "Il ramène sa fenêtre à 1 et relance le slow start (démarrage lent)",
   "Il garde sa fenêtre et attend la première perte pour agir",
   "Il augmente sa fenêtre, car le lien semble sous-utilisé",
   "Il réduit sa fenêtre, car des segments attendent dans les files"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : il n'y a pas eu de perte. Vegas ajuste doucement, d'un segment à la fois.",
   "Faux : c'est ainsi que Reno travaille. Vegas veut justement éviter cette perte.",
   "Faux : ce serait la réaction à un petit écart : presque rien n'attend, on peut envoyer un peu plus.",
   "Juste : l'écart mesure ce qui attend en file. S'il est grand, Vegas a trop de segments dans le réseau."
  ],
  "fiche": "transport--07-vegas"
 },
 {
  "id": "tra-32",
  "category": "transport",
  "theme": "TCP en résumé",
  "question": "Un programme envoie deux messages de 100 octets avec TCP. Que peut recevoir l'autre programme lors de sa première lecture ?",
  "explanation": "TCP est un robinet, pas une boîte aux lettres. On verse deux verres d'eau d'un côté ; de l'autre, on ne sait plus où finit le premier. Le programme peut donc lire 200 octets, puis rien, ou 60, puis 140. C'est à l'application de marquer les limites. HTTP le fait avec Content-Length : « le corps fait 1200 octets ». Le programme lit alors jusqu'à en avoir 1200. UDP, lui, conserve les messages séparés.",
  "source": "RFC 9293, sections 2.2 et 3.4",
  "level": "base",
  "options": [
   "Le second message avant le premier",
   "Le premier message en double",
   "100 octets, ou même moins",
   "200 octets d'un seul bloc"
  ],
  "answers": [
   2,
   3
  ],
  "options_explanations": [
   "Faux : TCP livre toujours les octets dans l'ordre où ils ont été envoyés.",
   "Faux : TCP reconnaît les copies grâce aux numéros et les jette.",
   "Juste : le programme reçoit ce qui est déjà arrivé à cet instant. Cela peut être un message, ou un simple morceau.",
   "Juste : les deux messages se sont collés. TCP transporte un flux d'octets, sans marquer où finit un message."
  ],
  "fiche": "transport--08-tcp-en-resume"
 },
 {
  "id": "tra-33",
  "category": "transport",
  "theme": "TCP en résumé",
  "question": "Tous les liens d'un réseau sont parfaitement fiables. TCP garde-t-il un intérêt entre deux machines distantes ?",
  "explanation": "Un chemin est fait de liens et de routeurs. Même si chaque lien est parfait, un routeur peut manquer de place, tomber en panne ou changer de route. Des liens fiables ne font donc pas un chemin fiable. C'est l'idée du principe end-to-end (de bout en bout) : seules les deux machines aux extrémités peuvent vérifier que tout est arrivé, complet et dans l'ordre.",
  "source": "RFC 9293, sections 2.2 et 3.8 ; J. Saltzer, D. Reed et D. Clark, End-to-End Arguments in System Design, ACM TOCS, 1984",
  "level": "avance",
  "options": [
   "Oui, car il évite de saturer le récepteur et le réseau",
   "Oui, car un routeur saturé peut encore jeter des paquets",
   "Non, car TCP ne fonctionne que si le réseau perd des paquets",
   "Non, car des liens fiables suffisent à livrer toutes les données dans l'ordre"
  ],
  "answers": [
   0,
   1
  ],
  "options_explanations": [
   "Juste : un émetteur trop rapide peut noyer le récepteur ou les routeurs. Le flow control (contrôle de flux) et le congestion control (contrôle de congestion) l'évitent.",
   "Juste : un lien fiable ne jette rien, mais un routeur dont la file est pleine, si.",
   "Faux : TCP marche même mieux sans perte. Il n'a simplement rien à retransmettre.",
   "Faux : des paquets peuvent prendre des chemins différents et arriver dans le désordre. Un routeur peut aussi redémarrer."
  ],
  "fiche": "transport--08-tcp-en-resume"
 },
 {
  "id": "ip-01",
  "category": "ip",
  "theme": "Adresses privées",
  "question": "Certaines adresses IPv4 sont réservées aux réseaux internes, comme celui d'une maison ou d'une entreprise. On les appelle adresses privées. Laquelle de ces adresses en fait partie ?",
  "explanation": "Il faut retenir trois blocs. 10.0.0.0/8 : tout ce qui commence par 10. 172.16.0.0/12 : de 172.16 à 172.31. 192.168.0.0/16 : tout ce qui commence par 192.168. Ces adresses ne circulent pas sur Internet, donc des millions de maisons peuvent utiliser la même, par exemple 192.168.1.10. Pour sortir, un NAT les remplace par une adresse publique.",
  "source": "RFC 1918, section 3",
  "level": "base",
  "options": [
   "172.20.14.3",
   "11.0.0.1",
   "172.32.14.3",
   "192.186.1.10"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : le deuxième bloc privé va de 172.16.0.0 à 172.31.255.255. 20 est bien entre 16 et 31.",
   "Faux : le bloc privé comprend tout ce qui commence par 10. Avec 11, on est déjà dehors.",
   "Faux : le bloc s'arrête à 172.31. L'adresse 172.32 est donc publique, juste après la limite.",
   "Faux : attention aux chiffres : le bloc privé commence par 192.168, et non par 192.186."
  ],
  "fiche": "ip--07-nat"
 },
 {
  "id": "ip-02",
  "category": "ip",
  "theme": "Adresses privées",
  "question": "Un opérateur attribue à la box d'un abonné une adresse du bloc 100.64.0.0/10. À quoi sert ce bloc ?",
  "explanation": "Les adresses publiques manquent, l'opérateur ne peut donc pas en donner une à chaque box. Il en partage une entre plusieurs abonnés. Mais quelle adresse donner aux box ? S'il choisissait 192.168.1.5, ce serait peut-être aussi une adresse utilisée dans la maison, et la box ne saurait plus de quel côté envoyer. Un bloc à part, 100.64.0.0/10, évite ce conflit. Si ta box a une telle adresse, tu ne peux pas être joint directement depuis Internet.",
  "source": "RFC 6598, sections 1 et 7",
  "level": "avance",
  "options": [
   "À l'envoi d'un même flux vers un groupe de machines",
   "À l'adressage interne des réseaux domestiques, comme 192.168.0.0/16",
   "À la rédaction d'exemples dans les documentations techniques",
   "À l'adressage entre un opérateur et ses abonnés, derrière un CGN"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : c'est le multicast (multidiffusion), qui utilise le bloc 224.0.0.0/4.",
   "Faux : pour la maison, les blocs privés de la RFC 1918 suffisent. Ce bloc est de l'autre côté de la box.",
   "Faux : pour les exemples, d'autres blocs sont réservés, comme 192.0.2.0/24.",
   "Juste : l'opérateur place un grand NAT, le CGN, entre ses abonnés et Internet. Ce bloc sert entre lui et les box."
  ],
  "fiche": "ip--07-nat"
 },
 {
  "id": "ip-03",
  "category": "ip",
  "theme": "IPv6",
  "question": "Un particulier reçoit de son opérateur un préfixe IPv6 en /56. Il veut le découper en sous-réseaux /64, par exemple un pour la maison et un pour les invités. Combien peut-il en créer ?",
  "explanation": "Le nombre après la barre dit combien de bits sont fixés. L'opérateur fixe les 56 premiers. Un sous-réseau /64 en fixe 64. Les 8 bits entre les deux sont à toi : 00000000 pour le premier sous-réseau, 00000001 pour le deuxième, jusqu'à 11111111. Cela fait 256 sous-réseaux. Les 64 derniers bits désignent les machines dans chacun d'eux.",
  "source": "RFC 4291, section 2.5.4",
  "level": "base",
  "options": [
   "254",
   "256",
   "65 536",
   "8"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : retirer deux vient d'une habitude d'IPv4, pour les adresses de machines. Ici, tous les sous-réseaux sont utilisables.",
   "Juste : de 56 à 64, il reste 8 bits à choisir. Chaque bit double le nombre de possibilités : 2⁸ = 256.",
   "Faux : ce serait avec un /48 : 64 − 48 = 16 bits, donc 2¹⁶ sous-réseaux.",
   "Faux : 8 est le nombre de bits libres. Il faut calculer 2 puissance 8."
  ],
  "fiche": "ip--07-nat"
 },
 {
  "id": "ip-04",
  "category": "ip",
  "theme": "NAPT",
  "question": "Dans un réseau privé, deux machines contactent le même serveur d'Internet avec le même port source. Le routeur de sortie utilise un NAPT. Que fait-il ?",
  "explanation": "Les machines .10 et .11 utilisent toutes deux le port 50001. Le routeur remplace le premier par 203.0.113.5, port 40001, et le second par 203.0.113.5, port 40002. Le serveur voit deux clients différents. Il répond au port 40002 : le routeur lit sa table et remet la réponse à .11, sur son port 50001. L'adresse publique est l'adresse de l'immeuble, le port public est le numéro de boîte aux lettres.",
  "source": "RFC 3022, section 2.2",
  "level": "base",
  "options": [
   "Il envoie chaque réponse du serveur aux deux machines",
   "Il attribue une adresse publique différente à chaque machine",
   "Il attribue un port public différent à chaque flux",
   "Il refuse le second flux jusqu'à la fin du premier"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : chaque réponse arrive sur un port public précis. La table indique une seule machine.",
   "Faux : NAPT existe justement parce qu'il n'y a qu'une adresse publique pour tout le monde.",
   "Juste : le routeur note dans sa table : tel port public correspond à telle machine et à tel port. Les deux flux restent donc séparés.",
   "Faux : aucun flux n'attend. Il suffit de changer un numéro de port."
  ],
  "fiche": "ip--07-nat"
 },
 {
  "id": "ip-05",
  "category": "ip",
  "theme": "NAPT",
  "question": "Une machine d'un réseau privé a contacté un serveur d'Internet à travers un routeur NAPT. La réponse arrive sur le routeur. Quels champs remplace-t-il ?",
  "explanation": "À l'aller, la machine 192.168.1.10, port 50001, écrit au serveur. Le routeur remplace la source par 203.0.113.5, port 40001. Au retour, le serveur écrit à 203.0.113.5, port 40001. Le routeur lit sa table et remplace la destination par 192.168.1.10, port 50001. On traduit donc toujours le côté interne : la source en sortant, la destination en entrant. Les checksums (sommes de contrôle) dépendent des adresses, ils sont donc recalculés à chaque fois.",
  "source": "RFC 3022, sections 2.2 et 4.1",
  "level": "avance",
  "options": [
   "L'adresse et le port de destination",
   "L'adresse source et le port de destination",
   "L'adresse de destination seulement",
   "L'adresse et le port source"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : la réponse est adressée au routeur. Il remplace cette destination par l'adresse et le port de la machine interne.",
   "Faux : si l'adresse source changeait, la machine interne ne reconnaîtrait plus le serveur qu'elle a contacté.",
   "Faux : le port a aussi été changé à l'aller. Il faut donc rétablir les deux.",
   "Faux : la source est le serveur, et la machine interne doit le reconnaître. On ne traduit la source qu'à l'aller."
  ],
  "fiche": "ip--07-nat"
 },
 {
  "id": "ip-06",
  "category": "ip",
  "theme": "NAPT",
  "question": "Un réseau privé accède à Internet à travers un NAPT, avec une seule adresse publique. Quelles en sont des conséquences directes ?",
  "explanation": "Sans NAPT, un routeur oublie chaque paquet dès qu'il l'a relayé. S'il redémarre, les échanges reprennent. Avec un NAPT, le routeur devient indispensable : lui seul sait que le port 40001 correspond à ta machine. On dit qu'il garde un état. Il rompt aussi l'adressage end-to-end (de bout en bout), car les deux machines ne se voient plus directement. Exemple gênant : un téléphone écrit « rappelle-moi à 192.168.1.10 » dans son message, et l'autre ne peut rien en faire.",
  "source": "RFC 2993, sections 4, 6 et 7.1",
  "level": "avance",
  "options": [
   "Le chemin suivi par les paquets sur Internet devient plus court",
   "Les protocoles qui écrivent des adresses IP dans leurs données sont perturbés",
   "Un redémarrage du routeur peut couper les connexions en place",
   "Les données échangées sont chiffrées entre le routeur et le serveur"
  ],
  "answers": [
   1,
   2
  ],
  "options_explanations": [
   "Faux : le trajet entre les routeurs d'Internet reste le même. Seules les adresses écrites sur le paquet changent.",
   "Juste : le routeur traduit les en-têtes, pas les adresses écrites dans les données. L'autre machine reçoit alors une adresse privée, inutilisable pour elle.",
   "Juste : la table n'existe que dans la mémoire du routeur. Après un redémarrage, il ne sait plus à qui remettre les réponses.",
   "Faux : le NAPT change des adresses et des ports. Il ne cache pas le contenu."
  ],
  "fiche": "ip--07-nat"
 },
 {
  "id": "ip-07",
  "category": "ip",
  "theme": "Traversée de NAT",
  "question": "Deux machines, chacune derrière un NAT, veulent se parler. Aucun chemin direct ne fonctionne. Quelle solution reste possible ?",
  "explanation": "Un NAT laisse sortir, mais refuse ce qui arrive sans avoir été demandé. Si aucune des deux machines ne peut recevoir, elles se donnent rendez-vous chez un tiers que toutes deux peuvent appeler : le relais TURN. Son défaut est de porter tout le trafic, ce qui coûte du débit et ajoute du délai. On l'utilise donc en dernier recours. ICE organise ces essais : d'abord le chemin direct, avec l'aide de STUN, puis le relais.",
  "source": "RFC 8489 ; RFC 8656",
  "level": "avance",
  "options": [
   "Un serveur STUN, qui leur donne leur adresse publique",
   "Un TTL plus élevé dans les paquets échangés",
   "Un relais TURN, par lequel passe tout le trafic",
   "Une requête DNS inverse sur l'adresse du correspondant"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : STUN aide à trouver un chemin direct. Or on vient de voir qu'aucun chemin direct ne marche.",
   "Faux : un TTL plus grand permet de traverser plus de routeurs. Le NAT, lui, rejetterait toujours le paquet.",
   "Juste : chacune ouvre une connexion vers le relais, ce que son NAT accepte. Le relais fait passer les données de l'une à l'autre.",
   "Faux : on obtiendrait un nom. Cela n'ouvre aucune porte dans le NAT du correspondant."
  ],
  "fiche": "ip--08-traverser-un-nat"
 },
 {
  "id": "ip-08",
  "category": "ip",
  "theme": "Traversée de NAT",
  "question": "Lina et Marc, chacun derrière un NAT, veulent s'appeler directement en UDP, par hole punching (perçage). Un serveur STUN indique à Lina que son NAT lui a donné le port public 40001, et Marc reçoit cette information. Quel comportement du NAT de Lina rend ce port utilisable par Marc ?",
  "explanation": "La RFC 4787 impose ce comportement aux NAT. Il ne suffit pas toujours : beaucoup de NAT rejettent aussi les paquets d'un expéditeur à qui l'on n'a pas encore écrit. Lina et Marc doivent donc s'envoyer chacun un premier paquet, presque en même temps. Si le port change selon le destinataire, il faut souvent passer par un relais TURN.",
  "source": "RFC 4787, sections 4.1 et 5",
  "level": "avance",
  "options": [
   "Choisir un port public différent pour chaque destinataire",
   "Garder le même port public, quel que soit le destinataire",
   "Libérer le port public dès la première réponse reçue",
   "Tirer le port public au hasard parmi les ports libres"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : 40001 ne servirait qu'avec le serveur STUN. Pour écrire à Marc, le NAT prendrait un autre port, par exemple 40002. Marc, qui ne connaît que 40001, écrirait au mauvais port.",
   "Juste : quand Lina écrit à Marc, son NAT utilise encore 40001. Marc écrit donc au bon port, et ses paquets peuvent arriver jusqu'à Lina.",
   "Faux : cette première réponse est celle du serveur STUN. Le port 40001 serait donc déjà fermé quand Marc l'utiliserait.",
   "Faux : le hasard ne change rien ici. Ce qui compte, c'est que le port reste le même ensuite, pour tous les destinataires."
  ],
  "fiche": "ip--08-traverser-un-nat"
 },
 {
  "id": "ip-15",
  "category": "ip",
  "theme": "Rôle de la couche réseau",
  "question": "Chaque couche de la pile TCP/IP a son propre travail. Laquelle de ces fonctions revient à la couche réseau ?",
  "explanation": "Pour chaque paquet reçu, la couche réseau se pose deux questions. « Est-ce pour moi ? » Si oui, elle remet le contenu au transport. « Sinon, par où l'envoyer ? » Elle cherche alors dans sa table de routage. Un ordinateur relaie rarement pour les autres. Un routeur ne fait presque que cela. L'ordre, la vitesse et la fiabilité sont l'affaire de la couche du dessus.",
  "source": "RFC 1812, sections 2.2.1 et 2.2.3",
  "level": "base",
  "options": [
   "Décider quelle station peut émettre sur un lien partagé",
   "Relayer les paquets vers leur destination, à travers plusieurs routeurs",
   "Ralentir l'émetteur quand le chemin est encombré",
   "Remettre les paquets dans l'ordre avant de les livrer au programme"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : c'est le contrôle d'accès au médium, dans la couche liaison.",
   "Juste : c'est sa raison d'être : faire avancer un paquet d'un lien à l'autre, jusqu'à la bonne machine.",
   "Faux : c'est le congestion control (contrôle de congestion), assuré par TCP dans la machine qui envoie.",
   "Faux : c'est TCP, dans la machine d'arrivée, qui range les données dans l'ordre."
  ],
  "fiche": "ip--01-role"
 },
 {
  "id": "ip-16",
  "category": "ip",
  "theme": "Service best effort",
  "question": "Le service d'IP est dit « best effort » (au mieux). Qu'est-ce que cela autorise ?",
  "explanation": "« Au mieux » veut dire : j'essaie, sans garantie. Un paquet peut être perdu, arriver en double ou en retard. Ce n'est pas un défaut, mais un choix. Un réseau sans promesse est simple, et chaque programme ajoute seulement ce dont il a besoin. Un téléchargement utilise TCP pour tout recevoir dans l'ordre. Un appel vocal accepte quelques pertes.",
  "source": "RFC 1812, sections 2.2.1 et 5.3.6",
  "level": "base",
  "options": [
   "Deux paquets d'un même échange peuvent arriver dans le désordre",
   "Un paquet peut circuler sans limite tant qu'il cherche sa route",
   "Un routeur peut modifier les données d'un paquet pour les raccourcir",
   "Un routeur peut jeter un paquet, par exemple quand sa file est pleine"
  ],
  "answers": [
   0,
   3
  ],
  "options_explanations": [
   "Juste : si une route change entre deux envois, le second paquet peut prendre un chemin plus court et arriver en premier.",
   "Faux : le TTL baisse de 1 à chaque routeur. À zéro, le paquet est jeté, donc il ne tourne pas sans fin.",
   "Faux : le routeur modifie quelques champs de l'en-tête, comme le TTL. Le payload (charge utile) doit rester intact.",
   "Juste : quand trop de paquets arrivent, le routeur manque de place et jette. IP n'a rien promis."
  ],
  "fiche": "ip--01-role"
 },
 {
  "id": "ip-17",
  "category": "ip",
  "theme": "Adresses",
  "question": "Combien de bits compte une adresse IPv6, et comment l'écrit-on ?",
  "explanation": "Une adresse IPv6 compte 8 groupes de 4 chiffres. Chaque chiffre hexadécimal vaut 4 bits : 8 × 4 × 4 = 128. En entier, l'exemple s'écrit 2001:0db8:0000:0000:0000:0000:0000:0001. On retire les zéros au début de chaque groupe, puis on remplace une seule suite de groupes nuls par « :: ». Pourquoi si long ? IPv4 offre environ 4,3 milliards d'adresses, moins qu'il n'y a d'humains. IPv6 en offre 2 puissance 128.",
  "source": "RFC 791, section 3.2 ; RFC 4291, sections 2 et 2.2",
  "level": "base",
  "options": [
   "64 bits, en groupes de quatre chiffres hexadécimaux",
   "128 bits, en groupes de trois chiffres décimaux",
   "128 bits, en groupes de quatre chiffres hexadécimaux",
   "32 bits, en quatre nombres décimaux de 0 à 255"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : 64 bits est la taille habituelle du préfixe, la partie qui désigne le réseau. L'adresse entière en compte le double.",
   "Faux : la taille est bonne, mais chaque groupe s'écrit en hexadécimal, de 0 à ffff.",
   "Juste : par exemple 2001:db8::1. Le signe :: remplace une suite de groupes remplis de zéros.",
   "Faux : c'est la description d'une adresse IPv4, comme 192.0.2.17."
  ],
  "fiche": "ip--03-datagrammes-et-en-tete"
 },
 {
  "id": "ip-18",
  "category": "ip",
  "theme": "En-tête IP",
  "question": "À quoi sert le champ TTL d'un paquet IPv4 ?",
  "explanation": "Imagine deux routeurs mal réglés : A envoie vers B, et B renvoie vers A. Sans limite, le paquet ferait des allers-retours sans fin, et d'autres s'ajouteraient jusqu'à saturer le lien. Avec un TTL de 64, il est détruit après 64 routeurs au plus. Le routeur qui le jette prévient l'émetteur avec un message ICMP. En IPv6, le champ porte un nom plus clair : Hop Limit (limite de sauts).",
  "source": "RFC 791, section 3.1 ; RFC 8200, section 3",
  "level": "base",
  "options": [
   "À indiquer la priorité du paquet",
   "À mesurer le temps de trajet du paquet",
   "À fixer la durée de garde en cache",
   "À détruire un paquet qui tourne en boucle"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : un autre champ de l'en-tête sert à demander un traitement prioritaire.",
   "Faux : il compte des routeurs, pas des secondes. L'émetteur ne reçoit pas la valeur finale.",
   "Faux : le TTL du DNS porte le même nom, mais il s'agit d'autre chose : une durée en secondes.",
   "Juste : chaque routeur retire 1. À 0, le paquet est jeté : il ne peut donc pas tourner pour toujours."
  ],
  "fiche": "ip--03-datagrammes-et-en-tete"
 },
 {
  "id": "ip-19",
  "category": "ip",
  "theme": "En-tête IP",
  "question": "L'en-tête d'un paquet IPv4 contient un checksum (somme de contrôle). Que protège-t-il ?",
  "explanation": "Pourquoi protéger l'en-tête en particulier ? Si un bit de l'adresse est abîmé, le paquet part vers la mauvaise machine. Le routeur vérifie donc, et jette le paquet si le calcul est faux. Des données abîmées, elles, seront repérées à l'arrivée par TCP ou UDP. IPv6 a supprimé ce champ : les liens et le transport vérifient déjà, et les routeurs évitent un calcul à chaque saut.",
  "source": "RFC 791, section 3.1 ; RFC 1812, section 5.2.2",
  "level": "avance",
  "options": [
   "L'en-tête et les données",
   "Les données seulement",
   "L'en-tête seulement",
   "Les adresses seulement"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : si les données étaient comprises, chaque routeur devrait relire tout le paquet. TCP et UDP ont leur propre contrôle.",
   "Faux : c'est l'inverse. IP ne vérifie pas ce qu'il transporte.",
   "Juste : il couvre l'en-tête. Comme le TTL change à chaque routeur, chacun doit le recalculer.",
   "Faux : tout l'en-tête est couvert, y compris la longueur, le TTL et le champ Protocole."
  ],
  "fiche": "ip--03-datagrammes-et-en-tete"
 },
 {
  "id": "ip-20",
  "category": "ip",
  "theme": "Préfixes",
  "question": "Quelles adresses couvre le préfixe 192.168.2.128/25 ?",
  "explanation": "Une adresse IPv4 compte 32 bits, soit 4 nombres de 8 bits. Un /24 fixe les trois premiers nombres et laisse le dernier libre, de 0 à 255. Un /25 fixe un bit de plus et coupe donc ce bloc en deux moitiés. Si ce bit vaut 0, on obtient 0 à 127. S'il vaut 1, on obtient 128 à 255. Ici, l'adresse commence à 128 : c'est la seconde moitié.",
  "source": "RFC 4632, section 3.1",
  "level": "base",
  "options": [
   "De 192.168.2.128 à 192.168.2.255",
   "De 192.168.2.0 à 192.168.2.255",
   "De 192.168.2.128 à 192.168.2.153",
   "De 192.168.2.0 à 192.168.2.127"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : avec 25 bits fixés sur 32, il en reste 7 de libres : 2⁷ = 128 adresses, à partir de 128.",
   "Faux : 256 adresses demandent 8 bits libres, donc un /24.",
   "Faux : 25 est un nombre de bits fixés. Ce n'est pas un nombre d'adresses à ajouter.",
   "Faux : c'est la première moitié, 192.168.2.0/25. Le préfixe donné commence à 128."
  ],
  "fiche": "ip--04-prefixes"
 },
 {
  "id": "ip-21",
  "category": "ip",
  "theme": "Préfixes",
  "question": "Une machine a l'adresse 10.0.5.70/26. À quelle destination peut-elle écrire sans passer par un routeur ?",
  "explanation": "La machine compare le début des deux adresses. S'il est identique, la destination est voisine et elle écrit directement. Sinon, elle passe par son routeur. Un /26 laisse 32 − 26 = 6 bits libres, donc 64 adresses par bloc. Les blocs commencent à 0, 64, 128 et 192. L'adresse 70 tombe dans le bloc 64 à 127. Il suffit de regarder quelle destination tombe dans le même.",
  "source": "RFC 1122, section 3.3.1.1 ; RFC 4632, section 3.1",
  "level": "avance",
  "options": [
   "10.0.5.60",
   "10.0.5.130",
   "10.0.5.100",
   "10.0.6.70"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : 60 est dans le bloc précédent, de 0 à 63. Il est proche de 70, mais de l'autre côté de la limite.",
   "Faux : 130 est dans le bloc suivant, qui commence à 128.",
   "Juste : un /26 contient 64 adresses. 70 et 100 sont dans le même bloc, de 64 à 127.",
   "Faux : le troisième nombre fait partie du préfixe. 5 et 6 désignent donc deux réseaux différents."
  ],
  "fiche": "ip--04-prefixes"
 },
 {
  "id": "ip-22",
  "category": "ip",
  "theme": "Longest prefix match",
  "question": "Un ordinateur possède cette table de routage. La passerelle est le next hop (prochain saut). L'interface est la sortie utilisée : eth0 est la carte réseau, tun0 est un tunnel. Quelle ligne sert pour un paquet envoyé à 8.8.8.8 ?",
  "explanation": "Procède en deux temps. D'abord, quelles lignes correspondent à 8.8.8.8 ? La 1 et la 2. Ensuite, laquelle est la plus précise ? La 2, avec un préfixe de 1 bit au lieu de 0. C'est le longest prefix match (plus long préfixe). L'ordre des lignes ne compte pas. Ici, le paquet part donc dans le tunnel tun0. C'est une astuce des VPN : deux lignes en /1 couvrent tout Internet et passent devant la route par défaut, sans l'effacer.",
  "source": "RFC 1812, section 5.2.4.3",
  "level": "base",
  "code": "Ligne Destination     Passerelle   Interface\n1     0.0.0.0/0       192.168.1.1  eth0\n2     0.0.0.0/1       10.8.0.1     tun0\n3     128.0.0.0/1     10.8.0.1     tun0\n4     192.168.1.0/24  directe      eth0\n5     203.0.113.9/32  192.168.1.1  eth0",
  "options": [
   "Ligne 3",
   "Ligne 4",
   "Ligne 1",
   "Ligne 2"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : elle couvre de 128.0.0.0 à 255.255.255.255. 8 est trop petit.",
   "Faux : elle couvre seulement les adresses qui commencent par 192.168.1.",
   "Faux : elle correspond aussi, car /0 accepte tout. Mais elle est moins précise que la ligne 2.",
   "Juste : 0.0.0.0/1 couvre de 0.0.0.0 à 127.255.255.255, donc aussi 8.8.8.8. Son préfixe est plus long que celui de la ligne 1."
  ],
  "fiche": "ip--05-plus-long-prefixe"
 },
 {
  "id": "ip-23",
  "category": "ip",
  "theme": "Longest prefix match",
  "question": "Un ordinateur connecté à un VPN possède cette table de routage. La passerelle est le next hop (prochain saut). eth0 est la carte réseau, tun0 est le tunnel VPN, et 203.0.113.9 est l'adresse du serveur VPN. À quoi sert la ligne 5 ?",
  "explanation": "Suivons un paquet. Tu ouvres un site : le paquet entre dans tun0. Le logiciel VPN le chiffre et le place dans un nouveau paquet, adressé à 203.0.113.9. Par où sort ce nouveau paquet ? Sans la ligne 5, c'est la ligne 3 qui s'applique, donc tun0 : il rentrerait dans le tunnel, serait chiffré de nouveau, et ainsi de suite. La ligne 5, en /32, désigne cette seule adresse. Elle est la plus précise et l'envoie par eth0.",
  "source": "RFC 1812, section 5.2.4.3",
  "level": "avance",
  "code": "Ligne  Destination      Passerelle   Interface\n1      0.0.0.0/0        192.168.1.1  eth0\n2      0.0.0.0/1        10.8.0.1     tun0\n3      128.0.0.0/1      10.8.0.1     tun0\n4      192.168.1.0/24   directe      eth0\n5      203.0.113.9/32   192.168.1.1  eth0",
  "options": [
   "À envoyer les paquets du tunnel eux-mêmes hors du tunnel",
   "À empêcher le serveur VPN de recevoir le trafic du tunnel",
   "À chiffrer deux fois le trafic destiné au serveur VPN",
   "À remplacer la ligne 1 si la connexion au tunnel est perdue"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : les paquets du tunnel sont adressés au serveur VPN. Ils doivent sortir par la vraie carte réseau, eth0.",
   "Faux : c'est l'inverse : cette ligne permet au trafic du tunnel d'atteindre le serveur.",
   "Faux : une route choisit une sortie. Elle ne chiffre rien.",
   "Faux : elle ne concerne que l'adresse du serveur VPN. Elle ne remplace pas une route par défaut."
  ],
  "fiche": "ip--05-plus-long-prefixe"
 },
 {
  "id": "ip-24",
  "category": "ip",
  "theme": "RIB et FIB",
  "question": "Un routeur garde ses routes dans deux tables, la RIB et la FIB. Quelle est la différence entre elles ?",
  "explanation": "Un routeur peut apprendre trois routes vers la même destination, par trois voisins. La RIB les garde toutes. Il choisit la meilleure et n'écrit que celle-là dans la FIB. Pourquoi deux tables ? Des millions de paquets passent chaque seconde, et chacun demande une recherche. La FIB est donc petite et organisée pour être lue très vite : c'est le forwarding (acheminement). Si un lien tombe, le routeur retrouve dans la RIB une autre route déjà connue.",
  "source": "RFC 3222, section 5.3",
  "level": "avance",
  "options": [
   "La RIB contient les routes IPv4, la FIB contient les routes IPv6",
   "La RIB rassemble les routes apprises, la FIB sert à relayer chaque paquet",
   "La RIB sert à relayer chaque paquet, la FIB rassemble les routes apprises",
   "La RIB vient des voisins, la FIB est écrite à la main par l'administrateur"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : un routeur a une RIB et une FIB pour IPv4, et les mêmes pour IPv6.",
   "Juste : la RIB sert à réfléchir, la FIB sert à agir. On choisit les meilleures routes de la RIB et on les copie dans la FIB.",
   "Faux : les rôles sont inversés. La table lue à chaque paquet est la FIB.",
   "Faux : une route écrite à la main entre d'abord dans la RIB, comme les autres."
  ],
  "fiche": "ip--01-role"
 },
 {
  "id": "ip-25",
  "category": "ip",
  "theme": "Circuit switching et packet switching",
  "question": "Le téléphone classique utilise le circuit switching (commutation de circuits) : il ouvre un circuit pour chaque appel. IP utilise le packet switching (commutation de paquets) : il envoie des datagrammes. Qu'est-ce qui caractérise la méthode d'IP ?",
  "explanation": "Un circuit ressemble à une voie de train réservée : elle est à toi, même quand aucun train ne passe. Le débit est garanti, mais il est perdu pendant les silences. Les paquets ressemblent à des voitures sur une route partagée. Rien n'est réservé et la route sert à tous, mais il peut y avoir des embouteillages. Le trafic d'Internet arrive par à-coups, avec de longs silences. Le partage est donc bien plus économique.",
  "source": "RFC 1812, section 2.2 ; P. Baran, On Distributed Communications: I. Introduction to Distributed Communications Networks, RAND, mémorandum 3420, 1964",
  "level": "base",
  "options": [
   "Aucun chemin n'est réservé avant l'envoi des données",
   "Les routeurs gardent en mémoire la liste des échanges actifs",
   "Tous les paquets d'un échange suivent forcément le même chemin",
   "Plusieurs échanges se partagent un lien selon leurs besoins"
  ],
  "answers": [
   0,
   3
  ],
  "options_explanations": [
   "Juste : on envoie tout de suite. Chaque routeur lit l'adresse de destination et choisit la suite.",
   "Faux : un routeur ordinaire relaie chaque paquet, puis l'oublie. C'est un central téléphonique qui suit les appels.",
   "Faux : c'est le propre d'un circuit. Avec IP, deux paquets peuvent prendre des chemins différents.",
   "Juste : quand tu lis une page sans rien télécharger, d'autres utilisent la place libre."
  ],
  "fiche": "ip--03-datagrammes-et-en-tete"
 },
 {
  "id": "ip-26",
  "category": "ip",
  "theme": "MPLS",
  "question": "Dans un réseau MPLS, à l'intérieur du domaine, que lit un routeur pour relayer un paquet ?",
  "explanation": "Suivons un paquet. À l'entrée, un LER lit l'adresse IP, choisit un chemin et pose le label 17. Le premier LSR lit sa table : « 17 devient 42, sortie 3 ». Le suivant lit : « 42 devient 8, sortie 1 ». À la fin du réseau, le label est retiré et le paquet IP continue normalement. L'adresse IP est donc analysée à l'entrée, et l'opérateur décide lui-même du chemin suivi.",
  "source": "RFC 3031, sections 2.1 et 3.13",
  "level": "avance",
  "options": [
   "Le numéro de port de destination, pour deviner l'application",
   "La liste complète des routeurs, inscrite par la machine émettrice",
   "L'adresse IP de destination, comparée à toute sa table de routage",
   "Le label (étiquette) d'arrivée, qu'il remplace par celui du lien suivant"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : ces routeurs ne regardent pas le port. Ils s'arrêtent au label.",
   "Faux : la machine qui envoie ne connaît pas ces routeurs. C'est l'opérateur qui a préparé le chemin.",
   "Faux : l'intérêt de MPLS est justement d'éviter cette recherche à chaque routeur.",
   "Juste : il lit un numéro court, le cherche dans une petite table, écrit le nouveau numéro et envoie."
  ],
  "fiche": "ip--02-circuits-virtuels"
 },
 {
  "id": "ip-27",
  "category": "ip",
  "theme": "MPLS",
  "question": "Dans un réseau MPLS, chaque paquet porte un label (étiquette) que les routeurs lisent. Pourquoi ce label n'a-t-il de sens qu'entre deux routeurs voisins ?",
  "explanation": "Si le label 17 devait avoir le même sens partout, tous les routeurs du réseau devraient se mettre d'accord avant de l'utiliser. Avec un sens local, il suffit que deux voisins s'entendent : « entre nous, 17 veut dire ce chemin ». Plus loin, un autre couple peut utiliser 17 pour tout autre chose. C'est pourquoi chaque routeur remplace le label avant de transmettre : il écrit le numéro que le suivant comprend.",
  "source": "RFC 3031, sections 3.1 et 3.14",
  "level": "avance",
  "options": [
   "Deux routeurs voisins peuvent alors le choisir sans coordination globale",
   "Il est chiffré avec une clé propre à chaque paire de routeurs",
   "Il s'use à chaque saut et doit être remplacé après quelques liens",
   "Il contient l'adresse MAC du voisin, qui change à chaque lien"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : chaque paire de voisins s'entend sur ses propres numéros. Le même numéro peut donc resservir ailleurs.",
   "Faux : MPLS ne chiffre rien. Tout routeur du chemin peut lire le label.",
   "Faux : un label ne s'use pas. Il est remplacé à chaque routeur parce que c'est le principe de la méthode.",
   "Faux : un label est un simple numéro. Il ne contient aucune adresse."
  ],
  "fiche": "ip--02-circuits-virtuels"
 },
 {
  "id": "ip-28",
  "category": "ip",
  "theme": "MPLS",
  "question": "Qu'est-ce qu'une FEC dans un réseau MPLS ?",
  "explanation": "Pense à un aéroport. Tous les voyageurs du vol pour Rome suivent le même couloir, quelle que soit leur adresse à Rome. Leur groupe est la FEC, et le numéro de vol est le label. L'opérateur choisit ses critères : la destination, ou le type de trafic. Il peut par exemple créer une FEC pour la voix, sur un chemin court, et une autre pour les sauvegardes, sur un chemin plus long mais peu chargé.",
  "source": "RFC 3031, section 2.2",
  "level": "avance",
  "no_expand": [
   "FEC"
  ],
  "options": [
   "Un routeur placé en bordure du domaine",
   "Un ensemble de paquets traités de la même façon",
   "Un chemin de secours, utilisé en cas de panne",
   "Un code ajouté au paquet pour corriger les erreurs"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : le routeur de bordure s'appelle un LER. C'est lui qui décide à quelle FEC un paquet appartient.",
   "Juste : ces paquets suivent le même chemin et reçoivent le même label (étiquette), même si leurs adresses diffèrent.",
   "Faux : une FEC dit quels paquets vont ensemble. Le chemin qu'ils suivent est une autre notion.",
   "Faux : le même sigle existe pour la correction d'erreurs, mais dans un autre domaine."
  ],
  "fiche": "ip--02-circuits-virtuels"
 },
 {
  "id": "ip-29",
  "category": "ip",
  "theme": "Attribution des adresses",
  "question": "Dans quel ordre les adresses IP publiques sont-elles distribuées ?",
  "explanation": "L'IANA a réparti les adresses du monde entre cinq registres régionaux. Pour l'Europe, le Moyen-Orient et une partie de l'Asie centrale, c'est le RIPE NCC. Il donne des blocs aux opérateurs, qui en donnent une partie à leurs abonnés. Cette distribution en cascade a deux avantages. Personne ne reçoit la même adresse qu'un autre. Et les adresses d'un même opérateur se suivent, ce qui permet de les annoncer en une seule ligne.",
  "source": "RFC 7020, section 3",
  "level": "base",
  "options": [
   "État, puis opérateur national, puis registre régional, puis abonné",
   "IANA, puis registre régional, puis opérateur, puis abonné",
   "Registre régional, puis IANA, puis opérateur, puis abonné",
   "ICANN, puis registre de noms de domaine, puis hébergeur, puis abonné"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : les États n'interviennent pas dans cette chaîne.",
   "Juste : chaque niveau reçoit un grand bloc et en distribue des morceaux au niveau suivant.",
   "Faux : l'IANA est au sommet : c'est elle qui a donné ses blocs à chaque registre régional.",
   "Faux : cette chaîne ressemble à celle des noms de domaine. Les adresses suivent un autre circuit."
  ],
  "fiche": "ip--06-attribution-des-adresses"
 },
 {
  "id": "ip-30",
  "category": "ip",
  "theme": "Attribution des adresses",
  "question": "Une nouvelle entreprise européenne veut son propre bloc d'adresses IPv4. Quelle voie est aujourd'hui la plus réaliste ?",
  "explanation": "IPv4 ne compte qu'environ 4,3 milliards d'adresses, et toutes les grandes réserves sont distribuées. Les adresses sont donc devenues un bien qui se rachète ou se loue. Il existe aussi une liste d'attente au RIPE NCC pour de très petits blocs récupérés, mais il faut être patient. Beaucoup d'entreprises n'ont pas besoin de leur propre bloc : quelques adresses de leur opérateur suffisent, avec un NAT. Les adresses IPv6, elles, restent faciles à obtenir.",
  "source": "RIPE NCC, The RIPE NCC has run out of IPv4 Addresses, 25 novembre 2019",
  "level": "avance",
  "options": [
   "Le choisir librement parmi les adresses encore inutilisées",
   "Le demander à son bureau d'enregistrement de noms de domaine",
   "Le demander à l'IANA, qui garde une réserve mondiale",
   "Le racheter ou le louer à une organisation qui en possède"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : si personne ne t'a attribué l'adresse, les autres réseaux n'accepteront pas ta route, et tu ne recevras rien.",
   "Faux : ce bureau vend des noms, comme exemple.fr. Il n'a pas d'adresses à distribuer.",
   "Faux : l'IANA a distribué ses derniers grands blocs en 2011. Elle ne donne d'ailleurs rien directement aux entreprises.",
   "Juste : la réserve libre du registre européen est épuisée depuis 2019. Il faut donc s'adresser à ceux qui ont déjà des adresses."
  ],
  "fiche": "ip--06-attribution-des-adresses"
 },
 {
  "id": "ip-31",
  "category": "ip",
  "theme": "NAPT",
  "question": "Un appel arrive d'Internet vers un téléphone placé derrière un NAPT, sans échange préalable. Que se passe-t-il ?",
  "explanation": "Le téléphone a l'adresse 192.168.1.20, invisible d'Internet. L'appelant ne voit que l'adresse publique du routeur, commune à toute la maison. Le paquet arrive au routeur, qui se demande : « pour qui ? » Rien ne l'indique, il le jette. On peut ajouter une ligne à la main : « ce qui arrive sur tel port va au téléphone ». C'est le port forwarding (redirection de port). Ce rejet ressemble à une protection, mais il ne remplace pas un pare-feu.",
  "source": "RFC 2663, section 9 ; RFC 4787, section 5",
  "level": "base",
  "options": [
   "Le routeur le transmet à toutes les machines internes",
   "Le routeur demande au réseau interne qui attend cet appel",
   "Le routeur l'envoie à la dernière machine qui a utilisé Internet",
   "Le routeur le rejette, faute de correspondance dans sa table"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : il ne diffuse pas au hasard. Sans correspondance, il ne sait pas à qui donner le paquet.",
   "Faux : le routeur ne pose pas de question aux machines. Il consulte seulement sa table.",
   "Faux : il cherche une ligne exacte. La dernière machine active n'a aucun privilège.",
   "Juste : une ligne de la table est créée quand une machine interne écrit la première. Ici, personne n'a écrit, il n'y a donc pas de ligne."
  ],
  "fiche": "ip--08-traverser-un-nat"
 },
 {
  "id": "ip-09",
  "category": "routage",
  "theme": "Distance vector",
  "question": "Avec un protocole distance vector (vecteur de distances), le routeur x a deux voisins : y à un coût de 3 et z à un coût de 1. Pour la destination d, y annonce une distance de 4 et z une distance de 7. Que retient x ?",
  "explanation": "Tu veux aller à la gare. Un premier ami habite à 3 minutes de chez toi, et à 4 minutes de la gare. Un second habite à 1 minute de chez toi, mais à 7 minutes de la gare. En passant par le premier, tu mets 7 minutes ; par le second, 8. Le routeur fait ce calcul pour chaque voisin : coût du lien plus distance annoncée. Il garde le minimum et note le voisin correspondant comme next hop (prochain saut).",
  "source": "RFC 2453, section 3.4",
  "level": "base",
  "options": [
   "d à 7, par z",
   "d à 4, par y",
   "d à 7, par y",
   "d à 8, par z"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : 7 est la distance de z à d. En ajoutant le lien vers z, on arrive à 8.",
   "Faux : 4 est la distance de y à d. Il faut encore ajouter le trajet de x à y, qui coûte 3.",
   "Juste : par y, le total est 3 + 4 = 7. Par z, il est 1 + 7 = 8. x garde le plus petit.",
   "Faux : le lien vers z est moins cher, mais z est plus loin de d. C'est le total qui compte."
  ],
  "fiche": "routage--02-vecteur-de-distances"
 },
 {
  "id": "ip-10",
  "category": "routage",
  "theme": "Distance vector",
  "question": "Que sait un routeur qui utilise un protocole distance vector (vecteur de distances) ?",
  "explanation": "C'est comme suivre des panneaux : « Lyon, 200 km, à droite ». Tu connais la distance et la direction, pas les villes traversées. C'est simple et cela demande peu de mémoire. Mais le routeur doit croire ses voisins. Si un voisin annonce une route qui passe en réalité par toi, tu ne peux pas le voir. Cette ignorance est à l'origine du count to infinity (comptage à l'infini).",
  "source": "RFC 2453, section 3.4",
  "level": "base",
  "options": [
   "La liste ordonnée des routeurs jusqu'à chaque destination",
   "La carte complète des routeurs et des liens du réseau",
   "La liste des seuls réseaux directement reliés à ses voisins",
   "Pour chaque destination, une distance et le next hop (prochain saut)"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : la liste des étapes est la marque d'un protocole path vector (vecteur de chemins), comme BGP.",
   "Faux : la carte complète est la marque d'un protocole link state (état de liens).",
   "Faux : il apprend aussi les destinations lointaines, car ses voisins annoncent tout ce qu'ils connaissent.",
   "Juste : un voisin lui a dit « je suis à 4 de d ». Il en déduit sa propre distance et retient ce voisin."
  ],
  "fiche": "routage--02-vecteur-de-distances"
 },
 {
  "id": "ip-11",
  "category": "routage",
  "theme": "Count to infinity",
  "question": "Trois routeurs, x, y et z, sont reliés en ligne et utilisent un protocole distance vector (vecteur de distances). Coûts : x–y = 1 et y–z = 1. Le lien x–y tombe. Sans parade, quelle annonce de z trompe y ?",
  "explanation": "Avant la panne, z atteint x par y, à une distance de 2. Le lien x–y tombe. y n'a plus de route, mais z lui annonce : « je connais x, à 2 ». y calcule 1 + 2 = 3 et choisit z. z apprend que y est passé à 3 et passe donc à 4. y passe à 5, z à 6, et ainsi de suite. Pendant ce temps, les paquets pour x font des allers-retours entre y et z. C'est le count to infinity (comptage à l'infini).",
  "source": "RFC 2453, section 3.4.2",
  "level": "avance",
  "options": [
   "« Je ne connais plus aucune route vers x »",
   "« Je connais x, à une distance de 2 »",
   "« Le lien entre x et y est tombé »",
   "« Je suis à une distance de 1 de y »"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : cette annonce serait la bonne : plus personne ne peut atteindre x.",
   "Juste : z a appris cette route par y. Il propose donc à y un chemin qui revient à y, sans le lui dire.",
   "Faux : un protocole distance vector n'annonce que des distances. z ne pourrait pas décrire ce lien.",
   "Faux : c'est vrai, et cela ne parle pas de x. y n'en tire aucune fausse route."
  ],
  "fiche": "routage--03-comptage-a-l-infini"
 },
 {
  "id": "ip-12",
  "category": "routage",
  "theme": "Count to infinity",
  "question": "Dans un protocole distance vector (vecteur de distances), le split horizon (horizon partagé) limite le count to infinity (comptage à l'infini). En quoi consiste-t-il ?",
  "explanation": "Reprenons x, y et z en ligne. z connaît x grâce à y. Avec le split horizon, z ne dit plus à y « je connais x ». Quand le lien x–y tombe, y n'entend donc aucune fausse promesse et conclut que x est inaccessible. Chaque voisin reçoit ainsi une annonce différente. Une variante est plus directe : avec le poison reverse (retour empoisonné), z annonce à y « x : distance infinie ». y est alors sûr de ne pas passer par z.",
  "source": "RFC 2453, section 3.4.3",
  "level": "avance",
  "options": [
   "Ne pas annoncer une route au voisin qui l'a fournie",
   "Diviser le réseau en zones avec des tables séparées",
   "N'annoncer que les routes de moins de 16 sauts",
   "Annoncer chaque route à la moitié des voisins seulement"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : si y m'a appris la route vers x, je ne la lui répète pas. Il ne risque pas de croire que j'ai un autre chemin.",
   "Faux : ce découpage en zones existe, par exemple dans OSPF, mais il sert à alléger de grands réseaux.",
   "Faux : cette limite existe dans RIP : à 16, la destination est jugée inaccessible. C'est une autre parade.",
   "Faux : ce n'est pas un partage en deux moitiés. Le choix se fait route par route, selon le voisin qui l'a fournie."
  ],
  "fiche": "routage--03-comptage-a-l-infini"
 },
 {
  "id": "ip-13",
  "category": "routage",
  "theme": "Count to infinity",
  "question": "Des routeurs distance vector (vecteur de distances) appliquent le split horizon (horizon partagé) : aucun n'annonce une route au voisin qui l'a fournie. Dans quel cas le count to infinity (comptage à l'infini) reste-t-il possible ?",
  "explanation": "La règle ne regarde qu'un pas en arrière : « ne le répète pas à celui qui te l'a dit ». Dans une boucle de trois, la rumeur revient au départ par un autre chemin, sans que personne ait enfreint la règle. Les distances montent alors tour après tour. Deux parades limitent les dégâts. Les triggered updates (mises à jour déclenchées) annoncent une panne tout de suite, avant que la rumeur ne circule. Et RIP arrête le compte à 16.",
  "source": "RFC 2453, sections 3.4.3 et 3.4.4",
  "level": "avance",
  "options": [
   "Quand tous les liens du réseau ont le même coût",
   "Quand la boucle passe par trois routeurs ou plus",
   "Quand la boucle ne concerne que deux routeurs voisins",
   "Quand le coût d'un lien diminue brusquement"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : des coûts égaux ne créent pas de boucle. C'est la forme du réseau qui compte.",
   "Juste : la fausse nouvelle fait le tour. A l'apprend de B, la dit à C, qui la dit à B. Aucun ne la rend à celui qui l'a donnée.",
   "Faux : avec deux routeurs, chacun rendrait la route à celui qui l'a fournie. C'est exactement ce que la règle interdit.",
   "Faux : une bonne nouvelle remplace vite les anciennes valeurs. Ce sont les pannes qui posent problème."
  ],
  "fiche": "routage--03-comptage-a-l-infini"
 },
 {
  "id": "ip-14",
  "category": "routage",
  "theme": "RIP",
  "question": "Quelles affirmations sur le protocole RIP sont exactes ?",
  "explanation": "RIP est un protocole distance vector (vecteur de distances) simple et ancien. Son infini est petit, volontairement : en cas de count to infinity (comptage à l'infini), le compte s'arrête vite. En échange, il ne convient pas aux grands réseaux. Que se passe-t-il si un voisin tombe en panne ? Il ne dit plus rien. Après 180 secondes de silence, ses routes expirent. Elles sont annoncées à 16 pendant encore 120 secondes, pour prévenir les autres, puis supprimées.",
  "source": "RFC 2453, sections 3.2, 3.6 et 3.8",
  "level": "base",
  "options": [
   "Une distance de 16 signifie que la destination est inaccessible",
   "Le coût d'un lien dépend de son débit",
   "Les annonces sont transportées par TCP, sur le port 179",
   "Les annonces périodiques partent toutes les 30 secondes"
  ],
  "answers": [
   0,
   3
  ],
  "options_explanations": [
   "Juste : 16 joue le rôle de l'infini. Le chemin le plus long possible compte donc 15 sauts.",
   "Faux : RIP compte les sauts. Un lien lent et un lien rapide coûtent tous les deux 1.",
   "Faux : TCP et le port 179 appartiennent à BGP. RIP utilise UDP, sur le port 520.",
   "Juste : chaque routeur répète régulièrement ce qu'il connaît. Un petit décalage au hasard évite que tous parlent en même temps."
  ],
  "fiche": "routage--02-vecteur-de-distances"
 },
 {
  "id": "rou-01",
  "category": "routage",
  "theme": "Principe",
  "question": "De quoi un protocole de routage a-t-il besoin pour remplir la table d'un routeur ?",
  "explanation": "Un routeur ne voit que ses propres câbles. Pour connaître le reste, il doit parler à ses voisins, qui parlent aux leurs. Une fois informé, il calcule le meilleur chemin et écrit le résultat dans sa table. Les familles de protocoles diffèrent sur deux points. Que se dit-on : des distances, ou une description des liens ? Comment calcule-t-on : avec Bellman-Ford, ou avec Dijkstra ?",
  "source": "RFC 1812, sections 2.2.3 et 7.1",
  "level": "base",
  "options": [
   "D'un échange de messages entre routeurs et d'un calcul de chemins",
   "D'un essai de chaque chemin possible avec des paquets de données",
   "D'une copie des tables tenue à jour par un serveur central unique",
   "D'une liste des échanges actifs et de la capacité qu'ils occupent"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : les messages apprennent au routeur ce qui existe. Le calcul lui dit quel next hop (prochain saut) choisir pour chaque destination.",
   "Faux : essayer tous les chemins avec de vraies données serait lent et en perdrait beaucoup.",
   "Faux : il n'y a pas de chef central. Chaque routeur calcule lui-même, donc la panne d'une machine n'arrête pas tout.",
   "Faux : les routes dépendent des liens et de leurs coûts. Elles ne sont pas recalculées pour chaque échange."
  ],
  "fiche": "routage--01-principe-et-histoire"
 },
 {
  "id": "rou-02",
  "category": "routage",
  "theme": "Link state",
  "question": "Dans un protocole link state (état de liens), quel algorithme calcule les routes ?",
  "explanation": "Chaque routeur connaît tous les liens et leurs coûts : il a la carte. Il peut donc faire comme un logiciel de navigation, et calculer lui-même le chemin le moins cher vers chaque destination. Il n'a pas besoin de croire un voisin sur parole. Dijkstra est aussi appelé « plus court chemin d'abord ». C'est ce que dit le nom d'OSPF.",
  "source": "RFC 2328, sections 1.1 et 16.1",
  "level": "base",
  "options": [
   "Diffie-Hellman",
   "Bellman-Ford",
   "Seau percé (leaky bucket)",
   "Dijkstra"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : cette méthode sert en cryptographie, pour fabriquer une clé secrète commune.",
   "Faux : Bellman-Ford sert quand on ne connaît que les distances annoncées par ses voisins, dans un distance vector (vecteur de distances).",
   "Faux : cette méthode sert à lisser un débit irrégulier. Elle ne cherche pas de chemin.",
   "Juste : il part du routeur et ajoute à chaque étape la destination la plus proche, jusqu'à couvrir toute la carte."
  ],
  "fiche": "routage--05-etat-de-liens"
 },
 {
  "id": "rou-03",
  "category": "routage",
  "theme": "Link state",
  "question": "Quels messages permettent à un routeur de construire la carte du réseau dans un protocole link state (état de liens) ?",
  "explanation": "Première étape, faire connaissance : « bonjour, je suis A, qui est au bout de ce câble ? » Deuxième étape, prévenir tout le monde : « je suis A, relié à B avec un coût de 5, et à D avec un coût de 1 ». Quand un routeur a reçu un LSA de chacun, il assemble les morceaux comme un puzzle et obtient la carte. Dans une même zone, tous ont les mêmes morceaux, donc la même carte.",
  "source": "RFC 2328, sections 7.1, 12 et 13",
  "level": "base",
  "options": [
   "LSA pour découvrir ses voisins, HELLO pour décrire ses liens à tous",
   "HELLO pour découvrir ses voisins, LSA pour décrire ses liens à tous",
   "LSA envoyé à un routeur central, qui renvoie la carte à chaque routeur",
   "HELLO pour découvrir ses voisins, puis sa table de routage envoyée à tous"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : les rôles sont inversés. On se présente avec HELLO, on décrit ses liens avec LSA.",
   "Juste : HELLO reste entre deux voisins. LSA voyage partout, de routeur en routeur, par flooding (inondation).",
   "Faux : aucun routeur central ne dessine la carte. Chacun la construit de son côté, avec les mêmes informations.",
   "Faux : envoyer sa table est la méthode du distance vector (vecteur de distances). Ici, on n'envoie que la description de ses propres liens."
  ],
  "fiche": "routage--05-etat-de-liens"
 },
 {
  "id": "rou-04",
  "category": "routage",
  "theme": "Link state",
  "question": "Dans un protocole link state (état de liens) comme OSPF, les routeurs envoient des messages HELLO et des LSA. Les LSA sont relayés dans tout le réseau. Pourquoi les HELLO ne le sont-ils jamais ?",
  "explanation": "HELLO sert aussi à vérifier que le lien marche dans les deux sens. A envoie : « je suis A ». B répond : « je suis B, et j'entends A ». Quand A lit son propre nom dans le message de B, il sait que B l'entend. C'est seulement alors qu'il annonce ce lien dans son LSA, qui est, lui, transmis partout. HELLO teste un lien local. LSA informe tout le réseau.",
  "source": "RFC 2328, sections 7.1 et 13.3",
  "level": "avance",
  "options": [
   "HELLO n'est envoyé qu'une fois, au démarrage du routeur",
   "HELLO est chiffré avec une clé connue du seul voisin",
   "HELLO contient toute la carte et serait trop lourd à relayer",
   "HELLO vérifie qu'un voisin direct entend et est entendu"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : il est répété toutes les quelques secondes. Son silence permet de détecter une panne.",
   "Faux : il n'est pas chiffré par défaut. Et ce n'est pas la raison de cette règle.",
   "Faux : HELLO est très court. Il contient quelques réglages et la liste des voisins entendus, pas la carte.",
   "Juste : HELLO veut dire « es-tu là, au bout de ce câble ? ». Relayé, il ferait croire qu'un routeur lointain est juste à côté."
  ],
  "fiche": "routage--05-etat-de-liens"
 },
 {
  "id": "rou-05",
  "category": "routage",
  "theme": "Link state",
  "question": "Dans un protocole link state (état de liens), un routeur envoie un LSA, transmis à tout le réseau par flooding (inondation). Quelles affirmations sont exactes ?",
  "explanation": "Le flooding fonctionne comme une rumeur bien tenue : dès que tu apprends la nouvelle, tu la répètes à tous tes voisins, sauf à celui qui te l'a dite. Si on te la raconte encore, tu ne la répètes plus. La nouvelle atteint donc tout le monde, même si un lien est coupé, et elle finit par s'éteindre. Le numéro de séquence permet de savoir si c'est la même nouvelle ou une nouvelle version.",
  "source": "RFC 2328, section 13",
  "level": "avance",
  "options": [
   "Un routeur relaie un nouveau LSA une seule fois, à la première copie reçue",
   "Un routeur peut recevoir plusieurs copies du même LSA",
   "Un routeur ajoute ses propres liens au LSA avant de le relayer",
   "Seuls les routeurs placés sur un plus court chemin relaient le LSA"
  ],
  "answers": [
   0,
   1
  ],
  "options_explanations": [
   "Juste : il transmet la première copie. Pour les suivantes, il reconnaît le numéro et ne relaie plus.",
   "Juste : s'il a trois voisins, chacun peut lui envoyer sa copie.",
   "Faux : le LSA reste celui de son auteur. Chaque routeur décrit ses propres liens dans un LSA séparé.",
   "Faux : le flooding a lieu avant le calcul des chemins. Il ne peut donc pas en dépendre."
  ],
  "fiche": "routage--05-etat-de-liens"
 },
 {
  "id": "rou-06",
  "category": "routage",
  "theme": "Link state",
  "question": "Dans un protocole link state (état de liens), chaque LSA porte un numéro de séquence. À quoi sert-il ?",
  "explanation": "Le lien de A tombe, puis revient. A envoie le LSA numéro 7, « lien coupé », puis le numéro 8, « lien rétabli ». Par des chemins différents, un routeur lointain peut recevoir le 8 avant le 7. Sans numéro, il croirait que le lien est coupé. Avec le numéro, il garde le 8 et ignore le 7. Un LSA a aussi un âge : s'il n'est pas renouvelé, par exemple parce que son auteur a disparu, il finit par être effacé.",
  "source": "RFC 2328, sections 12.1.6 et 13.1",
  "level": "avance",
  "options": [
   "À reconnaître la version la plus récente",
   "À compter les routeurs traversés par le LSA",
   "À classer les liens du moins cher au plus cher",
   "À remettre les paquets de données dans l'ordre"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : si le numéro reçu est plus grand que celui gardé en mémoire, c'est une information plus récente. Sinon, on ne la prend pas.",
   "Faux : le numéro est écrit par l'auteur. Il ne change pas quand le LSA est relayé.",
   "Faux : le coût de chaque lien est indiqué à part, dans le contenu du LSA.",
   "Faux : ranger des données dans l'ordre est le travail de TCP. Un LSA ne transporte pas de données d'utilisateurs."
  ],
  "fiche": "routage--05-etat-de-liens"
 },
 {
  "id": "rou-07",
  "category": "routage",
  "theme": "Plus court chemin",
  "question": "Dans ce réseau, les nombres sont les coûts des liens, et le routage choisit le chemin le moins cher. Vers quel voisin A envoie-t-il un paquet destiné à B, et à quel coût total ?",
  "explanation": "Compare les totaux, pas le nombre de liens. A–B : 5. A–D–B : 1 + 3 = 4. A–D–E–B : 7. A–C–D–B : 9. Le moins cher est A–D–B, avec deux sauts au lieu d'un. C'est comme en voiture : deux morceaux d'autoroute peuvent être plus rapides qu'une petite route directe. A n'a besoin de retenir que le voisin suivant, D. Ensuite, D fera son propre choix.",
  "source": "RFC 2328, section 16.1 ; E. Dijkstra, A Note on Two Problems in Connexion with Graphs, 1959",
  "level": "base",
  "figure": "<svg viewBox=\"0 0 344 190\" role=\"img\" aria-label=\"Réseau de cinq routeurs. Coûts : A–B 5, A–C 2, A–D 1, B–D 3, C–D 4, B–E 2, D–E 4\"><line x1=\"50\" y1=\"40\" x2=\"190\" y2=\"40\" class=\"c1\"/><line x1=\"50\" y1=\"40\" x2=\"50\" y2=\"150\" class=\"c1\"/><line x1=\"50\" y1=\"40\" x2=\"190\" y2=\"150\" class=\"c1\"/><line x1=\"190\" y1=\"40\" x2=\"190\" y2=\"150\" class=\"c1\"/><line x1=\"50\" y1=\"150\" x2=\"190\" y2=\"150\" class=\"c1\"/><line x1=\"190\" y1=\"40\" x2=\"300\" y2=\"95\" class=\"c1\"/><line x1=\"190\" y1=\"150\" x2=\"300\" y2=\"95\" class=\"c1\"/><circle cx=\"50\" cy=\"40\" r=\"17\" class=\"node\"/><text x=\"50\" y=\"45\" text-anchor=\"middle\" class=\"b\">A</text><circle cx=\"190\" cy=\"40\" r=\"17\" class=\"node\"/><text x=\"190\" y=\"45\" text-anchor=\"middle\" class=\"b\">B</text><circle cx=\"50\" cy=\"150\" r=\"17\" class=\"node\"/><text x=\"50\" y=\"155\" text-anchor=\"middle\" class=\"b\">C</text><circle cx=\"190\" cy=\"150\" r=\"17\" class=\"node\"/><text x=\"190\" y=\"155\" text-anchor=\"middle\" class=\"b\">D</text><circle cx=\"300\" cy=\"95\" r=\"17\" class=\"node\"/><text x=\"300\" y=\"100\" text-anchor=\"middle\" class=\"b\">E</text><text x=\"120\" y=\"32\" text-anchor=\"middle\" class=\"b\">5</text><text x=\"36\" y=\"99\" text-anchor=\"middle\" class=\"b\">2</text><text x=\"130\" y=\"88\" text-anchor=\"middle\" class=\"b\">1</text><text x=\"203\" y=\"99\" text-anchor=\"middle\" class=\"b\">3</text><text x=\"120\" y=\"169\" text-anchor=\"middle\" class=\"b\">4</text><text x=\"252\" y=\"56\" text-anchor=\"middle\" class=\"b\">2</text><text x=\"252\" y=\"143\" text-anchor=\"middle\" class=\"b\">4</text></svg>",
  "options": [
   "Vers C, pour un coût de 9",
   "Vers B, pour un coût de 5",
   "Vers D, pour un coût de 4",
   "Vers D, pour un coût de 7"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : ce chemin fait un long détour : A–C coûte 2, C–D coûte 4, D–B coûte 3, soit 9.",
   "Faux : le lien direct existe, mais il coûte 5. Le détour par D est moins cher.",
   "Juste : A–D coûte 1, puis D–B coûte 3. Le total est 4.",
   "Faux : ce chemin passe aussi par E : 1 + 4 + 2 = 7. Aller directement de D à B coûte moins cher."
  ],
  "fiche": "routage--05-etat-de-liens"
 },
 {
  "id": "rou-08",
  "category": "routage",
  "theme": "Count to infinity",
  "question": "Ce réseau utilise un protocole distance vector (vecteur de distances) avec poison reverse (retour empoisonné). Tous les routeurs ont trouvé les bonnes distances, puis l'un d'eux tombe en panne. Dans quel cas le count to infinity (comptage à l'infini) est-il impossible ?",
  "explanation": "Le poison reverse règle le cas de deux routeurs qui se renvoient la même route. Pour qu'une fausse nouvelle circule encore, il lui faut une boucle d'au moins trois routeurs. La méthode est donc simple : efface le routeur en panne et ses liens, puis cherche s'il reste une boucle dans le dessin. D touche les quatre autres routeurs. Son départ casse donc toutes les boucles à la fois.",
  "source": "RFC 2453, section 3.4.3",
  "level": "avance",
  "figure": "<svg viewBox=\"0 0 344 190\" role=\"img\" aria-label=\"Réseau de cinq routeurs. Coûts : A–B 5, A–C 2, A–D 1, B–D 3, C–D 4, B–E 2, D–E 4\"><line x1=\"50\" y1=\"40\" x2=\"190\" y2=\"40\" class=\"c1\"/><line x1=\"50\" y1=\"40\" x2=\"50\" y2=\"150\" class=\"c1\"/><line x1=\"50\" y1=\"40\" x2=\"190\" y2=\"150\" class=\"c1\"/><line x1=\"190\" y1=\"40\" x2=\"190\" y2=\"150\" class=\"c1\"/><line x1=\"50\" y1=\"150\" x2=\"190\" y2=\"150\" class=\"c1\"/><line x1=\"190\" y1=\"40\" x2=\"300\" y2=\"95\" class=\"c1\"/><line x1=\"190\" y1=\"150\" x2=\"300\" y2=\"95\" class=\"c1\"/><circle cx=\"50\" cy=\"40\" r=\"17\" class=\"node\"/><text x=\"50\" y=\"45\" text-anchor=\"middle\" class=\"b\">A</text><circle cx=\"190\" cy=\"40\" r=\"17\" class=\"node\"/><text x=\"190\" y=\"45\" text-anchor=\"middle\" class=\"b\">B</text><circle cx=\"50\" cy=\"150\" r=\"17\" class=\"node\"/><text x=\"50\" y=\"155\" text-anchor=\"middle\" class=\"b\">C</text><circle cx=\"190\" cy=\"150\" r=\"17\" class=\"node\"/><text x=\"190\" y=\"155\" text-anchor=\"middle\" class=\"b\">D</text><circle cx=\"300\" cy=\"95\" r=\"17\" class=\"node\"/><text x=\"300\" y=\"100\" text-anchor=\"middle\" class=\"b\">E</text><text x=\"120\" y=\"32\" text-anchor=\"middle\" class=\"b\">5</text><text x=\"36\" y=\"99\" text-anchor=\"middle\" class=\"b\">2</text><text x=\"130\" y=\"88\" text-anchor=\"middle\" class=\"b\">1</text><text x=\"203\" y=\"99\" text-anchor=\"middle\" class=\"b\">3</text><text x=\"120\" y=\"169\" text-anchor=\"middle\" class=\"b\">4</text><text x=\"252\" y=\"56\" text-anchor=\"middle\" class=\"b\">2</text><text x=\"252\" y=\"143\" text-anchor=\"middle\" class=\"b\">4</text></svg>",
  "options": [
   "Panne de E",
   "Panne de D",
   "Panne de A",
   "Panne de B"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : sans E, il reste des boucles, par exemple A–B–D et A–C–D.",
   "Juste : sans D, il reste les liens C–A, A–B et B–E. Ils forment une ligne, sans aucune boucle.",
   "Faux : sans A, on peut encore tourner de B à D, puis à E, puis revenir à B.",
   "Faux : sans B, on peut encore tourner de A à C, puis à D, puis revenir à A."
  ],
  "fiche": "routage--06-comparer"
 },
 {
  "id": "rou-09",
  "category": "routage",
  "theme": "Comparaison",
  "question": "Quel est le prix à payer pour passer d'un protocole distance vector (vecteur de distances) à un protocole link state (état de liens) ?",
  "explanation": "Le distance vector suit des panneaux indicateurs : peu à retenir, mais on dépend de ce que disent les voisins. Le link state possède la carte : il faut la stocker et refaire le calcul à chaque changement. En échange, quand un lien tombe, chacun le voit sur sa carte et trouve lui-même un autre chemin. Le prix est donc de la mémoire et du calcul. Le gain est une réaction rapide, sans count to infinity (comptage à l'infini).",
  "source": "J. McQuillan, I. Richer et E. Rosen, The New Routing Algorithm for the ARPANET, IEEE Trans. on Communications, 1980 ; RFC 2453, section 3.2",
  "level": "base",
  "options": [
   "Des boucles permanentes dès que le réseau dépasse 15 sauts",
   "Une convergence plus lente quand un lien tombe en panne",
   "Plus de mémoire, car chaque routeur garde la carte entière",
   "Des tables différentes, car chaque routeur a sa propre carte"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : cette limite de 15 sauts vient de RIP, un protocole distance vector.",
   "Faux : c'est l'inverse : une panne est annoncée partout tout de suite, et chacun recalcule. La convergence, c'est-à-dire le retour de tous à des routes justes, est plus rapide.",
   "Juste : un distance vector garde une distance par destination. Un link state garde tous les liens du réseau.",
   "Faux : dans une même zone, tous les routeurs reçoivent les mêmes LSA. Ils ont donc la même carte."
  ],
  "fiche": "routage--06-comparer"
 },
 {
  "id": "rou-10",
  "category": "routage",
  "theme": "Comparaison",
  "question": "Un lien tombe dans un réseau link state (état de liens). Des boucles de routage peuvent-elles apparaître ?",
  "explanation": "Le lien entre A et la destination tombe. A le sait tout de suite et envoie désormais ses paquets vers B. Mais B n'a pas encore fini son calcul : pour lui, le meilleur chemin passe toujours par A. A envoie à B, et B renvoie à A. La boucle dure le temps que B mette à jour sa table, souvent bien moins d'une seconde ou quelques secondes. Pendant ce temps, le TTL évite que les paquets tournent sans fin.",
  "source": "RFC 1812, section 5.3.1 ; P. Francois et O. Bonaventure, Avoiding Transient Loops during the Convergence of Link-State Routing Protocols, Transactions on Networking (IEEE et ACM), 2007",
  "level": "avance",
  "options": [
   "Oui, brièvement, tant que les routeurs n'ont pas tous mis à jour leur table",
   "Oui, durablement, jusqu'à ce qu'un administrateur redémarre les routeurs",
   "Non, car l'algorithme de Dijkstra ne produit que des chemins sans boucle",
   "Non, car les paquets sont mis en attente jusqu'à la fin du calcul"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : pendant un court moment, certains ont la nouvelle carte et d'autres l'ancienne. Leurs choix peuvent se contredire.",
   "Faux : aucune intervention n'est nécessaire. Dès que tous ont la même carte, la boucle disparaît.",
   "Faux : c'est vrai si tous calculent sur la même carte. Juste après une panne, ce n'est pas encore le cas.",
   "Faux : les routeurs ne s'arrêtent pas. Ils continuent de relayer avec leur ancienne table."
  ],
  "fiche": "routage--05-etat-de-liens"
 },
 {
  "id": "rou-11",
  "category": "routage",
  "theme": "BGP",
  "question": "Avec BGP, chaque réseau d'opérateur, ou AS, annonce des routes à ses voisins. Comment ce protocole évite-t-il les boucles entre eux ?",
  "explanation": "Chaque AS ajoute son numéro avant de transmettre l'annonce. L'AS 10 annonce une destination avec le chemin « 10 ». L'AS 20 transmet « 20, 10 ». L'AS 30 transmet « 30, 20, 10 ». Si cette annonce revient à l'AS 10, il y lit son propre numéro et la rejette. BGP est donc un protocole path vector (vecteur de chemins) : il annonce tout le chemin, pas seulement une distance. Les boucles se voient au premier coup d'œil.",
  "source": "RFC 4271, sections 5.1.2 et 9.1.2",
  "level": "base",
  "options": [
   "Un AS garde la carte de tous les liens d'Internet et la recalcule",
   "Un AS refuse toute route qui dépasse 15 sauts",
   "Un AS rejette une route dont le chemin contient déjà son numéro",
   "Un AS attend 180 secondes avant d'accepter une nouvelle route"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : personne ne garde une carte de tous les liens d'Internet. BGP n'est pas un protocole link state (état de liens).",
   "Faux : cette limite vient de RIP. Un chemin BGP n'a pas de longueur maximale de ce type.",
   "Juste : si je lis mon propre numéro dans le chemin, c'est que la route est déjà passée par moi. La suivre ferait une boucle.",
   "Faux : ce délai vient aussi de RIP. Il ne permet pas de reconnaître une boucle."
  ],
  "fiche": "routage--04-vecteur-de-chemins"
 },
 {
  "id": "rou-12",
  "category": "routage",
  "theme": "BGP",
  "question": "Un opérateur reçoit par BGP plusieurs routes vers la même destination. Qu'est-ce qui guide d'abord son choix ?",
  "explanation": "Un opérateur peut joindre une destination de deux façons. Par un fournisseur, qui lui facture le trafic, avec un chemin de 2 AS. Ou par un client, qui le paie, avec un chemin de 4 AS. Il choisit en général le client, même si le chemin est plus long, car cela lui rapporte au lieu de lui coûter. Entre opérateurs, le meilleur chemin est donc souvent une question d'argent. À l'intérieur d'un même réseau, on cherche plutôt le chemin le moins cher en coût technique.",
  "source": "RFC 4271, section 9.1 ; RFC 1930, section 3",
  "level": "avance",
  "options": [
   "Le débit disponible sur le lien le plus lent du chemin",
   "Le délai mesuré en temps réel sur chaque chemin possible",
   "Le nombre total de routeurs traversés jusqu'à la destination",
   "La politique de l'opérateur, comme ses accords commerciaux"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : BGP ne connaît pas le débit des liens. Il ne voit que des AS et des préférences.",
   "Faux : BGP ne mesure pas le délai. Une route plus lente peut donc être choisie.",
   "Faux : BGP compte des AS, et non des routeurs. Et il ne le fait qu'après la politique.",
   "Juste : l'opérateur classe d'abord ses voisins selon ses contrats. La longueur du chemin ne départage qu'ensuite."
  ],
  "fiche": "routage--04-vecteur-de-chemins"
 },
 {
  "id": "rou-13",
  "category": "routage",
  "theme": "Interconnexion",
  "question": "Pour échanger du trafic Internet, deux opérateurs peuvent choisir le transit ou le peering (appairage). Quelle est la différence ?",
  "explanation": "Le transit ressemble à un abonnement de transport : tu paies et tu peux aller partout. Le peering ressemble à un passage ouvert entre deux jardins voisins : pratique, mais il ne mène que chez le voisin. Il est souvent gratuit, car les deux y gagnent : le trafic entre eux ne passe plus par un fournisseur payant. Un opérateur combine en général les deux, avec du peering là où il échange beaucoup et du transit pour le reste.",
  "source": "W. Norton, The Internet Peering Playbook, 2014",
  "level": "base",
  "options": [
   "Le transit passe par des liens privés, le peering par Internet",
   "Le transit est réservé aux opérateurs de rang 1, le peering aux autres opérateurs",
   "Le transit donne accès à tout Internet, le peering au réseau du partenaire et à ses clients",
   "Le transit relie deux opérateurs de même taille, le peering un opérateur et un abonné"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : les deux peuvent utiliser le même type de lien. Ce qui change est l'accord signé.",
   "Faux : c'est presque l'inverse : les opérateurs de rang 1 vivent du peering entre eux, et vendent du transit aux autres.",
   "Juste : avec le transit, tu paies quelqu'un pour joindre le monde entier. Avec le peering, tu échanges seulement avec un partenaire et ses clients.",
   "Faux : le peering relie des opérateurs entre eux, de toutes tailles. Un abonné ordinaire n'est pas concerné."
  ],
  "fiche": "routage--04-vecteur-de-chemins"
 },
 {
  "id": "rou-14",
  "category": "routage",
  "theme": "Interconnexion",
  "question": "Les opérateurs Internet sont parfois classés par rang (tier). Qu'est-ce qui caractérise un opérateur de rang 1 ?",
  "explanation": "Pose une question simple : à qui cet opérateur paie-t-il l'accès au reste d'Internet ? Un petit opérateur paie un plus grand, qui paie peut-être un plus grand encore. Tout en haut, un opérateur de rang 1 ne paie personne. Il joint chaque destination soit par ses propres clients, soit par un échange avec un autre rang 1. Ce terme décrit donc une position commerciale, pas un titre officiel.",
  "source": "W. Norton, The Internet Peering Playbook, 2014",
  "level": "avance",
  "options": [
   "Il atteint tout Internet sans acheter de transit",
   "Il est désigné par l'ICANN pour gérer le cœur du réseau",
   "Il possède le plus grand nombre d'abonnés de son pays",
   "Il refuse tout accord de peering (appairage) avec d'autres opérateurs"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : il échange directement avec tous les autres opérateurs de rang 1. Ensemble, ils couvrent tout Internet.",
   "Faux : personne ne distribue ce titre. L'ICANN coordonne des noms et des numéros, elle ne gère pas le réseau.",
   "Faux : il peut même n'avoir aucun abonné particulier. Le nombre de clients ne compte pas.",
   "Faux : c'est l'inverse : sans peering, il lui manquerait une grande partie d'Internet."
  ],
  "fiche": "routage--04-vecteur-de-chemins"
 },
 {
  "id": "rou-15",
  "category": "routage",
  "theme": "Passage à l'échelle",
  "question": "Comment le routage passe-t-il à l'échelle dans un très grand réseau ?",
  "explanation": "Chaque niveau cache ses détails au niveau supérieur. À Marseille, on trie le courrier par ville. La rue ne compte qu'une fois arrivé dans la bonne ville. En réseau, une zone de 500 machines s'annonce ainsi : « tout ce qui commence par 10.1 est chez moi ». Une panne interne ne dérange pas les autres zones. Cela suppose que des adresses voisines se trouvent au même endroit. Entre AS, BGP applique la même idée.",
  "source": "RFC 2328, section 3 ; RFC 4632, section 3",
  "level": "avance",
  "options": [
   "On remplace les protocoles par des routes saisies à la main",
   "On donne à chaque routeur la carte complète, avec tous les liens",
   "On le découpe en zones, résumées par leurs préfixes à l'extérieur",
   "On allonge le délai entre deux mises à jour des routes"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : à chaque panne, il faudrait corriger les routes à la main sur tous les routeurs.",
   "Faux : sur un très grand réseau, la carte serait énorme, et la moindre panne obligerait tout le monde à recalculer.",
   "Juste : de l'extérieur, une zone entière tient en quelques lignes. Le détail reste à l'intérieur.",
   "Faux : les routeurs garderaient plus longtemps de mauvaises routes après une panne."
  ],
  "fiche": "routage--01-principe-et-histoire"
 },
 {
  "id": "rou-16",
  "category": "routage",
  "theme": "Forwarding et routage",
  "question": "Un routeur assure deux fonctions, le forwarding (acheminement) et le routage (routing). Quelle est la différence ?",
  "explanation": "Pense à un carrefour. Le routage, c'est l'équipe qui étudie le plan et installe les panneaux. Le forwarding, c'est chaque voiture qui lit le panneau et tourne. Le routage se fait de temps en temps et demande de la réflexion. Le forwarding a lieu des millions de fois par seconde et doit être très rapide. Si le routage s'arrête un instant, les paquets continuent de passer avec les derniers panneaux connus.",
  "source": "RFC 1812, sections 2.2.3 et 5.2",
  "level": "base",
  "options": [
   "Le forwarding construit la table, le routage choisit la sortie de chaque paquet",
   "Le forwarding concerne le réseau local, le routage concerne Internet",
   "Le forwarding est fait par les machines, le routage par les switches",
   "Le forwarding choisit la sortie de chaque paquet, le routage construit la table"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : les rôles sont inversés. Construire la table, c'est chercher des routes : c'est donc le routage.",
   "Faux : un routeur fait les deux, dans un petit réseau comme sur Internet.",
   "Faux : les deux fonctions sont dans le routeur. Un switch (commutateur) ordinaire ne lit pas l'adresse IP.",
   "Juste : le premier travaille à chaque paquet, en lisant la table. Le second travaille en arrière-plan, pour que la table soit juste."
  ],
  "fiche": "ip--01-role"
 },
 {
  "id": "rou-17",
  "category": "routage",
  "theme": "Histoire",
  "question": "Vers 1979, ARPANET a remplacé son protocole distance vector (vecteur de distances) par un protocole link state (état de liens). Pourquoi ?",
  "explanation": "Dans l'ancien protocole, chaque routeur envoyait très souvent toute sa table à ses voisins. Plus le réseau grandissait, plus ces tables étaient longues. Et une mauvaise nouvelle se propageait lentement, avec des boucles. Le nouveau protocole n'envoie qu'un petit message, qui décrit les liens de son auteur. Il demandait environ trois fois plus de mémoire. Ses auteurs ont jugé ce prix acceptable, car il réagissait bien mieux aux pannes.",
  "source": "J. McQuillan, I. Richer et E. Rosen, The New Routing Algorithm for the ARPANET, IEEE Trans. on Communications, 1980",
  "level": "avance",
  "options": [
   "Les opérateurs voulaient choisir les routes selon leurs accords commerciaux",
   "Les adresses étaient passées de 32 à 128 bits",
   "Les routeurs n'avaient plus assez de mémoire pour garder les distances",
   "Les pannes étaient mal gérées et les messages de routage prenaient trop de capacité"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : choisir selon des contrats est devenu important plus tard, entre opérateurs. BGP répond à ce besoin.",
   "Faux : les adresses de 128 bits sont celles d'IPv6, apparu bien plus tard.",
   "Faux : le link state demande plus de mémoire, car il garde toute la carte. La mémoire n'était donc pas la raison.",
   "Juste : après une panne, l'ancien protocole mettait longtemps à trouver de nouvelles routes. Et ses messages encombraient les liens."
  ],
  "fiche": "routage--01-principe-et-histoire"
 },
 {
  "id": "rou-18",
  "category": "routage",
  "theme": "Distance vector",
  "question": "Des routeurs distance vector (vecteur de distances) échangent leurs annonces dans un ordre quelconque, sans horloge commune. Le réseau est stable. Que peut-on dire du résultat final ?",
  "explanation": "Exemple : x peut joindre d par y, à 7, ou par z, à 8. Si l'annonce de z arrive en premier, x note 8, puis se corrige à 7 en entendant y. Si y parle d'abord, x note 7 et ne change plus. Les deux histoires sont différentes, le résultat est le même. C'est précieux, car un vrai réseau n'a pas de chef d'orchestre. Il faut seulement que le réseau reste stable assez longtemps. En cas de panne, l'arrivée au bon résultat peut être lente.",
  "source": "D. Bertsekas et R. Gallager, Data Networks, 2e éd., section 5.2.4",
  "level": "avance",
  "options": [
   "Les distances ne se stabilisent que si les routeurs parlent en même temps",
   "Les distances finales sont les mêmes, quel que soit l'ordre",
   "Les distances finales dépendent du premier routeur qui parle",
   "Les distances restent fausses pour les routeurs qui parlent en dernier"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : aucune horloge commune n'est nécessaire. Chacun parle quand il le peut.",
   "Juste : à chaque annonce, un routeur refait son calcul et garde le minimum. À la fin, tous arrivent aux mêmes valeurs.",
   "Faux : l'ordre change le nombre d'étapes et les valeurs du milieu, pas le résultat final.",
   "Faux : ils reçoivent eux aussi toutes les annonces. Leur valeur se corrige comme celle des autres."
  ],
  "fiche": "routage--02-vecteur-de-distances"
 },
 {
  "id": "acc-01",
  "category": "acces",
  "theme": "Partage du médium",
  "question": "L'indice d'équité de Jain dit si un canal est bien partagé. Il vaut 1 quand toutes les stations ont le même débit, et il baisse quand le partage devient injuste. Quatre stations se partagent un canal, et une seule obtient tout le débit. Que vaut l'indice ?",
  "explanation": "La formule est (Σx)² / (N·Σx²), où x est le débit de chaque station. Ici, les débits sont par exemple 10, 0, 0 et 0. En haut : (10 + 0 + 0 + 0)² = 100. En bas : 4 × (100 + 0 + 0 + 0) = 400. Résultat : 100 / 400 = 0,25. On peut lire ce nombre simplement : tout se passe comme si un quart des stations seulement était servi.",
  "source": "R. Jain, D. Chiu et W. Hawe, A Quantitative Measure of Fairness and Discrimination for Resource Allocation in Shared Computer Systems, rapport technique 301 de Digital Equipment Corporation, 1984",
  "level": "avance",
  "options": [
   "0",
   "0,5",
   "1",
   "0,25"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : l'indice ne descend jamais sous 1/N. Avec 4 stations, le minimum est donc 1/4.",
   "Faux : ce serait le cas si deux stations sur quatre se partageaient tout à égalité : 2/4.",
   "Faux : 1 voudrait dire que les quatre stations ont le même débit. C'est le contraire ici.",
   "Juste : avec des débits de 10, 0, 0 et 0, le calcul donne 100 / 400 = 1/4. C'est la valeur la plus basse possible avec 4 stations."
  ],
  "fiche": "acces--03-partager-un-medium"
 },
 {
  "id": "acc-02",
  "category": "acces",
  "theme": "Partage du médium",
  "question": "Avec TDMA, chaque station d'un canal partagé émet dans son propre slot (tranche de temps). Dans quelle situation cette méthode est-elle le plus efficace ?",
  "explanation": "TDMA est comme un tour de table où chacun a une minute, toujours dans le même ordre. Si tout le monde a beaucoup à dire, c'est parfait. Si une seule personne veut parler, elle doit attendre que passent toutes les minutes de silence des autres. Avec 10 stations dont une seule est active, le canal n'est utilisé qu'à 10 %. Quand le trafic arrive par à-coups, mieux vaut une méthode où l'on émet à la demande.",
  "source": "A. Tanenbaum et D. Wetherall, Computer Networks, 5e éd., section 4.1",
  "level": "base",
  "options": [
   "Toutes les stations ont toujours des données, en quantités proches",
   "Une station émet beaucoup et les autres presque jamais",
   "Le nombre de stations change sans arrêt et sans prévenir",
   "Les stations émettent rarement, par courts bursts (rafales)"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : chacun remplit la tranche qui lui est réservée. Rien n'est perdu et personne ne se gêne.",
   "Faux : elle devrait attendre son tour à chaque fois, pendant que passent les tranches vides des autres.",
   "Faux : à chaque arrivée ou départ, il faudrait refaire la répartition et prévenir tout le monde.",
   "Faux : leur tranche leur reste réservée même quand elles se taisent. La plupart du temps, le canal serait vide."
  ],
  "fiche": "acces--03-partager-un-medium"
 },
 {
  "id": "acc-03",
  "category": "acces",
  "theme": "ALOHA",
  "question": "Avec pure ALOHA (ALOHA pur), une station émet dès qu'elle a une trame, sans écouter le canal. Pourquoi la période pendant laquelle une autre trame peut provoquer une collision dure-t-elle deux durées de trame ?",
  "explanation": "Prenons une trame qui dure 1 ms et part à l'instant 10. Elle occupe le canal de 10 à 11. Une trame partie à 9,2 finit à 10,2 : elle touche le début de la mienne. Une trame partie à 10,9 touche la fin. Une trame partie à 8,9 ou à 11,1 ne me gêne pas. Le danger va donc de 9 à 11, soit 2 ms. Avec slotted ALOHA (ALOHA discrétisé), tout le monde part au même instant : on se recouvre entièrement ou pas du tout, et le danger se limite à une seule durée.",
  "source": "N. Abramson, The ALOHA System, Fall Joint Computer Conference, 1970",
  "level": "avance",
  "options": [
   "Une trame peut être heurtée par toute trame commencée une durée avant ou après elle",
   "L'émetteur attend l'acquittement pendant une seconde durée de trame",
   "Chaque trame est émise deux fois de suite afin de limiter les pertes",
   "Le signal doit faire l'aller-retour avant la fin de la trame"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : une trame commencée juste avant n'est pas finie, et une trame commencée pendant la mienne la recouvre. Une durée avant et une durée après en font deux.",
   "Faux : l'acquittement arrive après la trame. Il n'entre pas dans ce calcul.",
   "Faux : une trame n'est émise de nouveau qu'après un échec. Elle ne part pas deux fois d'office.",
   "Faux : cette condition concerne CSMA/CD, où l'émetteur écoute pendant qu'il émet. ALOHA ne le fait pas."
  ],
  "fiche": "acces--04-aloha"
 },
 {
  "id": "acc-04",
  "category": "acces",
  "theme": "ALOHA",
  "question": "Avec slotted ALOHA (ALOHA discrétisé), les stations n'émettent qu'au début d'un slot (tranche de temps). Quel est le débit maximal théorique, avec un grand nombre de stations ?",
  "explanation": "Les stations tirent au hasard, sans se concerter. Même au meilleur réglage, sur 100 slots, environ 37 sont vides, 37 portent une seule trame et réussissent, et 26 en portent plusieurs et sont perdus. Si les stations émettent plus, il y a moins de vides, mais plus de collisions. Si elles émettent moins, c'est l'inverse. Le calcul exact est S = G·e^(−G), où G est le nombre moyen de trames par slot. Le maximum est atteint pour G = 1.",
  "source": "L. Roberts, ALOHA Packet System With and Without Slots and Capture, 1975",
  "level": "base",
  "options": [
   "Environ 37 %",
   "Environ 74 %",
   "Environ 50 %",
   "Environ 18 %"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : c'est 1/e, avec e ≈ 2,718. On l'atteint quand il part en moyenne une trame par slot.",
   "Faux : on a doublé la mauvaise valeur. On double 18 %, pas 37 %.",
   "Faux : aucune des deux variantes n'atteint cette valeur avec un grand nombre de stations.",
   "Faux : c'est 1/(2e), le maximum de pure ALOHA (ALOHA pur), où la période dangereuse est deux fois plus longue."
  ],
  "fiche": "acces--04-aloha"
 },
 {
  "id": "acc-05",
  "category": "acces",
  "theme": "ALOHA",
  "question": "Dans un réseau pure ALOHA (ALOHA pur), G est le nombre moyen de trames émises par durée de trame. Le réseau fonctionne à G = 1, et la charge augmente encore. Que fait le débit utile ?",
  "explanation": "Une salle où deux personnes parlent est animée. Avec cinquante, plus personne ne comprend rien, même si le bruit augmente. Les chiffres disent la même chose, avec S = G·e^(−2G). Pour G = 0,5, on réussit 18 % du temps. Pour G = 1, 14 %. Pour G = 2, 4 % seulement. Le danger est un cercle vicieux : les trames perdues sont réémises et la charge augmente encore. Il faut donc un backoff (recul) : après un échec, on attend plus longtemps.",
  "source": "N. Abramson, The Throughput of Packet Broadcasting Channels, IEEE Trans. on Communications, 1977",
  "level": "avance",
  "options": [
   "Il augmente autant que la charge, car plus de trames sont émises",
   "Il augmente, jusqu'à un maximum de 37 % environ",
   "Il baisse, car les trames ajoutées en détruisent plus qu'elles n'en font réussir",
   "Il reste stable, car le canal est déjà saturé"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : émettre plus ne veut pas dire réussir plus. Les trames se détruisent entre elles.",
   "Faux : 37 % est le maximum de slotted ALOHA (ALOHA discrétisé). Pure ALOHA ne dépasse pas 18 %.",
   "Juste : au-delà de G = 0,5, chaque trame ajoutée a plus de chances d'en détruire une autre que de réussir.",
   "Faux : un canal saturé par des collisions ne reste pas stable. Le débit utile redescend."
  ],
  "fiche": "acces--04-aloha"
 },
 {
  "id": "acc-06",
  "category": "acces",
  "theme": "ALOHA",
  "question": "N stations toujours actives utilisent slotted ALOHA (ALOHA discrétisé). Quelle probabilité d'émission par slot (tranche de temps) maximise l'utilisation ?",
  "explanation": "Le but est qu'une station, et une seule, émette. Avec 10 stations, chacune lance un dé à 10 faces à chaque slot et n'émet que sur le 1. En moyenne, une seule émet. Le hasard fait que parfois aucune ne part, et parfois deux. Il y a une difficulté cachée : il faut connaître N, le nombre de stations actives. En pratique, on ne le connaît pas et on l'estime d'après les collisions. Le calcul exact cherche le maximum de N·p·(1−p)^(N−1).",
  "source": "L. Roberts, ALOHA Packet System With and Without Slots and Capture, 1975",
  "level": "avance",
  "options": [
   "1/2",
   "1/(2N)",
   "1/e",
   "1/N"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : avec 10 stations, 5 émettraient en même temps en moyenne. Presque tout serait en collision.",
   "Faux : il ne partirait qu'une trame tous les deux slots en moyenne. Trop de slots resteraient vides.",
   "Faux : 1/e est la part de slots réussis que l'on obtient, pas la probabilité à choisir.",
   "Juste : avec N stations qui émettent chacune une fois sur N, il part en moyenne une seule trame par slot."
  ],
  "fiche": "acces--04-aloha"
 },
 {
  "id": "acc-07",
  "category": "acces",
  "theme": "ALOHA",
  "question": "Slotted ALOHA (ALOHA discrétisé) fonctionne à son point optimal, avec beaucoup de stations. Quelle part des slots (tranches de temps) reste vide ?",
  "explanation": "Le total est toujours de 100 % : 37 % de slots vides, 37 % de succès et 26 % de collisions. On pourrait croire que 37 % de vide est un mauvais réglage. Mais si les stations émettaient plus souvent pour remplir ces vides, elles se heurteraient aussi plus souvent, et l'on perdrait plus qu'on ne gagne. Ce vide est le prix du hasard. Pour faire mieux, il faut écouter avant d'émettre, comme le fait CSMA.",
  "source": "L. Roberts, ALOHA Packet System With and Without Slots and Capture, 1975",
  "level": "avance",
  "options": [
   "Environ 63 %",
   "Environ 18 %",
   "Environ 26 %",
   "Environ 37 %"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : c'est la part totale des slots sans succès : 37 % de vides et 26 % de collisions.",
   "Faux : c'est le débit maximal de pure ALOHA (ALOHA pur), une autre méthode.",
   "Faux : c'est la part des slots en collision, ceux où plusieurs trames partent ensemble.",
   "Juste : au meilleur réglage, la part des slots vides est la même que celle des slots réussis : 1/e."
  ],
  "fiche": "acces--04-aloha"
 },
 {
  "id": "acc-08",
  "category": "acces",
  "theme": "Stabilisation",
  "question": "Sur un canal partagé, une station dont la trame a subi une collision applique le binary exponential backoff (recul exponentiel binaire). Que règle ce mécanisme ?",
  "explanation": "Deux stations se heurtent. Si elles repartent tout de suite, elles se heurtent encore. Chacune tire donc une attente au hasard : 0 ou 1. Nouvelle collision ? Elles tirent entre 0 et 3, puis entre 0 et 7. L'intervalle double à chaque échec, et le risque de tirer le même nombre diminue. Avec peu de stations, on attend peu. Avec beaucoup de stations, les collisions allongent l'attente d'elles-mêmes. Le réglage se fait donc sans connaître le nombre de stations.",
  "source": "IEEE 802.3-2022, article 4.2.3.2.5",
  "level": "base",
  "options": [
   "Le rythme des tentatives, quand la charge est inconnue",
   "La taille des trames, quand le taux d'erreur augmente",
   "L'ordre de passage des stations, quand le canal est saturé",
   "La puissance d'émission, quand le récepteur est éloigné"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : la station ne sait pas combien d'autres veulent émettre. Chaque collision lui apprend qu'elles sont plus nombreuses que prévu.",
   "Faux : la trame est renvoyée telle quelle. Seul le moment de l'envoi change.",
   "Faux : aucun ordre n'est fixé. Chaque station tire son attente au hasard.",
   "Faux : la puissance ne change pas. Le problème vient du nombre de stations, pas de la distance."
  ],
  "fiche": "acces--05-stabilisation"
 },
 {
  "id": "acc-09",
  "category": "acces",
  "theme": "Stabilisation",
  "question": "Sur un canal partagé, une station vient de réussir et garde une forte probabilité d'émission. Les autres, après des collisions, ont beaucoup réduit la leur. Comment s'appelle cette domination de la première station ?",
  "explanation": "Exemple. A et B se heurtent. A tire 0, B tire 1 : A émet et réussit. A remet son compteur à zéro. A et B se heurtent encore. A tire entre 0 et 1, mais B en est à sa deuxième collision et tire entre 0 et 3. A a donc plus de chances de gagner, et ainsi de suite. L'écart se creuse à chaque tour. Pour limiter cet effet, on peut empêcher une station d'émettre trop souvent de suite. On peut aussi limiter l'attente des autres. En radio, la même expression a un autre sens : le récepteur comprend le signal le plus fort malgré une collision.",
  "source": "K. K. Ramakrishnan et H. Yang, The Ethernet Capture Effect: Analysis and Solution, IEEE Conference on Local Computer Networks, 1994",
  "level": "avance",
  "options": [
   "Le capture effect",
   "Le problème de la hidden station",
   "La famine",
   "Le problème de l'exposed station"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : la station qui gagne garde une attente courte, les autres ont une attente longue. Elle gagne donc encore.",
   "Faux : c'est un problème de portée radio : deux stations ne s'entendent pas et émettent vers la même.",
   "Faux : la famine décrit le sort des perdantes. La question porte sur la domination de la gagnante.",
   "Faux : c'est aussi un problème de portée radio : une station se tait alors qu'elle ne gênerait personne."
  ],
  "fiche": "acces--05-stabilisation"
 },
 {
  "id": "acc-10",
  "category": "acces",
  "theme": "CSMA",
  "question": "Avec CSMA, une station écoute le canal avant d'émettre. Que fait une station CSMA non persistante quand elle le trouve occupé ?",
  "explanation": "Tu veux téléphoner et la ligne est occupée. La persistante reste en ligne et rappelle à la seconde où ça se libère. Si deux personnes font cela, elles se gênent. La non persistante raccroche et rappelle plus tard, à un moment au hasard. Elle évite ces départs groupés, ce qui est utile quand il y a beaucoup de stations. Le prix : le canal peut être libre depuis un moment sans qu'elle le sache. On accepte donc un peu de retard pour avoir moins de collisions.",
  "source": "L. Kleinrock et F. Tobagi, Packet Switching in Radio Channels: Part I, IEEE Trans. on Communications, 1975",
  "level": "base",
  "options": [
   "Elle émet quand même, mais avec une trame plus courte",
   "Elle écoute sans arrêt et émet dès que le canal se libère",
   "Elle attend le slot suivant et émet avec une probabilité p",
   "Elle attend un délai aléatoire, puis écoute de nouveau"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : émettre sur un canal occupé détruit la trame en route. Aucune variante de CSMA ne le fait.",
   "Faux : c'est la variante 1-persistante. Si deux stations font cela, elles démarrent au même instant.",
   "Faux : c'est la variante p-persistante. Elle a besoin de slots (tranches de temps).",
   "Juste : chacune revient à un moment différent. Elles risquent donc moins de démarrer ensemble quand le canal se libère."
  ],
  "fiche": "acces--06-csma"
 },
 {
  "id": "acc-11",
  "category": "acces",
  "theme": "CSMA",
  "question": "Avec CSMA, une station écoute le canal avant d'émettre. Pourquoi des collisions restent-elles possibles ?",
  "explanation": "Imagine deux personnes très éloignées dans une vallée. La première crie. Le son met deux secondes à arriver. Pendant ces deux secondes, la seconde croit que tout est calme, et peut crier aussi. L'écoute n'informe donc que sur le passé. Le risque dépend de la distance : si le signal arrive presque tout de suite, comparé à la durée d'une trame, les collisions sont rares. Sur un lien très long, l'écoute ne sert presque plus à rien.",
  "source": "L. Kleinrock et F. Tobagi, Packet Switching in Radio Channels: Part I, IEEE Trans. on Communications, 1975",
  "level": "base",
  "options": [
   "Une trame déjà partie n'a pas encore atteint la station qui écoute",
   "Les stations cessent d'écouter dès qu'elles ont une trame à envoyer",
   "Plusieurs stations voient le canal se libérer au même moment",
   "Deux stations du lien portent la même adresse MAC"
  ],
  "answers": [
   0,
   2
  ],
  "options_explanations": [
   "Juste : le signal met du temps à voyager. Au bout du câble, on entend encore le silence alors qu'une trame est déjà partie.",
   "Faux : c'est l'inverse : elles écoutent justement parce qu'elles ont une trame à envoyer.",
   "Juste : si deux stations attendaient la fin de la même trame, elles peuvent partir au même instant.",
   "Faux : une collision vient de deux signaux présents en même temps. Les adresses n'y sont pour rien."
  ],
  "fiche": "acces--06-csma"
 },
 {
  "id": "acc-12",
  "category": "acces",
  "theme": "Ethernet",
  "question": "Sur Ethernet partagé, une trame vient de subir sa 3e collision de suite. Parmi combien de valeurs la station tire-t-elle son attente ?",
  "explanation": "Première collision : 0 ou 1. Deuxième : de 0 à 3. Troisième : de 0 à 7. Le nombre tiré, K, se multiplie par la durée de 512 bits, soit 51,2 µs à 10 Mbit/s. Si K vaut 5, la station attend 256 µs. Pourquoi doubler ? Chaque nouvelle collision montre qu'il y a plus de monde que prévu. En élargissant l'intervalle, on étale les départs. Après 16 essais ratés, la station abandonne la trame.",
  "source": "IEEE 802.3-2022, articles 4.2.3.2.5 et 4.4.2",
  "level": "base",
  "options": [
   "6",
   "1024",
   "3",
   "8"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : on n'ajoute pas 2 à chaque collision, on multiplie par 2.",
   "Faux : 1024 est le maximum. On l'atteint à la 10e collision, et l'on ne dépasse plus cette valeur.",
   "Faux : 3 est le nombre de collisions. Le nombre de valeurs est 2³.",
   "Juste : l'intervalle double à chaque collision : 2, puis 4, puis 8 valeurs. On tire donc entre 0 et 7."
  ],
  "fiche": "acces--07-ethernet"
 },
 {
  "id": "acc-13",
  "category": "acces",
  "theme": "Ethernet",
  "question": "Sur Ethernet partagé, une station écoute le câble pendant qu'elle émet pour détecter les collisions. Pourquoi une trame doit-elle mesurer au moins 64 octets ?",
  "explanation": "Scène à éviter. A envoie une trame très courte et s'arrête. Au bout du câble, B commence à émettre juste avant l'arrivée du signal : collision. Le signal abîmé revient vers A, mais A a déjà fini et n'écoute plus sa trame. A croit que tout va bien, et la trame est perdue. À 10 Mbit/s, 64 octets durent 51,2 µs, assez pour couvrir l'aller-retour sur le plus long câble permis. Si les données sont trop courtes, on complète avec du padding.",
  "source": "IEEE 802.3-2022, articles 4.2.3.3 et 4.4.2",
  "level": "avance",
  "options": [
   "Pour que l'en-tête reste plus court que les données transportées",
   "Pour que le checksum (somme de contrôle) détecte toutes les erreurs de transmission",
   "Pour que les switches (commutateurs) aient le temps de lire l'adresse de destination",
   "Pour que l'émetteur émette encore quand une collision lointaine lui revient"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : le padding (bourrage) ajoute des octets inutiles. Il n'améliore donc pas le rapport entre en-tête et données.",
   "Faux : le code de contrôle marche aussi sur une trame courte. Ce n'est pas la raison de ce minimum.",
   "Faux : l'adresse de destination est au tout début de la trame. 64 octets ne sont pas nécessaires pour la lire.",
   "Juste : l'émetteur ne remarque une collision que s'il émet encore. Sa trame doit donc durer au moins le temps d'un aller-retour."
  ],
  "fiche": "acces--07-ethernet"
 },
 {
  "id": "acc-14",
  "category": "acces",
  "theme": "Wi-Fi",
  "question": "Les stations A et C sont hors de portée l'une de l'autre, mais la station B les entend toutes deux. A et C émettent vers B en même temps. Quel mécanisme vise ce problème ?",
  "explanation": "Imagine B au milieu, A et C chacune derrière un mur. A et C n'entendent que B. Si elles parlent en même temps, B ne comprend rien. La solution est de faire parler B, que tout le monde entend. A demande : « puis-je émettre pendant 2 ms ? » B répond : « d'accord, A, pendant 2 ms ». C entend cette réponse et se tait. C'est le problème de la hidden station (station cachée).",
  "source": "IEEE 802.11-2020, article 10.3",
  "level": "base",
  "options": [
   "Une écoute plus longue du canal",
   "Le codage Manchester",
   "CSMA/CD",
   "RTS/CTS"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : A ne capte pas C. Écouter plus longtemps un silence donne toujours un silence.",
   "Faux : ce codage permet au récepteur de suivre le rythme des bits. Il ne dit pas qui peut émettre.",
   "Faux : A ne reçoit pas le signal de C. La collision a lieu chez B, et A ne peut rien remarquer.",
   "Juste : A demande la parole avec RTS. B répond avec CTS, et C entend cette réponse, même si elle n'entend pas A."
  ],
  "fiche": "acces--08-wifi"
 },
 {
  "id": "acc-15",
  "category": "acces",
  "theme": "Wi-Fi",
  "question": "En Wi-Fi, une station a trouvé le canal occupé et a tiré un décompte au hasard. Que devient ce décompte si le canal est de nouveau occupé avant la fin ?",
  "explanation": "La station A a tiré 7. Elle compte 7, 6, 5, 4, puis quelqu'un d'autre émet. Elle s'arrête à 4. Quand le canal se libère, elle attend un DIFS, puis reprend : 4, 3, 2, 1, 0, et elle émet. Une station qui vient de tirer 6 passera donc après elle. Si la station devait tirer un nouveau nombre à chaque interruption, elle pourrait attendre très longtemps en cas de malchance. Seuls les slots (tranches de temps) libres sont comptés.",
  "source": "IEEE 802.11-2020, article 10.3.4",
  "level": "avance",
  "options": [
   "Il repart d'une nouvelle valeur tirée au hasard",
   "Il passe à zéro, et la station émet aussitôt",
   "Il se fige, puis reprend où il en était",
   "Il continue, car le temps est le même pour tous"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : elle garde son nombre. Elle n'en tire un nouveau que pour une autre tentative ou une autre trame.",
   "Faux : émettre sur un canal occupé provoquerait une collision à coup sûr.",
   "Juste : le temps déjà attendu n'est pas perdu. À la reprise, la station est mieux placée que les nouvelles venues.",
   "Faux : pendant une longue trame, plusieurs stations arriveraient à zéro. Elles partiraient toutes ensemble à la fin."
  ],
  "fiche": "acces--08-wifi"
 },
 {
  "id": "acc-16",
  "category": "acces",
  "theme": "Wi-Fi",
  "question": "En Wi-Fi, une station attend toujours un court silence avant d'émettre. SIFS et DIFS sont deux durées de silence, et SIFS est la plus courte. Pourquoi un récepteur attend-il seulement un SIFS avant d'envoyer son ACK ?",
  "explanation": "Une trame vient de se terminer. Tout le monde veut parler, mais l'ACK doit passer d'abord. Sinon, l'émetteur croirait à un échec et renverrait tout. Le Wi-Fi ne donne pas d'ordre, il joue sur la durée du silence. Le récepteur attend un SIFS, par exemple 16 µs. Les autres attendent un DIFS, par exemple 34 µs. À 16 µs, l'ACK part. Les autres entendent le canal occupé et continuent d'attendre. Plus l'attente est courte, plus la trame est prioritaire.",
  "source": "IEEE 802.11-2020, article 10.3",
  "level": "avance",
  "options": [
   "Pour laisser à l'émetteur le temps de détecter une collision",
   "Pour obliger ses voisines à attendre deux fois plus",
   "Pour que les hidden stations (stations cachées) aient le temps d'émettre",
   "Pour passer avant les stations qui attendent un DIFS"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : en Wi-Fi, l'émetteur ne détecte pas les collisions. Il attend l'ACK pour savoir si tout va bien.",
   "Faux : une station allonge son attente après ses propres échecs, pas à cause de ceux des voisines.",
   "Faux : on veut au contraire qu'elles se taisent, pour que l'ACK passe sans collision.",
   "Juste : les autres stations attendent un DIFS. Quand il se termine, l'ACK est déjà en train de passer."
  ],
  "fiche": "acces--08-wifi"
 },
 {
  "id": "acc-17",
  "category": "acces",
  "theme": "Token Ring",
  "question": "Sur un réseau Token Ring (anneau à jeton), seule la station qui détient le jeton peut émettre. Dans quel cas cette méthode a-t-elle un net avantage sur Ethernet partagé ?",
  "explanation": "Le jeton est comme un bâton de parole : on parle seulement quand on l'a. Dans une grande réunion animée, personne ne se coupe la parole et chacun est sûr de passer. Avec 20 stations qui parlent 1 ms au plus, on attend au pire environ 20 ms. C'est précieux pour une machine d'usine, qui ne peut pas attendre au hasard. En échange, il faut surveiller le jeton et l'attendre même quand personne d'autre n'a rien à dire.",
  "source": "IEEE 802.5-1998",
  "level": "avance",
  "options": [
   "Pannes fréquentes de stations, sans supervision du réseau",
   "Faible charge, avec une seule station qui émet de temps en temps",
   "Ajout et retrait continuels de stations, sans configuration",
   "Forte charge, avec un délai d'attente qui doit rester borné"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : si une station tombe en panne avec le jeton, tout s'arrête tant que personne ne le recrée.",
   "Faux : seule à émettre, elle devrait quand même attendre que le jeton fasse le tour. Ethernet la laisserait partir tout de suite.",
   "Faux : chaque arrivée ou départ coupe ou modifie l'anneau. Il faut alors le remettre en ordre.",
   "Juste : chaque station sait qu'elle aura le jeton après un temps maximal connu. Avec Ethernet partagé, l'attente dépend du hasard."
  ],
  "fiche": "acces--09-anneau-a-jeton"
 },
 {
  "id": "acc-18",
  "category": "acces",
  "theme": "Couche liaison",
  "question": "La couche liaison est la plus basse de la pile TCP/IP. Quelles affirmations à son sujet sont exactes ?",
  "explanation": "Son travail est de porter un paquet jusqu'à la machine voisine. Pour cela, elle fait plusieurs choses. Elle met le paquet en trame, avec un début et une fin. Elle inscrit les adresses MAC. Elle détecte les erreurs avec un code de contrôle. Et si le canal est partagé, elle décide qui parle. Pour un paquet qui traverse trois liens, ce travail est refait trois fois, parfois avec des techniques différentes : Wi-Fi, puis fibre, puis Ethernet.",
  "source": "IEEE 802-2014, article 5 ; RFC 1122, section 1.1.3",
  "level": "base",
  "options": [
   "Le contrôle d'accès au médium n'est qu'une partie de cette couche",
   "Elle garantit la livraison jusqu'à la destination finale",
   "Elle fait communiquer des machines raccordées au même lien",
   "Elle choisit le chemin entre des réseaux différents"
  ],
  "answers": [
   0,
   2
  ],
  "options_explanations": [
   "Juste : décider qui peut émettre est une de ses tâches. Il y en a d'autres, donc l'appeler « couche MAC » est imprécis.",
   "Faux : elle ne connaît que son lien. Et Ethernet ne garantit même pas l'arrivée sur ce lien.",
   "Juste : elle s'arrête au bout du lien. Pour aller plus loin, il faut un routeur, donc la couche réseau.",
   "Faux : choisir entre plusieurs réseaux est le travail de la couche réseau."
  ],
  "fiche": "acces--01-situer-la-couche-liaison"
 },
 {
  "id": "acc-19",
  "category": "acces",
  "theme": "Couche liaison",
  "question": "Un lien, comme un câble Ethernet, a une valeur appelée MTU. Que fixe-t-elle ?",
  "explanation": "La MTU est comme la hauteur maximale sous un pont : un camion trop haut ne passe pas. Un paquet de 4000 octets ne tient pas dans une trame Ethernet. Il faut donc le couper en morceaux, ou demander à la source d'envoyer plus petit. Pourquoi une limite ? Une trame très longue occuperait le lien longtemps, et une seule erreur obligerait à tout renvoyer. Sur un chemin de plusieurs liens, c'est la plus petite MTU qui commande.",
  "source": "RFC 894 ; IEEE 802.3-2022, article 3.2.7",
  "level": "base",
  "options": [
   "La plus grande taille de paquet transportable dans une trame",
   "La plus longue distance possible entre deux stations",
   "Le plus grand nombre de stations raccordées au lien",
   "La plus petite taille de trame autorisée sur le lien"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : sur Ethernet ordinaire, une trame porte au plus 1500 octets de paquet.",
   "Faux : la distance dépend du câble ou de la radio, pas de la taille des paquets.",
   "Faux : elle parle de la taille des paquets, pas du nombre de machines.",
   "Faux : il existe aussi un minimum, mais c'est une autre règle. Sur Ethernet, une trame fait au moins 64 octets."
  ],
  "fiche": "acces--02-trames-mtu-erreurs"
 },
 {
  "id": "acc-20",
  "category": "acces",
  "theme": "Switch",
  "question": "Un switch (commutateur) reçoit une trame pour une adresse MAC absente de sa table. Que fait-il ?",
  "explanation": "Un switch neuf ne connaît personne. A écrit à B. Le switch lit l'adresse source et note : « A est sur le port 1 ». Il ne connaît pas B, il envoie donc la trame sur tous les autres ports. Seule la machine B la garde, les autres l'ignorent. B répond, et le switch note : « B est sur le port 4 ». Désormais, il envoie directement au bon port. Il apprend donc avec l'adresse source et décide avec l'adresse de destination.",
  "source": "IEEE 802.1D-2004, articles 7.7 et 7.8",
  "level": "base",
  "options": [
   "Il l'envoie au routeur, qui connaît toutes les adresses",
   "Il la jette et prévient la machine émettrice",
   "Il l'envoie sur tous les ports (prises), sauf celui d'arrivée",
   "Il la garde jusqu'à ce que la destination se manifeste"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : pour un switch, un routeur est une machine comme une autre. Il ne lui demande rien.",
   "Faux : un switch ne parle pas à l'émetteur. Il relaie ou il jette, sans message d'erreur.",
   "Juste : le switch ne sait pas où est la destination, il essaie donc partout. C'est le flooding (inondation).",
   "Faux : si personne ne parle, il attendrait pour rien. Il relaie tout de suite."
  ],
  "fiche": "acces--01-situer-la-couche-liaison"
 },
 {
  "id": "acc-21",
  "category": "acces",
  "theme": "Couche liaison",
  "question": "Le mot « lien » n'a pas le même sens pour un électricien et pour un protocole réseau. Du point de vue d'IP, qu'est-ce qu'un lien ?",
  "explanation": "Dans un bureau, vingt ordinateurs sont branchés sur trois switches reliés entre eux. Il y a beaucoup de câbles, mais IP n'en voit aucun. Pour lui, tout ce monde est sur un seul lien, car chacun peut écrire directement à chacun. Les switches (commutateurs) sont invisibles. Le test est simple : faut-il un routeur pour passer de l'une à l'autre ? Non : même lien. Oui : liens différents.",
  "source": "RFC 4903, section 2 ; RFC 4861, section 2.1",
  "level": "avance",
  "options": [
   "Une connexion ouverte entre deux programmes",
   "Un chemin complet entre une source et une destination",
   "Un câble unique entre exactement deux machines",
   "Des interfaces qui se joignent sans passer par un routeur"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : une connexion relie deux programmes. C'est une notion de la couche transport.",
   "Faux : un chemin complet peut traverser plusieurs liens, séparés par des routeurs.",
   "Faux : un lien peut réunir des dizaines de machines, avec des câbles et des switches, ou par Wi-Fi.",
   "Juste : tant qu'aucun routeur n'est traversé, on reste sur le même lien. Le TTL du paquet ne change pas."
  ],
  "fiche": "acces--01-situer-la-couche-liaison"
 },
 {
  "id": "acc-22",
  "category": "acces",
  "theme": "Couche liaison",
  "question": "« Adresse MAC » est le nom courant de l'adresse d'une carte réseau. Pourquoi cette expression est-elle pourtant jugée imprécise ?",
  "explanation": "Le nom vient de l'histoire : dans les normes, cette adresse est décrite dans la partie qui règle l'accès au canal. Mais deux fonctions différentes sont en jeu. « Qui a le droit de parler maintenant ? » est une règle d'accès. « À qui est cette trame ? » est une question d'adresse. Un câble qui relie seulement deux machines n'a pas besoin de règle d'accès, et utilise pourtant ces adresses. L'expression reste d'usage courant, y compris ici.",
  "source": "IEEE 802-2014, article 8 ; RFC 4861, section 2.1",
  "level": "avance",
  "no_expand": [
   "MAC"
  ],
  "options": [
   "L'adresse désigne une interface sur un lien, pas une règle d'accès au canal",
   "L'adresse désigne un réseau, puis une machine dans ce réseau",
   "L'adresse désigne un fabricant et non une machine",
   "L'adresse désigne un ordinateur entier, pas une seule de ses cartes"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : le mot MAC parle de l'accès au canal. L'adresse sert à désigner une interface : « adresse de couche liaison » est plus exact.",
   "Faux : c'est la structure d'une adresse IP. Une adresse MAC n'indique pas dans quel réseau se trouve la machine.",
   "Faux : son début peut indiquer le fabricant. Mais l'adresse entière désigne une interface précise.",
   "Faux : chaque carte a sa propre adresse. Un ordinateur avec un câble et le Wi-Fi en a donc deux."
  ],
  "fiche": "acces--01-situer-la-couche-liaison"
 },
 {
  "id": "acc-23",
  "category": "acces",
  "theme": "Trames et erreurs",
  "question": "Que fait une carte Ethernet quand le code de contrôle d'une trame reçue est faux ?",
  "explanation": "L'émetteur calcule un nombre à partir de toute la trame et l'écrit à la fin. Le récepteur refait le même calcul. Si les deux nombres diffèrent, au moins un bit a changé en route. Que faire ? Demander une nouvelle copie prendrait du temps et compliquerait la carte. Or, sur un câble, les erreurs sont très rares. Ethernet choisit donc la simplicité : il jette. Le programme qui a besoin de tout recevoir utilise TCP. Les autres, comme un appel vocal, acceptent la perte.",
  "source": "IEEE 802.3-2022, articles 3.2.9 et 4.2.4 ; P. Koopman, 32-Bit Cyclic Redundancy Codes for Internet Applications, DSN, 2002",
  "level": "base",
  "no_expand": [
   "DSN"
  ],
  "options": [
   "Elle demande aussitôt une nouvelle copie de la trame",
   "Elle jette la trame sans prévenir l'émetteur",
   "Elle transmet la trame avec un avertissement",
   "Elle corrige les bits faux et transmet la trame"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : Ethernet n'a pas d'acquittement et ne redemande rien. Le Wi-Fi, lui, renvoie les trames non acquittées.",
   "Juste : Ethernet ne prévient personne. Si TCP est utilisé, il remarquera qu'il manque des données et les renverra.",
   "Faux : une trame abîmée n'est pas remise à IP. Son contenu, ou même son adresse, pourrait être faux.",
   "Faux : ce code dit qu'il y a une erreur, mais pas à quel endroit. On ne peut donc pas la corriger."
  ],
  "fiche": "acces--02-trames-mtu-erreurs"
 },
 {
  "id": "acc-24",
  "category": "acces",
  "theme": "Trames et erreurs",
  "question": "Un code ajoute des bits à un message pour repérer ou corriger les erreurs. Sa distance de Hamming minimale est le plus petit nombre de bits à changer pour passer d'un mot valide à un autre. Ici, elle est de 3. Que garantit ce code ?",
  "explanation": "Prenons le code le plus simple : on écrit chaque bit trois fois. 0 devient 000 et 1 devient 111. On passe de l'un à l'autre en changeant 3 bits. On reçoit 010 : ce n'est pas un mot valide, il y a donc une erreur, et 000 est le plus proche. On corrige. On reçoit 011 : si 2 bits ont changé depuis 000, corriger vers 111 serait faux. Il faut donc choisir : corriger 1 erreur, ou seulement en détecter jusqu'à 2. En général, on détecte d − 1 erreurs, ou bien on en corrige (d − 1) / 2.",
  "source": "R. Hamming, Error Detecting and Error Correcting Codes, Bell System Technical Journal, 1950",
  "level": "avance",
  "options": [
   "Corriger 2 bits faux, ou bien détecter jusqu'à 3 bits faux",
   "Ne corriger aucun bit faux, mais en détecter jusqu'à 3",
   "Corriger 3 bits faux, ou bien détecter jusqu'à 6 bits faux",
   "Corriger 1 bit faux, ou bien détecter jusqu'à 2 bits faux"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : avec 2 bits faux, on est plus près d'un autre mot. On corrigerait vers le mauvais.",
   "Faux : 3 bits faux peuvent donner un mot valide, donc passer inaperçus. Et 1 bit faux peut être corrigé.",
   "Faux : avec 3 bits faux, on peut tomber sur un autre mot valide. L'erreur est alors invisible.",
   "Juste : avec 1 bit faux, on reste plus près du bon mot que de tout autre. Avec 2, on n'est encore sur aucun mot valide."
  ],
  "fiche": "acces--02-trames-mtu-erreurs"
 },
 {
  "id": "acc-25",
  "category": "acces",
  "theme": "Trames et erreurs",
  "question": "Un lien peut corriger les erreurs à l'arrivée grâce à des bits ajoutés, ou retransmettre les trames fausses. Quand préfère-t-on la correction ?",
  "explanation": "Compare deux cas. Entre deux stations au sol reliées par un satellite géostationnaire, l'aller-retour prend environ une demi-seconde. Redemander chaque trame abîmée serait très lent : on ajoute donc assez de bits pour réparer à l'arrivée. Sur un câble de 10 mètres, l'aller-retour est presque instantané et une erreur est très rare. Ajouter 10 % de bits à chaque trame coûterait bien plus que de renvoyer une trame sur un million. L'Ethernet classique sur câble se contente donc de détecter.",
  "source": "A. Tanenbaum et D. Wetherall, Computer Networks, 5e éd., section 3.2",
  "level": "avance",
  "options": [
   "Quand les données doivent rester confidentielles",
   "Quand les erreurs sont fréquentes ou le trajet très long",
   "Quand les erreurs sont rares et le trajet très court",
   "Quand le récepteur ne sait pas détecter les erreurs"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : ces codes protègent contre les erreurs, pas contre les curieux. Pour le secret, il faut chiffrer.",
   "Juste : redemander une copie prend un aller-retour complet. Mieux vaut réparer sur place avec les bits ajoutés.",
   "Faux : si les erreurs sont rares, on enverrait des bits de réparation pour rien. Il est moins coûteux de renvoyer de temps en temps.",
   "Faux : il est impossible de corriger une erreur que l'on n'a pas remarquée."
  ],
  "fiche": "acces--02-trames-mtu-erreurs"
 },
 {
  "id": "acc-26",
  "category": "acces",
  "theme": "Trames et erreurs",
  "question": "Sur un lien, un octet spécial marque le début et la fin de chaque trame. Que faire si cet octet apparaît dans les données ?",
  "explanation": "Supposons que le signe * marque le début et la fin. On veut envoyer A*B. Si l'on envoie *A*B*, le récepteur croit que la trame finit après A. On choisit donc un second signe, par exemple \\, et l'on envoie *A\\*B*. Le récepteur lit \\, comprend que le * suivant est une donnée, et retrouve A*B. Si \\ apparaît lui-même dans les données, on l'envoie deux fois. Dans la RFC 1662, l'octet protégé est en plus modifié, puis rétabli à l'arrivée.",
  "source": "RFC 1662, section 4.2 ; A. Tanenbaum et D. Wetherall, Computer Networks, 5e éd., section 3.1",
  "level": "avance",
  "options": [
   "Le précéder d'un octet d'échappement, retiré à l'arrivée",
   "Le supprimer, car le récepteur saura le deviner",
   "Refuser l'envoi et prévenir la couche du dessus",
   "Découper les données en deux trames à cet endroit"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : l'octet d'échappement dit : « ce qui suit est une donnée, pas une limite ». Le récepteur le retire. C'est le byte stuffing (remplissage d'octets).",
   "Faux : le récepteur ne sait pas qu'il manque quelque chose. Le fichier reçu serait faux.",
   "Faux : un fichier peut contenir n'importe quel octet. Le lien doit pouvoir tout transporter.",
   "Faux : l'octet spécial doit quand même être transmis. Il poserait le même problème dans la seconde trame."
  ],
  "fiche": "acces--02-trames-mtu-erreurs"
 },
 {
  "id": "acc-27",
  "category": "acces",
  "theme": "MTU et fragmentation",
  "question": "Un paquet IPv4 trop grand pour un lien a été coupé en fragments par un routeur. Où est-il réassemblé ?",
  "explanation": "Un paquet de 4000 octets arrive devant un lien qui en accepte 1500. Le routeur le coupe en trois fragments. Chacun a son propre en-tête IP, avec le même identifiant et sa position dans l'ensemble. Ils voyagent ensuite comme des paquets ordinaires. La destination les range dans l'ordre et reconstruit le paquet. Si un seul fragment se perd, tout le paquet est perdu, et il faut renvoyer les trois. On préfère donc éviter la fragmentation, en envoyant directement des paquets assez petits.",
  "source": "RFC 791, section 3.2",
  "level": "base",
  "options": [
   "Dans le routeur suivant",
   "Dans la machine de destination",
   "Dans le switch de la destination",
   "Dans le dernier routeur du chemin"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : un fragment a pu passer par un autre routeur. Celui-ci attendrait donc un morceau qui ne viendra jamais.",
   "Juste : les fragments peuvent prendre des chemins différents. Seule la destination est sûre de tous les voir passer.",
   "Faux : un switch (commutateur) relaie des trames. Il ne lit pas les paquets IP.",
   "Faux : même là, rien n'oblige tous les fragments à passer par le même routeur."
  ],
  "fiche": "acces--02-trames-mtu-erreurs"
 },
 {
  "id": "acc-28",
  "category": "acces",
  "theme": "MTU et fragmentation",
  "question": "Un paquet IPv6 est trop grand pour le lien suivant. Que fait le routeur ?",
  "explanation": "La source envoie 1500 octets. Un tunnel, plus loin, n'en accepte que 1400. Le routeur jette le paquet et répond : « trop grand, 1400 au maximum ici ». La source recommence avec 1400. C'est la path MTU discovery (découverte de la taille maximale). Les routeurs n'ont pas à découper et restent rapides. Attention, certains pare-feu bloquent tous les messages ICMPv6. La source n'est alors jamais prévenue : les petits échanges marchent, mais les grandes pages se figent.",
  "source": "RFC 8200, sections 4.5 et 5 ; RFC 8201",
  "level": "avance",
  "options": [
   "Il le jette sans prévenir, selon le principe best effort (au mieux)",
   "Il le fragmente et envoie les morceaux à la suite",
   "Il le compresse pour le faire entrer dans la trame",
   "Il le jette et prévient la source avec un message ICMPv6"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : sans message, la source renverrait des paquets trop grands, qui seraient tous jetés, sans savoir pourquoi.",
   "Faux : c'était possible avec IPv4. En IPv6, seule la source a le droit de fragmenter.",
   "Faux : IPv6 ne prévoit pas de compression par les routeurs. Beaucoup de données sont d'ailleurs déjà compressées.",
   "Juste : le message ICMPv6 indique la taille acceptée par le lien. La source peut donc s'adapter tout de suite."
  ],
  "fiche": "acces--02-trames-mtu-erreurs"
 },
 {
  "id": "acc-29",
  "category": "acces",
  "theme": "Partage du médium",
  "question": "Plusieurs stations partagent un même canal. Quel protocole d'accès évite les collisions par construction ?",
  "explanation": "« Par construction » veut dire que la règle elle-même rend la collision impossible, sans compter sur la chance. Il existe deux familles. Dans la première, chacun a son tour : un jeton, une tranche de temps avec TDMA, une fréquence avec FDMA. Aucune collision, mais on attend son tour même si le canal est libre. Dans la seconde, on tente sa chance : ALOHA et CSMA. On part vite quand le canal est calme, mais on se heurte parfois.",
  "source": "A. Tanenbaum et D. Wetherall, Computer Networks, 5e éd., sections 4.1 et 4.2",
  "level": "base",
  "options": [
   "Token Ring",
   "CSMA/CD",
   "Slotted ALOHA",
   "CSMA persistant"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : seule la station qui détient le jeton peut émettre. Il n'y en a qu'un, donc deux stations ne parlent jamais ensemble.",
   "Faux : il remarque une collision et arrête vite. Mais elle a bien eu lieu.",
   "Faux : les départs sont alignés sur les slots (tranches de temps), mais deux stations peuvent choisir le même.",
   "Faux : si deux stations attendent la fin de la même trame, elles partent toutes les deux au même instant."
  ],
  "fiche": "acces--03-partager-un-medium"
 },
 {
  "id": "atk-01",
  "category": "securite",
  "theme": "Configuration du réseau",
  "question": "Une machine se branche sur un réseau et demande une adresse IP avec DHCP. Dans quel ordre les messages sont-ils échangés ?",
  "explanation": "La machine arrive sans adresse. Discover : « y a-t-il un serveur DHCP ici ? », crié à tout le monde. Offer : « oui, je te propose 192.168.1.20 ». Request : « d'accord, je prends 192.168.1.20 ». Acknowledge : « c'est noté, elle est à toi pour 24 heures ». Pourquoi confirmer un choix ? Plusieurs serveurs ont pu proposer une adresse. En répondant à tous, le client dit laquelle il prend, et les autres serveurs reprennent la leur. Le client reçoit aussi l'adresse du routeur de sortie et celle des résolveurs DNS.",
  "source": "RFC 2131, section 3.1",
  "level": "base",
  "options": [
   "Request, Offer, Discover, Acknowledge",
   "Discover, Request, Offer, Acknowledge",
   "Discover, Offer, Request, Acknowledge",
   "Offer, Discover, Acknowledge, Request"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : le client ne connaît encore aucun serveur. Il ne peut pas commencer par demander une adresse précise.",
   "Faux : le client ne peut pas choisir une adresse avant que quelqu'un lui en ait proposé une.",
   "Juste : chacun parle à son tour : le client cherche, le serveur propose, le client choisit, le serveur confirme.",
   "Faux : un serveur ne parle pas le premier. Il ne sait pas qu'une machine vient d'arriver."
  ],
  "fiche": "securite--01-configuration-du-reseau"
 },
 {
  "id": "atk-02",
  "category": "securite",
  "theme": "Configuration du réseau",
  "question": "Un attaquant installe un faux serveur DHCP sur un réseau local. Que peut-il imposer aux victimes ?",
  "explanation": "Une machine qui arrive demande : « comment dois-je me régler ? » et croit la première réponse. Or rien ne prouve que cette réponse vient du vrai serveur. L'attaquant répond plus vite : « ton routeur est 192.168.1.66 », c'est-à-dire lui. La navigation fonctionne normalement, donc la victime ne remarque rien. Les sites en HTTPS résistent mieux : une copie n'a pas de certificat valable, et le navigateur affiche un avertissement.",
  "source": "RFC 2131, sections 3.1 et 7",
  "level": "base",
  "options": [
   "Un résolveur DNS qu'il contrôle",
   "Une nouvelle liste d'autorités de certification",
   "Une nouvelle adresse MAC sur leur carte réseau",
   "Un routeur de sortie qu'il contrôle"
  ],
  "answers": [
   0,
   3
  ],
  "options_explanations": [
   "Juste : la victime lui demande l'adresse de chaque site. Il peut répondre avec celle d'une copie.",
   "Faux : la liste des autorités est dans le système ou le navigateur. DHCP n'y touche pas.",
   "Faux : l'adresse MAC appartient à la carte réseau. DHCP donne une adresse IP et des réglages.",
   "Juste : la victime envoie tout ce qui sort du réseau à ce routeur. L'attaquant voit donc passer son trafic."
  ],
  "fiche": "securite--01-configuration-du-reseau"
 },
 {
  "id": "atk-03",
  "category": "securite",
  "theme": "Configuration du réseau",
  "question": "Un attaquant branche un faux serveur DHCP sur une prise du réseau de l'entreprise. Quelle mesure le bloque ?",
  "explanation": "Le switch est bien placé, car toutes les trames passent par lui. L'administrateur lui indique : « le serveur DHCP est sur le port 1 ». Un visiteur branche un faux serveur sur le port 12. Une machine demande une adresse, le faux serveur répond : « voici ton adresse et ton routeur ». Le switch voit une offre venir du port 12 et la jette. La machine ne reçoit que la vraie. Le switch note aussi quelles adresses ont été données à qui, ce qui sert ensuite contre d'autres attaques.",
  "source": "RFC 7513 ; documentation Cisco IOS, DHCP Snooping",
  "level": "avance",
  "no_expand": [
   "IOS"
  ],
  "options": [
   "N'accepter les offres DHCP que sur les prises désignées du switch (commutateur)",
   "Allonger la durée des baux distribués par le vrai serveur",
   "Chiffrer les réponses du résolveur DNS avec TLS",
   "Interdire tout broadcast (diffusion) sur tous les ports du switch"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : le switch sait sur quel port se trouve le vrai serveur. Une offre qui arrive d'une autre prise est jetée. C'est le DHCP snooping (surveillance des baux).",
   "Faux : les machines déjà réglées demanderaient moins souvent. Mais chaque nouvelle arrivée pourrait encore être trompée.",
   "Faux : le faux serveur agit avant : il donne l'adresse du résolveur. Protéger les réponses DNS vient trop tard.",
   "Faux : un client DHCP commence justement par un broadcast. Plus aucune machine ne pourrait obtenir d'adresse."
  ],
  "fiche": "securite--01-configuration-du-reseau"
 },
 {
  "id": "atk-04",
  "category": "securite",
  "theme": "Attaques sur le chemin",
  "question": "Deux machines échangent des données sans chiffrement. Où doit se trouver un attaquant pour lire et modifier le plus facilement leurs échanges ?",
  "explanation": "Pense à une lettre sans enveloppe. Le facteur peut la lire et la modifier, un voisin de rue ne le peut pas. Ce qui compte n'est pas la puissance, mais la position. Sur le chemin, l'attaquant voit les adresses, les ports et les numéros de séquence : il peut donc fabriquer un message crédible au bon moment. Un faux point d'accès Wi-Fi ou un faux serveur DHCP servent justement à prendre cette place. La défense est de chiffrer et d'authentifier, comme avec TLS.",
  "source": "RFC 3552, section 3",
  "level": "base",
  "options": [
   "Sur un équipement que les paquets traversent",
   "Sur un site dont le nom ressemble à celui du serveur",
   "Sur une machine dont l'adresse est voisine de celle de la victime",
   "Sur une machine au débit très supérieur à celui de la victime"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : tout passe par lui. Il lit les données et peut les remplacer avant de les transmettre.",
   "Faux : il peut tromper un visiteur distrait, mais il ne voit pas l'échange avec le vrai serveur.",
   "Faux : deux adresses proches ne partagent pas forcément un chemin. Le trafic ne passe pas par lui.",
   "Faux : la vitesse ne donne pas la vue. Il devrait deviner les numéros de séquence, sans rien voir de l'échange."
  ],
  "fiche": "securite--02-attaques-sur-tcp"
 },
 {
  "id": "atk-05",
  "category": "securite",
  "theme": "Attaques sur TCP",
  "question": "Un segment TCP peut porter le flag (drapeau) RST. Hors de toute attaque, à quoi sert-il ?",
  "explanation": "Un serveur redémarre pendant que tu consultes son site. Il a tout oublié. Ton ordinateur, lui, croit la connexion toujours ouverte et envoie la suite. Le serveur répond RST : « cette connexion n'existe pas ». Ton ordinateur l'efface aussitôt, et ton navigateur peut en ouvrir une autre au lieu d'attendre longtemps. On reçoit aussi un RST en frappant à un port où aucun programme n'écoute. FIN est un au revoir poli, RST est un téléphone raccroché.",
  "source": "RFC 5961, section 1 ; RFC 9293, section 3.5.2",
  "level": "avance",
  "options": [
   "À relancer la connexion avec de nouveaux numéros de séquence",
   "À terminer proprement une connexion après les dernières données",
   "À demander la retransmission des données perdues",
   "À annoncer que la connexion n'existe pas ou plus ici"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : on n'efface pas les numéros d'une connexion ouverte. Il faut en ouvrir une nouvelle, avec un SYN.",
   "Faux : c'est le rôle de FIN, qui laisse les dernières données arriver.",
   "Faux : pour des données perdues, TCP renvoie simplement les segments sans ACK.",
   "Juste : la machine reçoit un segment pour une connexion qu'elle ne connaît pas. RST répond : « je n'ai rien de tel ici »."
  ],
  "fiche": "securite--02-attaques-sur-tcp"
 },
 {
  "id": "atk-06",
  "category": "securite",
  "theme": "Attaques sur TCP",
  "question": "Deux machines ont une connexion TCP ouverte. Que doit connaître un attaquant pour la couper avec un faux segment RST ?",
  "explanation": "Pour couper une conversation, il faut d'abord la désigner : quelles machines, quels ports ? Ensuite, il faut donner le numéro de séquence attendu. S'il est sur le chemin, l'attaquant lit tout cela dans un paquet. S'il est ailleurs, il doit deviner. Dans les anciennes versions de TCP, un numéro proche suffisait : quelques dizaines de milliers d'essais pouvaient couper la connexion. Les versions récentes exigent le numéro exact, parmi 4 milliards. Si le numéro est proche sans être exact, elles ne coupent pas. Elles demandent une confirmation à l'autre machine, que l'attaquant éloigné ne verra pas.",
  "source": "RFC 5961, section 3.2",
  "level": "avance",
  "options": [
   "Le mot de passe de l'utilisateur connecté",
   "Les adresses, les ports et le numéro de séquence attendu",
   "La clé de session négociée par les deux machines",
   "La table de routage du premier routeur"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : TCP relie deux programmes. Il ne sait pas quel utilisateur est derrière.",
   "Juste : il doit imiter un segment de cette connexion précise. Avec ces valeurs, la machine ne voit pas la différence.",
   "Faux : cette clé protège les données. TCP décide de fermer sans regarder ce qui est chiffré.",
   "Faux : la machine n'examine que le segment reçu. Elle ne sait pas par où il est passé."
  ],
  "fiche": "securite--02-attaques-sur-tcp"
 },
 {
  "id": "atk-07",
  "category": "securite",
  "theme": "Attaques sur TCP",
  "question": "Une connexion HTTPS, transportée par TCP, traverse un réseau hostile. Contre quoi TLS ne protège-t-il pas ?",
  "explanation": "TLS travaille au-dessus de TCP : il chiffre les données, puis les confie à TCP. TCP ajoute son propre en-tête, en clair, avec les ports, les numéros et les flags. Un attaquant sur le chemin peut donc fabriquer un segment RST avec les bons numéros, et TCP coupe. Il n'a rien lu ni modifié, mais il empêche l'échange. QUIC, un transport plus récent, protège presque tout son en-tête et résiste mieux à cette coupure.",
  "source": "RFC 3552, section 4.5.2 ; RFC 5961, section 1",
  "level": "avance",
  "options": [
   "La lecture du contenu échangé",
   "L'imitation du site par un serveur sans certificat valable",
   "La coupure de la connexion par un faux RST",
   "La modification discrète d'une page"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : le contenu est chiffré. L'attaquant ne voit que des octets illisibles.",
   "Faux : le serveur doit présenter un certificat valable pour ce nom. Sinon, le navigateur affiche un avertissement.",
   "Juste : TLS protège ce qui est dans l'enveloppe. RST est écrit sur l'enveloppe, dans l'en-tête TCP.",
   "Faux : chaque bloc porte un contrôle. Une donnée modifiée est repérée, et la connexion est arrêtée."
  ],
  "fiche": "securite--02-attaques-sur-tcp"
 },
 {
  "id": "atk-08",
  "category": "securite",
  "theme": "Attaques sur TCP",
  "question": "Un attaquant sur le chemin injecte une fausse réponse HTTP, de même longueur que la vraie, avant celle du serveur. Que devient la vraie réponse ?",
  "explanation": "Le client attend les octets 1001 à 1500. L'attaquant, plus proche, envoie une fausse page numérotée 1001 à 1500. TCP l'accepte et la donne au navigateur. La vraie page arrive ensuite, avec les mêmes numéros. TCP se dit : « déjà reçu », et la jette. L'utilisateur voit donc la fausse page, sans aucune alerte. La même longueur est importante : la suite de l'échange reste ainsi dans le bon ordre. Avec TLS, la fausse page n'aurait pas été chiffrée avec la bonne clé, et elle aurait été rejetée.",
  "source": "RFC 9293, section 3.10.7.4 ; L. Joncheray, A Simple Active Attack Against TCP, USENIX Security, 1995",
  "level": "avance",
  "options": [
   "Le client la préfère, car elle vient du serveur",
   "Le client ferme la connexion par sécurité",
   "Le client l'écarte comme une copie",
   "Le client affiche les deux réponses à la suite"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : TCP ne sait pas qui a écrit les données. Les deux réponses ont la même adresse et les mêmes numéros.",
   "Faux : recevoir deux fois les mêmes numéros est banal : cela arrive à chaque retransmission.",
   "Juste : la vraie réponse porte les mêmes numéros de séquence. Pour TCP, ces octets sont déjà arrivés : c'est une copie.",
   "Faux : chaque numéro n'est livré qu'une fois au programme. Le premier arrivé a gagné."
  ],
  "fiche": "securite--02-attaques-sur-tcp"
 },
 {
  "id": "atk-09",
  "category": "securite",
  "theme": "Lien local",
  "question": "Que cherche un attaquant qui envoie des milliers de fausses adresses MAC à un switch (commutateur) ?",
  "explanation": "Un switch note sur quel port se trouve chaque adresse, dans une table de taille limitée. L'attaquant envoie des trames avec des milliers de fausses adresses source. La table se remplit. Quand une trame arrive pour une machine absente de la table, le switch l'envoie sur tous les ports, y compris celui de l'attaquant, qui peut la lire. Cette attaque s'appelle MAC flooding (inondation d'adresses). La parade est la port security : elle limite le nombre d'adresses par port, par exemple à 2.",
  "source": "IEEE 802.1D-2004, article 7.9 ; documentation Cisco IOS, Port Security",
  "level": "base",
  "no_expand": [
   "IOS"
  ],
  "options": [
   "Remplir sa table pour que les trames partent sur toutes les prises",
   "Remplacer l'adresse MAC du routeur sur chaque machine",
   "Faire redémarrer le switch sans configuration",
   "Épuiser les adresses IP du serveur DHCP"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : quand la table est pleine, le switch ne peut plus apprendre où sont les machines. Il envoie alors leurs trames partout.",
   "Faux : c'est l'ARP spoofing (usurpation), qui trompe les machines. Ici, c'est le switch qui est visé.",
   "Faux : le switch continue de fonctionner avec sa configuration. Seule sa table d'adresses est remplie.",
   "Faux : cette attaque existe aussi, mais elle consiste à demander de très nombreux baux au serveur DHCP."
  ],
  "fiche": "securite--03-proteger-le-lien-local"
 },
 {
  "id": "atk-10",
  "category": "securite",
  "theme": "Lien local",
  "question": "Sur un réseau local, un attaquant se fait passer pour le routeur en envoyant de fausses réponses ARP. Pourquoi cet ARP spoofing (usurpation) fonctionne-t-il ?",
  "explanation": "L'attaquant annonce à ta machine : « 192.168.1.1, c'est moi ». Ta machine note cette adresse MAC et lui envoie tout ce qui doit sortir vers Internet. Il fait de même auprès du routeur : « 192.168.1.20, c'est moi ». Il se retrouve au milieu, transmet les paquets et lit au passage ce qui n'est pas chiffré. Pour s'en protéger, un switch (commutateur) peut comparer chaque réponse ARP à la liste des baux DHCP, et jeter celles qui mentent.",
  "source": "RFC 826 ; RFC 5227, section 5",
  "level": "base",
  "options": [
   "Une machine accepte n'importe quelle réponse du DNS",
   "Une machine garde ses réponses ARP sans limite de temps",
   "Une machine envoie son mot de passe à chaque requête ARP",
   "Une machine croit les réponses ARP sans pouvoir les vérifier"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : le DNS relie des noms à des adresses IP. ARP relie des adresses IP à des adresses MAC, sans passer par lui.",
   "Faux : elles expirent au bout de quelques minutes. L'attaquant répète donc sa fausse réponse régulièrement.",
   "Faux : une requête ARP contient seulement des adresses. Aucun mot de passe n'y figure.",
   "Juste : ARP n'a ni signature ni mot de passe. L'attaquant affirme que l'adresse IP du routeur correspond à sa propre adresse MAC, et on le croit."
  ],
  "fiche": "securite--03-proteger-le-lien-local"
 },
 {
  "id": "atk-11",
  "category": "securite",
  "theme": "Lien local",
  "question": "Une entreprise veut éviter qu'un inconnu se branche sur une prise réseau de ses locaux. Elle active l'authentification 802.1X. Que fait ce mécanisme ?",
  "explanation": "C'est un portier devant chaque prise. La machine se branche. Le switch lui demande qui elle est et transmet la réponse, un certificat ou un mot de passe, au serveur central. Le serveur dit oui, et le switch ouvre le port. Il dit non, et rien d'autre ne passe. Il peut aussi placer la machine dans un réseau pour invités. Le même principe sert en Wi-Fi d'entreprise, où chacun se connecte avec son propre compte plutôt qu'avec un mot de passe commun.",
  "source": "IEEE 802.1X-2020, article 6",
  "level": "avance",
  "options": [
   "Il chiffre toutes les trames qui passent par cette prise",
   "Il coupe le port quand le trafic dépasse un seuil",
   "Il bloque le port (la prise) tant que la machine n'est pas authentifiée",
   "Il limite le port à une seule adresse MAC inscrite à la main"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : il contrôle qui entre. Chiffrer les trames ensuite est le travail d'un autre mécanisme.",
   "Faux : limiter le débit est un autre réglage du switch, sans rapport avec l'identité.",
   "Juste : tant que la machine n'a pas prouvé son identité, la prise ne laisse passer que cet échange. Un serveur central vérifie.",
   "Faux : ce filtrage est facile à contourner : il suffit de copier une adresse MAC autorisée."
  ],
  "fiche": "securite--03-proteger-le-lien-local"
 },
 {
  "id": "atk-12",
  "category": "securite",
  "theme": "VLAN",
  "question": "Deux machines sont sur le même switch (commutateur), mais dans des VLAN différents. Comment communiquent-elles ?",
  "explanation": "Un VLAN découpe un switch en plusieurs switches imaginaires. Exemple : les ports 1 à 10 sont pour les employés, les ports 11 à 20 pour les invités. Un invité qui écrit à un employé doit passer par le routeur. C'est le but recherché : à ce passage obligé, on peut placer des règles, comme « les invités vont sur Internet, mais pas sur les serveurs ». Sans VLAN, il faudrait deux switches et deux câblages.",
  "source": "IEEE 802.1Q-2022 ; RFC 1812, section 2.2.3",
  "level": "base",
  "options": [
   "En passant par un routeur",
   "En broadcast, reçu par tous les VLAN",
   "Elles ne peuvent pas communiquer",
   "Directement, car le switch est le même"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : deux VLAN sont deux réseaux séparés. Pour passer de l'un à l'autre, il faut un routeur, comme entre deux bâtiments.",
   "Faux : un broadcast (diffusion) n'atteint que les machines de son propre VLAN.",
   "Faux : elles le peuvent, si un routeur les relie et que ses règles l'autorisent.",
   "Faux : partager le même boîtier ne suffit pas. Le switch refuse de passer une trame d'un VLAN à l'autre."
  ],
  "fiche": "securite--04-vlan"
 },
 {
  "id": "atk-13",
  "category": "securite",
  "theme": "VLAN",
  "question": "Un lien relie deux switches (commutateurs) et transporte plusieurs VLAN. Comment le second sait-il à quel VLAN appartient une trame ?",
  "explanation": "À l'intérieur d'un switch, tout est clair : le port d'arrivée indique le VLAN. Mais sur le câble entre deux switches, les trames de tous les VLAN se mélangent. Il faut donc une marque. Le premier switch écrit « VLAN 20 » dans un tag (étiquette). Le second le lit, le retire, et ne livre la trame qu'aux ports du VLAN 20. Un tel lien s'appelle souvent un trunk. Avec 12 bits, on peut compter 4096 numéros, dont 4094 utilisables.",
  "source": "IEEE 802.1Q-2022, article 9.6",
  "level": "avance",
  "options": [
   "L'adresse IP source de la trame désigne le VLAN",
   "Un tag de 4 octets, ajouté à la trame, donne le numéro du VLAN",
   "Chaque VLAN utilise son propre câble entre les switches",
   "L'adresse MAC de destination contient le numéro du VLAN"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : un switch ordinaire ne lit pas l'adresse IP. De plus, une trame peut transporter autre chose qu'IP.",
   "Juste : le premier switch ajoute cette étiquette, le second la lit. Le numéro du VLAN y occupe 12 bits.",
   "Faux : il faudrait un câble par VLAN. Le tag sert justement à n'en utiliser qu'un.",
   "Faux : une adresse MAC désigne une carte réseau. Elle reste la même si la machine change de VLAN."
  ],
  "fiche": "securite--04-vlan"
 },
 {
  "id": "atk-14",
  "category": "securite",
  "theme": "Failles",
  "question": "En 2014, la faille Heartbleed d'OpenSSL permettait de lire la mémoire de serveurs web à distance. Quelle erreur l'a rendue possible ?",
  "explanation": "La fonction visée est un simple test : « es-tu là ? Répète ce mot ». Demande normale : « répète chat, 4 lettres ». Réponse : « chat ». Demande piégée : « répète chat, 64 000 lettres ». Le serveur ne comptait pas. Il renvoyait « chat », puis tout ce qui suivait dans sa mémoire : des mots de passe, des pages, parfois sa clé privée. L'attaque ne laissait en général aucune trace. La leçon : ne jamais croire une longueur annoncée par quelqu'un d'autre, toujours la comparer à ce qui est arrivé.",
  "source": "RFC 6520, section 4 ; CVE-2014-0160",
  "level": "base",
  "no_expand": [
   "CVE"
  ],
  "options": [
   "Le serveur gardait les mots de passe dans un fichier public",
   "Le serveur utilisait un algorithme de chiffrement trop faible",
   "Le serveur croyait la longueur annoncée sans la vérifier",
   "Le serveur acceptait un certificat dont la date était dépassée"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : aucun fichier n'était exposé. Les données sortaient directement de la mémoire du serveur.",
   "Faux : le chiffrement était solide. L'erreur était dans une fonction annexe, qui vérifie si la connexion est encore vivante.",
   "Juste : le client disait « voici 64 000 octets, renvoie-les », mais n'en envoyait que quelques-uns. Le serveur complétait avec sa propre mémoire.",
   "Faux : les certificats fonctionnaient normalement. Mais leurs clés privées pouvaient fuiter à cause de la faille."
  ],
  "fiche": "securite--05-anatomie-d-une-attaque"
 },
 {
  "id": "atk-15",
  "category": "securite",
  "theme": "Failles",
  "question": "Une entreprise installe le même logiciel sur toutes ses machines : c'est une monoculture. Quel est le risque pour la sécurité ?",
  "explanation": "En agriculture, un champ planté d'une seule variété peut être détruit par une seule maladie. Avec plusieurs variétés, une partie résiste. En informatique, c'est pareil. Heartbleed l'a montré : une seule erreur dans OpenSSL a rendu vulnérables beaucoup de serveurs web en même temps. La diversité limite ce risque, mais elle a un prix : plus de logiciels à connaître, à surveiller et à mettre à jour. C'est donc un choix à peser, pas une règle absolue.",
  "source": "D. Geer et al., CyberInsecurity: The Cost of Monopoly, 2003",
  "level": "avance",
  "options": [
   "Une seule faille touche un très grand nombre de systèmes",
   "Une mise à jour devient impossible sans arrêter Internet",
   "Toutes les machines s'arrêtent dès que l'une d'elles s'arrête",
   "Un seul fournisseur peut augmenter ses prix sans limite"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : tous les systèmes ont la même porte, avec le même défaut. La méthode qui marche sur l'un marche sur tous.",
   "Faux : chaque machine peut être mise à jour séparément. Avoir un seul logiciel rend même la tâche plus simple.",
   "Faux : les machines partagent un logiciel, pas une alimentation. L'arrêt de l'une n'arrête pas les autres.",
   "Faux : c'est un vrai inconvénient, mais il est commercial. La question porte sur la sécurité."
  ],
  "fiche": "securite--05-anatomie-d-une-attaque"
 },
 {
  "id": "atk-16",
  "category": "securite",
  "theme": "Anatomie d'une attaque",
  "question": "Sur un Wi-Fi d'hôtel, un attaquant coupe sans cesse le VPN de sa cible. Quel est son but le plus probable ?",
  "explanation": "L'attaquant ne sait pas casser le VPN. Il s'attaque donc à la patience de la personne. Première coupure : elle se reconnecte. Cinquième coupure : elle a un rapport à rendre dans une heure et se dit « tant pis, juste pour cette fois ». C'est tout ce qu'il attendait. Il est ensuite sur le chemin d'un trafic moins protégé. La bonne réaction est de s'arrêter, ou de changer de réseau, par exemple en utilisant le partage de connexion de son téléphone.",
  "source": "RFC 3552, sections 3 et 4",
  "level": "avance",
  "options": [
   "Ralentir le réseau des autres clients",
   "Obtenir la clé du VPN à chaque coupure",
   "La pousser à travailler sans VPN",
   "Faire changer le certificat du serveur VPN"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : seule la cible est coupée. Les autres clients ne sont pas gênés, ce qui rend l'attaque discrète.",
   "Faux : couper une connexion ne révèle rien de la clé. Une nouvelle est même négociée à chaque reprise.",
   "Juste : après plusieurs coupures, la personne se lasse et travaille sans protection. L'attaquant voit alors son trafic.",
   "Faux : le certificat appartient au serveur VPN de l'entreprise. Une coupure n'y change rien."
  ],
  "fiche": "securite--05-anatomie-d-une-attaque"
 },
 {
  "id": "atk-17",
  "category": "securite",
  "theme": "Anatomie d'une attaque",
  "question": "Quelle habitude protège le mieux sur un Wi-Fi public ?",
  "explanation": "Sur un Wi-Fi public, tu ne sais pas qui tient le réseau. Le plus sûr est de le traiter comme hostile, et de n'y faire passer qu'un tunnel chiffré. L'ordre compte : le VPN d'abord, le reste ensuite. Il faut aussi que les requêtes DNS passent dans le VPN, sinon le réseau voit quels sites tu visites. Si le Wi-Fi impose d'abord une page de connexion, n'y saisis aucun mot de passe et n'ouvre rien d'autre avant le VPN.",
  "source": "RFC 3552, section 3 ; ANSSI, Recommandations sur le nomadisme numérique, version 2.0, 2023, sections 3.4.3 et 3.4.4",
  "level": "base",
  "options": [
   "Choisir le réseau qui porte exactement le nom de l'hôtel",
   "Continuer malgré un avertissement si le site paraît normal",
   "Accepter le profil de configuration proposé à la connexion",
   "Activer le VPN avant toute autre activité, et s'arrêter s'il échoue"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : le nom d'un Wi-Fi n'est pas protégé. N'importe qui peut créer un réseau appelé « Hôtel ».",
   "Faux : une copie peut être identique à l'original. L'avertissement est justement le seul signe visible.",
   "Faux : ce profil peut ajouter une fausse autorité de certification. L'attaquant pourrait alors imiter n'importe quel site.",
   "Juste : le VPN protège tout ce qui passe ensuite. S'il échoue, on ne sait pas si c'est une panne ou une attaque : on s'arrête."
  ],
  "fiche": "securite--05-anatomie-d-une-attaque"
 },
 {
  "id": "atk-18",
  "category": "securite",
  "theme": "DMZ",
  "question": "Une entreprise isole certains serveurs dans une DMZ, entre Internet et son réseau interne. Lesquels ?",
  "explanation": "Pense à l'accueil d'une entreprise. Les visiteurs y entrent librement, mais une porte fermée les sépare des bureaux. La DMZ est cet accueil. Internet peut parler au serveur web qui s'y trouve. Le serveur web, lui, ne peut pas se promener dans le réseau interne. Si un pirate en prend le contrôle, il est dans l'accueil, pas dans les bureaux. Il lui reste une seconde barrière à franchir, et l'on a une chance de le remarquer.",
  "source": "NIST SP 800-41 rev. 1, section 3.1 ; ANSSI, Recommandations relatives à l'interconnexion d'un SI à Internet, 2020, section 2.1",
  "level": "base",
  "no_expand": [
   "SP"
  ],
  "options": [
   "Ceux qui doivent être joignables depuis Internet",
   "Ceux qui sont en panne ou en attente de réparation",
   "Ceux qui n'ont besoin d'aucune protection",
   "Ceux qui contiennent les données les plus sensibles"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : le public doit pouvoir les atteindre. On les place donc à part, par exemple le site web ou le relais de messagerie.",
   "Faux : une DMZ héberge des services qui fonctionnent. Une machine en panne se met simplement hors du réseau.",
   "Faux : ils sont les plus exposés de tous. Il faut donc les protéger et les surveiller de près.",
   "Faux : les données sensibles restent à l'intérieur, derrière une barrière de plus. Internet ne doit pas pouvoir les joindre."
  ],
  "fiche": "securite--06-pare-feu-et-dmz"
 },
 {
  "id": "atk-19",
  "category": "securite",
  "theme": "DMZ",
  "question": "Un serveur web public, placé dans une DMZ, enregistre les commandes des clients. Quel est le moyen le plus sûr de les transmettre au réseau interne ?",
  "explanation": "Suppose que le serveur web est déjà piraté, et demande-toi ce que l'attaquant peut faire. Si le serveur peut écrire à l'intérieur, l'attaquant le peut aussi. S'il attend seulement qu'on vienne prendre les commandes, l'attaquant reste enfermé dans la DMZ. C'est comme relever une boîte aux lettres : on sort la vider, on ne donne pas les clés de la maison au facteur. On peut aussi chiffrer les commandes avec une clé publique : le serveur exposé ne peut alors plus les relire.",
  "source": "NIST SP 800-41 rev. 1, section 3.1 ; ANSSI, Recommandations relatives à l'interconnexion d'un SI à Internet, 2020, section 2.2.2",
  "level": "avance",
  "no_expand": [
   "SP"
  ],
  "options": [
   "Le serveur web ouvre un accès à distance vers l'intérieur",
   "Une machine interne vient les chercher à intervalles réguliers",
   "Le serveur web les écrit dans la base de données interne",
   "Une machine interne ouvre un partage de fichiers à la DMZ"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : un accès à distance est encore plus puissant. L'attaquant s'en servirait pour entrer.",
   "Juste : c'est toujours l'intérieur qui appelle. Aucune connexion ne part de la DMZ vers l'intérieur : la porte reste fermée dans ce sens.",
   "Faux : il lui faut un accès permanent à cette base. Un pirate qui prend le serveur prend aussi cet accès.",
   "Faux : le serveur exposé pourrait lire ou déposer des fichiers sur une machine interne. La porte est ouverte dans le mauvais sens."
  ],
  "fiche": "securite--06-pare-feu-et-dmz"
 },
 {
  "id": "atk-20",
  "category": "securite",
  "theme": "DMZ",
  "question": "Qu'est-ce qui distingue un pare-feu stateful (à états) d'un simple filtre de paquets ?",
  "explanation": "Un simple filtre juge chaque paquet séparément, d'après ses adresses et ses ports. Pour laisser entrer les pages web, il doit accepter tout ce qui vient d'un port 443, même un paquet que personne n'a demandé. Le pare-feu stateful tient une liste : « 192.168.1.10 a appelé 203.0.113.80 ». La réponse de ce serveur est dans la liste, elle entre. Un paquet du même type venu d'ailleurs n'y est pas, il est bloqué.",
  "source": "NIST SP 800-41 rev. 1, section 2.1.2",
  "level": "base",
  "no_expand": [
   "SP"
  ],
  "options": [
   "Il suit les connexions et reconnaît les réponses attendues",
   "Il garde une copie de tous les paquets pour une enquête",
   "Il remplace l'adresse source de chaque paquet sortant",
   "Il lit le contenu des pages web pour repérer les virus"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : il se souvient des demandes parties. Une réponse n'entre que si quelqu'un, à l'intérieur, l'attendait.",
   "Faux : garder tous les paquets est de la capture. Un pare-feu retient seulement les connexions ouvertes.",
   "Faux : remplacer l'adresse source est le travail d'un NAT. Les deux fonctions sont souvent dans le même boîtier.",
   "Faux : lire le contenu des pages est un filtrage applicatif. Il demande de monter jusqu'à la couche application."
  ],
  "fiche": "securite--06-pare-feu-et-dmz"
 },
 {
  "id": "atk-21",
  "category": "securite",
  "theme": "VPN",
  "question": "Une personne en télétravail accède au réseau de son entreprise par un VPN. Comment le VPN transporte-t-il ses paquets IP ?",
  "explanation": "Tu veux joindre 10.0.0.5, un serveur interne de l'entreprise. Cette adresse privée ne circule pas sur Internet. Ton ordinateur prépare donc ce paquet, le chiffre, et le glisse dans un autre paquet, adressé au serveur VPN. Les routeurs d'Internet ne lisent que l'enveloppe extérieure. Le serveur VPN l'ouvre, déchiffre, trouve « pour 10.0.0.5 », et remet le paquet sur le réseau interne. Pour ce serveur, tu sembles être assis au bureau.",
  "source": "RFC 4301, sections 3 et 4 ; RFC 2764",
  "level": "base",
  "options": [
   "Il réserve un chemin dans les routeurs jusqu'au serveur VPN",
   "Il envoie le paquet par une ligne privée louée à un opérateur",
   "Il remplace l'adresse de destination par celle du serveur VPN",
   "Il place le paquet entier dans un autre, adressé au serveur VPN"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : les routeurs d'Internet ne réservent rien. Ils voient un paquet ordinaire, adressé au serveur VPN.",
   "Faux : une ligne louée est l'ancienne solution, chère. Le VPN permet justement d'utiliser Internet.",
   "Faux : si l'on remplaçait la destination, le serveur VPN ne saurait plus où envoyer le paquet.",
   "Juste : un paquet dans un paquet : l'extérieur va au serveur VPN, l'intérieur, en général chiffré, garde la vraie destination."
  ],
  "fiche": "securite--07-vpn"
 },
 {
  "id": "atk-22",
  "category": "securite",
  "theme": "VPN",
  "question": "Pourquoi un VPN utilise-t-il des clés symétriques pour chiffrer les données, après une authentification à clé publique ?",
  "explanation": "Chaque méthode a sa force. La clé publique permet à deux machines qui ne partagent aucun secret de se reconnaître, mais ses calculs sont lents. La clé symétrique est très rapide, mais il faut déjà la partager. On combine donc les deux : quelques calculs lents au départ, pour fabriquer une clé symétrique, puis cette clé pour des gigaoctets de données. Elle est renouvelée régulièrement. Si un jour elle est découverte, l'attaquant ne lit qu'une petite partie du trafic.",
  "source": "RFC 7296, sections 1.2 et 2.8",
  "level": "avance",
  "options": [
   "La cryptographie à clé publique ne permet pas de vérifier l'identité",
   "Le chiffrement à clé publique exige une adresse fixe",
   "Le chiffrement symétrique est bien plus rapide",
   "Le chiffrement symétrique ne demande aucun secret commun"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : les signatures à clé publique servent justement à vérifier une identité. C'est même leur rôle au début du VPN.",
   "Faux : une clé ne dépend pas d'une adresse. Un téléphone peut changer de réseau et garder les siennes.",
   "Juste : la clé publique sert au début, pour se reconnaître et créer un secret commun. Ce secret chiffre ensuite tout le trafic, beaucoup plus vite.",
   "Faux : c'est l'inverse : les deux côtés doivent posséder la même clé. Toute la difficulté est de la créer sans qu'on la voie."
  ],
  "fiche": "securite--07-vpn"
 },
 {
  "id": "atk-23",
  "category": "securite",
  "theme": "VPN",
  "question": "Un logiciel VPN crée sur l'ordinateur une interface réseau virtuelle, de type TUN ou TAP. Quelle est la différence ?",
  "explanation": "Une interface virtuelle ressemble à une carte réseau, mais sans câble : ce qu'on y envoie arrive dans un programme. Avec TUN, le programme reçoit des paquets IP. C'est le choix habituel d'un VPN, car il suffit pour joindre un réseau distant, et il transporte moins de données. Avec TAP, il reçoit des trames entières, avec les broadcasts. Ta machine semble alors branchée sur le même switch que les autres. C'est utile si un programme a besoin de ces broadcasts pour trouver ses voisins.",
  "source": "documentation du noyau Linux, pilote universel TUN et TAP",
  "level": "avance",
  "options": [
   "TUN transporte des paquets IP, TAP des trames Ethernet",
   "TUN sert au client, TAP sert au serveur",
   "TUN transporte des trames Ethernet, TAP des paquets IP",
   "TUN chiffre les données, TAP les transmet en clair"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : TUN imite un lien où circulent des paquets IP. TAP imite une carte Ethernet, avec des adresses MAC.",
   "Faux : un client ou un serveur peut utiliser l'une ou l'autre. Il faut seulement que les deux côtés soient d'accord.",
   "Faux : les rôles sont inversés. Pour t'en souvenir : TUN comme tunnel IP, TAP au niveau Ethernet.",
   "Faux : aucune des deux ne chiffre. Elles remettent les données au programme VPN, qui s'en charge."
  ],
  "fiche": "securite--07-vpn"
 },
 {
  "id": "atk-24",
  "category": "securite",
  "theme": "VPN",
  "question": "PPTP est un ancien protocole de VPN. Pourquoi ne faut-il plus l'utiliser ?",
  "explanation": "Un attaquant enregistre le début d'une connexion PPTP. Il l'emporte chez lui et essaie toutes les possibilités, sans que personne le voie. La méthode d'authentification est si faible qu'il finit par retrouver le secret. Il peut alors lire le trafic, ou se connecter à la place de l'utilisateur. Changer de mot de passe ne suffit pas, car le défaut est dans le protocole. Il faut en changer : IPsec avec IKEv2, OpenVPN ou WireGuard sont des solutions plus sûres.",
  "source": "B. Schneier et Mudge, Cryptanalysis of Microsoft's Point-to-Point Tunneling Protocol, 1998 ; RFC 2637",
  "level": "base",
  "options": [
   "Il exige une ligne louée entre les sites",
   "Il ne fonctionne qu'avec des adresses IPv6",
   "Son authentification peut être cassée",
   "Il interdit les connexions depuis un domicile"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : il passe par Internet, comme les autres VPN. C'était même son intérêt.",
   "Faux : il a été conçu dans les années 1990, pour IPv4.",
   "Juste : sa méthode pour vérifier le mot de passe est trop faible. Un attaquant qui capture la connexion peut retrouver le secret.",
   "Faux : le télétravail était au contraire un de ses usages principaux."
  ],
  "fiche": "securite--07-vpn"
 },
 {
  "id": "atk-25",
  "category": "securite",
  "theme": "VPN",
  "question": "Un ordinateur est relié au réseau interne par un VPN. Pourquoi reste-t-il un risque pour ce réseau ?",
  "explanation": "Un tunnel sous une rivière protège des vagues, pas d'un voleur entré par l'une de ses portes. Exemple : l'ordinateur est utilisé à la maison, quelqu'un ouvre une pièce jointe piégée, et un pirate en prend le contrôle. Dès que le VPN est actif, il est dans le réseau de l'entreprise. Il faut donc garder ces machines à jour, les surveiller, et limiter ce qu'elles peuvent atteindre : les outils nécessaires, pas tout le réseau.",
  "source": "RFC 4301, section 4.4.1 ; RFC 3552, section 3",
  "level": "avance",
  "options": [
   "S'il change d'adresse IP, le tunnel devient lisible",
   "S'il est compromis, l'attaquant entre par le tunnel",
   "S'il est éteint, le réseau interne devient inaccessible",
   "S'il utilise un Wi-Fi public, ses voisins lisent le tunnel"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : le chiffrement dépend des clés. Changer d'adresse IP ne les révèle pas.",
   "Juste : le VPN protège le trajet, pas les deux bouts. Un pirate installé sur l'ordinateur utilise le tunnel comme toi.",
   "Faux : les autres machines ont leurs propres accès. L'arrêt d'un ordinateur ne les gêne pas.",
   "Faux : c'est justement le cas où le tunnel est utile. Les voisins ne voient que des octets chiffrés."
  ],
  "fiche": "securite--07-vpn"
 },
 {
  "id": "acr-01",
  "category": "acronymes",
  "theme": "Accès au médium",
  "question": "Dans un réseau local, que signifie MAC ?",
  "explanation": "Quand plusieurs machines partagent un même canal, il faut décider qui parle et quand : c'est le contrôle de l'accès au médium. Les adresses des cartes réseau sont décrites dans cette même partie des normes, d'où leur nom courant d'adresses MAC.",
  "source": "IEEE 802-2014",
  "level": "base",
  "options": [
   "Medium Access Control",
   "Main Access Carrier",
   "Message Address Code",
   "Multiple Address Channel"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : le contrôle de l'accès au médium, une sous-couche de la couche liaison.",
   "Faux : il n'y a pas de porteuse principale.",
   "Faux : en cryptographie, le même sigle signifie Message Authentication Code, un autre sens.",
   "Faux : ce sigle ne désigne pas un type de canal."
  ],
  "fiche": "acces--01-situer-la-couche-liaison",
  "fiche_terme": "MAC",
  "no_expand": [
   "MAC"
  ]
 },
 {
  "id": "acr-02",
  "category": "acronymes",
  "theme": "Accès au médium",
  "question": "Que signifient les lettres CD dans CSMA/CD ?",
  "explanation": "La station écoute aussi pendant qu'elle parle. Si elle entend autre chose que sa propre trame, il y a une collision : elle s'arrête tout de suite, puis réessaie après une attente au hasard. La méthode a été conçue pour Ethernet sur câble partagé. Avec les switches actuels, chaque machine a son propre câble et ces collisions ont disparu.",
  "source": "IEEE 802.3-2022, article 4",
  "level": "base",
  "options": [
   "Carrier Delay",
   "Collision Detection",
   "Channel Division",
   "Collision Deferral"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : il ne s'agit pas d'un délai.",
   "Juste : la station écoute pendant qu'elle émet.",
   "Faux : le partage du canal en parts fixes est une autre famille de méthodes.",
   "Faux : attendre que le canal soit libre fait déjà partie de CSMA, la première moitié du sigle."
  ],
  "fiche": "acces--06-csma",
  "fiche_terme": "CSMA/CD",
  "no_expand": [
   "CSMA/CD"
  ]
 },
 {
  "id": "acr-03",
  "category": "acronymes",
  "theme": "Accès au médium",
  "question": "Que signifient les lettres CA dans CSMA/CA ?",
  "explanation": "En Wi-Fi, une station qui émet n'entend presque que son propre signal. Elle ne peut donc pas remarquer une collision. Elle essaie de l'éviter avant : elle attend un silence, puis un temps tiré au hasard, puis elle émet. Un ACK lui confirme ensuite que la trame est arrivée. Compare avec CSMA/CD : là, on détecte la collision ; ici, on cherche à l'éviter.",
  "source": "IEEE 802.11-2020, article 10.3",
  "level": "base",
  "options": [
   "Carrier Adjustment",
   "Channel Allocation",
   "Collision Avoidance",
   "Collision Acknowledgment"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : la porteuse n'est pas modifiée.",
   "Faux : aucun canal n'est attribué à l'avance.",
   "Juste : on cherche à éviter les collisions, faute de pouvoir les détecter.",
   "Faux : l'acquittement confirme une trame reçue, pas une collision."
  ],
  "fiche": "acces--08-wifi",
  "fiche_terme": "CSMA/CA",
  "no_expand": [
   "CSMA/CA"
  ]
 },
 {
  "id": "acr-04",
  "category": "acronymes",
  "theme": "Accès au médium",
  "question": "Que signifie TDMA ?",
  "explanation": "Le temps est découpé en tranches, et chaque station a la sienne, qui revient régulièrement. Avec 4 stations, la station 1 parle dans les tranches 1, 5, 9, et ainsi de suite. Il n'y a jamais de collision, mais une tranche inutilisée est perdue. FDMA applique la même idée aux fréquences : chacun a son canal, comme les stations de radio.",
  "source": "A. Tanenbaum et D. Wetherall, Computer Networks, 5e éd., section 2.5",
  "level": "base",
  "options": [
   "Token Driven Medium Access",
   "Transmission Demand Multiple Access",
   "Time Division Multiple Access",
   "Time Delayed Media Access"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : le jeton est une autre méthode d'accès.",
   "Faux : le slot (tranche de temps) est attribué d'avance, pas à la demande.",
   "Juste : chaque station reçoit des slots (tranches de temps).",
   "Faux : il n'est pas question de retard, mais de découpage."
  ],
  "fiche": "acces--03-partager-un-medium",
  "fiche_terme": "TDMA",
  "no_expand": [
   "TDMA"
  ]
 },
 {
  "id": "acr-05",
  "category": "acronymes",
  "theme": "Wi-Fi",
  "question": "Que signifie NAV en Wi-Fi ?",
  "explanation": "Quand une station entend « je réserve le canal pour 2 ms », elle met son NAV à 2 ms et compte à rebours. Tant qu'il n'est pas à zéro, elle se tait, sans même écouter le signal. C'est l'écoute virtuelle. Elle protège aussi des stations trop lointaines pour être entendues.",
  "source": "IEEE 802.11-2020, article 10.3",
  "level": "base",
  "options": [
   "Network Allocation Vector",
   "Network Address Validation",
   "Node Access Verification",
   "Neighbor Activity View"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : le compteur qui indique jusqu'à quand le canal est réservé.",
   "Faux : ce sigle n'a pas de rapport avec les adresses.",
   "Faux : aucune vérification d'identité n'est en jeu.",
   "Faux : la station ne tient pas une liste de ses voisines."
  ],
  "fiche": "acces--08-wifi",
  "fiche_terme": "NAV",
  "no_expand": [
   "NAV"
  ]
 },
 {
  "id": "acr-06",
  "category": "acronymes",
  "theme": "Wi-Fi",
  "question": "Quel sigle désigne le silence le plus court, qui précède un ACK en Wi-Fi ?",
  "explanation": "Après une trame, le récepteur attend un SIFS et envoie son ACK. Les autres stations attendent un DIFS, plus long. Quand leur attente se termine, l'ACK occupe déjà le canal : elles doivent patienter. L'acquittement passe donc toujours en premier, sans que personne ait besoin de donner un ordre.",
  "source": "IEEE 802.11-2020, article 10.3.2.3",
  "level": "base",
  "no_expand": [
   "CW",
   "DIFS",
   "NAV",
   "SIFS"
  ],
  "options": [
   "DIFS",
   "NAV",
   "CW",
   "SIFS"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : il est plus long et précède une nouvelle trame de données.",
   "Faux : c'est un compteur de réservation, pas un silence.",
   "Faux : c'est la fenêtre dans laquelle on tire le backoff (recul), une attente aléatoire.",
   "Juste : il est réservé aux réponses prioritaires."
  ],
  "fiche": "acces--08-wifi",
  "fiche_terme": "SIFS"
 },
 {
  "id": "acr-07",
  "category": "acronymes",
  "theme": "Wi-Fi",
  "question": "Que signifie l'échange RTS/CTS ?",
  "explanation": "« Puis-je émettre ? », demande la station. « La voie est libre pour toi », répond le point d'accès. L'intérêt est dans la réponse : même une station qui n'entend pas la première entend le point d'accès. Elle apprend ainsi la durée de l'échange, et se tait pendant ce temps.",
  "source": "IEEE 802.11-2020, article 10.3",
  "level": "base",
  "options": [
   "Request To Send, puis Clear To Send",
   "Route To Station, puis Connect To Station",
   "Ready To Sync, puis Confirm To Sync",
   "Repeat The Signal, puis Cancel The Signal"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : une demande, puis un accord.",
   "Faux : aucune route n'est calculée.",
   "Faux : il ne s'agit pas de synchronisation.",
   "Faux : aucune répétition n'est demandée."
  ],
  "fiche": "acces--08-wifi",
  "fiche_terme": "RTS/CTS",
  "no_expand": [
   "CTS",
   "RTS",
   "RTS/CTS"
  ]
 },
 {
  "id": "acr-08",
  "category": "acronymes",
  "theme": "Accès au médium",
  "question": "Que signifie FDDI ?",
  "explanation": "Un seul jeton circule sur l'anneau, et seule la station qui le tient peut émettre. L'anneau est double : si une fibre est coupée, le trafic repasse par l'autre. FDDI fonctionnait à 100 Mbit/s. Il servait surtout de dorsale, c'est-à-dire de liaison centrale entre plusieurs réseaux locaux. Ethernet, plus rapide et moins cher, l'a remplacé.",
  "source": "ISO 9314-2:1989",
  "level": "base",
  "options": [
   "Frequency Division Data Interface",
   "Fully Duplexed Device Interconnection",
   "Fiber Distributed Data Interface",
   "Fast Digital Data Interchange"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : l'accès repose sur un jeton, pas sur les fréquences.",
   "Faux : ce n'est pas un bus de périphériques.",
   "Juste : un anneau double à jeton sur fibre optique.",
   "Faux : ce n'est pas un format d'échange."
  ],
  "fiche": "acces--09-anneau-a-jeton",
  "fiche_terme": "FDDI",
  "no_expand": [
   "FDDI"
  ]
 },
 {
  "id": "acr-09",
  "category": "acronymes",
  "theme": "Architecture",
  "question": "Que signifie OSI ?",
  "explanation": "« Ouvert » veut dire que des machines de marques différentes peuvent communiquer si elles suivent les mêmes règles. Ce modèle de référence compte 7 couches, de la couche physique à l'application. Internet utilise le modèle TCP/IP, en 4 couches, mais on emploie encore les numéros d'OSI : un « switch de niveau 2 » travaille à la couche liaison.",
  "source": "ISO 7498-1:1994",
  "level": "base",
  "options": [
   "Open Standard for Internet",
   "Open Systems Interconnection",
   "Online Services Infrastructure",
   "Ordered Stack of Interfaces"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : le modèle a été conçu indépendamment d'Internet.",
   "Juste : l'interconnexion des systèmes ouverts.",
   "Faux : le modèle ne décrit pas des services en ligne.",
   "Faux : l'expression décrit l'idée, mais ce n'est pas le nom."
  ],
  "fiche": "couches--01-modele-en-couches",
  "fiche_terme": "OSI",
  "no_expand": [
   "OSI"
  ]
 },
 {
  "id": "acr-10",
  "category": "acronymes",
  "theme": "Transport",
  "question": "Que signifie UDP ?",
  "explanation": "Datagramme est le mot important : un message envoyé seul, comme une carte postale, sans connexion ni suivi. UDP ajoute à IP des ports, pour désigner le programme, et un checksum (somme de contrôle), pour repérer un message abîmé. Il n'ajoute presque rien d'autre. Le DNS et les appels vocaux l'utilisent souvent.",
  "source": "RFC 768",
  "level": "base",
  "options": [
   "Unordered Data Packet",
   "Universal Delivery Protocol",
   "User Datagram Protocol",
   "Unified Data Protocol"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : l'ordre n'est pas garanti, mais ce n'est pas le sens du sigle.",
   "Faux : au contraire, la livraison n'est pas garantie.",
   "Juste : chaque message est un datagramme indépendant.",
   "Faux : il n'unifie pas d'autres protocoles."
  ],
  "fiche": "transport--01-role",
  "fiche_terme": "UDP",
  "no_expand": [
   "UDP"
  ]
 },
 {
  "id": "acr-11",
  "category": "acronymes",
  "theme": "Transport",
  "question": "Que signifie TCP ?",
  "explanation": "Contrôle est le mot important : TCP numérote les octets, vérifie leur arrivée, renvoie ce qui manque et ajuste sa vitesse. Le programme reçoit donc un flux complet et dans l'ordre, même si IP, en dessous, perd ou mélange des paquets. Le web et le courrier l'utilisent.",
  "source": "RFC 9293",
  "level": "base",
  "options": [
   "Transfer Checking Program",
   "Terminal Communication Procedure",
   "Transport Connection Protocol",
   "Transmission Control Protocol"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : c'est un protocole, pas un programme.",
   "Faux : il ne se limite pas aux terminaux.",
   "Faux : il établit une connexion, mais ce n'est pas son nom.",
   "Juste : il contrôle la transmission end-to-end (de bout en bout)."
  ],
  "fiche": "transport--01-role",
  "fiche_terme": "TCP",
  "no_expand": [
   "TCP"
  ]
 },
 {
  "id": "acr-12",
  "category": "acronymes",
  "theme": "Résolution d'adresses",
  "question": "Quel protocole trouve l'adresse MAC qui correspond à une adresse IPv4 sur un lien ?",
  "explanation": "Ta machine demande à tout le réseau local : « qui a 192.168.1.20 ? » La machine concernée répond : « moi, voici mon adresse MAC ». Ta machine peut alors adresser sa trame. Ne confonds pas avec le DNS, qui part d'un nom pour trouver une adresse IP. En IPv6, ce rôle revient à la découverte de voisins, portée par ICMP version 6.",
  "source": "RFC 826",
  "level": "base",
  "no_expand": [
   "ARP",
   "DNS",
   "ICMP",
   "RIP"
  ],
  "options": [
   "RIP",
   "ARP",
   "DNS",
   "ICMP"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : il échange des routes entre routeurs.",
   "Juste : il envoie la question en broadcast (diffusion) sur le réseau local, et la machine concernée répond.",
   "Faux : il associe des noms à des valeurs.",
   "Faux : il transporte des messages d'erreur et de diagnostic."
  ],
  "fiche": "securite--03-proteger-le-lien-local",
  "fiche_terme": "ARP"
 },
 {
  "id": "acr-13",
  "category": "acronymes",
  "theme": "NAT",
  "question": "Que signifie le P de NAPT ?",
  "explanation": "Un NAT simple change seulement les adresses. Il faudrait alors une adresse publique par machine active. En changeant aussi le port, le routeur sépare les machines par un numéro : le port 40001 pour l'une, 40002 pour l'autre. Toute une maison peut ainsi partager une seule adresse publique.",
  "source": "RFC 3022",
  "level": "base",
  "options": [
   "Port",
   "Public",
   "Private",
   "Protocol"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : les numéros de port sont traduits en plus des adresses.",
   "Faux : une adresse publique est utilisée, mais ce n'est pas le sens de la lettre.",
   "Faux : les adresses internes sont privées, mais ce n'est pas le sens de la lettre.",
   "Faux : le protocole de transport n'est pas modifié."
  ],
  "fiche": "ip--07-nat",
  "fiche_terme": "NAPT",
  "no_expand": [
   "NAPT"
  ]
 },
 {
  "id": "acr-14",
  "category": "acronymes",
  "theme": "NAT",
  "question": "Que signifie CGN ?",
  "explanation": "C'est un NAT à l'échelle d'un opérateur : plusieurs abonnés partagent la même adresse IPv4 publique, faute d'adresses en nombre suffisant. L'abonné n'a donc plus d'adresse à lui seul. Il ne peut plus être joint directement depuis Internet, par exemple pour héberger un serveur chez lui.",
  "source": "RFC 6888",
  "level": "base",
  "options": [
   "Central Global Name",
   "Carrier-Grade NAT",
   "Common Gateway Network",
   "Customer Gateway Node"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : ce sigle ne concerne pas les noms.",
   "Juste : un NAT placé chez l'opérateur, partagé entre des abonnés.",
   "Faux : ce n'est pas un réseau commun de passerelles.",
   "Faux : au contraire, l'équipement est chez l'opérateur."
  ],
  "fiche": "ip--07-nat",
  "fiche_terme": "CGN",
  "no_expand": [
   "CGN"
  ]
 },
 {
  "id": "acr-15",
  "category": "acronymes",
  "theme": "NAT",
  "question": "Un appel en ligne doit relier deux machines, chacune derrière un NAT. L'une d'elles contacte un serveur STUN. Que fait ce serveur ?",
  "explanation": "Derrière un NAT, ta machine ne connaît que son adresse privée, par exemple 192.168.1.10. Elle demande au serveur STUN : « de quelle adresse me vois-tu ? » Il répond : « 203.0.113.5, port 40001 ». Elle transmet ce renseignement à son correspondant, qui peut essayer de la joindre directement. Le serveur STUN ne participe pas à la suite de l'échange.",
  "source": "RFC 8489 ; RFC 8656 ; RFC 8445",
  "level": "base",
  "options": [
   "Il choisit le meilleur chemin parmi les candidats",
   "Il traduit les adresses à la place du routeur",
   "Il indique à une machine son adresse et son port publics",
   "Il relaie tout le trafic entre les deux machines"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : c'est le rôle d'ICE, une méthode qui essaie plusieurs chemins et garde le meilleur.",
   "Faux : c'est le NAT lui-même qui traduit.",
   "Juste : ce sont ceux que le NAT a choisis.",
   "Faux : c'est le rôle de TURN, un serveur de secours quand aucun chemin direct ne marche."
  ],
  "fiche": "ip--08-traverser-un-nat",
  "fiche_terme": "STUN"
 },
 {
  "id": "acr-16",
  "category": "acronymes",
  "theme": "Adressage",
  "question": "Que signifie CIDR ?",
  "explanation": "Avant, une adresse appartenait à une classe de taille fixe : 256 adresses, ou environ 65 000, ou 16 millions. Une entreprise de 500 machines recevait donc trop peu ou beaucoup trop. Sans classes, on choisit la taille exacte avec un nombre après la barre : un /23 donne 512 adresses. C'est de là que vient la notation 10.0.0.0/8.",
  "source": "RFC 4632",
  "level": "base",
  "options": [
   "Common Internet Domain Registry",
   "Centralized IP Distribution Rules",
   "Compressed Internet Data Record",
   "Classless Inter-Domain Routing"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : il ne s'agit pas d'un registre de noms.",
   "Faux : l'attribution des adresses n'est pas centralisée ainsi.",
   "Faux : aucune compression n'est en jeu.",
   "Juste : un routage sans les anciennes classes A, B et C."
  ],
  "fiche": "ip--04-prefixes",
  "fiche_terme": "CIDR",
  "no_expand": [
   "CIDR"
  ]
 },
 {
  "id": "acr-17",
  "category": "acronymes",
  "theme": "Routage",
  "question": "Que signifie RIP ?",
  "explanation": "Chaque routeur annonce à ses voisins les réseaux qu'il connaît et leur distance, comptée en sauts. C'est un protocole distance vector (vecteur de distances). Au-delà de 15 sauts, RIP considère que le réseau est injoignable.",
  "source": "RFC 2453",
  "level": "base",
  "options": [
   "Remote Interface Procedure",
   "Route Inspection Packet",
   "Routing Information Protocol",
   "Reliable Internet Protocol"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : ce n'est pas un appel à distance.",
   "Faux : il ne sert pas à tracer un chemin.",
   "Juste : les routeurs échangent leurs informations de routage.",
   "Faux : il ne fiabilise pas les échanges."
  ],
  "fiche": "routage--02-vecteur-de-distances",
  "fiche_terme": "RIP",
  "no_expand": [
   "RIP"
  ]
 },
 {
  "id": "acr-18",
  "category": "acronymes",
  "theme": "DNS",
  "question": "Que signifie DNS dans les normes de l'Internet ?",
  "explanation": "Le mot système est important : il s'agit d'un ensemble. Il comprend l'arbre des noms, les serveurs qui en gèrent chacun une partie, et les résolveurs qui les interrogent pour toi. On trouve aussi Domain Name Server, mais cette expression désigne un seul serveur de ce système.",
  "source": "RFC 1034",
  "level": "base",
  "options": [
   "Domain Name System",
   "Distributed Node Search",
   "Data Naming Standard",
   "Dynamic Network Service"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : l'ensemble formé par l'espace de noms, les serveurs et les résolveurs.",
   "Faux : la base est distribuée, mais elle ne recherche pas des nœuds.",
   "Faux : ce n'est pas une règle de nommage des données.",
   "Faux : ce service attribuerait plutôt des adresses."
  ],
  "fiche": "dns--01-espace-de-noms",
  "fiche_terme": "DNS",
  "no_expand": [
   "DNS"
  ]
 },
 {
  "id": "acr-19",
  "category": "acronymes",
  "theme": "DNS",
  "question": "Que signifie FQDN ?",
  "explanation": "« www » tout seul est ambigu : www de quel domaine ? « www.exemple.fr. » est complet, il donne tout le chemin jusqu'à la racine. C'est la différence entre « 3, rue des Lilas » et l'adresse entière avec la ville et le pays. Le point final, souvent omis, représente la racine.",
  "source": "RFC 9499, section 2",
  "level": "base",
  "options": [
   "Fully Qualified Domain Name",
   "Frequently Queried Domain Name",
   "First Queried Domain Node",
   "Formal Query for a Domain Name"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : un nom complet, jusqu'à la racine.",
   "Faux : la popularité du nom ne compte pas.",
   "Faux : l'ordre d'interrogation n'est pas en jeu.",
   "Faux : c'est un nom, pas une requête."
  ],
  "fiche": "dns--01-espace-de-noms",
  "fiche_terme": "FQDN",
  "no_expand": [
   "FQDN"
  ]
 },
 {
  "id": "acr-20",
  "category": "acronymes",
  "theme": "DNS",
  "question": "Que signifient les lettres cc dans ccTLD ?",
  "explanation": "Un TLD est la dernière partie d'un nom. Un code de pays compte deux lettres : .fr pour la France, .dk pour le Danemark. Les domaines génériques, comme .com et .org, forment l'autre grande famille, appelée gTLD. Certains codes de pays sont utilisés pour leur sens, comme .tv, qui appartient à Tuvalu.",
  "source": "RFC 9499, section 2",
  "level": "base",
  "options": [
   "common center",
   "country-code",
   "certified community",
   "commercial category"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : ce n'est pas un centre de gestion.",
   "Juste : un code de pays, comme .fr ou .dk.",
   "Faux : aucune certification n'est en jeu.",
   "Faux : .com est un domaine générique."
  ],
  "fiche": "dns--01-espace-de-noms",
  "fiche_terme": "ccTLD",
  "no_expand": [
   "TLD",
   "ccTLD",
   "gTLD"
  ]
 },
 {
  "id": "acr-21",
  "category": "acronymes",
  "theme": "DNS",
  "question": "Dans le DNS, que signifie SOA ?",
  "explanation": "Chaque zone en contient un seul, à son sommet. Il dit : « ici commence la zone dont ce serveur est responsable ». Il donne le numéro de version, que les serveurs secondaires comparent au leur pour savoir s'ils doivent copier la zone. Il donne aussi plusieurs durées, dont celle qui sert à garder en cache l'absence d'un nom.",
  "source": "RFC 1035, section 3.3.13",
  "level": "base",
  "options": [
   "Source Of Answer",
   "Start Of Authority",
   "Service Oriented Architecture",
   "State Of Address"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : il ne désigne pas l'origine d'une réponse.",
   "Juste : l'enregistrement qui marque le début de la zone.",
   "Faux : ce sens existe en génie logiciel, pas dans le DNS.",
   "Faux : il décrit une zone, pas une adresse."
  ],
  "fiche": "dns--02-enregistrements",
  "fiche_terme": "SOA",
  "no_expand": [
   "SOA"
  ]
 },
 {
  "id": "acr-22",
  "category": "acronymes",
  "theme": "DNS",
  "question": "Tu as une adresse IP, par exemple 192.0.2.17, et tu veux savoir quel nom lui correspond. Quel type d'enregistrement DNS faut-il demander ?",
  "explanation": "C'est le sens inverse des enregistrements A et AAAA, qui vont du nom vers l'adresse. On retourne l'adresse et on demande le PTR de 17.2.0.192.in-addr.arpa. La réponse peut être www.exemple.fr. Attention : ce nom est déclaré par celui qui gère le bloc d'adresses. Il peut donc manquer ou ne pas correspondre au site hébergé.",
  "source": "RFC 1035, section 3.2.2 ; RFC 3596",
  "level": "base",
  "no_expand": [
   "CNAME",
   "MX",
   "NS",
   "PTR"
  ],
  "options": [
   "PTR",
   "MX",
   "NS",
   "CNAME"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : il se trouve sous in-addr.arpa ou ip6.arpa.",
   "Faux : il indique les serveurs de courrier d'un domaine.",
   "Faux : il indique les serveurs de noms d'une zone.",
   "Faux : il associe un nom à un autre nom."
  ],
  "fiche": "dns--04-inverse-et-attaques",
  "fiche_terme": "PTR"
 },
 {
  "id": "acr-23",
  "category": "acronymes",
  "theme": "DNS",
  "question": "Que signifie SPF dans le domaine du courrier ?",
  "explanation": "Un domaine y publie la liste des serveurs autorisés à envoyer du courrier en son nom. Celui qui reçoit un message de contact@exemple.fr vérifie si le serveur d'envoi est dans la liste. Sinon, il se méfie. Le même sigle existe en routage, avec un tout autre sens : Shortest Path First, le plus court chemin d'abord.",
  "source": "RFC 7208",
  "level": "base",
  "options": [
   "Security Policy Framework",
   "Spam Prevention Filter",
   "Sender Policy Framework",
   "Secure Post Forwarding"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : une confusion fréquente, mais la norme parle bien d'expéditeur.",
   "Faux : il aide à lutter contre le spam, mais ne filtre pas lui-même.",
   "Juste : un cadre pour déclarer les expéditeurs autorisés.",
   "Faux : au contraire, la redirection de messages le met souvent en échec."
  ],
  "fiche": "dns--02-enregistrements",
  "fiche_terme": "SPF",
  "no_expand": [
   "SPF"
  ]
 },
 {
  "id": "acr-24",
  "category": "acronymes",
  "theme": "DNS",
  "question": "Le sigle TTL apparaît dans le DNS et dans l'en-tête des paquets IPv4. Que signifie-t-il ?",
  "explanation": "Dans les deux cas, il s'agit d'une fin prévue. Dans le DNS, un TTL de 3600 veut dire : « garde cette réponse une heure, puis redemande ». Dans IPv4, un TTL de 64 veut dire en pratique : « le 64e routeur rencontré jettera ce paquet ». Le premier se compte en secondes, le second en sauts.",
  "source": "RFC 1034, section 3.6",
  "level": "base",
  "options": [
   "Time To Load",
   "Time To Live",
   "Total Transfer Length",
   "Trusted Transport Layer"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : il ne mesure pas un temps de chargement.",
   "Juste : une durée de vie, en secondes dans le DNS.",
   "Faux : ce n'est pas une taille.",
   "Faux : aucun lien avec la sécurité."
  ],
  "fiche": "dns--03-resolution-et-cache",
  "fiche_terme": "TTL",
  "no_expand": [
   "TTL"
  ]
 },
 {
  "id": "acr-25",
  "category": "acronymes",
  "theme": "DNSSEC",
  "question": "En DNSSEC, quel sigle désigne l'enregistrement du parent qui contient l'empreinte de la clé de la zone fille ?",
  "explanation": "Le parent publie l'empreinte de la clé de sa fille et la signe : « voici la clé à croire ». Le résolveur calcule l'empreinte de la clé reçue et compare. Si elles sont égales, il fait confiance à la fille et continue. Sans DS chez le parent, la zone fille est traitée comme non signée, même si elle contient des signatures.",
  "source": "RFC 4034, section 5",
  "level": "base",
  "no_expand": [
   "DS",
   "NSEC",
   "RRSIG",
   "SOA"
  ],
  "options": [
   "DS",
   "RRSIG",
   "NSEC",
   "SOA"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : il relie deux niveaux de la chaîne de confiance.",
   "Faux : il contient une signature.",
   "Faux : il prouve l'absence d'un nom ou d'un type.",
   "Faux : il décrit la zone elle-même."
  ],
  "fiche": "dnssec--02-chaine-de-confiance",
  "fiche_terme": "DS"
 },
 {
  "id": "acr-26",
  "category": "acronymes",
  "theme": "DNSSEC",
  "question": "Que signifie KSK ?",
  "explanation": "C'est une clé qui signe des clés, et non des données. La KSK signe la liste des clés de la zone, dont la ZSK. La ZSK signe ensuite les adresses et les autres enregistrements. Le parent ne connaît que l'empreinte de la KSK. On peut donc changer la ZSK sans rien lui demander.",
  "source": "RFC 9499, section 10",
  "level": "base",
  "options": [
   "Key Signing Key",
   "Key Storage Kit",
   "Known Secure Key",
   "Kernel Session Key"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : une clé qui signe des clés.",
   "Faux : il ne s'agit pas d'un matériel de stockage.",
   "Faux : une clé connue d'avance est une ancre de confiance.",
   "Faux : aucun lien avec le système d'exploitation."
  ],
  "fiche": "dnssec--02-chaine-de-confiance",
  "fiche_terme": "KSK",
  "no_expand": [
   "KSK"
  ]
 },
 {
  "id": "acr-27",
  "category": "acronymes",
  "theme": "DNSSEC",
  "question": "Que signifie RRSIG ?",
  "explanation": "Un RRSIG accompagne chaque ensemble d'enregistrements : par exemple, toutes les adresses de www, et leur signature. Le résolveur la vérifie avec la clé publique de la zone. Elle contient aussi une date de début et une date de fin. Une zone que l'on oublie de signer de nouveau devient donc invalide, même si rien n'y a changé.",
  "source": "RFC 4034, section 3",
  "level": "base",
  "options": [
   "Resource Record SIGnature",
   "Root Registry SIGnal",
   "Remote Request SIGning",
   "Recursive Resolver SIGnature"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : la signature d'un ensemble d'enregistrements.",
   "Faux : ce n'est pas un message de la racine.",
   "Faux : les requêtes ne sont pas signées par DNSSEC.",
   "Faux : un résolveur ne signe rien, il vérifie."
  ],
  "fiche": "dnssec--02-chaine-de-confiance",
  "fiche_terme": "RRSIG",
  "no_expand": [
   "RRSIG"
  ]
 },
 {
  "id": "acr-28",
  "category": "acronymes",
  "theme": "DNSSEC",
  "question": "Une requête DNS peut demander que les signatures DNSSEC soient jointes à la réponse. Quel flag (drapeau) l'indique ?",
  "explanation": "Un ancien client ne saurait pas quoi faire de signatures, et recevrait pour rien des réponses plus grosses. Il faut donc les demander. DO dit : « envoie-moi aussi les signatures ». AD, dans la réponse, dit : « je les ai vérifiées ». CD dit : « ne bloque pas la réponse, même si la vérification échoue ». La commande « dig +dnssec » place le flag DO.",
  "source": "RFC 3225 ; RFC 4035, section 3.2",
  "level": "base",
  "no_expand": [
   "AD",
   "CD",
   "DO"
  ],
  "options": [
   "AD",
   "NAV",
   "DO",
   "CD"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : dans une réponse, il indique que le résolveur a validé les données.",
   "Faux : ce sigle appartient au Wi-Fi, pas au DNS.",
   "Juste : il signale que le client sait recevoir les données DNSSEC.",
   "Faux : il demande au résolveur de ne pas bloquer une donnée non valide."
  ],
  "fiche": "dnssec--04-exploitation-et-pannes",
  "fiche_terme": "DO"
 },
 {
  "id": "acr-29",
  "category": "acronymes",
  "theme": "DNS",
  "question": "Quelle organisation coordonne la racine du DNS et les TLD ?",
  "explanation": "Il faut un seul responsable au sommet : si deux organisations géraient chacune un .com différent, le même nom mènerait à deux sites. L'ICANN décide par exemple de créer un nouveau TLD. Elle assure aussi les fonctions de l'IANA, dont la gestion du contenu de la zone racine. Elle ne rédige pas les protocoles : c'est le travail de l'IETF.",
  "source": "ICANN, Bylaws, article 1",
  "level": "base",
  "no_expand": [
   "ICANN",
   "IEEE",
   "IETF",
   "ITU"
  ],
  "options": [
   "IEEE",
   "IETF",
   "ITU",
   "ICANN"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : elle publie notamment les normes d'Ethernet et du Wi-Fi.",
   "Faux : elle rédige les normes techniques d'Internet, sans gérer la racine.",
   "Faux : elle coordonne les télécommunications internationales, dont les fréquences.",
   "Juste : elle coordonne les noms et les numéros uniques d'Internet."
  ],
  "fiche": "dns--01-espace-de-noms",
  "fiche_terme": "ICANN"
 },
 {
  "id": "acr-30",
  "category": "acronymes",
  "theme": "DNS",
  "question": "Que signifie NXDOMAIN ?",
  "explanation": "C'est une réponse sûre : un serveur a cherché et affirme que ce nom n'existe pas, ni avec une adresse, ni avec un autre type. Une faute de frappe est la cause la plus courante. Ne le confonds pas avec SERVFAIL, qui veut dire : « je n'ai pas réussi à savoir ». Le premier parle du nom, le second parle de la recherche.",
  "source": "RFC 2308, section 2.1 ; RFC 1035, section 4.1.1",
  "level": "base",
  "options": [
   "Non-Existent Domain",
   "No Exchange for Domain",
   "Next Domain",
   "Name Expired Domain"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : le nom demandé n'existe pour aucun type.",
   "Faux : l'absence de serveur de courrier ne donne pas ce code.",
   "Faux : ce n'est pas un renvoi vers un autre domaine.",
   "Faux : un nom expiré peut conduire à ce code, mais ce n'est pas son sens."
  ],
  "fiche": "dns--07-codes-de-reponse",
  "fiche_terme": "NXDOMAIN",
  "no_expand": [
   "NXDOMAIN",
   "SERVFAIL"
  ]
 },
 {
  "id": "acr-31",
  "category": "acronymes",
  "theme": "Liaison",
  "question": "Que signifie MTU ?",
  "explanation": "Sur Ethernet ordinaire, elle vaut 1500 octets. Un paquet de 4000 octets doit donc être coupé, ou envoyé plus petit dès le départ. Sur un chemin de plusieurs liens, c'est la plus petite MTU qui décide. On lit aussi « Maximum Transfer Unit », avec le même sens.",
  "source": "RFC 791, section 3.2",
  "level": "base",
  "options": [
   "Minimum Transfer Unit",
   "Multiple Trunk Usage",
   "Main Transport Unit",
   "Maximum Transmission Unit"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : c'est un maximum, pas un minimum.",
   "Faux : la MTU ne concerne pas les liens entre switches (commutateurs).",
   "Faux : ce n'est pas une unité de la couche transport.",
   "Juste : la plus grande taille de paquet transportable dans une trame."
  ],
  "fiche": "acces--02-trames-mtu-erreurs",
  "fiche_terme": "MTU",
  "no_expand": [
   "MTU"
  ]
 },
 {
  "id": "acr-32",
  "category": "acronymes",
  "theme": "Transport",
  "question": "En TCP, que signifient RTT et RTO ?",
  "explanation": "Le RTT est une mesure : un segment part, son ACK revient 80 ms plus tard, le RTT vaut 80 ms. Le RTO est une décision : si rien n'est revenu après ce délai, on renvoie. Il doit être plus long que le RTT, sinon on renverrait des segments bien arrivés. TCP le calcule donc à partir du RTT, avec une marge.",
  "source": "RFC 6298",
  "level": "base",
  "options": [
   "Receiver Timer Test et Receiver Timer Option",
   "Round-Trip Time et Retransmission TimeOut",
   "Real Transfer Time et Real Transfer Offset",
   "Routing Table Time et Routing Table Order"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : le délai est géré par l'émetteur.",
   "Juste : la durée d'un aller-retour, et le délai avant de retransmettre.",
   "Faux : ces expressions n'existent pas en TCP.",
   "Faux : ces notions ne concernent pas le routage."
  ],
  "fiche": "transport--02-bit-alterne",
  "fiche_terme": "RTO",
  "no_expand": [
   "RTO",
   "RTT"
  ]
 },
 {
  "id": "acr-33",
  "category": "acronymes",
  "theme": "Transport",
  "question": "Que signifie MSL en TCP ?",
  "explanation": "Un segment peut traîner dans le réseau, par exemple dans une longue file d'attente. On admet qu'après cette durée il a disparu. Une machine qui ferme une connexion attend deux fois cette valeur dans l'état TIME-WAIT : une fois pour son dernier message, une fois pour une réponse éventuelle. Un vieux segment ne risque donc plus de se mêler à une nouvelle connexion.",
  "source": "RFC 9293, section 3.4.2",
  "level": "base",
  "no_expand": [
   "MSL",
   "MSS"
  ],
  "options": [
   "Minimum Sequence Limit",
   "Multiple Stream Link",
   "Maximum Segment Lifetime",
   "Maximum Segment Length"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : aucun sigle de TCP n'a ce sens.",
   "Faux : une connexion TCP ne porte qu'un flux par sens.",
   "Juste : la durée maximale de survie d'un segment dans le réseau.",
   "Faux : la taille maximale d'un segment se dit autrement, avec le sigle MSS."
  ],
  "fiche": "transport--04-etats-de-tcp",
  "fiche_terme": "MSL"
 },
 {
  "id": "acr-34",
  "category": "acronymes",
  "theme": "Routage",
  "question": "Que signifient OSPF et LSA ?",
  "explanation": "Chaque routeur décrit ses propres liens dans un LSA, envoyé à tous. Avec tous les LSA, chacun dessine la même carte, puis calcule le plus court chemin. Le nom du protocole décrit donc sa méthode. « Open » indique que la spécification est publique : tout fabricant peut l'utiliser.",
  "source": "RFC 2328",
  "level": "base",
  "options": [
   "Open Shortest Path First et Link State Advertisement",
   "Optimal Static Path Finder et Last Segment Acknowledged",
   "Open System Protocol Forwarding et Local Subnet Address",
   "Ordered Shortest Path Flow et Link Speed Average"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : un protocole de routage, et les annonces qu'il envoie par flooding (inondation).",
   "Faux : les routes d'OSPF ne sont pas statiques.",
   "Faux : OSPF ne vient pas du modèle OSI.",
   "Faux : une annonce contient des coûts, pas une vitesse moyenne."
  ],
  "fiche": "routage--05-etat-de-liens",
  "fiche_terme": "OSPF",
  "no_expand": [
   "LSA",
   "OSPF"
  ]
 },
 {
  "id": "acr-35",
  "category": "acronymes",
  "theme": "Routage",
  "question": "Que signifient BGP et AS ?",
  "explanation": "Internet est un ensemble de réseaux indépendants : opérateurs, grandes entreprises, universités. Chacun est un AS, avec un numéro unique attribué par un registre régional. BGP est la langue qu'ils parlent à leurs frontières, pour s'annoncer : « je peux joindre telles adresses, par tel chemin d'AS ».",
  "source": "RFC 4271",
  "level": "base",
  "options": [
   "Border Gateway Protocol et Autonomous System",
   "Broadcast Gateway Path et Active Session",
   "Basic Gateway Protocol et Address Space",
   "Border Group Policy et Allocated Subnet"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : le protocole de routage entre opérateurs, et le réseau de chacun.",
   "Faux : BGP n'utilise pas le broadcast (diffusion).",
   "Faux : BGP sert aux frontières entre réseaux.",
   "Faux : la politique compte dans BGP, mais ce n'est pas son nom."
  ],
  "fiche": "routage--04-vecteur-de-chemins",
  "fiche_terme": "BGP",
  "no_expand": [
   "AS",
   "BGP"
  ]
 },
 {
  "id": "acr-36",
  "category": "acronymes",
  "theme": "Routage",
  "question": "Que signifient RIB et FIB ?",
  "explanation": "La RIB est le dossier complet : toutes les routes apprises, même les moins bonnes. La FIB est la fiche de travail : seulement la meilleure route pour chaque destination, organisée pour être lue très vite à chaque paquet. La seconde est tirée de la première. Si un lien tombe, le routeur cherche une autre route dans la RIB, puis met la FIB à jour.",
  "source": "RFC 3222, section 5.3",
  "level": "base",
  "options": [
   "Routing Information Base et Forwarding Information Base",
   "Router Interface Buffer et Frame Interface Buffer",
   "Routing Instance Border et Forwarding Instance Border",
   "Remote Internet Block et Fixed Internet Block"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : les routes apprises, et celles utilisées pour le forwarding (acheminement).",
   "Faux : ce ne sont pas des mémoires de paquets.",
   "Faux : le B désigne une base d'informations.",
   "Faux : ces sigles ne désignent pas des adresses."
  ],
  "fiche": "ip--01-role",
  "fiche_terme": "RIB",
  "no_expand": [
   "FIB",
   "RIB"
  ]
 },
 {
  "id": "acr-37",
  "category": "acronymes",
  "theme": "Virtual circuit",
  "question": "Que signifient MPLS et LSR ?",
  "explanation": "Un label est un petit numéro placé devant le paquet. Au lieu d'analyser l'adresse IP, chaque LSR lit ce numéro, le remplace par un autre et envoie vers la bonne sortie. « Multiprotocole », car il ne regarde pas ce qu'il transporte : cela peut être autre chose qu'IP.",
  "source": "RFC 3031, section 2",
  "level": "base",
  "options": [
   "MultiProtocol Label Switching et Label Switching Router",
   "Managed Private Line Service et Leased Service Router",
   "Multiple Path Load Sharing et Load Sharing Router",
   "Minimum Path Link State et Link State Router"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : une commutation fondée sur des labels (étiquettes), et le routeur qui la pratique.",
   "Faux : MPLS sert à vendre ce genre de service, mais ce n'est pas son sens.",
   "Faux : répartir la charge est un usage possible, pas le nom.",
   "Faux : ce n'est pas un protocole link state (état de liens)."
  ],
  "fiche": "ip--02-circuits-virtuels",
  "fiche_terme": "MPLS",
  "no_expand": [
   "LER",
   "LSR",
   "MPLS"
  ]
 },
 {
  "id": "acr-38",
  "category": "acronymes",
  "theme": "Configuration",
  "question": "Que signifie DHCP ?",
  "explanation": "Sans lui, il faudrait écrire à la main l'adresse, le routeur de sortie et les résolveurs DNS sur chaque machine. DHCP les fournit en une seconde quand tu te connectes à un Wi-Fi. « Dynamique », car l'adresse est prêtée pour une durée limitée, appelée bail. Quand tu pars, elle peut servir à quelqu'un d'autre.",
  "source": "RFC 2131",
  "level": "base",
  "options": [
   "Direct Hardware Communication Protocol",
   "Domain Host Control Protocol",
   "Distributed Host Connection Protocol",
   "Dynamic Host Configuration Protocol"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : il ne s'occupe pas du matériel.",
   "Faux : il ne gère pas les noms de domaine.",
   "Faux : il configure les machines, il ne les connecte pas entre elles.",
   "Juste : il donne à une machine son adresse et ses réglages."
  ],
  "fiche": "securite--01-configuration-du-reseau",
  "fiche_terme": "DHCP",
  "no_expand": [
   "DHCP"
  ]
 },
 {
  "id": "acr-39",
  "category": "acronymes",
  "theme": "Sécurité",
  "question": "Que signifie DMZ ?",
  "explanation": "L'image vient de la zone neutre qui sépare deux territoires. En réseau, on y place les serveurs que le public doit joindre, comme un site web. Internet peut y entrer, mais une seconde barrière protège le réseau interne. Si le serveur web est piraté, le pirate n'est donc pas encore dans l'entreprise.",
  "source": "NIST SP 800-41 rev. 1",
  "level": "base",
  "no_expand": [
   "DMZ",
   "SP"
  ],
  "options": [
   "DeMilitarized Zone",
   "Data Monitoring Zone",
   "Direct Management Zone",
   "Domain Master Zone"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : une zone intermédiaire entre Internet et le réseau interne.",
   "Faux : la surveillance y est utile, mais ce n'est pas son nom.",
   "Faux : elle ne sert pas à l'administration.",
   "Faux : ce sigle n'a pas de lien avec le DNS."
  ],
  "fiche": "securite--06-pare-feu-et-dmz",
  "fiche_terme": "DMZ"
 },
 {
  "id": "acr-40",
  "category": "acronymes",
  "theme": "Sécurité",
  "question": "Que signifient VPN et VLAN ?",
  "explanation": "Virtuel veut dire que la séparation est faite par logiciel, pas par des câbles. Un VPN relie des machines éloignées comme si elles étaient dans le même réseau. Un VLAN fait l'inverse : il sépare des machines branchées sur le même switch, comme si elles étaient dans des réseaux différents.",
  "source": "RFC 2764 ; IEEE 802.1Q-2022",
  "level": "base",
  "options": [
   "Variable Private Node et Variable Local Area Node",
   "Virtual Private Network et Virtual Local Area Network",
   "Virtual Path Number et Virtual Link Address Name",
   "Verified Public Network et Verified Link Access Number"
  ],
  "answers": [
   1
  ],
  "options_explanations": [
   "Faux : le V signifie virtuel dans les deux cas.",
   "Juste : un tunnel à travers un réseau public, et un réseau local découpé par logiciel.",
   "Faux : ces sigles ne désignent pas des identifiants.",
   "Faux : le P signifie privé, et non public."
  ],
  "fiche": "securite--07-vpn",
  "fiche_terme": "VPN",
  "no_expand": [
   "VLAN",
   "VPN"
  ]
 },
 {
  "id": "acr-41",
  "category": "acronymes",
  "theme": "Sécurité",
  "question": "Que signifient IPsec et IKE ?",
  "explanation": "IPsec chiffre et protège chaque paquet, mais il lui faut des clés connues des deux côtés. IKE s'en occupe : il vérifie l'identité des deux machines, fabrique les clés, puis les renouvelle. L'un prépare les clés, l'autre s'en sert. Les deux fonctionnent ensemble dans beaucoup de VPN.",
  "source": "RFC 4301 ; RFC 7296",
  "level": "base",
  "options": [
   "Internet Protocol Security et Internet Key Exchange",
   "Integrated Protocol Service et Initial Key Exchange",
   "Internal Packet Security et Internal Key Encryption",
   "Internet Private Section et Internet Knowledge Engine"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : la protection des paquets IP, et l'échange de clés qui la prépare.",
   "Faux : l'échange de clés se répète, il n'est pas seulement initial.",
   "Faux : le I désigne Internet dans les deux cas.",
   "Faux : ces expressions n'existent pas."
  ],
  "fiche": "securite--07-vpn",
  "fiche_terme": "IPsec",
  "no_expand": [
   "IKE",
   "IPsec"
  ]
 },
 {
  "id": "acr-42",
  "category": "acronymes",
  "theme": "Normalisation",
  "question": "Que signifient IETF et IESG ?",
  "explanation": "Des volontaires rédigent un texte dans un groupe de travail de l'IETF. Ils en discutent jusqu'à un accord large. L'IESG relit ensuite le texte et décide s'il peut devenir un standard. Les documents publiés s'appellent des RFC. Par exemple, TCP est décrit dans la RFC 9293.",
  "source": "RFC 2026 ; RFC 3710",
  "level": "base",
  "options": [
   "Internet Exchange Traffic Forum et Internet Exchange Service Group",
   "Internet Education Task Force et Internet Education Support Group",
   "Internet Engineering Task Force et Internet Engineering Steering Group",
   "International Electronic Task Force et International Electronic Standards Group"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : les points d'échange sont un autre sujet.",
   "Faux : leur mission est technique.",
   "Juste : ceux qui écrivent les standards, et le groupe qui les approuve.",
   "Faux : le I désigne Internet, pas international."
  ],
  "fiche": "couches--04-sablier-et-bout-en-bout",
  "fiche_terme": "IETF",
  "no_expand": [
   "IESG",
   "IETF"
  ]
 }
];
