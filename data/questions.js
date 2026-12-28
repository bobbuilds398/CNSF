// Fichier généré par tools/build.py. Ne pas éditer.
window.QUIZ_QUESTIONS = [
 {
  "id": "cou-01",
  "category": "couches",
  "theme": "Principe des couches",
  "question": "Dans une pile de communication, qu'appelle-t-on un protocole ?",
  "explanation": "Un protocole relie deux entités de même niveau. Une couche utilise ensuite le service de la couche du dessous pour transporter ses messages.",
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
   "Juste : c'est l'interaction horizontale, par exemple TCP avec TCP.",
   "Faux : il s'agit de la pile elle-même, qui met en œuvre plusieurs protocoles.",
   "Faux : cette interaction verticale est l'interface de service, pas le protocole.",
   "Faux : ce n'est qu'un aspect de la couche la plus basse."
  ],
  "fiche": "couches--01-modele-en-couches"
 },
 {
  "id": "cou-02",
  "category": "couches",
  "theme": "Principe des couches",
  "question": "Un ordinateur portable passe d'un câble Ethernet au Wi-Fi. Pourquoi le navigateur n'a-t-il pas besoin d'être modifié ?",
  "explanation": "Chaque couche ne connaît que le service de la couche du dessous. On peut donc remplacer une technologie de liaison sans toucher à l'application.",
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
   "Faux : une application ignore la technologie de liaison.",
   "Faux : leurs règles pour partager le canal sont différentes. De toute façon, le navigateur ne les voit pas.",
   "Faux : elle ne manipule pas de trames et ignore le type de lien.",
   "Juste : l'indépendance des couches repose sur la stabilité du service."
  ],
  "fiche": "couches--01-modele-en-couches"
 },
 {
  "id": "cou-03",
  "category": "couches",
  "theme": "Modèle TCP/IP",
  "question": "Quel service la couche réseau d'Internet rend-elle à la couche transport ?",
  "explanation": "IP est un service best effort : des paquets peuvent se perdre, se dupliquer ou se doubler. Les extrémités corrigent si l'application en a besoin.",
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
   "Faux : c'est ce que TCP construit au-dessus.",
   "Faux : IP traite chaque paquet séparément, sans réservation.",
   "Faux : c'est le rôle de la couche liaison.",
   "Juste : c'est le service best effort (au mieux)."
  ],
  "fiche": "couches--01-modele-en-couches"
 },
 {
  "id": "cou-04",
  "category": "couches",
  "theme": "Modèle TCP/IP",
  "question": "Quelles fonctions TCP assure-t-il, contrairement à UDP ?",
  "explanation": "TCP fournit un flux fiable et ordonné. UDP se limite au multiplexage par ports et à un checksum (somme de contrôle).",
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
   "Juste : chaque octet est numéroté.",
   "Faux : UDP utilise aussi des ports.",
   "Faux : c'est la couche réseau qui s'en charge.",
   "Juste : l'absence d'acquittement déclenche une nouvelle émission."
  ],
  "fiche": "transport--01-role"
 },
 {
  "id": "cou-05",
  "category": "couches",
  "theme": "Modèle TCP/IP",
  "question": "Quelles couches un routeur doit-il mettre en œuvre pour relayer un paquet IP ordinaire ?",
  "explanation": "Le relais se fait au niveau réseau. Un NAT fait exception : il lit et modifie aussi l'en-tête de transport.",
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
   "Faux : il a besoin de la couche liaison pour recevoir et émettre, et peut ignorer le transport.",
   "Faux : c'est le cas d'un switch (commutateur), qui ne lit pas les adresses IP.",
   "Faux : seules les extrémités ont besoin de toute la pile pour cet échange.",
   "Juste : il reçoit une trame, lit la destination IP, puis émet une nouvelle trame."
  ],
  "fiche": "couches--01-modele-en-couches"
 },
 {
  "id": "cou-06",
  "category": "couches",
  "theme": "Encapsulation",
  "question": "Un paquet IP traverse deux routeurs, sans NAT. Que deviennent les adresses de ses en-têtes ?",
  "explanation": "L'en-tête de liaison est retiré puis recréé à chaque saut. L'en-tête IP traverse le réseau, avec seulement quelques champs modifiés comme la durée de vie.",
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
   "Faux : c'est l'inverse.",
   "Faux : les adresses IP désignent les extrémités et ne bougent pas.",
   "Juste : chaque lien a sa propre trame, alors que le paquet garde ses extrémités.",
   "Faux : une adresse MAC n'a de sens que sur un lien."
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
  "explanation": "Chaque en-tête contient un identifiant qui désigne le protocole ou le programme à qui remettre la suite. C'est le démultiplexage.",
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
   "Juste : il vaut 6 pour TCP et 17 pour UDP.",
   "Faux : le port sert ensuite, à l'intérieur de TCP ou d'UDP.",
   "Faux : il indique le protocole réseau, par exemple IPv4 ou IPv6.",
   "Faux : aucun essai n'est nécessaire, l'en-tête est explicite."
  ],
  "fiche": "couches--02-encapsulation"
 },
 {
  "id": "cou-09",
  "category": "couches",
  "theme": "Démultiplexage",
  "question": "Deux navigateurs tournent sur la même machine. Qu'est-ce qui permet de remettre chaque réponse au bon programme ?",
  "explanation": "L'adresse IP désigne la machine, le port désigne le programme. TCP utilise en fait le quadruplet complet : adresses et ports des deux côtés.",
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
   "Faux : il vaut TCP dans les deux cas.",
   "Juste : chaque connexion utilise un port local différent.",
   "Faux : elle est la même pour les deux programmes.",
   "Faux : elle désigne la carte réseau, commune aux deux."
  ],
  "fiche": "couches--03-de-l-interface-a-l-application"
 },
 {
  "id": "cou-10",
  "category": "couches",
  "theme": "Résolution d'adresses",
  "question": "Une machine veut envoyer un paquet IPv4 à une voisine du même réseau local. Elle connaît son adresse IP. Que doit-elle encore découvrir ?",
  "explanation": "En passant d'une couche à l'autre, il faut résoudre l'adresse. ARP fait correspondre une adresse IPv4 et une adresse MAC sur un même lien.",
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
   "Faux : le port dépend de l'application visée, pas de la livraison sur le lien.",
   "Juste : la trame Ethernet a besoin d'une destination de niveau liaison.",
   "Faux : aucun routeur n'intervient entre deux voisines. RIP est un protocole que les routeurs utilisent entre eux.",
   "Faux : le nom ne sert à rien une fois l'adresse IP connue."
  ],
  "fiche": "couches--02-encapsulation"
 },
 {
  "id": "cou-11",
  "category": "couches",
  "theme": "Résolution d'adresses",
  "question": "Une machine envoie un paquet à une destination située hors de son réseau local. Quelle adresse MAC de destination met-elle dans la trame ?",
  "explanation": "La question est toujours celle du next hop. Si la destination n'est pas voisine, le next hop est le routeur, alors que l'adresse IP reste celle de la destination finale.",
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
   "Juste : c'est le next hop (prochain saut).",
   "Faux : toutes les machines recevraient le paquet sans devoir le relayer.",
   "Faux : elle n'est pas joignable directement et son adresse MAC reste inconnue.",
   "Faux : il ne sert qu'à résoudre les noms."
  ],
  "fiche": "couches--02-encapsulation"
 },
 {
  "id": "cou-12",
  "category": "couches",
  "theme": "Architecture d'Internet",
  "question": "Selon le principe end-to-end (de bout en bout), où placer le contrôle final de la bonne réception des données ?",
  "explanation": "Des contrôles à chaque saut améliorent les performances, mais ne remplacent pas la vérification aux extrémités.",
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
   "Faux : il ne sait pas ce qui se passe plus loin.",
   "Juste : elles seules savent si l'application a tout reçu.",
   "Faux : un routeur peut tomber après avoir confirmé un paquet.",
   "Faux : ils ne voient qu'une partie du trajet."
  ],
  "fiche": "couches--04-sablier-et-bout-en-bout"
 },
 {
  "id": "cou-13",
  "category": "couches",
  "theme": "Architecture d'Internet",
  "question": "Quel est le principal bénéfice d'une attribution hiérarchique des adresses IP ?",
  "explanation": "C'est l'agrégation : plus on est loin, plus l'annonce est générale. Une seule route suffit alors pour des centaines de machines.",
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
   "Faux : elles restent nécessaires pour livrer les trames.",
   "Juste : ils n'ont pas à connaître chaque machine, et leurs tables restent petites.",
   "Faux : au contraire, l'adresse dépend du point d'attache.",
   "Faux : l'adressage n'a aucun effet sur la confidentialité."
  ],
  "fiche": "ip--06-attribution-des-adresses"
 },
 {
  "id": "cou-14",
  "category": "couches",
  "theme": "Modèle OSI",
  "question": "Quelles couches du modèle OSI n'ont pas de couche propre dans le modèle TCP/IP ?",
  "explanation": "OSI compte 7 couches, TCP/IP en compte 4. L'application de TCP/IP couvre l'application, la présentation et la session. Sa couche liaison couvre la liaison et la couche physique.",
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
   "Faux : elle existe dans les deux modèles, avec IP.",
   "Juste : ses fonctions sont laissées à l'application.",
   "Faux : elle existe dans les deux modèles, avec TCP et UDP.",
   "Juste : ses fonctions sont laissées à l'application."
  ],
  "fiche": "couches--01-modele-en-couches"
 },
 {
  "id": "cou-15",
  "category": "couches",
  "theme": "Architecture d'Internet",
  "question": "On compare souvent l'architecture d'Internet à un sablier (hourglass). Que désigne sa partie la plus étroite ?",
  "explanation": "Beaucoup de technologies de liaison en bas, beaucoup d'applications en haut, et un seul protocole au milieu. On peut donc innover en haut et en bas sans toucher au centre.",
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
   "Juste : c'est le point de convergence de la pile.",
   "Faux : la couche application est au contraire très large.",
   "Faux : la couche liaison compte de nombreuses technologies différentes.",
   "Faux : le transport offre plusieurs choix, comme TCP et UDP."
  ],
  "fiche": "couches--04-sablier-et-bout-en-bout"
 },
 {
  "id": "cou-16",
  "category": "couches",
  "theme": "Architecture d'Internet",
  "question": "Dans Internet, le transport est assuré par les machines d'extrémité, pas par les routeurs. Quels arguments justifient ce choix ?",
  "explanation": "Seules les extrémités savent ce dont l'application a besoin. Les routeurs restent simples et rapides.",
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
   "Faux : elles ne connaissent en général que leur premier routeur. Chaque routeur, lui, choisit seulement le next hop (prochain saut).",
   "Juste : une retransmission arrive souvent trop tard pour la voix.",
   "Juste : les routeurs n'ont pas à le connaître.",
   "Faux : ils le peuvent, c'est le principe du service best effort (au mieux)."
  ],
  "fiche": "couches--04-sablier-et-bout-en-bout"
 },
 {
  "id": "cou-17",
  "category": "couches",
  "theme": "Démultiplexage",
  "question": "Une trame Ethernet contient une page web. Quels champs guident le contenu, de la carte réseau jusqu'au navigateur ?",
  "explanation": "EtherType 0x0800 désigne IPv4. Protocole 6 désigne TCP. Le port désigne le programme.",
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
   "Faux : le champ Protocole est dans l'en-tête IP, lu avant celui de TCP.",
   "Faux : ces champs disent à qui est le message ou quel est son rang, pas à quel composant le remettre.",
   "Juste : chaque en-tête désigne la couche du dessus.",
   "Faux : l'ordre est inversé, on commence par l'en-tête le plus externe."
  ],
  "fiche": "couches--03-de-l-interface-a-l-application"
 },
 {
  "id": "cou-18",
  "category": "couches",
  "theme": "Principe des couches",
  "question": "Quels équipements traitent les messages jusqu'à la couche application pour faire leur travail ?",
  "explanation": "Un équipement n'a besoin que des couches utiles à sa fonction. Moins il en traite, plus il est simple et rapide.",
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
   "Juste : il lit la requête web et en émet une autre.",
   "Juste : il comprend le protocole d'échange de courrier.",
   "Faux : il s'arrête à l'en-tête IP.",
   "Faux : il se contente de l'adresse MAC, en couche liaison."
  ],
  "fiche": "couches--03-de-l-interface-a-l-application"
 },
 {
  "id": "cou-19",
  "category": "couches",
  "theme": "Principe des couches",
  "question": "TCP calcule son checksum (somme de contrôle) en y incluant les adresses IP. Pourquoi est-ce une entorse au modèle en couches ?",
  "explanation": "Ce calcul utilise un pseudo-en-tête. C'est une des raisons pour lesquelles un NAT doit aussi corriger l'en-tête TCP ou UDP.",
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
   "Faux : les routeurs ne vérifient pas celui de TCP.",
   "Faux : TCP lit ces adresses, il ne les modifie pas.",
   "Juste : changer d'adresses oblige alors à recalculer un champ de TCP.",
   "Faux : la route dépend de l'adresse de destination."
  ],
  "fiche": "couches--03-de-l-interface-a-l-application"
 },
 {
  "id": "cou-20",
  "category": "couches",
  "theme": "Vocabulaire",
  "question": "Quelle association entre une couche et le nom de son unité de données est exacte ?",
  "explanation": "Trame en liaison, datagramme pour IP et UDP, segment pour TCP, car TCP transporte un flux d'octets.",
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
   "Faux : UDP envoie des datagrammes.",
   "Faux : TCP découpe un flux en segments.",
   "Faux : IP transporte des datagrammes, ou paquets.",
   "Juste : c'est le terme utilisé pour Ethernet ou le Wi-Fi."
  ],
  "fiche": "couches--03-de-l-interface-a-l-application"
 },
 {
  "id": "cou-21",
  "category": "couches",
  "theme": "HTTP",
  "question": "Une requête HTTP version 1.1 arrive sans en-tête Host. Que doit répondre le serveur ?",
  "explanation": "Une même adresse IP peut héberger plusieurs sites. Host dit lequel est demandé.",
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
   "Faux : le serveur ne cherche même pas la page.",
   "Juste : l'en-tête Host est obligatoire en version 1.1.",
   "Faux : la faute vient du client, donc le code commence par 4.",
   "Faux : aucune redirection n'est prévue dans ce cas."
  ],
  "fiche": "couches--05-http"
 },
 {
  "id": "cou-22",
  "category": "couches",
  "theme": "HTTP",
  "question": "Un navigateur demande une page web, et le serveur répond avec le code HTTP 302. Que fait en général le navigateur ?",
  "explanation": "2xx signale un succès, 3xx une redirection, 4xx une erreur du client, 5xx une erreur du serveur.",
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
   "Faux : redemander la même adresse donnerait la même réponse.",
   "Faux : c'est ce que provoque 304, pas 302.",
   "Juste : 302 est une redirection temporaire.",
   "Faux : les erreurs commencent par 4 ou 5."
  ],
  "fiche": "couches--05-http"
 },
 {
  "id": "cou-23",
  "category": "couches",
  "theme": "Normalisation",
  "question": "À l'IETF, comment l'approbation d'un standard est-elle décidée ?",
  "explanation": "L'IETF travaille par rough consensus (consensus approximatif) : les objections sérieuses doivent avoir été examinées. Avant la décision de l'IESG, un Last Call (dernier appel) permet à toute la communauté de réagir. Une position « Discuss » bloque le document tant que le point soulevé n'est pas résolu.",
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
   "Faux : on participe à titre individuel, sans adhésion.",
   "Faux : l'ICANN coordonne les noms et les numéros, pas les protocoles.",
   "Juste : chaque membre de l'IESG exprime ensuite une position, par exemple Yes, No Objection ou Discuss.",
   "Faux : l'IETF ne vote pas et ne dépend pas des États."
  ],
  "fiche": "couches--04-sablier-et-bout-en-bout"
 },
 {
  "id": "cou-24",
  "category": "couches",
  "theme": "Communication",
  "question": "Une personne parle à une autre par l'intermédiaire d'un interprète en langue des signes. Dans une lecture en couches, que change l'interprète ?",
  "explanation": "C'est l'intérêt des couches : on remplace l'une d'elles sans toucher aux autres, si le service rendu reste le même.",
  "source": "RFC 1122, section 1.1.3",
  "level": "base",
  "options": [
   "Le nombre de couches nécessaires chez chaque personne",
   "Le rôle des couches, qui s'échangent entre les personnes",
   "Le moyen de transmission, sans changer les idées",
   "Les idées échangées, sans changer le moyen de transmission"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : chacune garde la même pile, avec un autre support.",
   "Faux : chaque couche garde sa responsabilité.",
   "Juste : les sons deviennent des gestes, la couche du dessus reste la même.",
   "Faux : un bon interprète conserve le sens."
  ],
  "fiche": "couches--01-modele-en-couches"
 },
 {
  "id": "cou-25",
  "category": "couches",
  "theme": "Encapsulation",
  "question": "À l'envoi, comment une couche traite-t-elle ce qu'elle reçoit de la couche du dessus ?",
  "explanation": "À la réception, chaque couche retire et lit l'en-tête ajouté par la couche de même niveau.",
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
   "Faux : elle ajoute son en-tête sans enlever les autres.",
   "Juste : elle n'a pas à lire ce contenu.",
   "Faux : le chiffrement n'est pas une étape imposée à chaque couche.",
   "Faux : ce serait une entorse au modèle en couches."
  ],
  "fiche": "couches--02-encapsulation"
 },
 {
  "id": "cou-26",
  "category": "couches",
  "theme": "Démultiplexage",
  "question": "Une machine reçoit des paquets destinés à plusieurs protocoles et programmes. Qu'appelle-t-on le démultiplexage ?",
  "explanation": "À l'envoi, plusieurs programmes partagent une même couche : c'est le multiplexage. Un identifiant dans l'en-tête permet l'opération inverse.",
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
   "Faux : c'est la segmentation ou la fragmentation.",
   "Faux : c'est l'accès au médium.",
   "Faux : c'est la remise en ordre.",
   "Juste : par exemple TCP ou UDP au-dessus d'IP."
  ],
  "fiche": "couches--02-encapsulation"
 },
 {
  "id": "cou-27",
  "category": "couches",
  "theme": "HTTP",
  "question": "Dans une réponse HTTP version 1.1, qu'est-ce qui sépare les en-têtes du corps du message ?",
  "explanation": "La version 1.1 se lit comme du texte. Les versions 2 et 3 transportent les mêmes informations sous forme binaire.",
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
   "Faux : elle peut marquer la fin du corps, pas son début.",
   "Faux : il se trouve sur la toute première ligne.",
   "Juste : les en-têtes sont des lignes de texte, et la ligne vide marque leur fin.",
   "Faux : il donne la taille du corps, pas l'endroit où il commence."
  ],
  "fiche": "couches--05-http"
 },
 {
  "id": "cou-28",
  "category": "couches",
  "theme": "Citer ses sources",
  "question": "Dans un travail, on réutilise une fonction trouvée sur un site, après l'avoir un peu modifiée. Que faut-il faire ?",
  "explanation": "Le plagiat consiste à présenter comme sien le travail d'un autre. En cas de doute, mieux vaut citer.",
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
   "Faux : une modification n'efface pas l'origine.",
   "Faux : elle est permise si la source est citée et la licence respectée.",
   "Juste : réutiliser est admis, cacher l'origine ne l'est pas.",
   "Faux : accessible à tous ne veut pas dire sans auteur."
  ],
  "fiche": "couches--07-citer-ses-sources"
 },
 {
  "id": "cou-29",
  "category": "couches",
  "theme": "Observer le trafic",
  "question": "Dans Wireshark, quel filtre d'affichage montre seulement les échanges DNS ?",
  "explanation": "Le filtre d'affichage masque des paquets déjà capturés. Le filtre de capture, écrit autrement (« port 53 »), décide de ce qui est enregistré.",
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
   "Juste : un filtre d'affichage s'écrit avec le nom du protocole.",
   "Faux : ce n'est pas une syntaxe valide pour un filtre d'affichage.",
   "Faux : Wireshark n'utilise pas de commande de ce type.",
   "Faux : une adresse seule n'est pas un filtre, il faut écrire ip.addr == 192.168.1.53."
  ],
  "fiche": "couches--06-observer-le-trafic"
 },
 {
  "id": "cou-30",
  "category": "couches",
  "theme": "Observer le trafic",
  "question": "Un ordinateur branché sur un switch (commutateur) lance Wireshark. Pourquoi ne voit-il pas les échanges de ses voisins entre eux ?",
  "explanation": "Pour observer ce trafic légitimement, l'administrateur configure sur le switch une prise qui reçoit une copie des trames. C'est le port mirroring (recopie de port).",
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
   "Juste : l'ordinateur ne reçoit que ses propres trames et celles adressées à tous ou à un groupe. Seule exception, passagère : si le switch ne sait pas encore où est le destinataire, il envoie la trame partout.",
   "Faux : Ethernet ne chiffre rien par défaut.",
   "Faux : il affiche tout ce que la carte reçoit.",
   "Faux : ces trames n'arrivent même pas jusqu'à elle."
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
  "question": "Dans le fichier de la zone exemple.fr., on écrit « www.exemple.fr » sans point final. Quel nom obtient-on ?",
  "explanation": "Un nom sans point final est relatif à l'origine de la zone. On écrit donc « www », ou le nom complet avec son point.",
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
   "Juste : un nom sans point final est complété par l'origine.",
   "Faux : il fallait écrire le point final pour obtenir ce nom.",
   "Faux : la syntaxe est valide, d'où un piège difficile à repérer.",
   "Faux : l'origine s'ajoute au nom, elle ne le raccourcit pas."
  ],
  "fiche": "dns--01-espace-de-noms"
 },
 {
  "id": "dns-03",
  "category": "dns",
  "theme": "Délégation",
  "question": "Dans le DNS, la zone .fr confie la gestion de exemple.fr à d'autres serveurs de noms : c'est une délégation. Dans quel cas la zone .fr doit-elle aussi donner l'adresse IP de ces serveurs, dans un glue record (enregistrement de rattachement) ?",
  "explanation": "Pour joindre ns1.exemple.fr, il faut demander son adresse à la zone exemple.fr, donc à ns1.exemple.fr. Le glue record, placé dans la zone .fr, donne cette adresse et rompt le cercle.",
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
   "Faux : s'il porte un nom hors de la zone, on peut le résoudre normalement.",
   "Juste : sans son adresse, la résolution tournerait en rond.",
   "Faux : leur nombre ne crée pas de dépendance circulaire.",
   "Faux : c'est le DS qui est alors nécessaire."
  ],
  "fiche": "dns--01-espace-de-noms"
 },
 {
  "id": "dns-04",
  "category": "dns",
  "theme": "Enregistrements",
  "question": "Dans le DNS, un CNAME fait d'un nom l'alias d'un autre nom. Pourquoi ne peut-on pas en placer un sur exemple.fr lui-même, le sommet de la zone ?",
  "explanation": "Certains hébergeurs proposent un pseudo-type d'alias qui publie en réalité des enregistrements A et AAAA calculés.",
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
   "Faux : il peut désigner un nom de n'importe quelle zone.",
   "Faux : il a un TTL, comme les autres enregistrements.",
   "Faux : aucun enregistrement A n'est obligatoire au sommet.",
   "Juste : un alias ne doit porter aucune autre donnée."
  ],
  "fiche": "dns--02-enregistrements"
 },
 {
  "id": "dns-05",
  "category": "dns",
  "theme": "Enregistrements",
  "question": "Un domaine publie deux enregistrements MX, qui désignent ses serveurs de courrier : « 10 mx1 » et « 20 mx2 ». Que fait un serveur qui veut lui envoyer un message ?",
  "explanation": "À préférence égale, l'expéditeur choisit au hasard, ce qui répartit la charge.",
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
   "Faux : la préférence n'est pas une note, la plus basse l'emporte.",
   "Faux : les valeurs ne sont pas des poids.",
   "Faux : une seule remise réussie suffit.",
   "Juste : la valeur la plus basse est prioritaire."
  ],
  "fiche": "dns--02-enregistrements"
 },
 {
  "id": "dns-06",
  "category": "dns",
  "theme": "Enregistrements",
  "question": "Une zone DNS est copiée d'un serveur primaire vers des serveurs secondaires. L'administrateur la modifie sur le primaire, mais oublie de changer le Serial du SOA. Que se passe-t-il ?",
  "explanation": "Les réponses deviennent alors différentes selon le serveur interrogé, une panne déroutante à diagnostiquer.",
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
   "Faux : il sert la nouvelle version normalement.",
   "Faux : le parent ne surveille pas ce numéro.",
   "Faux : ils n'utilisent pas ce numéro pour gérer leur cache.",
   "Juste : ils comparent les numéros et ne voient aucun changement."
  ],
  "fiche": "dns--02-enregistrements"
 },
 {
  "id": "dns-07",
  "category": "dns",
  "theme": "Enregistrements",
  "question": "Un domaine publie en DNS un enregistrement SPF, la liste des serveurs autorisés à envoyer son courrier. Que signifie « ~all » à la fin ?",
  "explanation": "Le destinataire accepte souvent le message, mais le considère avec méfiance.",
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
   "Juste : c'est l'échec modéré.",
   "Faux : c'est le sens de « ?all ».",
   "Faux : c'est le sens de « -all ».",
   "Faux : c'est le sens de « +all »."
  ],
  "fiche": "dns--02-enregistrements"
 },
 {
  "id": "dns-08",
  "category": "dns",
  "theme": "Résolution",
  "question": "Un résolveur interroge un serveur racine pour www.exemple.fr. Que reçoit-il ?",
  "explanation": "Le résolveur suit ensuite les renvois : .fr, puis exemple.fr, qui donne la réponse finale.",
  "source": "RFC 1034, section 4.3.1 ; RFC 9499, section 6",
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
   "Juste : c'est une réponse itérative, aussi appelée renvoi.",
   "Faux : la racine ne connaît que les TLD.",
   "Faux : elle répond normalement, par un renvoi.",
   "Faux : les serveurs racine ne font pas de récursion."
  ],
  "fiche": "dns--03-resolution-et-cache"
 },
 {
  "id": "dns-09",
  "category": "dns",
  "theme": "Résolution",
  "question": "Pour trouver l'adresse d'un site, un ordinateur, son résolveur et des serveurs de noms s'échangent des requêtes DNS. Qui fait habituellement une requête récursive, et à qui ?",
  "explanation": "La machine délègue tout le travail. Le résolveur, lui, avance de renvoi en renvoi.",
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
   "Faux : cette requête reçoit une réponse itérative.",
   "Juste : elle attend une réponse complète.",
   "Faux : un serveur racine n'interroge personne.",
   "Faux : ils échangent par transferts de zone."
  ],
  "fiche": "dns--03-resolution-et-cache"
 },
 {
  "id": "dns-10",
  "category": "dns",
  "theme": "Cache",
  "question": "L'adresse IP d'un site doit changer dans trois jours. Les résolveurs gardent l'ancienne en cache 24 heures (son TTL). Comment réduire la durée pendant laquelle certains visiteurs iront encore à l'ancienne adresse ?",
  "explanation": "Un cache applique le TTL reçu avec la donnée. La baisse n'agit donc qu'après l'expiration des anciennes copies.",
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
   "Juste : les copies à long TTL auront disparu au moment de la bascule.",
   "Faux : la racine n'a aucun contrôle sur les caches des résolveurs.",
   "Faux : les caches gardent l'ancienne valeur avec l'ancien TTL.",
   "Faux : l'ancienne adresse resterait encore plus longtemps en cache."
  ],
  "fiche": "dns--03-resolution-et-cache"
 },
 {
  "id": "dns-11",
  "category": "dns",
  "theme": "Cache",
  "question": "Le nom exemple.fr a une adresse IPv4, mais pas d'adresse IPv6. Que répond le serveur à une requête AAAA ?",
  "explanation": "La réponse contient aussi le SOA de la zone, ce qui permet de garder l'absence en cache.",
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
   "Faux : ce code signale un échec du serveur.",
   "Faux : ce code signifie que le nom n'existe pour aucun type.",
   "Faux : le serveur ne remplace pas un type par un autre.",
   "Juste : le nom existe, mais pas avec ce type. On appelle ce cas NODATA, mais ce n'est pas un code : le serveur répond NOERROR, sans aucune ligne de réponse."
  ],
  "fiche": "dns--07-codes-de-reponse"
 },
 {
  "id": "dns-12",
  "category": "dns",
  "theme": "DNS inverse",
  "question": "Le DNS inverse sert à trouver un nom à partir d'une adresse IP. Quel nom interroge-t-on pour trouver le PTR de 192.0.2.17 ?",
  "explanation": "Un nom de domaine s'écrit du particulier au général, une adresse IP dans l'autre sens. L'inversion permet de déléguer par préfixe.",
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
   "Faux : il manque le domaine in-addr, et l'ordre est faux.",
   "Juste : les octets sont inversés.",
   "Faux : les octets doivent aller du plus précis au plus général.",
   "Faux : ce domaine est réservé à IPv6."
  ],
  "fiche": "dns--04-inverse-et-attaques"
 },
 {
  "id": "dns-13",
  "category": "dns",
  "theme": "DNS inverse",
  "question": "Tu loues un serveur chez un hébergeur et tu possèdes le domaine exemple.fr. Un enregistrement PTR associe un nom à l'adresse IP du serveur. Qui peut le créer ?",
  "explanation": "Beaucoup d'hébergeurs proposent ce réglage dans leur interface. Il est important pour un serveur de courrier.",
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
   "Faux : il gère les noms, pas les adresses.",
   "Faux : la zone inverse ne dépend pas de .fr.",
   "Faux : un PTR placé là ne serait jamais consulté pour cette adresse.",
   "Juste : la zone inverse suit la délégation des adresses."
  ],
  "fiche": "dns--04-inverse-et-attaques"
 },
 {
  "id": "dns-14",
  "category": "dns",
  "theme": "Attaques",
  "question": "Un attaquant tente de faire garder une fausse adresse à un résolveur DNS, en lui envoyant de fausses réponses. Quelles mesures rendent ce cache poisoning (empoisonnement de cache) plus difficile ?",
  "explanation": "L'identifiant ne compte que 16 bits. Le port ajoute une grande partie de l'aléa. DNSSEC apporte une protection de fond.",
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
   "Faux : une fausse réponse resterait plus longtemps, et c'est contraire à la norme.",
   "Faux : un attaquant pourrait déclencher des requêtes à volonté.",
   "Juste : un serveur ne peut pas parler au nom d'une autre zone.",
   "Juste : l'attaquant doit le deviner en plus de l'identifiant."
  ],
  "fiche": "dns--04-inverse-et-attaques"
 },
 {
  "id": "dns-15",
  "category": "dns",
  "theme": "Origine",
  "question": "Avant le DNS, un fichier central, hosts.txt, associait les noms et les adresses de toutes les machines. Quels défauts ont conduit à le remplacer ?",
  "explanation": "Le DNS répartit les données : chaque organisation gère sa partie, et tout le monde peut la lire.",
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
   "Juste : les noms changeaient plus vite que la distribution du fichier.",
   "Juste : chaque machine téléchargeait le fichier entier.",
   "Faux : le fichier acceptait plusieurs noms pour une machine.",
   "Faux : une copie locale marchait au contraire hors connexion."
  ],
  "fiche": "dns--05-place-dans-la-pile"
 },
 {
  "id": "dns-16",
  "category": "dns",
  "theme": "Place dans la pile",
  "question": "À quelle couche appartient le DNS, et pourquoi ?",
  "explanation": "Un protocole se place selon les services qu'il utilise, pas selon l'usage qu'on fait de ses réponses.",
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
   "Faux : une requête DNS traverse elle-même toute la pile.",
   "Faux : un numéro de port sert justement à désigner une application.",
   "Faux : donner des adresses ne suffit pas, il n'achemine aucun paquet.",
   "Juste : il utilise les services de la couche transport."
  ],
  "fiche": "dns--05-place-dans-la-pile"
 },
 {
  "id": "dns-17",
  "category": "dns",
  "theme": "Place dans la pile",
  "question": "Dans quels cas une requête DNS passe-t-elle par TCP ?",
  "explanation": "UDP évite l'ouverture d'une connexion avant chaque résolution. TCP reste obligatoire pour les serveurs.",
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
   "Faux : UDP reste possible tant que la réponse n'est pas tronquée.",
   "Faux : une réponse négative n'impose pas TCP, sauf si elle est tronquée.",
   "Juste : ce transfert peut être volumineux et doit être complet.",
   "Juste : le bit TC invite à recommencer avec TCP."
  ],
  "fiche": "dns--05-place-dans-la-pile"
 },
 {
  "id": "dns-18",
  "category": "dns",
  "theme": "Résolution",
  "question": "L'outil dig interroge un serveur DNS. Sa réponse affiche « flags: qr rd », mais pas « ra ». Que peut-on en conclure sur ce serveur ?",
  "explanation": "C'est la réponse typique d'un serveur racine ou de premier niveau.",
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
   "Faux : aucun de ces bits ne compte les envois.",
   "Faux : c'est l'inverse, rd signale la demande du client.",
   "Faux : l'autorité est indiquée par aa, absent ici.",
   "Juste : rd est recopié de la requête, ra serait posé par le serveur."
  ],
  "fiche": "dns--06-outil-dig"
 },
 {
  "id": "dns-19",
  "category": "dns",
  "theme": "Attaques",
  "question": "Un attaquant est sur le même Wi-Fi ouvert que sa victime. Pourquoi peut-il facilement falsifier une réponse DNS ?",
  "explanation": "Le client garde la première réponse qui correspond à sa question. La vraie, arrivée trop tard, est ignorée.",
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
   "Faux : être sur le même Wi-Fi n'y donne aucun accès.",
   "Juste : il connaît l'identifiant et le port, et il est plus proche.",
   "Faux : il ne modifie pas cette réponse, il en envoie une autre avant elle.",
   "Faux : une réponse DNS classique n'est ni signée ni chiffrée."
  ],
  "fiche": "dns--04-inverse-et-attaques"
 },
 {
  "id": "dns-20",
  "category": "dns",
  "theme": "Outil dig",
  "question": "L'outil dig interroge un serveur DNS et affiche les flags (drapeaux) de la réponse. Que signale le flag « aa » ?",
  "explanation": "Pour voir ce flag, on interroge directement un serveur de la zone, avec « dig @serveur nom ».",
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
   "Faux : le nombre de réponses figure sur la ligne ANSWER.",
   "Faux : ce serait le flag ra.",
   "Faux : ce serait le flag ad.",
   "Juste : la réponse vient de sa zone, pas d'un cache."
  ],
  "fiche": "dns--06-outil-dig"
 },
 {
  "id": "dns-21",
  "category": "dns",
  "theme": "Outil dig",
  "question": "Un nom de domaine ne répond plus. Quelle commande permet de suivre les délégations DNS une à une, depuis la racine ?",
  "explanation": "Cette commande montre à quel niveau une délégation est cassée.",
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
   "Juste : dig interroge lui-même chaque niveau.",
   "Faux : cette option réduit l'affichage à la réponse.",
   "Faux : elle pose la question à un seul résolveur, ici celui de Google, à l'adresse 8.8.8.8.",
   "Faux : cette option attend une adresse, pour une recherche inverse."
  ],
  "fiche": "dns--06-outil-dig"
 },
 {
  "id": "dns-22",
  "category": "dns",
  "theme": "Rôle",
  "question": "Quelle description du DNS est la plus juste ?",
  "explanation": "Chaque enregistrement a un nom, un type, une valeur et un TTL.",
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
   "Faux : cela décrit un registre d'adresses.",
   "Faux : les données sont réparties entre de nombreux serveurs.",
   "Juste : les adresses IP ne sont qu'un type parmi d'autres.",
   "Faux : le DNS ne connaît pas les chemins."
  ],
  "fiche": "dns--01-espace-de-noms"
 },
 {
  "id": "dns-23",
  "category": "dns",
  "theme": "Codes de réponse",
  "question": "Un résolveur DNS répond SERVFAIL quand on lui demande l'adresse de www.exemple.fr. Que sait-on alors de ce nom ?",
  "explanation": "Causes courantes : serveurs de la zone en panne, délégation fausse, validation DNSSEC en échec.",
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
   "Juste : le nom existe peut-être, mais la recherche a échoué en route.",
   "Faux : ce serait NOERROR, avec une réponse vide.",
   "Faux : un refus voulu correspond plutôt au code REFUSED.",
   "Faux : ce serait le code NXDOMAIN."
  ],
  "fiche": "dns--07-codes-de-reponse"
 },
 {
  "id": "dns-24",
  "category": "dns",
  "theme": "Codes de réponse",
  "question": "Depuis chez toi, tu demandes l'adresse d'un site au résolveur DNS d'un opérateur dont tu n'es pas client. Il répond REFUSED. Quelle est l'explication la plus probable ?",
  "explanation": "REFUSED est un choix du serveur, pas une panne. Un open resolver (résolveur ouvert) pourrait servir à des attaques.",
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
   "Juste : il applique une règle, sans même chercher le nom.",
   "Faux : le résolveur aurait cherché, puis répondu SERVFAIL.",
   "Faux : le code serait NXDOMAIN.",
   "Faux : un message incompréhensible donne plutôt FORMERR."
  ],
  "fiche": "dns--07-codes-de-reponse"
 },
 {
  "id": "dns-25",
  "category": "dns",
  "theme": "Codes de réponse",
  "question": "Un site web ne s'affiche pas. L'outil dig interroge le DNS et montre « status: NOERROR » et une adresse IP. Que peut-on en conclure ?",
  "explanation": "NOERROR porte sur la question DNS seule. L'adresse peut aussi être ancienne, si elle vient d'un cache.",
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
   "Faux : ce serait indiqué par le flag ad, pas par le code.",
   "Faux : le DNS ne teste jamais le serveur web.",
   "Faux : le DNS ne corrige pas les noms, il répondrait NXDOMAIN.",
   "Juste : le DNS a fait son travail, la suite dépend du réseau et du serveur web."
  ],
  "fiche": "dns--07-codes-de-reponse"
 },
 {
  "id": "dns-26",
  "category": "dns",
  "theme": "Codes de réponse",
  "question": "Un vieux serveur DNS reçoit un message dont il ne comprend pas la structure. Quel code de réponse est prévu pour ce cas ?",
  "explanation": "FORMERR révèle souvent un logiciel ancien, ou un équipement mal réglé sur le trajet.",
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
   "Faux : le serveur a compris la question, mais ses règles lui interdisent de la traiter.",
   "Faux : la question est comprise, mais un problème empêche de la traiter.",
   "Juste : le serveur n'arrive pas à interpréter le message.",
   "Faux : le serveur a compris l'opération demandée, mais ne sait pas la faire."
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
  "explanation": "On vérifie d'abord l'adresse du serveur, la connexion et le pare-feu.",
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
   "Juste : rien n'est revenu, donc il n'y a rien à lire.",
   "Faux : ce code arrive dans une réponse, il faut donc un serveur joignable.",
   "Faux : un serveur qui refuse avec ce code envoie une réponse.",
   "Faux : ce code suppose une réponse claire : « ce nom n'existe pas »."
  ],
  "fiche": "dns--07-codes-de-reponse"
 },
 {
  "id": "dns-28",
  "category": "dns",
  "theme": "Codes de réponse",
  "question": "La zone .fr renvoie vers d'anciens serveurs, qui ne gèrent plus exemple.fr. Interrogés par un résolveur, ils répondent tous REFUSED. Quel code le résolveur donne-t-il normalement à son client ?",
  "explanation": "Pour voir le REFUSED d'origine, on interroge les serveurs de la zone avec « dig @serveur nom ».",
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
   "Faux : ne pas gérer une zone ne prouve pas que le nom n'existe pas.",
   "Faux : ce refus visait le résolveur, pas le client.",
   "Faux : ce renvoi n'était qu'une étape de la recherche.",
   "Juste : il signale son propre échec, sans se prononcer sur le nom."
  ],
  "fiche": "dns--07-codes-de-reponse"
 },
 {
  "id": "dns-29",
  "category": "dns",
  "theme": "Codes de réponse",
  "question": "À 10 h 00, un résolveur reçoit NXDOMAIN pour blog.exemple.fr. Le SOA joint à la réponse a un TTL de 3600 secondes et un champ Minimum de 900. Le nom est créé à 10 h 05. Jusqu'à quand ce résolveur peut-il encore répondre NXDOMAIN ?",
  "explanation": "Une réponse négative se garde en cache comme une autre. Mieux vaut créer un nom avant de le donner aux visiteurs.",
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
   "Faux : la création du nom ne prévient pas les caches.",
   "Faux : 3600 secondes est la plus grande des deux valeurs, on retient la plus petite.",
   "Faux : la durée est comptée depuis la réponse, pas depuis la création du nom.",
   "Juste : la plus petite des deux valeurs, 900 secondes, est comptée depuis 10 h 00."
  ],
  "fiche": "dns--07-codes-de-reponse"
 },
 {
  "id": "dns-30",
  "category": "dns",
  "theme": "Codes de réponse",
  "question": "Un résolveur DNS répond SERVFAIL et ajoute une information EDE qui porte le numéro 7, « signature expirée ». À quoi sert cette information ?",
  "explanation": "Une telle information peut accompagner n'importe quel code, même NOERROR.",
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
   "Faux : elle n'est pas signée, elle aide seulement au diagnostic.",
   "Juste : le client garde le même code, mais l'administrateur sait où chercher.",
   "Faux : l'information s'ajoute, le code reste dans l'en-tête.",
   "Faux : elle décrit la cause, sans donner d'ordre au client."
  ],
  "fiche": "dns--07-codes-de-reponse"
 },
 {
  "id": "sec-01",
  "category": "dnssec",
  "theme": "Objectifs",
  "question": "Un domaine active DNSSEC sur sa zone. Qu'est-ce que cela apporte à ceux qui l'interrogent avec un résolveur validant ?",
  "explanation": "DNSSEC signe, il ne chiffre pas. DNS sur TLS et DNS sur HTTPS protègent la confidentialité, avec un autre objectif.",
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
   "Faux : les échanges restent en clair.",
   "Juste : c'est l'intégrité.",
   "Faux : les réponses signées, plus grosses, peuvent même aggraver l'amplification.",
   "Juste : c'est l'authentification de l'origine."
  ],
  "fiche": "dnssec--02-chaine-de-confiance"
 },
 {
  "id": "sec-02",
  "category": "dnssec",
  "theme": "Clés",
  "question": "Une zone DNSSEC utilise deux clés, la KSK et la ZSK, avec des rôles séparés. Que signe la KSK ?",
  "explanation": "La KSK signe les clés, la ZSK signe les données. Seule la KSK est connue du parent, par son empreinte.",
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
   "Juste : elle valide ainsi la ZSK qui s'y trouve.",
   "Faux : c'est le rôle de la ZSK.",
   "Faux : il est signé par le parent, avec sa propre clé.",
   "Faux : la signature porte sur l'ensemble DNSKEY entier."
  ],
  "fiche": "dnssec--02-chaine-de-confiance"
 },
 {
  "id": "sec-03",
  "category": "dnssec",
  "theme": "Clés",
  "question": "En DNSSEC, une zone peut utiliser une seule clé, ou bien deux clés aux rôles séparés, la KSK et la ZSK. Quel est l'intérêt d'en avoir deux ?",
  "explanation": "Cette séparation est une pratique, pas une obligation. Certaines zones utilisent une clé unique pour les deux rôles.",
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
   "Faux : le parent ne signe que le DS.",
   "Juste : seul un changement de KSK impose de modifier le DS.",
   "Faux : les rôles des clés ne dépendent pas du type d'enregistrement.",
   "Faux : les clés publiques sont toutes publiées dans la zone."
  ],
  "fiche": "dnssec--02-chaine-de-confiance"
 },
 {
  "id": "sec-04",
  "category": "dnssec",
  "theme": "DS",
  "question": "En DNSSEC, un enregistrement DS sert à faire confiance à la zone exemple.fr. Où se trouve-t-il, et qui le signe ?",
  "explanation": "Le DS est l'exception notable : il porte le nom de la fille, mais il appartient au parent.",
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
   "Faux : une zone signe ses propres données.",
   "Faux : la zone se garantirait elle-même, sans lien avec le parent.",
   "Juste : le parent garantit ainsi la clé de sa fille.",
   "Faux : la racine ne contient que les DS des TLD."
  ],
  "fiche": "dnssec--02-chaine-de-confiance"
 },
 {
  "id": "sec-05",
  "category": "dnssec",
  "theme": "DS",
  "question": "En DNSSEC, un enregistrement DS relie une zone à sa zone parente. Quelle donnée contient-il ?",
  "explanation": "Le DS contient aussi le key tag (étiquette de la clé), son algorithme et le type d'empreinte.",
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
   "Faux : elle se trouve dans le DNSKEY du parent.",
   "Faux : les signatures se trouvent dans les RRSIG.",
   "Juste : elle porte sur le nom et sur le contenu du DNSKEY.",
   "Faux : une clé privée n'est jamais publiée."
  ],
  "fiche": "dnssec--02-chaine-de-confiance"
 },
 {
  "id": "sec-06",
  "category": "dnssec",
  "theme": "Chaîne de confiance",
  "question": "Un résolveur valide avec DNSSEC l'adresse de www.exemple.fr. De quelle donnée doit-il disposer à l'avance ?",
  "explanation": "Une seule clé suffit : chaque niveau valide le suivant, par le DS puis le DNSKEY.",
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
   "Faux : il ne joue aucun rôle dans DNSSEC.",
   "Faux : il les obtient en suivant la chaîne.",
   "Juste : c'est l'ancre de confiance.",
   "Faux : il l'obtient dans la zone et la valide avec la KSK."
  ],
  "fiche": "dnssec--02-chaine-de-confiance"
 },
 {
  "id": "sec-07",
  "category": "dnssec",
  "theme": "Chaîne de confiance",
  "question": "Dans une zone .fr signée, quels enregistrements concernant la délégation de exemple.fr ne sont pas signés ?",
  "explanation": "Un attaquant peut donc modifier un renvoi. Mais il ne peut pas produire de données valides pour une zone fille signée.",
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
   "Juste : ce sont des adresses fournies pour aider, sans autorité.",
   "Faux : les NSEC et NSEC3 sont toujours signés.",
   "Juste : seule la zone fille fait autorité sur eux.",
   "Faux : il est signé, c'est le lien de confiance."
  ],
  "fiche": "dnssec--02-chaine-de-confiance"
 },
 {
  "id": "sec-08",
  "category": "dnssec",
  "theme": "Preuve d'absence",
  "question": "En DNSSEC, NSEC et NSEC3 servent à prouver qu'un nom n'existe pas. Quel inconvénient de NSEC a conduit à créer NSEC3 ?",
  "explanation": "NSEC3 remplace les noms par des empreintes. Une attaque par dictionnaire reste possible hors ligne.",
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
   "Juste : chaque NSEC révèle le nom suivant.",
   "Faux : les NSEC sont signés à l'avance.",
   "Faux : elles sont gardées selon le SOA.",
   "Faux : elles le sont, avec NSEC comme avec NSEC3."
  ],
  "fiche": "dnssec--03-prouver-l-absence"
 },
 {
  "id": "sec-09",
  "category": "dnssec",
  "theme": "Preuve d'absence",
  "question": "En DNSSEC, NSEC3 prouve qu'un nom n'existe pas à l'aide d'empreintes des noms. Quels réglages la RFC 9276 recommande-t-elle ?",
  "explanation": "La même RFC conseille NSEC si l'on n'a pas besoin des propriétés de NSEC3.",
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
   "Faux : des résolveurs refusent un tel nombre d'itérations.",
   "Faux : c'est une ancienne habitude, désormais déconseillée.",
   "Juste : ils coûtent du calcul sans réelle protection.",
   "Faux : le sel est publié dans la zone, il ne peut pas être secret."
  ],
  "fiche": "dnssec--03-prouver-l-absence"
 },
 {
  "id": "sec-10",
  "category": "dnssec",
  "theme": "Validation",
  "question": "La zone .fr est signée et prouve que exemple.fr n'a pas de DS. Comment un résolveur validant traite-t-il exemple.fr ?",
  "explanation": "La preuve signée de l'absence de DS est essentielle. Sans elle, un attaquant pourrait effacer le DS et contourner la validation.",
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
   "Faux : la délégation existe bien.",
   "Faux : rien n'a été authentifié pour cette zone.",
   "Juste : c'est l'état insecure (non sécurisé) : rien n'est authentifié, rien n'est bloqué.",
   "Faux : cet état, dit bogus (invalide), suppose une chaîne qui aurait dû fonctionner."
  ],
  "fiche": "dnssec--03-prouver-l-absence"
 },
 {
  "id": "sec-11",
  "category": "dnssec",
  "theme": "Pannes",
  "question": "Un résolveur qui valide DNSSEC renvoie SERVFAIL pour un nom. La même requête avec « dig +cd », qui désactive la validation, donne une adresse. Quelle est la cause la plus probable ?",
  "explanation": "Il faut alors vérifier l'expiration des RRSIG et la correspondance entre le DS et les DNSKEY.",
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
   "Juste : le flag (drapeau) CD demande de ne pas bloquer la réponse sur la validation.",
   "Faux : la seconde requête échouerait aussi, sauf copie en cache.",
   "Faux : on obtiendrait NXDOMAIN dans les deux cas.",
   "Faux : un TTL court ne provoque pas d'échec."
  ],
  "fiche": "dnssec--04-exploitation-et-pannes"
 },
 {
  "id": "sec-12",
  "category": "dnssec",
  "theme": "Pannes",
  "question": "Une zone signée avec DNSSEC fonctionnait bien. Personne n'y touche pendant deux mois, et elle devient injoignable pour les résolveurs validants. Que s'est-il passé ?",
  "explanation": "Il faut re-signer la zone avant l'échéance, de façon automatique, et surveiller les dates.",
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
   "Faux : un DS a un TTL, mais pas de date de fin.",
   "Faux : le SOA appartient à la zone, pas au parent.",
   "Faux : un DNSKEY ne contient pas de date de validité.",
   "Juste : chaque RRSIG a une date de fin."
  ],
  "fiche": "dnssec--04-exploitation-et-pannes"
 },
 {
  "id": "sec-13",
  "category": "dnssec",
  "theme": "Changement de clé",
  "question": "Une zone DNSSEC remplace sa KSK et fait mettre à jour le DS chez le parent. Pourquoi garder encore l'ancienne clé un certain temps ?",
  "explanation": "L'ancienne clé ne peut partir qu'après l'expiration du TTL de l'ancien DS.",
  "source": "RFC 6781, section 4.1.2",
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
   "Juste : il leur faut une clé qui lui corresponde.",
   "Faux : le parent n'utilise que ses propres clés.",
   "Faux : DNSSEC ne chiffre pas les clés.",
   "Faux : ce délai concerne les ancres suivies avec la RFC 5011."
  ],
  "fiche": "dnssec--04-exploitation-et-pannes"
 },
 {
  "id": "sec-14",
  "category": "dnssec",
  "theme": "Clé de la racine",
  "question": "Les résolveurs validants font confiance à une clé KSK de la racine du DNS. Quel événement a eu lieu dans la zone racine le 11 octobre 2026 ?",
  "explanation": "C'est le deuxième changement de KSK de la racine, après celui du 11 octobre 2018.",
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
   "Faux : elle l'est depuis 2010.",
   "Faux : la révocation est prévue en 2027.",
   "Faux : elle y figure depuis le 11 janvier 2025.",
   "Juste : son key tag (étiquette) est 38696, celui de l'ancienne 20326."
  ],
  "fiche": "dnssec--04-exploitation-et-pannes"
 },
 {
  "id": "sec-15",
  "category": "dnssec",
  "theme": "Objectifs",
  "question": "Une réponse DNS a été validée avec DNSSEC. Quel risque reste possible ?",
  "explanation": "DNSSEC garantit l'origine et l'intégrité des données, rien de plus. Un escroc peut très bien signer sa propre zone.",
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
   "Faux : la signature ne correspondrait plus.",
   "Faux : elle ne pourrait alors pas être validée.",
   "Juste : DNSSEC garantit l'adresse publiée, pas l'honnêteté du site.",
   "Faux : il ne pourrait pas produire une signature valide."
  ],
  "fiche": "dnssec--02-chaine-de-confiance"
 },
 {
  "id": "sec-16",
  "category": "dnssec",
  "theme": "Validation",
  "question": "Un ordinateur ne valide pas lui-même les signatures DNSSEC. Il fait confiance au résolveur, qui les valide pour lui. Quelle partie du trajet reste sans protection ?",
  "explanation": "L'ordinateur doit pouvoir faire confiance à cette dernière partie du trajet, ou valider lui-même.",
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
   "Faux : une zone altérée serait détectée à la validation.",
   "Juste : l'ordinateur croit la réponse reçue, sans pouvoir la vérifier.",
   "Faux : c'est justement ce que la validation protège.",
   "Faux : le résolveur vérifie les données signées par la racine."
  ],
  "fiche": "dnssec--05-zone-signee-et-resolveur"
 },
 {
  "id": "sec-17",
  "category": "dnssec",
  "theme": "Signature",
  "question": "On reçoit un message accompagné d'une signature numérique. Comment vérifie-t-on cette signature ?",
  "explanation": "On signe une empreinte des données avec la clé privée. Tout le monde peut vérifier avec la clé publique.",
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
   "Faux : avec une clé partagée, chacun des deux aurait pu produire le message. On ne saurait donc pas prouver lequel l'a fait. Une signature utilise une clé que le signataire est seul à posséder.",
   "Juste : la vérification échoue si l'un ou l'autre ne correspond pas.",
   "Faux : la clé privée sert à signer et ne quitte pas son propriétaire.",
   "Faux : le destinataire n'intervient pas dans la signature."
  ],
  "fiche": "dnssec--01-cryptographie"
 },
 {
  "id": "sec-18",
  "category": "dnssec",
  "theme": "Cryptographie",
  "question": "Quelles propriétés attend-on d'une fonction de hachage cryptographique ?",
  "explanation": "On signe l'empreinte, plus courte que le message. C'est sûr, car on ne sait pas fabriquer deux messages de même empreinte.",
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
   "Faux : un seul bit changé donne une empreinte très différente.",
   "Faux : l'empreinte a une taille fixe. Elle fait par exemple 256 bits avec SHA-256, une fonction de hachage très utilisée.",
   "Juste : la fonction est à sens unique.",
   "Juste : sans cela, aucune vérification ne serait possible."
  ],
  "fiche": "dnssec--01-cryptographie"
 },
 {
  "id": "sec-19",
  "category": "dnssec",
  "theme": "Cryptographie",
  "question": "Un site web présente un certificat délivré par une autorité de certification. Que prouve ce certificat ?",
  "explanation": "La confiance dépend du tiers : si une autorité de certification est compromise, elle peut certifier de fausses associations.",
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
   "Faux : un certificat de site web porte en général sur un nom.",
   "Faux : il n'atteste rien sur le contenu.",
   "Faux : il contient la clé publique, jamais la clé privée, et ne dit rien du transport de celle-ci.",
   "Juste : le tiers signe cette association avec sa propre clé privée."
  ],
  "fiche": "dnssec--01-cryptographie"
 },
 {
  "id": "sec-20",
  "category": "dnssec",
  "theme": "Cryptographie",
  "question": "En DNSSEC, on choisit la taille de la clé qui signe une zone. Pourquoi ne pas prendre la plus grande possible ?",
  "explanation": "On cherche un compromis entre la solidité, la taille des réponses et la fréquence des changements de clé.",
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
   "Faux : elles le peuvent, avec des réponses plus lourdes.",
   "Faux : une clé plus grande résiste au contraire plus longtemps.",
   "Faux : c'est l'inverse, à algorithme égal.",
   "Juste : chaque réponse signée en paie le prix."
  ],
  "fiche": "dnssec--01-cryptographie"
 },
 {
  "id": "sec-21",
  "category": "dnssec",
  "theme": "Zone signée",
  "question": "Une zone DNS est signée avec DNSSEC par une commande lancée à la main. On y modifie un enregistrement. Que faut-il faire avant de la publier ?",
  "explanation": "Les serveurs récents peuvent signer automatiquement. La clé privée reste idéalement hors des serveurs exposés à Internet.",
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
   "Faux : on n'a pas accès à ces caches, le TTL s'en charge.",
   "Faux : le parent ne signe que le DS, pas le contenu de la zone.",
   "Juste : sinon les secondaires ne copient rien et l'ancienne signature ne correspond plus.",
   "Faux : les clés ne changent pas quand les données changent."
  ],
  "fiche": "dnssec--05-zone-signee-et-resolveur"
 },
 {
  "id": "sec-22",
  "category": "dnssec",
  "theme": "Zone signée",
  "question": "Une zone est signée avec DNSSEC, mais son DS n'a pas été transmis au parent. Que voit un résolveur validant ?",
  "explanation": "Le NS délègue, le DS garantit la délégation. Il faut les deux.",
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
   "Juste : la chaîne de confiance s'arrête au parent.",
   "Faux : ce serait le cas avec un DS qui ne correspond à aucune clé.",
   "Faux : la délégation repose sur les NS, qui existent toujours.",
   "Faux : rien ne prouve que ses clés sont les bonnes."
  ],
  "fiche": "dnssec--05-zone-signee-et-resolveur"
 },
 {
  "id": "sec-23",
  "category": "dnssec",
  "theme": "Validation",
  "question": "On demande une adresse à un résolveur DNS de confiance avec « dig +dnssec ». Quel indice montre qu'il a validé la réponse ?",
  "explanation": "Ce flag n'a de valeur que si l'on fait confiance au résolveur et au chemin qui mène à lui.",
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
   "Faux : la signature est fournie, mais rien ne dit qu'elle a été vérifiée.",
   "Juste : il signifie que le résolveur a vérifié les signatures.",
   "Faux : un nom non signé donne aussi NOERROR.",
   "Faux : il indique que le serveur fait autorité."
  ],
  "fiche": "dnssec--05-zone-signee-et-resolveur"
 },
 {
  "id": "tra-01",
  "category": "transport",
  "theme": "Rôle du transport",
  "question": "Quel est le rôle de la couche transport ?",
  "explanation": "Ne pas confondre la couche transport avec TCP, qui n'est qu'un de ses protocoles.",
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
   "Faux : c'est le rôle de la couche liaison.",
   "Juste : elle relie deux programmes, situés sur deux machines, sans que les routeurs s'en occupent.",
   "Faux : c'est ce que fait TCP, mais pas UDP.",
   "Faux : c'est le rôle de la couche réseau."
  ],
  "fiche": "transport--01-role"
 },
 {
  "id": "tra-02",
  "category": "transport",
  "theme": "Rôle du transport",
  "question": "Pourquoi un appel vocal utilise-t-il souvent UDP plutôt que TCP ?",
  "explanation": "L'application ajoute alors ce qu'il lui faut, par exemple une date et un numéro sur chaque paquet.",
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
   "Faux : TCP transporte n'importe quels octets.",
   "Faux : UDP ne remet rien dans l'ordre.",
   "Juste : mieux vaut perdre une syllabe que figer la conversation.",
   "Faux : aucun de ces protocoles ne réserve de débit."
  ],
  "fiche": "transport--01-role"
 },
 {
  "id": "tra-03",
  "category": "transport",
  "theme": "Ports et sockets",
  "question": "Qu'est-ce qui identifie une connexion TCP de façon unique ?",
  "explanation": "Un socket est une extrémité de l'échange. Le port n'est qu'une partie de son identité.",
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
   "Faux : tous les clients de ce serveur seraient confondus.",
   "Faux : les adresses MAC changent à chaque saut.",
   "Faux : deux connexions peuvent par hasard utiliser le même.",
   "Juste : ces quatre valeurs distinguent deux connexions vers le même serveur."
  ],
  "fiche": "transport--01-role"
 },
 {
  "id": "tra-04",
  "category": "transport",
  "theme": "Phases d'une connexion",
  "question": "Pourquoi TCP commence-t-il par une phase d'établissement, contrairement à UDP ?",
  "explanation": "Une connexion a trois phases : établissement, transfert, fermeture. UDP n'a que le transfert.",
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
   "Faux : c'est le travail de TLS, au-dessus de TCP.",
   "Juste : cet état est ensuite libéré à la fermeture.",
   "Faux : TCP découvre le débit pendant le transfert.",
   "Faux : les routeurs ignorent la connexion."
  ],
  "fiche": "transport--01-role"
 },
 {
  "id": "tra-05",
  "category": "transport",
  "theme": "Phases d'une connexion",
  "question": "Un protocole de transport ouvre une connexion, échange des données, puis la ferme. À chaque phase, il attend des réponses de l'autre machine. Que faut-il toujours prévoir ?",
  "explanation": "Sans délai, la mémoire réservée pour une machine disparue ne serait jamais libérée. TCP ne remarque rien si la connexion est silencieuse : c'est alors au programme de fixer ce délai.",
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
   "Faux : les autres connexions sont indépendantes.",
   "Juste : l'autre machine peut disparaître à tout moment.",
   "Faux : les routeurs ne suivent pas les connexions.",
   "Faux : le choix du chemin revient à la couche réseau."
  ],
  "fiche": "transport--01-role"
 },
 {
  "id": "tra-06",
  "category": "transport",
  "theme": "Alternating bit",
  "question": "Dans le protocole alternating bit (bit alterné), l'émetteur envoie un message, attend son ACK, puis passe au suivant. Chaque message porte le numéro 0 ou 1. À quoi sert ce numéro ?",
  "explanation": "Un seul message est en attente à la fois. Deux valeurs suffisent donc, si le lien ne change pas l'ordre des messages.",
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
   "Faux : c'est le rôle du checksum (somme de contrôle).",
   "Juste : une retransmission garde le même numéro.",
   "Faux : le type du message est indiqué autrement.",
   "Faux : ce compteur reste chez l'émetteur."
  ],
  "fiche": "transport--02-bit-alterne"
 },
 {
  "id": "tra-07",
  "category": "transport",
  "theme": "Alternating bit",
  "question": "Dans le protocole alternating bit (bit alterné), un récepteur a déjà livré le message 0 et attend le 1. Il reçoit de nouveau le message 0. Que fait-il ?",
  "explanation": "Il faut éviter le doublon pour l'application, tout en débloquant l'émetteur.",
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
   "Faux : ce contenu a déjà été livré.",
   "Juste : l'ACK précédent s'est sans doute perdu.",
   "Faux : l'application recevrait deux fois le même message.",
   "Faux : l'émetteur continuerait à retransmettre sans fin."
  ],
  "fiche": "transport--02-bit-alterne"
 },
 {
  "id": "tra-08",
  "category": "transport",
  "theme": "Délai de retransmission",
  "question": "Un émetteur retransmet un message si aucun ACK n'arrive avant la fin d'un délai. Pourquoi ce délai doit-il dépasser le RTT ?",
  "explanation": "Le RTT varie. TCP ajoute donc une marge, calculée à partir de ces variations.",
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
   "Faux : seule l'horloge de l'émetteur est utilisée.",
   "Faux : le désordre vient des chemins et des files d'attente.",
   "Faux : la livraison ne dépend pas de ce délai.",
   "Juste : ces copies sont inutiles et chargent le réseau."
  ],
  "fiche": "transport--02-bit-alterne"
 },
 {
  "id": "tra-09",
  "category": "transport",
  "theme": "Délai de retransmission",
  "question": "TCP mesure le RTT entre l'envoi d'un segment et l'arrivée de son ACK. Il ignore pourtant les segments retransmis. Pourquoi, en l'absence d'autre information ?",
  "explanation": "C'est la règle de Karn. L'option d'horodatage de TCP permet de lever l'ambiguïté.",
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
   "Faux : rien ne distingue cet ACK d'un autre.",
   "Juste : la mesure pourrait être bien trop longue ou trop courte.",
   "Faux : ce n'est pas la raison, et l'horodatage lève justement le doute.",
   "Faux : le chemin ne dépend pas de la retransmission."
  ],
  "fiche": "transport--02-bit-alterne"
 },
 {
  "id": "tra-10",
  "category": "transport",
  "theme": "Sliding window",
  "question": "Un émetteur attend l'ACK de chaque message avant d'envoyer le suivant. L'envoi d'un message dure 1 ms et le RTT est de 19 ms. Quelle part du temps le lien est-il utilisé ?",
  "explanation": "On suppose un ACK très court. Plus le RTT est grand devant le temps d'envoi, plus l'attente coûte cher.",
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
   "Juste : 1 ms d'envoi pour un cycle de 1 + 19 = 20 ms.",
   "Faux : ce serait le cas avec un RTT de 1 ms.",
   "Faux : c'est la part du temps passée à attendre.",
   "Faux : 19 est une durée en millisecondes, pas un pourcentage."
  ],
  "fiche": "transport--02-bit-alterne"
 },
 {
  "id": "tra-11",
  "category": "transport",
  "theme": "Sliding window",
  "question": "Avec une sliding window (fenêtre glissante), un émetteur envoie plusieurs messages sans attendre chaque ACK. Que signifie une fenêtre d'émission de 15 messages ?",
  "explanation": "Quand un ACK arrive, la fenêtre glisse et de nouveaux messages peuvent partir.",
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
   "Juste : au-delà, l'émetteur attend un ACK.",
   "Faux : le rythme des ACK est décidé par le récepteur.",
   "Faux : la limite d'essais est un autre réglage.",
   "Faux : la fenêtre est une quantité, pas un numéro."
  ],
  "fiche": "transport--03-fenetre-glissante"
 },
 {
  "id": "tra-12",
  "category": "transport",
  "theme": "Sliding window",
  "question": "Un récepteur confirme les messages avec des ACK cumulatifs, qui portent le numéro du prochain message attendu. Que signifie « ACK 6 » ?",
  "explanation": "Un ACK perdu n'est donc pas grave : le suivant couvre aussi les messages précédents.",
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
   "Juste : l'émetteur peut effacer leurs copies.",
   "Faux : un ACK cumulatif ne laisse pas de trou derrière lui.",
   "Faux : 6 est le numéro attendu, pas le dernier reçu.",
   "Faux : l'ACK ne connaît pas la quantité restante."
  ],
  "fiche": "transport--03-fenetre-glissante"
 },
 {
  "id": "tra-13",
  "category": "transport",
  "theme": "Sliding window",
  "question": "Un émetteur utilise une sliding window (fenêtre glissante) avec la méthode Go-Back-N. Il envoie les messages 1 à 6, et seul le 3 est perdu. Que retransmet-il ?",
  "explanation": "Go-Back-N simplifie le récepteur, au prix de retransmissions inutiles. Le selective repeat demande une mémoire au récepteur.",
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
   "Faux : il faut commencer par celui qui manque.",
   "Juste : le récepteur a jeté tout ce qui suivait le message manquant.",
   "Faux : 1 et 2 sont déjà acquittés.",
   "Faux : ce serait le selective repeat (retransmission sélective)."
  ],
  "fiche": "transport--03-fenetre-glissante"
 },
 {
  "id": "tra-14",
  "category": "transport",
  "theme": "Flow control",
  "question": "À quoi sert le flow control (contrôle de flux) ?",
  "explanation": "Une fenêtre annoncée à 0 met l'émetteur en pause.",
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
   "Faux : il n'agit pas sur les erreurs de transmission.",
   "Faux : TCP ne garantit aucun débit.",
   "Juste : le récepteur annonce sa place libre dans chaque segment qu'il envoie.",
   "Faux : c'est le congestion control (contrôle de congestion)."
  ],
  "fiche": "transport--03-fenetre-glissante"
 },
 {
  "id": "tra-15",
  "category": "transport",
  "theme": "Flow control",
  "question": "Un émetteur TCP utilise un lien de 100 Mbit/s, avec un RTT de 40 ms. Quelle fenêtre lui faut-il au minimum pour occuper le lien en permanence ?",
  "explanation": "C'est le produit du débit par le délai. Il mesure la quantité de données en route.",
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
   "Juste : 100 Mbit/s × 0,04 s = 4 Mbit, et 4 Mbit / 8 = 0,5 Mo, soit 500 ko.",
   "Faux : c'est le résultat avec 20 ms, soit la moitié du RTT.",
   "Faux : 4 Mbit doivent être divisés par 8 pour obtenir des octets.",
   "Faux : c'est la limite de TCP sans l'option d'agrandissement de la fenêtre."
  ],
  "fiche": "transport--03-fenetre-glissante"
 },
 {
  "id": "tra-16",
  "category": "transport",
  "theme": "Ouverture TCP",
  "question": "Dans quel ordre les segments d'ouverture d'une connexion TCP sont-ils échangés ? Le signe + réunit deux flags (drapeaux) dans un même segment.",
  "explanation": "Trois segments suffisent, car le serveur réunit son SYN et son ACK dans un seul segment.",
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
   "Faux : le premier SYN du client doit aussi être acquitté.",
   "Faux : le serveur n'envoie pas d'ACK séparé, il le réunit avec son SYN.",
   "Faux : il n'y a encore rien à acquitter au départ.",
   "Juste : chaque côté annonce son numéro initial et acquitte celui de l'autre."
  ],
  "fiche": "transport--04-etats-de-tcp"
 },
 {
  "id": "tra-17",
  "category": "transport",
  "theme": "Numéros de séquence",
  "question": "Un client envoie un SYN avec le numéro 1000. La connexion s'établit, puis il envoie 500 octets. Quel numéro d'acquittement recevra-t-il ensuite ?",
  "explanation": "TCP numérote les octets du flux. Le SYN et le FIN occupent chacun un numéro.",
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
   "Faux : TCP compte des octets, pas des segments.",
   "Faux : les numéros partent du numéro initial, pas de zéro.",
   "Faux : c'est le numéro du dernier octet reçu, l'ACK donne le suivant.",
   "Juste : le SYN compte pour un numéro, les données vont donc de 1001 à 1500."
  ],
  "fiche": "transport--08-tcp-en-resume"
 },
 {
  "id": "tra-18",
  "category": "transport",
  "theme": "Fermeture TCP",
  "question": "Deux machines ont une connexion TCP ouverte. L'une envoie un segment FIN. Que signifie-t-il ?",
  "explanation": "La connexion est alors à moitié fermée. Chaque sens se ferme séparément.",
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
   "Faux : c'est le sens d'un RST.",
   "Juste : on peut encore en recevoir de l'autre côté.",
   "Faux : c'est le rôle d'un ACK.",
   "Faux : l'autre côté peut continuer à envoyer."
  ],
  "fiche": "transport--04-etats-de-tcp"
 },
 {
  "id": "tra-19",
  "category": "transport",
  "theme": "Fermeture TCP",
  "question": "Une machine vient de fermer une connexion TCP. Pourquoi reste-t-elle encore un moment dans l'état TIME-WAIT ?",
  "explanation": "La norme fixe cette attente à deux fois la MSL. C'est le côté qui ferme en premier qui y passe.",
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
   "Juste : cela arrive quand le dernier ACK s'est perdu.",
   "Faux : les données restent lisibles sans cet état.",
   "Faux : aucune mesure n'est faite dans cet état.",
   "Juste : ils pourraient être pris pour ceux d'une nouvelle connexion identique."
  ],
  "fiche": "transport--04-etats-de-tcp"
 },
 {
  "id": "tra-20",
  "category": "transport",
  "theme": "Fermeture TCP",
  "question": "Sur un serveur, de plus en plus de connexions TCP restent dans l'état CLOSE-WAIT. Quelle est la cause la plus probable ?",
  "explanation": "CLOSE-WAIT signifie : l'autre a fini, au tour du programme local de fermer.",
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
   "Faux : il passerait alors par TIME-WAIT.",
   "Faux : leur FIN est bien arrivé.",
   "Juste : l'autre côté a envoyé son FIN, et TCP attend l'ordre de fermer.",
   "Faux : ce cas retient le serveur en LAST-ACK."
  ],
  "fiche": "transport--04-etats-de-tcp"
 },
 {
  "id": "tra-21",
  "category": "transport",
  "theme": "En-tête TCP",
  "question": "Pourquoi l'en-tête TCP contient-il le champ Data Offset ?",
  "explanation": "Ce champ compte des mots de 32 bits. Sa valeur va de 5 à 15.",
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
   "Faux : c'est le rôle d'un autre champ, peu utilisé.",
   "Faux : c'est le rôle du numéro de séquence.",
   "Juste : l'en-tête mesure de 20 à 60 octets.",
   "Faux : la fragmentation est gérée par IP."
  ],
  "fiche": "transport--08-tcp-en-resume"
 },
 {
  "id": "tra-22",
  "category": "transport",
  "theme": "Congestion",
  "question": "Quelle est la différence entre flow control (contrôle de flux) et congestion control (contrôle de congestion) ?",
  "explanation": "L'émetteur respecte la plus petite des deux limites.",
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
   "Juste : l'un regarde l'espace libre à l'arrivée, l'autre l'état des routeurs.",
   "Faux : UDP n'offre ni l'un ni l'autre.",
   "Faux : les rôles sont inversés.",
   "Faux : les deux sont assurés par les machines d'extrémité."
  ],
  "fiche": "transport--05-congestion"
 },
 {
  "id": "tra-23",
  "category": "transport",
  "theme": "Congestion",
  "question": "Un émetteur TCP a déjà envoyé 5 segments, pas encore acquittés. La fenêtre annoncée par le récepteur est de 20 segments, la congestion window (fenêtre de congestion) de 8. Combien de segments peut-il encore envoyer ?",
  "explanation": "Fenêtre utilisable = min(fenêtre du récepteur, congestion window) − données en route.",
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
   "Faux : les 5 segments déjà en route occupent une partie de la fenêtre.",
   "Juste : la limite est la plus petite des deux fenêtres, 8, moins les 5 déjà en route.",
   "Faux : ce calcul oublie la congestion window.",
   "Faux : les deux fenêtres ne s'additionnent pas."
  ],
  "fiche": "transport--05-congestion"
 },
 {
  "id": "tra-24",
  "category": "transport",
  "theme": "Congestion",
  "question": "Tous les émetteurs retransmettent les paquets perdus sans jamais ralentir. Par quel mécanisme cela provoque-t-il un congestion collapse (effondrement de congestion) ?",
  "explanation": "Ce phénomène a été observé sur Internet en octobre 1986. Le remède est de ralentir quand des pertes apparaissent.",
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
   "Faux : c'est l'inverse, elles restent pleines.",
   "Faux : une copie est simplement ignorée.",
   "Faux : le routage n'est pas la cause ici.",
   "Juste : le réseau est plein, mais presque rien d'utile n'arrive."
  ],
  "fiche": "transport--05-congestion"
 },
 {
  "id": "tra-25",
  "category": "transport",
  "theme": "Congestion",
  "question": "Un routeur reçoit durablement plus de paquets qu'il ne peut en envoyer. Pourquoi une file d'attente immense ne règle-t-elle pas cette congestion ?",
  "explanation": "Une file absorbe une pointe passagère. Elle ne peut rien si le débit d'arrivée reste supérieur au débit de sortie.",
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
   "Juste : les paquets arrivent, mais trop tard.",
   "Faux : une file ordinaire jette quand elle est pleine.",
   "Faux : une file simple respecte l'ordre d'arrivée.",
   "Faux : un routeur ne renvoie pas les paquets."
  ],
  "fiche": "transport--05-congestion"
 },
 {
  "id": "tra-26",
  "category": "transport",
  "theme": "Tahoe et Reno",
  "question": "Au début d'une connexion, TCP est en slow start (démarrage lent). Comment évolue sa congestion window (fenêtre de congestion) tant qu'aucun segment ne se perd ?",
  "explanation": "Le slow start est « lent » car il part de très bas, mais la croissance est exponentielle.",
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
   "Faux : elle grandit au contraire pour sonder le réseau.",
   "Faux : sans perte, elle grandit pendant cette phase.",
   "Juste : elle augmente d'un segment pour chaque segment acquitté.",
   "Faux : c'est la phase suivante, la congestion avoidance (évitement de congestion)."
  ],
  "fiche": "transport--06-tahoe-et-reno"
 },
 {
  "id": "tra-27",
  "category": "transport",
  "theme": "Tahoe et Reno",
  "question": "Une connexion TCP Reno a une congestion window (fenêtre de congestion) de 16 segments, tous en route. Le délai de retransmission se termine sans ACK : c'est un timeout (délai expiré). Que deviennent le seuil et la fenêtre ?",
  "explanation": "La fenêtre remonte vite jusqu'à 8, puis lentement au-delà.",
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
   "Faux : ce serait le cas après trois duplicate ACK, des ACK répétés.",
   "Juste : le seuil prend la moitié, et le slow start (démarrage lent) recommence.",
   "Faux : le seuil doit passer sous la valeur qui a posé problème.",
   "Faux : les deux valeurs sont inversées, et 1 est trop bas pour le seuil."
  ],
  "fiche": "transport--06-tahoe-et-reno"
 },
 {
  "id": "tra-28",
  "category": "transport",
  "theme": "Tahoe et Reno",
  "question": "Un émetteur TCP détecte une perte de deux façons : trois duplicate ACK, c'est-à-dire des ACK répétés, ou un timeout (délai expiré). Pourquoi les duplicate ACK sont-ils moins inquiétants ?",
  "explanation": "Reno renvoie aussitôt le segment manquant et réduit sa fenêtre de moitié, au lieu de repartir de 1.",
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
   "Juste : chacun est envoyé à la réception d'un segment hors séquence.",
   "Faux : les routeurs ne réservent rien.",
   "Faux : on le considère au contraire comme perdu, et on le renvoie.",
   "Faux : ce signal ne décrit pas la mémoire du récepteur."
  ],
  "fiche": "transport--06-tahoe-et-reno"
 },
 {
  "id": "tra-29",
  "category": "transport",
  "theme": "Tahoe et Reno",
  "question": "Lors d'un envoi TCP, un seul segment est perdu et les suivants arrivent. L'émetteur reçoit donc trois duplicate ACK, c'est-à-dire des ACK répétés. Comment réagissent Tahoe et Reno ?",
  "explanation": "Reno ajoute le fast recovery (récupération rapide). Après un timeout, les deux se comportent de la même façon.",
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
   "Faux : Tahoe réagit aussi, et plus fort.",
   "Faux : c'est l'inverse.",
   "Faux : c'est vrai après un timeout (délai expiré), pas ici.",
   "Juste : Reno traite une perte isolée avec plus de souplesse."
  ],
  "fiche": "transport--06-tahoe-et-reno"
 },
 {
  "id": "tra-30",
  "category": "transport",
  "theme": "Vegas",
  "question": "TCP Vegas ajuste sa congestion window (fenêtre de congestion) sans attendre une perte de paquet. Quel signal surveille-t-il ?",
  "explanation": "Vegas agit avant les pertes, pendant la phase de congestion avoidance (évitement de congestion).",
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
   "Faux : Vegas n'a besoin d'aucune aide des routeurs.",
   "Juste : elle révèle que les files des routeurs se remplissent.",
   "Faux : Tahoe et Reno attendent les pertes, Vegas cherche à les éviter.",
   "Faux : elle sert au flow control (contrôle de flux), dans toutes les versions de TCP."
  ],
  "fiche": "transport--07-vegas"
 },
 {
  "id": "tra-31",
  "category": "transport",
  "theme": "Vegas",
  "question": "TCP Vegas compare le débit attendu (fenêtre / RTT minimal) au débit réel (fenêtre / RTT mesuré). L'écart devient grand. Que fait-il ?",
  "explanation": "Deux seuils encadrent la décision. Entre les deux, Vegas ne change rien, ce qui évite les oscillations.",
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
   "Faux : sans perte, il baisse seulement sa fenêtre d'un segment.",
   "Faux : attendre la perte est le comportement de Reno.",
   "Faux : c'est la réaction à un petit écart.",
   "Juste : un grand écart signifie un RTT bien au-dessus du minimum."
  ],
  "fiche": "transport--07-vegas"
 },
 {
  "id": "tra-32",
  "category": "transport",
  "theme": "TCP en résumé",
  "question": "Un programme envoie deux messages de 100 octets avec TCP. Que peut recevoir l'autre programme lors de sa première lecture ?",
  "explanation": "Une application qui échange des messages doit marquer elle-même leurs limites, comme HTTP avec Content-Length.",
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
   "Faux : TCP respecte toujours l'ordre du flux.",
   "Faux : TCP élimine les doublons.",
   "Juste : une lecture rend ce qui est disponible à cet instant.",
   "Juste : TCP transporte un flux d'octets et ne garde pas les limites des messages."
  ],
  "fiche": "transport--08-tcp-en-resume"
 },
 {
  "id": "tra-33",
  "category": "transport",
  "theme": "TCP en résumé",
  "question": "Tous les liens d'un réseau sont parfaitement fiables. TCP garde-t-il un intérêt entre deux machines distantes ?",
  "explanation": "Des liens fiables ne font pas un chemin fiable.",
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
   "Juste : flow control (contrôle de flux) et congestion control (contrôle de congestion) restent utiles.",
   "Juste : les pertes ne viennent pas seulement des liens.",
   "Faux : il fonctionne aussi très bien sans perte.",
   "Faux : des paquets peuvent encore prendre des chemins différents."
  ],
  "fiche": "transport--08-tcp-en-resume"
 },
 {
  "id": "ip-01",
  "category": "ip",
  "theme": "Adresses privées",
  "question": "Quelle adresse appartient à un bloc d'adresses privées ?",
  "explanation": "Les trois blocs privés sont 10.0.0.0/8, 172.16.0.0/12 et 192.168.0.0/16.",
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
   "Juste : le bloc 172.16.0.0/12 va de 172.16 à 172.31.",
   "Faux : le bloc privé s'arrête à 10.255.255.255.",
   "Faux : elle se trouve juste après la fin du bloc privé.",
   "Faux : le bloc privé est 192.168.0.0/16, les chiffres sont inversés ici."
  ],
  "fiche": "ip--07-nat"
 },
 {
  "id": "ip-02",
  "category": "ip",
  "theme": "Adresses privées",
  "question": "Un opérateur attribue à la box d'un abonné une adresse du bloc 100.64.0.0/10. À quoi sert ce bloc ?",
  "explanation": "Si l'opérateur utilisait des adresses privées, elles pourraient être les mêmes que celles du réseau de l'abonné. Un bloc distinct évite ce conflit.",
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
   "Faux : c'est le multicast (multidiffusion), avec le bloc 224.0.0.0/4.",
   "Faux : les blocs privés de la RFC 1918 suffisent pour cela.",
   "Faux : d'autres blocs sont réservés à cet usage, comme 192.0.2.0/24.",
   "Juste : ce bloc évite les conflits avec les adresses privées des abonnés."
  ],
  "fiche": "ip--07-nat"
 },
 {
  "id": "ip-03",
  "category": "ip",
  "theme": "IPv6",
  "question": "Un particulier reçoit un préfixe IPv6 en /56. Combien de sous-réseaux /64 peut-il créer ?",
  "explanation": "Chaque sous-réseau /64 garde 64 bits pour désigner les machines.",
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
   "Faux : on ne retire pas de sous-réseau en IPv6.",
   "Juste : 64 − 56 = 8 bits, donc 2⁸ sous-réseaux.",
   "Faux : ce serait le cas avec un préfixe en /48.",
   "Faux : c'est le nombre de bits disponibles, pas le nombre de sous-réseaux."
  ],
  "fiche": "ip--07-nat"
 },
 {
  "id": "ip-04",
  "category": "ip",
  "theme": "NAPT",
  "question": "Dans un réseau privé, deux machines contactent le même serveur d'Internet avec le même port source. Le routeur de sortie utilise un NAPT. Que fait-il ?",
  "explanation": "Le port source est remplacé en sortie. Au retour, le port de destination désigne la bonne ligne de la table.",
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
   "Faux : il lit sa table pour choisir la bonne.",
   "Faux : NAPT sert justement à partager une seule adresse.",
   "Juste : le port distingue les deux flux au retour.",
   "Faux : les deux flux coexistent sans difficulté."
  ],
  "fiche": "ip--07-nat"
 },
 {
  "id": "ip-05",
  "category": "ip",
  "theme": "NAPT",
  "question": "Une machine d'un réseau privé a contacté un serveur d'Internet à travers un routeur NAPT. La réponse arrive sur le routeur. Quels champs remplace-t-il ?",
  "explanation": "À l'aller, on traduit la source. Au retour, on traduit la destination. Les checksums (sommes de contrôle) sont recalculés à chaque fois.",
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
   "Juste : ils désignent le routeur et doivent désigner la machine interne.",
   "Faux : l'adresse source est celle du serveur et doit rester visible.",
   "Faux : le port public choisi à l'aller doit aussi être rétabli.",
   "Faux : ce sont ceux du serveur. Ils sont remplacés à l'aller seulement, quand la source est interne."
  ],
  "fiche": "ip--07-nat"
 },
 {
  "id": "ip-06",
  "category": "ip",
  "theme": "NAPT",
  "question": "Un réseau privé accède à Internet à travers un NAPT, avec une seule adresse publique. Quelles en sont des conséquences directes ?",
  "explanation": "Le NAPT introduit un état dans le réseau et rompt l'adressage end-to-end (de bout en bout).",
  "source": "RFC 2993, sections 6 et 7.1",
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
   "Faux : la traduction ne change pas le routage.",
   "Juste : en général, seuls les en-têtes sont traduits.",
   "Juste : la table des correspondances est perdue.",
   "Faux : le NAPT ne chiffre rien."
  ],
  "fiche": "ip--07-nat"
 },
 {
  "id": "ip-07",
  "category": "ip",
  "theme": "Traversée de NAT",
  "question": "Deux machines, chacune derrière un NAT, veulent se parler. Aucun chemin direct ne fonctionne. Quelle solution reste possible ?",
  "explanation": "STUN permet de découvrir son adresse publique, TURN relaie les données. ICE essaie les différentes possibilités et garde celle qui marche.",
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
   "Faux : il aide à établir un chemin direct, or ce chemin échoue ici.",
   "Faux : il ne crée aucune correspondance dans le NAT.",
   "Juste : les deux machines ouvrent une connexion sortante vers lui.",
   "Faux : elle donne un nom, pas un accès."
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
  "question": "Quelle fonction relève de la couche réseau ?",
  "explanation": "La couche réseau répond à deux questions : ce paquet est-il pour moi, et sinon, par où l'envoyer ?",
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
   "Faux : c'est le contrôle d'accès au médium.",
   "Juste : c'est sa raison d'être.",
   "Faux : c'est le congestion control (contrôle de congestion), assuré par le transport.",
   "Faux : TCP s'en charge, dans la machine de destination."
  ],
  "fiche": "ip--01-role"
 },
 {
  "id": "ip-16",
  "category": "ip",
  "theme": "Service best effort",
  "question": "Le service d'IP est dit « best effort » (au mieux). Qu'est-ce que cela autorise ?",
  "explanation": "Une application qui a besoin de fiabilité utilise un transport qui la fournit, comme TCP.",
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
   "Juste : ils peuvent suivre des chemins différents.",
   "Faux : le TTL borne le nombre de sauts.",
   "Faux : le payload (charge utile) n'est pas à lui.",
   "Juste : IP ne promet pas la livraison."
  ],
  "fiche": "ip--01-role"
 },
 {
  "id": "ip-17",
  "category": "ip",
  "theme": "Adresses",
  "question": "Combien de bits compte une adresse IPv6, et comment l'écrit-on ?",
  "explanation": "IPv4 offre environ 4,3 milliards d'adresses. IPv6 en offre 2 puissance 128.",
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
   "Faux : 64 est la taille habituelle du préfixe, pas de l'adresse.",
   "Faux : chaque groupe est en hexadécimal, de 0 à ffff.",
   "Juste : par exemple 2001:db8::1, où :: remplace des groupes de zéros.",
   "Faux : c'est la description d'une adresse IPv4."
  ],
  "fiche": "ip--03-datagrammes-et-en-tete"
 },
 {
  "id": "ip-18",
  "category": "ip",
  "theme": "En-tête IP",
  "question": "À quoi sert le champ TTL d'un paquet IPv4 ?",
  "explanation": "En IPv6, ce champ porte un nom plus clair : limite de sauts (Hop Limit).",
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
   "Faux : un autre champ sert à cela.",
   "Faux : il compte des sauts et ne revient pas à l'émetteur.",
   "Faux : c'est le TTL du DNS, qui porte le même nom.",
   "Juste : chaque routeur le diminue de 1, et le paquet est jeté à 0."
  ],
  "fiche": "ip--03-datagrammes-et-en-tete"
 },
 {
  "id": "ip-19",
  "category": "ip",
  "theme": "En-tête IP",
  "question": "L'en-tête d'un paquet IPv4 contient un checksum (somme de contrôle). Que protège-t-il ?",
  "explanation": "Un en-tête corrompu fait jeter le paquet. IPv6 a supprimé ce champ pour alléger le travail des routeurs.",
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
   "Faux : la protection des données est laissée aux autres couches.",
   "Faux : IP ne contrôle pas ce qu'il transporte.",
   "Juste : il est recalculé à chaque saut, car le TTL change.",
   "Faux : tous les champs de l'en-tête sont couverts."
  ],
  "fiche": "ip--03-datagrammes-et-en-tete"
 },
 {
  "id": "ip-20",
  "category": "ip",
  "theme": "Préfixes",
  "question": "Quelles adresses couvre le préfixe 192.168.2.128/25 ?",
  "explanation": "Un /25 fixe les 25 premiers bits. Le 25e bit vaut ici 1, donc le dernier nombre est au moins 128.",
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
   "Juste : il reste 7 bits libres, donc 128 adresses.",
   "Faux : ce serait 192.168.2.0/24.",
   "Faux : 25 est un nombre de bits, pas un nombre d'adresses.",
   "Faux : c'est l'autre moitié, 192.168.2.0/25."
  ],
  "fiche": "ip--04-prefixes"
 },
 {
  "id": "ip-21",
  "category": "ip",
  "theme": "Préfixes",
  "question": "Une machine a l'adresse 10.0.5.70/26. À quelle destination peut-elle écrire sans passer par un routeur ?",
  "explanation": "Un /26 contient 64 adresses. Les blocs commencent donc à 0, 64, 128 et 192.",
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
   "Faux : elle est dans le bloc précédent, de 10.0.5.0 à 10.0.5.63.",
   "Faux : elle est dans le bloc suivant, qui commence à 10.0.5.128.",
   "Juste : elle est dans le même bloc, de 10.0.5.64 à 10.0.5.127.",
   "Faux : le troisième nombre diffère, et il fait partie du préfixe."
  ],
  "fiche": "ip--04-prefixes"
 },
 {
  "id": "ip-22",
  "category": "ip",
  "theme": "Longest prefix match",
  "question": "Un ordinateur possède cette table de routage. La passerelle est le next hop (prochain saut). L'interface est la sortie utilisée : eth0 est la carte réseau, tun0 est un tunnel. Quelle ligne sert pour un paquet envoyé à 8.8.8.8 ?",
  "explanation": "Quand plusieurs lignes correspondent, la plus précise l'emporte : c'est le longest prefix match (plus long préfixe). L'ordre des lignes ne compte pas.",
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
   "Faux : elle couvre de 128.0.0.0 à 255.255.255.255.",
   "Faux : elle couvre seulement 192.168.1.0 à 192.168.1.255.",
   "Faux : elle correspond aussi, mais son préfixe est plus court.",
   "Juste : 0.0.0.0/1 couvre de 0.0.0.0 à 127.255.255.255, et elle est plus précise que la ligne 1."
  ],
  "fiche": "ip--05-plus-long-prefixe"
 },
 {
  "id": "ip-23",
  "category": "ip",
  "theme": "Longest prefix match",
  "question": "Un ordinateur connecté à un VPN possède cette table de routage. La passerelle est le next hop (prochain saut). eth0 est la carte réseau, tun0 est le tunnel VPN, et 203.0.113.9 est l'adresse du serveur VPN. À quoi sert la ligne 5 ?",
  "explanation": "Un /32 désigne une seule adresse et l'emporte sur toutes les autres lignes.",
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
   "Juste : sans elle, ils y rentreraient sans fin.",
   "Faux : il doit au contraire le recevoir.",
   "Faux : une route ne chiffre rien.",
   "Faux : elle ne concerne qu'une seule adresse."
  ],
  "fiche": "ip--05-plus-long-prefixe"
 },
 {
  "id": "ip-24",
  "category": "ip",
  "theme": "RIB et FIB",
  "question": "Un routeur garde ses routes dans deux tables, la RIB et la FIB. Quelle est la différence entre elles ?",
  "explanation": "Le protocole de routage remplit la RIB. Les meilleures routes sont copiées dans la FIB, faite pour le forwarding (acheminement), donc pour une lecture rapide.",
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
   "Faux : les deux existent pour chaque version d'IP.",
   "Juste : la FIB est tirée de la RIB.",
   "Faux : les rôles sont inversés.",
   "Faux : une route manuelle entre aussi dans la RIB."
  ],
  "fiche": "ip--01-role"
 },
 {
  "id": "ip-25",
  "category": "ip",
  "theme": "Circuit switching et packet switching",
  "question": "Le téléphone classique utilise le circuit switching (commutation de circuits) : il ouvre un circuit pour chaque appel. IP utilise le packet switching (commutation de paquets) : il envoie des datagrammes. Qu'est-ce qui caractérise la méthode d'IP ?",
  "explanation": "Un circuit garantit une capacité, mais il faut l'établir et elle est perdue pendant les silences.",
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
   "Juste : chaque paquet est relayé grâce à son adresse de destination.",
   "Faux : un routeur ordinaire ne garde pas d'état par échange.",
   "Faux : c'est le propre d'un circuit.",
   "Juste : une capacité inutilisée par l'un sert aux autres."
  ],
  "fiche": "ip--03-datagrammes-et-en-tete"
 },
 {
  "id": "ip-26",
  "category": "ip",
  "theme": "MPLS",
  "question": "Dans un réseau MPLS, à l'intérieur du domaine, que lit un routeur pour relayer un paquet ?",
  "explanation": "À l'entrée, un LER classe le paquet et pose le label. À l'intérieur, les LSR suivent les labels.",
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
   "Faux : il n'est pas consulté par ces routeurs.",
   "Faux : la machine émettrice ne connaît pas ces routeurs. C'est l'opérateur qui prépare le chemin.",
   "Faux : MPLS évite cette recherche à chaque saut.",
   "Juste : c'est l'échange de labels."
  ],
  "fiche": "ip--02-circuits-virtuels"
 },
 {
  "id": "ip-27",
  "category": "ip",
  "theme": "MPLS",
  "question": "Dans un réseau MPLS, chaque paquet porte un label (étiquette) que les routeurs lisent. Pourquoi ce label n'a-t-il de sens qu'entre deux routeurs voisins ?",
  "explanation": "Un label unique dans tout le réseau demanderait une vue globale et un champ plus long.",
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
   "Juste : le même numéro peut resservir ailleurs.",
   "Faux : MPLS ne chiffre rien.",
   "Faux : il est remplacé à chaque saut, par principe.",
   "Faux : un label est un simple numéro."
  ],
  "fiche": "ip--02-circuits-virtuels"
 },
 {
  "id": "ip-28",
  "category": "ip",
  "theme": "MPLS",
  "question": "Qu'est-ce qu'une FEC dans un réseau MPLS ?",
  "explanation": "L'opérateur choisit les critères, par exemple la destination ou le type de trafic, comme la voix. Il peut ainsi répartir le trafic à sa guise.",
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
   "Faux : ce routeur s'appelle un LER.",
   "Juste : ils suivent le même chemin et reçoivent le même label (étiquette).",
   "Faux : une FEC décrit un trafic, pas un chemin de secours.",
   "Faux : c'est l'autre sens du sigle, en théorie des codes."
  ],
  "fiche": "ip--02-circuits-virtuels"
 },
 {
  "id": "ip-29",
  "category": "ip",
  "theme": "Attribution des adresses",
  "question": "Dans quel ordre les adresses IP publiques sont-elles distribuées ?",
  "explanation": "Il existe cinq registres régionaux. Le RIPE NCC couvre l'Europe, le Moyen-Orient et une partie de l'Asie centrale.",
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
   "Faux : les États ne sont pas dans la chaîne.",
   "Juste : chaque niveau délègue une partie de ses blocs.",
   "Faux : l'IANA est au sommet.",
   "Faux : c'est la logique des noms, pas des adresses."
  ],
  "fiche": "ip--06-attribution-des-adresses"
 },
 {
  "id": "ip-30",
  "category": "ip",
  "theme": "Attribution des adresses",
  "question": "Une nouvelle entreprise européenne veut son propre bloc d'adresses IPv4. Quelle voie est aujourd'hui la plus réaliste ?",
  "explanation": "Il existe une liste d'attente pour de très petits blocs récupérés. Les adresses IPv6, elles, restent faciles à obtenir.",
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
   "Faux : une adresse publique doit être attribuée pour être routée.",
   "Faux : il gère des noms, pas des adresses.",
   "Faux : elle a distribué ses derniers grands blocs en 2011.",
   "Juste : la réserve libre du registre européen est épuisée depuis 2019."
  ],
  "fiche": "ip--06-attribution-des-adresses"
 },
 {
  "id": "ip-31",
  "category": "ip",
  "theme": "NAPT",
  "question": "Un appel arrive d'Internet vers un téléphone placé derrière un NAPT, sans échange préalable. Que se passe-t-il ?",
  "explanation": "On peut ajouter une ligne fixe, la redirection de port (port forwarding). Cette protection apparente ne remplace pas un pare-feu.",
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
   "Faux : il n'envoie pas en broadcast (diffusion) ce qu'il ne sait pas placer.",
   "Faux : aucun mécanisme de ce type n'existe.",
   "Faux : il se fie à sa table, pas à l'activité récente.",
   "Juste : les lignes de la table sont créées par le trafic sortant."
  ],
  "fiche": "ip--08-traverser-un-nat"
 },
 {
  "id": "ip-09",
  "category": "routage",
  "theme": "Distance vector",
  "question": "Avec un protocole distance vector (vecteur de distances), le routeur x a deux voisins : y à un coût de 3 et z à un coût de 1. Pour la destination d, y annonce une distance de 4 et z une distance de 7. Que retient x ?",
  "explanation": "La règle est le minimum, sur tous les voisins, du coût du lien plus la distance annoncée.",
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
   "Faux : c'est la distance annoncée par z, sans le coût du lien.",
   "Faux : il faut ajouter le coût du lien vers y.",
   "Juste : 3 + 4 = 7, contre 1 + 7 = 8 par z.",
   "Faux : le lien vers z est moins cher, mais le total est plus élevé."
  ],
  "fiche": "routage--02-vecteur-de-distances"
 },
 {
  "id": "ip-10",
  "category": "routage",
  "theme": "Distance vector",
  "question": "Que sait un routeur qui utilise un protocole distance vector (vecteur de distances) ?",
  "explanation": "Le routeur se fie à ses voisins sans voir le chemin. Cette ignorance est à l'origine du count to infinity (comptage à l'infini).",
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
   "Faux : c'est le cas d'un protocole path vector (vecteur de chemins), comme BGP.",
   "Faux : c'est le cas d'un protocole link state (état de liens).",
   "Faux : il apprend aussi les destinations lointaines.",
   "Juste : la distance vient de l'annonce, et le next hop est le voisin qui l'a envoyée."
  ],
  "fiche": "routage--02-vecteur-de-distances"
 },
 {
  "id": "ip-11",
  "category": "routage",
  "theme": "Count to infinity",
  "question": "Trois routeurs, x, y et z, sont reliés en ligne et utilisent un protocole distance vector (vecteur de distances). Coûts : x–y = 1 et y–z = 1. Le lien x–y tombe. Sans parade, quelle annonce de z trompe y ?",
  "explanation": "y croit trouver un autre chemin et passe à 3. z suit avec 4, puis y avec 5, et ainsi de suite.",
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
   "Faux : cette annonce serait au contraire la bonne.",
   "Juste : cette route passe par y lui-même, qui ne le sait pas.",
   "Faux : un distance vector ne décrit pas les liens.",
   "Faux : cette information est exacte et sans danger."
  ],
  "fiche": "routage--03-comptage-a-l-infini"
 },
 {
  "id": "ip-12",
  "category": "routage",
  "theme": "Count to infinity",
  "question": "Dans un protocole distance vector (vecteur de distances), le split horizon (horizon partagé) limite le count to infinity (comptage à l'infini). En quoi consiste-t-il ?",
  "explanation": "Chaque voisin peut donc recevoir une annonce différente. Avec le poison reverse (retour empoisonné), la route est annoncée à ce voisin avec un coût infini.",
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
   "Juste : il ne peut donc pas la reprendre par erreur.",
   "Faux : ce découpage existe dans d'autres protocoles, comme les zones d'OSPF.",
   "Faux : c'est la limite de RIP, une autre parade.",
   "Faux : le choix dépend de l'origine de la route, pas d'un partage."
  ],
  "fiche": "routage--03-comptage-a-l-infini"
 },
 {
  "id": "ip-13",
  "category": "routage",
  "theme": "Count to infinity",
  "question": "Des routeurs distance vector (vecteur de distances) appliquent le split horizon (horizon partagé) : aucun n'annonce une route au voisin qui l'a fournie. Dans quel cas le count to infinity (comptage à l'infini) reste-t-il possible ?",
  "explanation": "L'information périmée tourne dans la boucle. Les triggered updates (mises à jour déclenchées) réduisent le risque, et l'infini à 16 borne la durée.",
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
   "Faux : l'égalité des coûts ne crée pas le problème.",
   "Juste : chacun annonce la route à un voisin qui ne la lui a pas fournie.",
   "Faux : c'est justement le cas qu'il règle.",
   "Faux : une bonne nouvelle se propage sans boucle."
  ],
  "fiche": "routage--03-comptage-a-l-infini"
 },
 {
  "id": "ip-14",
  "category": "routage",
  "theme": "RIP",
  "question": "Quelles affirmations sur le protocole RIP sont exactes ?",
  "explanation": "Une route sans nouvelle pendant 180 secondes expire. Elle est encore annoncée à 16 pendant 120 secondes avant d'être supprimée.",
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
   "Juste : le chemin le plus long compte donc 15 sauts.",
   "Faux : RIP compte les sauts, quel que soit le débit.",
   "Faux : ce port est celui de BGP. RIP utilise UDP, sur le port 520.",
   "Juste : un léger décalage aléatoire évite leur synchronisation."
  ],
  "fiche": "routage--02-vecteur-de-distances"
 },
 {
  "id": "rou-01",
  "category": "routage",
  "theme": "Principe",
  "question": "De quoi un protocole de routage a-t-il besoin pour remplir la table d'un routeur ?",
  "explanation": "Les familles de protocoles diffèrent par ce qu'elles échangent et par leur algorithme.",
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
   "Juste : les messages décrivent le réseau, le calcul en tire les next hops (prochains sauts).",
   "Faux : les paquets de données ne servent pas à explorer.",
   "Faux : les routeurs calculent eux-mêmes leurs routes.",
   "Faux : les routes ne dépendent pas des échanges."
  ],
  "fiche": "routage--01-principe-et-histoire"
 },
 {
  "id": "rou-02",
  "category": "routage",
  "theme": "Link state",
  "question": "Dans un protocole link state (état de liens), quel algorithme calcule les routes ?",
  "explanation": "Dijkstra est aussi appelé « plus court chemin d'abord », d'où le nom d'OSPF.",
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
   "Faux : il sert à établir une clé secrète commune.",
   "Faux : c'est la base des protocoles distance vector (vecteur de distances).",
   "Faux : il sert à lisser un débit.",
   "Juste : chaque routeur l'applique à la carte complète du réseau."
  ],
  "fiche": "routage--05-etat-de-liens"
 },
 {
  "id": "rou-03",
  "category": "routage",
  "theme": "Link state",
  "question": "Quels messages permettent à un routeur de construire la carte du réseau dans un protocole link state (état de liens) ?",
  "explanation": "Dans une même zone, tous les routeurs reçoivent tous les LSA. Ils ont donc la même carte.",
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
   "Faux : les rôles sont inversés.",
   "Juste : le premier reste local, le second est transmis partout par flooding (inondation).",
   "Faux : aucun routeur central ne calcule la carte.",
   "Faux : envoyer sa table est le propre du distance vector (vecteur de distances)."
  ],
  "fiche": "routage--05-etat-de-liens"
 },
 {
  "id": "rou-04",
  "category": "routage",
  "theme": "Link state",
  "question": "Dans un protocole link state (état de liens) comme OSPF, les routeurs envoient des messages HELLO et des LSA. Les LSA sont relayés dans tout le réseau. Pourquoi les HELLO ne le sont-ils jamais ?",
  "explanation": "HELLO liste aussi des voisins qu'on entend sans savoir s'ils nous entendent. Un LSA n'annonce que des liens qui marchent dans les deux sens.",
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
   "Faux : il est envoyé régulièrement, pour détecter les pannes.",
   "Faux : ce n'est pas la raison, et ce n'est pas le cas par défaut.",
   "Faux : il ne liste que les voisins entendus.",
   "Juste : relayé, il ferait passer un routeur lointain pour un voisin."
  ],
  "fiche": "routage--05-etat-de-liens"
 },
 {
  "id": "rou-05",
  "category": "routage",
  "theme": "Link state",
  "question": "Dans un protocole link state (état de liens), un routeur envoie un LSA, transmis à tout le réseau par flooding (inondation). Quelles affirmations sont exactes ?",
  "explanation": "Le numéro de séquence permet de distinguer un LSA nouveau d'une copie déjà vue.",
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
   "Juste : les copies suivantes sont reconnues et ignorées.",
   "Juste : elles arrivent par des voisins différents.",
   "Faux : chaque routeur décrit ses liens dans son propre LSA.",
   "Faux : le flooding ne dépend pas des routes, qui restent à calculer."
  ],
  "fiche": "routage--05-etat-de-liens"
 },
 {
  "id": "rou-06",
  "category": "routage",
  "theme": "Link state",
  "question": "Dans un protocole link state (état de liens), chaque LSA porte un numéro de séquence. À quoi sert-il ?",
  "explanation": "Un LSA est identifié par son origine et daté par son numéro. Il a aussi un âge, qui finit par l'éliminer.",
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
   "Juste : une copie ancienne ne remplace pas une nouvelle.",
   "Faux : il ne change pas pendant le flooding (inondation).",
   "Faux : le coût de chaque lien est donné à part.",
   "Faux : cela relève du transport."
  ],
  "fiche": "routage--05-etat-de-liens"
 },
 {
  "id": "rou-07",
  "category": "routage",
  "theme": "Plus court chemin",
  "question": "Dans ce réseau, les nombres sont les coûts des liens, et le routage choisit le chemin le moins cher. Vers quel voisin A envoie-t-il un paquet destiné à B, et à quel coût total ?",
  "explanation": "Le chemin le plus court en nombre de sauts n'est pas toujours le moins cher.",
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
   "Faux : A–C–D–B coûte 2 + 4 + 3.",
   "Faux : le lien direct existe, mais il est plus cher.",
   "Juste : A–D coûte 1 et D–B coûte 3.",
   "Faux : A–D–E–B coûte 1 + 4 + 2. Passer directement de D à B coûte moins cher."
  ],
  "fiche": "routage--05-etat-de-liens"
 },
 {
  "id": "rou-08",
  "category": "routage",
  "theme": "Count to infinity",
  "question": "Ce réseau utilise un protocole distance vector (vecteur de distances) avec poison reverse (retour empoisonné). Il a convergé, puis un routeur tombe en panne. Dans quel cas le count to infinity (comptage à l'infini) est-il impossible ?",
  "explanation": "Le poison reverse supprime les boucles à deux routeurs. Il faut encore un cycle d'au moins trois routeurs pour déclencher un count to infinity.",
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
   "Faux : les boucles A–B–D et A–C–D subsistent.",
   "Juste : les routeurs restants forment l'arbre C–A–B–E, sans boucle.",
   "Faux : la boucle B–D–E subsiste.",
   "Faux : la boucle A–C–D subsiste."
  ],
  "fiche": "routage--06-comparer"
 },
 {
  "id": "rou-09",
  "category": "routage",
  "theme": "Comparaison",
  "question": "Quel est le prix à payer pour passer d'un protocole distance vector (vecteur de distances) à un protocole link state (état de liens) ?",
  "explanation": "Un protocole distance vector ne garde que des distances. Un protocole link state garde tous les liens.",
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
   "Faux : 15 sauts est la limite de RIP.",
   "Faux : c'est l'un des défauts du distance vector.",
   "Juste : en échange, la convergence est plus rapide.",
   "Faux : tous finissent avec la même carte."
  ],
  "fiche": "routage--06-comparer"
 },
 {
  "id": "rou-10",
  "category": "routage",
  "theme": "Comparaison",
  "question": "Un lien tombe dans un réseau link state (état de liens). Des boucles de routage peuvent-elles apparaître ?",
  "explanation": "Le TTL limite les dégâts pendant ce court moment.",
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
   "Juste : elles disparaissent quand tous ont reçu les LSA, recalculé leurs chemins et mis à jour leur table.",
   "Faux : les routeurs convergent d'eux-mêmes.",
   "Faux : Dijkstra évite les boucles si tous ont la même carte, mais les cartes diffèrent un instant.",
   "Faux : les routeurs continuent de relayer."
  ],
  "fiche": "routage--05-etat-de-liens"
 },
 {
  "id": "rou-11",
  "category": "routage",
  "theme": "BGP",
  "question": "Avec BGP, chaque réseau d'opérateur, ou AS, annonce des routes à ses voisins. Comment ce protocole évite-t-il les boucles entre eux ?",
  "explanation": "BGP est un protocole path vector (vecteur de chemins) : il annonce le chemin, pas seulement une distance.",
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
   "Faux : BGP n'est pas un protocole link state (état de liens).",
   "Faux : cette limite est celle de RIP.",
   "Juste : chaque annonce porte la liste des AS traversés.",
   "Faux : ce délai vient aussi de RIP."
  ],
  "fiche": "routage--04-vecteur-de-chemins"
 },
 {
  "id": "rou-12",
  "category": "routage",
  "theme": "BGP",
  "question": "Un opérateur reçoit par BGP plusieurs routes vers la même destination. Qu'est-ce qui guide d'abord son choix ?",
  "explanation": "Entre opérateurs, la route la plus courte n'est pas toujours celle qu'on veut utiliser.",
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
   "Faux : BGP ne connaît pas ce débit.",
   "Faux : BGP ne mesure pas le délai.",
   "Faux : BGP compte des AS, et seulement après la politique.",
   "Juste : elle est examinée avant la longueur du chemin."
  ],
  "fiche": "routage--04-vecteur-de-chemins"
 },
 {
  "id": "rou-13",
  "category": "routage",
  "theme": "Interconnexion",
  "question": "Pour échanger du trafic Internet, deux opérateurs peuvent choisir le transit ou le peering (appairage). Quelle est la différence ?",
  "explanation": "Le peering est souvent gratuit, car chacun y trouve son intérêt.",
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
   "Faux : ce qui change est l'accord entre les opérateurs, pas le type de lien.",
   "Faux : les opérateurs de rang 1 font du peering entre eux.",
   "Juste : le transit est payé par le client.",
   "Faux : le peering peut lier des réseaux de toutes tailles."
  ],
  "fiche": "routage--04-vecteur-de-chemins"
 },
 {
  "id": "rou-14",
  "category": "routage",
  "theme": "Interconnexion",
  "question": "Les opérateurs Internet sont parfois classés par rang (tier). Qu'est-ce qui caractérise un opérateur de rang 1 ?",
  "explanation": "Ce terme décrit une position commerciale, pas un titre officiel.",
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
   "Juste : le peering (appairage) avec les autres opérateurs de rang 1 lui suffit.",
   "Faux : personne n'attribue ce statut.",
   "Faux : la taille de la clientèle n'entre pas dans la définition.",
   "Faux : sans peering, il ne pourrait pas tout atteindre."
  ],
  "fiche": "routage--04-vecteur-de-chemins"
 },
 {
  "id": "rou-15",
  "category": "routage",
  "theme": "Passage à l'échelle",
  "question": "Comment le routage passe-t-il à l'échelle dans un très grand réseau ?",
  "explanation": "Cela suppose que des adresses voisines se trouvent au même endroit du réseau. Entre AS, le même principe s'applique avec BGP.",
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
   "Faux : ce serait ingérable à chaque panne.",
   "Faux : le calcul deviendrait trop long.",
   "Juste : chaque routeur ne connaît en détail que sa zone.",
   "Faux : la convergence deviendrait trop lente."
  ],
  "fiche": "routage--01-principe-et-histoire"
 },
 {
  "id": "rou-16",
  "category": "routage",
  "theme": "Forwarding et routage",
  "question": "Un routeur assure deux fonctions, le forwarding (acheminement) et le routage (routing). Quelle est la différence ?",
  "explanation": "Le forwarding se fait en une fraction de microseconde. Le routage se met à jour quand le réseau change.",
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
   "Faux : les rôles sont inversés.",
   "Faux : un routeur fait les deux, partout.",
   "Faux : les deux fonctions sont dans le routeur. Un switch (commutateur) ordinaire ne lit pas l'adresse IP.",
   "Juste : le premier lit la table, le second la prépare."
  ],
  "fiche": "ip--01-role"
 },
 {
  "id": "rou-17",
  "category": "routage",
  "theme": "Histoire",
  "question": "Vers 1979, ARPANET a remplacé son protocole distance vector (vecteur de distances) par un protocole link state (état de liens). Pourquoi ?",
  "explanation": "Le nouvel algorithme demandait environ trois fois plus de mémoire. Ses auteurs ont jugé ce coût acceptable, car il réagissait bien mieux aux pannes.",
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
   "Faux : ce besoin est venu plus tard, avec BGP.",
   "Faux : c'est le passage à IPv6, bien plus récent.",
   "Faux : le link state demande au contraire plus de mémoire.",
   "Juste : la croissance du réseau aggravait les deux problèmes."
  ],
  "fiche": "routage--01-principe-et-histoire"
 },
 {
  "id": "rou-18",
  "category": "routage",
  "theme": "Distance vector",
  "question": "Des routeurs distance vector (vecteur de distances) échangent leurs annonces dans un ordre quelconque, sans horloge commune. Le réseau est stable. Que peut-on dire du résultat final ?",
  "explanation": "Les bonnes nouvelles se propagent vite. Ce sont les pannes qui posent problème.",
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
   "Faux : aucune synchronisation n'est nécessaire.",
   "Juste : chaque routeur refait son calcul à chaque annonce, jusqu'à ce que plus rien ne change.",
   "Faux : seul le nombre d'étapes peut changer.",
   "Faux : ils reçoivent aussi toutes les annonces."
  ],
  "fiche": "routage--02-vecteur-de-distances"
 },
 {
  "id": "acc-01",
  "category": "acces",
  "theme": "Partage du médium",
  "question": "Quatre stations se partagent un canal. Une seule obtient tout le débit. Que vaut l'indice d'équité de Jain ?",
  "explanation": "L'indice (Σx)² / (N·Σx²) va de 1/N, quand une station prend tout, à 1, quand toutes ont le même débit.",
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
   "Faux : l'indice ne descend jamais sous 1/N.",
   "Faux : ce serait le cas si deux stations se partageaient tout également.",
   "Faux : cette valeur correspond à une équité parfaite.",
   "Juste : F = x² / (4·x²) = 1/4, la valeur minimale pour 4 stations."
  ],
  "fiche": "acces--03-partager-un-medium"
 },
 {
  "id": "acc-02",
  "category": "acces",
  "theme": "Partage du médium",
  "question": "Avec TDMA, chaque station d'un canal partagé émet dans son propre slot (tranche de temps). Dans quelle situation cette méthode est-elle le plus efficace ?",
  "explanation": "TDMA attribue un slot fixe à chacun. C'est idéal si chacun le remplit, et un gâchis dans le cas contraire.",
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
   "Juste : aucun slot n'est perdu et il n'y a pas de collision.",
   "Faux : elle reste limitée à son slot.",
   "Faux : il faudrait recalculer la répartition en permanence.",
   "Faux : la plupart des slots resteraient vides."
  ],
  "fiche": "acces--03-partager-un-medium"
 },
 {
  "id": "acc-03",
  "category": "acces",
  "theme": "ALOHA",
  "question": "Avec pure ALOHA (ALOHA pur), une station émet dès qu'elle a une trame, sans écouter le canal. Pourquoi la période pendant laquelle une autre trame peut provoquer une collision dure-t-elle deux durées de trame ?",
  "explanation": "Avec une trame émise à t, les débuts dangereux vont de t − 1 à t + 1. Avec slotted ALOHA (ALOHA discrétisé), le danger se limite au même slot.",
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
   "Juste : une durée avant et une durée après donnent deux durées de trame.",
   "Faux : l'acquittement n'entre pas dans ce calcul.",
   "Faux : ALOHA ne réémet qu'après un échec.",
   "Faux : cette contrainte concerne la détection de collision de CSMA/CD."
  ],
  "fiche": "acces--04-aloha"
 },
 {
  "id": "acc-04",
  "category": "acces",
  "theme": "ALOHA",
  "question": "Avec slotted ALOHA (ALOHA discrétisé), les stations n'émettent qu'au début d'un slot (tranche de temps). Quel est le débit maximal théorique, avec un grand nombre de stations ?",
  "explanation": "S = G·e^(−G) est maximal pour G = 1 et vaut 1/e ≈ 0,368, soit le double de pure ALOHA.",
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
   "Juste : c'est 1/e, avec e ≈ 2,718. On l'atteint quand une trame part en moyenne dans chaque slot (G = 1).",
   "Faux : ce serait 2/e, un doublement appliqué à la mauvaise variante.",
   "Faux : aucune des deux variantes n'atteint cette valeur dans ce modèle.",
   "Faux : c'est 1/(2e), le maximum de pure ALOHA (ALOHA pur)."
  ],
  "fiche": "acces--04-aloha"
 },
 {
  "id": "acc-05",
  "category": "acces",
  "theme": "ALOHA",
  "question": "Dans un réseau pure ALOHA (ALOHA pur), G est le nombre moyen de trames émises par durée de trame. Le réseau fonctionne à G = 1, et la charge augmente encore. Que fait le débit utile ?",
  "explanation": "S = G·e^(−2G) décroît au-delà de G = 0,5. C'est pourquoi un réseau à contention a besoin d'un mécanisme de backoff (recul).",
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
   "Faux : les trames ajoutées en détruisent d'autres.",
   "Faux : ce maximum est celui de slotted ALOHA (ALOHA discrétisé).",
   "Juste : le maximum est atteint à G = 0,5.",
   "Faux : la courbe redescend au lieu de former un plateau."
  ],
  "fiche": "acces--04-aloha"
 },
 {
  "id": "acc-06",
  "category": "acces",
  "theme": "ALOHA",
  "question": "N stations toujours actives utilisent slotted ALOHA (ALOHA discrétisé). Quelle probabilité d'émission par slot (tranche de temps) maximise l'utilisation ?",
  "explanation": "U = N·p·(1−p)^(N−1). La dérivée s'annule pour p = 1/N.",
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
   "Faux : avec beaucoup de stations, presque tous les slots seraient en collision.",
   "Faux : les stations seraient trop prudentes et laisseraient trop de slots vides.",
   "Faux : c'est la limite de l'utilisation, pas la probabilité à choisir.",
   "Juste : en moyenne, une seule station émet par slot."
  ],
  "fiche": "acces--04-aloha"
 },
 {
  "id": "acc-07",
  "category": "acces",
  "theme": "ALOHA",
  "question": "Slotted ALOHA (ALOHA discrétisé) fonctionne à son point optimal, avec beaucoup de stations. Quelle part des slots (tranches de temps) reste vide ?",
  "explanation": "À G = 1 : 37 % de succès, 37 % de slots vides et 26 % de collisions. Réduire les slots vides augmenterait les collisions.",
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
   "Faux : c'est la part totale des slots sans succès.",
   "Faux : c'est le débit maximal de pure ALOHA (ALOHA pur).",
   "Faux : c'est la part des slots en collision.",
   "Juste : e^(−1), autant que de slots réussis."
  ],
  "fiche": "acces--04-aloha"
 },
 {
  "id": "acc-08",
  "category": "acces",
  "theme": "Stabilisation",
  "question": "Sur un canal partagé, une station dont la trame a subi une collision applique le binary exponential backoff (recul exponentiel binaire). Que règle ce mécanisme ?",
  "explanation": "Après chaque collision, la fenêtre de tirage double, ce qui divise environ par deux la probabilité d'émettre dans un slot (tranche de temps) donné.",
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
   "Juste : chaque échec indique que le nombre de stations actives était sous-estimé.",
   "Faux : la taille n'est pas modifiée par ce mécanisme.",
   "Faux : aucun ordre n'est imposé, le tirage reste aléatoire.",
   "Faux : aucun lien avec la puissance."
  ],
  "fiche": "acces--05-stabilisation"
 },
 {
  "id": "acc-09",
  "category": "acces",
  "theme": "Stabilisation",
  "question": "Sur un canal partagé, une station vient de réussir et garde une forte probabilité d'émission. Les autres, après des collisions, ont beaucoup réduit la leur. Comment s'appelle cette domination de la première station ?",
  "explanation": "Une borne haute sur la probabilité d'émission réduit cet effet. Une borne basse évite la famine des autres stations. En radio, la même expression désigne aussi un récepteur qui lit le signal le plus fort malgré une collision.",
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
   "Juste : cet effet (effet de capture) apparaît quand une station monopolise le canal pendant un moment.",
   "Faux : cette station (cachée) pose un problème de portée radio, pas de backoff (recul).",
   "Faux : c'est ce que subissent les stations perdantes, pas la domination de l'autre.",
   "Faux : cette station (exposée) pose un problème de portée radio : elle se tait alors qu'elle ne gênerait personne."
  ],
  "fiche": "acces--05-stabilisation"
 },
 {
  "id": "acc-10",
  "category": "acces",
  "theme": "CSMA",
  "question": "Avec CSMA, une station écoute le canal avant d'émettre. Que fait une station CSMA non persistante quand elle le trouve occupé ?",
  "explanation": "Le non persistant échange du délai contre moins de collisions à forte charge.",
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
   "Faux : aucune variante de CSMA ne fait cela.",
   "Faux : c'est la variante 1-persistante.",
   "Faux : c'est la variante p-persistante, avec des slots (tranches de temps).",
   "Juste : elle évite ainsi de partir en même temps que les autres."
  ],
  "fiche": "acces--06-csma"
 },
 {
  "id": "acc-11",
  "category": "acces",
  "theme": "CSMA",
  "question": "Avec CSMA, une station écoute le canal avant d'émettre. Pourquoi des collisions restent-elles possibles ?",
  "explanation": "L'écoute réduit le risque sans l'annuler. Il dépend surtout du rapport entre le délai de propagation et la durée d'une trame.",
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
   "Juste : le délai de propagation fausse l'écoute.",
   "Faux : c'est l'inverse, elles écoutent juste avant d'émettre.",
   "Juste : elles peuvent démarrer ensemble.",
   "Faux : une collision vient de deux signaux simultanés, quelles que soient les adresses."
  ],
  "fiche": "acces--06-csma"
 },
 {
  "id": "acc-12",
  "category": "acces",
  "theme": "Ethernet",
  "question": "Sur Ethernet partagé, une trame vient de subir sa 3e collision de suite. Parmi combien de valeurs la station tire-t-elle son attente ?",
  "explanation": "Après la n-ième collision, K est tiré de 0 à 2^m − 1 avec m = min(n, 10). L'attente vaut K × 512 temps bit.",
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
   "Faux : la fenêtre double à chaque collision, elle ne s'ajoute pas.",
   "Faux : ce maximum est atteint à partir de la 10e collision.",
   "Faux : le nombre de valeurs n'est pas égal au nombre de collisions.",
   "Juste : de 0 à 2³ − 1 = 7."
  ],
  "fiche": "acces--07-ethernet"
 },
 {
  "id": "acc-13",
  "category": "acces",
  "theme": "Ethernet",
  "question": "Sur Ethernet partagé, une station écoute le câble pendant qu'elle émet pour détecter les collisions. Pourquoi une trame doit-elle mesurer au moins 64 octets ?",
  "explanation": "À 10 Mbit/s, 512 bits durent 51,2 µs. Une trame plus courte pourrait être terminée avant que la collision ne soit perçue.",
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
   "Faux : le padding (bourrage) ne sert pas à améliorer ce rapport.",
   "Faux : la détection ne dépend pas de ce minimum.",
   "Faux : l'adresse se trouve dans les premiers octets.",
   "Juste : la durée de la trame doit couvrir l'aller-retour."
  ],
  "fiche": "acces--07-ethernet"
 },
 {
  "id": "acc-14",
  "category": "acces",
  "theme": "Wi-Fi",
  "question": "Les stations A et C sont hors de portée l'une de l'autre, mais la station B les entend toutes deux. A et C émettent vers B en même temps. Quel mécanisme vise ce problème ?",
  "explanation": "C'est le problème de la hidden station (station cachée). La réponse du récepteur prévient les stations que l'émetteur ne peut pas atteindre.",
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
   "Faux : A n'entendra jamais C, quelle que soit la durée.",
   "Faux : il synchronise l'horloge et ne règle pas l'accès au canal.",
   "Faux : A et C ne peuvent pas détecter une collision qui a lieu chez B.",
   "Juste : C entend le CTS de B et se tait pendant la durée annoncée."
  ],
  "fiche": "acces--08-wifi"
 },
 {
  "id": "acc-15",
  "category": "acces",
  "theme": "Wi-Fi",
  "question": "En Wi-Fi, une station a trouvé le canal occupé et a tiré un décompte au hasard. Que devient ce décompte si le canal est de nouveau occupé avant la fin ?",
  "explanation": "Seuls les slots (tranches de temps) libres sont décomptés. Une station qui attend depuis longtemps finit donc par passer.",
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
   "Faux : elle provoquerait une collision certaine.",
   "Juste : la station conserve ainsi l'avantage de l'attente déjà faite.",
   "Faux : plusieurs stations arriveraient à zéro pendant la trame et partiraient ensemble."
  ],
  "fiche": "acces--08-wifi"
 },
 {
  "id": "acc-16",
  "category": "acces",
  "theme": "Wi-Fi",
  "question": "En Wi-Fi, SIFS et DIFS sont deux durées d'attente. Pourquoi un récepteur attend-il seulement un SIFS avant d'envoyer son ACK ?",
  "explanation": "La priorité entre trames passe par la durée des silences : plus l'attente est courte, plus la trame est prioritaire.",
  "source": "IEEE 802.11-2020, article 10.3",
  "level": "avance",
  "options": [
   "Pour laisser à l'émetteur le temps de détecter une collision",
   "Pour doubler la fenêtre de contention de ses voisines",
   "Pour que les hidden stations (stations cachées) aient le temps d'émettre",
   "Pour passer avant les stations qui attendent un DIFS"
  ],
  "answers": [
   3
  ],
  "options_explanations": [
   "Faux : l'émetteur ne détecte pas de collision, il attend l'ACK.",
   "Faux : cette fenêtre dépend de leurs propres échecs.",
   "Faux : au contraire, on veut qu'elles se taisent.",
   "Juste : l'intervalle plus court donne la priorité à l'acquittement."
  ],
  "fiche": "acces--08-wifi"
 },
 {
  "id": "acc-17",
  "category": "acces",
  "theme": "Token Ring",
  "question": "Sur un réseau Token Ring (anneau à jeton), seule la station qui détient le jeton peut émettre. Dans quel cas cette méthode a-t-elle un net avantage sur Ethernet partagé ?",
  "explanation": "Le jeton supprime les collisions et borne l'attente. En échange, il faut surveiller le jeton et l'attendre même quand le canal est libre.",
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
   "Faux : la perte du jeton bloque l'anneau.",
   "Faux : elle devrait attendre le jeton pour rien.",
   "Faux : chaque changement perturbe l'anneau.",
   "Juste : chaque station est sûre de recevoir le jeton."
  ],
  "fiche": "acces--09-anneau-a-jeton"
 },
 {
  "id": "acc-18",
  "category": "acces",
  "theme": "Couche liaison",
  "question": "Quelles affirmations sur la couche liaison sont exactes ?",
  "explanation": "La couche liaison comprend aussi la mise en trames et la détection d'erreurs.",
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
   "Juste : c'est pourquoi l'appeler « couche MAC » est imprécis.",
   "Faux : elle ne connaît que le lien, et Ethernet ne garantit même pas cette étape.",
   "Juste : au-delà, la couche réseau prend le relais.",
   "Faux : c'est le rôle de la couche réseau."
  ],
  "fiche": "acces--01-situer-la-couche-liaison"
 },
 {
  "id": "acc-19",
  "category": "acces",
  "theme": "Couche liaison",
  "question": "Que fixe la MTU d'un lien ?",
  "explanation": "Sur un médium partagé, une taille maximale évite aussi qu'une station garde le canal trop longtemps.",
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
   "Juste : elle vaut 1500 octets sur Ethernet ordinaire.",
   "Faux : cette limite dépend du support physique.",
   "Faux : la MTU ne concerne que la taille des données.",
   "Faux : la taille minimale d'une trame est une autre règle. Sur Ethernet, elle vaut 64 octets."
  ],
  "fiche": "acces--02-trames-mtu-erreurs"
 },
 {
  "id": "acc-20",
  "category": "acces",
  "theme": "Switch",
  "question": "Un switch (commutateur) reçoit une trame pour une adresse MAC absente de sa table. Que fait-il ?",
  "explanation": "Il apprend les adresses en lisant l'adresse source des trames reçues. La réponse de la destination lui apprendra donc son port.",
  "source": "IEEE 802.1D-2004, articles 7.7 et 7.8",
  "level": "base",
  "options": [
   "Il l'envoie au routeur, qui connaît toutes les adresses",
   "Il la jette et prévient la machine émettrice",
   "Il l'envoie sur tous les ports, sauf celui d'arrivée",
   "Il la garde jusqu'à ce que la destination se manifeste"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : il ne sait pas ce qu'est un routeur.",
   "Faux : un switch ne renvoie pas d'erreur à l'émetteur.",
   "Juste : c'est le flooding (inondation), la destination la recevra si elle est là.",
   "Faux : il n'attend pas pour relayer."
  ],
  "fiche": "acces--01-situer-la-couche-liaison"
 },
 {
  "id": "acc-21",
  "category": "acces",
  "theme": "Couche liaison",
  "question": "Du point de vue d'IP, qu'est-ce qu'un lien ?",
  "explanation": "Plusieurs switches (commutateurs) reliés entre eux forment donc un seul lien pour IP.",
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
   "Faux : c'est une notion de la couche transport.",
   "Faux : un chemin peut traverser plusieurs liens.",
   "Faux : un lien peut réunir beaucoup de machines, avec ou sans fil.",
   "Juste : un paquet y circule sans que son TTL diminue."
  ],
  "fiche": "acces--01-situer-la-couche-liaison"
 },
 {
  "id": "acc-22",
  "category": "acces",
  "theme": "Couche liaison",
  "question": "Pourquoi l'expression « adresse MAC » est-elle jugée imprécise ?",
  "explanation": "L'expression reste d'usage courant, y compris ici. Il suffit de savoir ce qu'elle désigne.",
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
   "Juste : « adresse de couche liaison » est plus exact.",
   "Faux : c'est la structure d'une adresse IP.",
   "Faux : son début peut indiquer le fabricant, mais l'adresse entière désigne une interface.",
   "Faux : chaque interface a au contraire la sienne."
  ],
  "fiche": "acces--01-situer-la-couche-liaison"
 },
 {
  "id": "acc-23",
  "category": "acces",
  "theme": "Trames et erreurs",
  "question": "Que fait une carte Ethernet quand le code de contrôle d'une trame reçue est faux ?",
  "explanation": "Le code est à la fin de la trame. Le récepteur refait le calcul, puis compare. Si le résultat diffère, il sait qu'il y a une erreur, mais pas où.",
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
   "Faux : Ethernet n'a pas d'acquittement, contrairement au Wi-Fi.",
   "Juste : une couche supérieure, comme TCP, retransmettra si besoin.",
   "Faux : une trame corrompue n'est pas remise à IP.",
   "Faux : ce code sert à détecter, pas à corriger."
  ],
  "fiche": "acces--02-trames-mtu-erreurs"
 },
 {
  "id": "acc-24",
  "category": "acces",
  "theme": "Trames et erreurs",
  "question": "Un code ajoute des bits à un message pour repérer ou corriger les erreurs. Sa distance de Hamming minimale est de 3. Que garantit-il ?",
  "explanation": "Un simple bit de parité donne une distance de 2 : il détecte une erreur, sans pouvoir la corriger.",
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
   "Faux : 3 bits faux peuvent mener à un autre mot valide.",
   "Faux : une distance de 3 permet déjà de corriger 1 bit.",
   "Faux : ces valeurs dépassent la distance du code.",
   "Juste : on détecte d − 1 erreurs, ou bien on en corrige (d − 1) / 2, arrondi en dessous."
  ],
  "fiche": "acces--02-trames-mtu-erreurs"
 },
 {
  "id": "acc-25",
  "category": "acces",
  "theme": "Trames et erreurs",
  "question": "Un lien peut corriger les erreurs à l'arrivée grâce à des bits ajoutés, ou retransmettre les trames fausses. Quand préfère-t-on la correction ?",
  "explanation": "Un lien par satellite ou par radio utilise souvent des codes correcteurs. L'Ethernet classique sur câble, où les erreurs sont rares, se contente de détecter.",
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
   "Faux : ces codes ne protègent pas le secret.",
   "Juste : attendre une nouvelle copie coûterait trop de temps.",
   "Faux : la redondance ajoutée à chaque trame serait gaspillée.",
   "Faux : pour corriger, il faut d'abord détecter."
  ],
  "fiche": "acces--02-trames-mtu-erreurs"
 },
 {
  "id": "acc-26",
  "category": "acces",
  "theme": "Trames et erreurs",
  "question": "Sur un lien, un octet spécial marque le début et la fin de chaque trame. Que faire si cet octet apparaît dans les données ?",
  "explanation": "Le récepteur retrouve ainsi les limites de chaque trame, quel que soit son contenu. Dans la RFC 1662, l'octet protégé est en plus modifié, puis rétabli à l'arrivée.",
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
   "Juste : c'est le byte stuffing (remplissage d'octets).",
   "Faux : le récepteur ne pourrait pas le retrouver.",
   "Faux : toutes les données doivent pouvoir être envoyées.",
   "Faux : l'octet resterait à transmettre."
  ],
  "fiche": "acces--02-trames-mtu-erreurs"
 },
 {
  "id": "acc-27",
  "category": "acces",
  "theme": "MTU et fragmentation",
  "question": "Un paquet IPv4 trop grand pour un lien a été coupé en fragments par un routeur. Où est-il réassemblé ?",
  "explanation": "Si un seul fragment se perd, tout le paquet est perdu.",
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
   "Faux : il ne voit pas forcément tous les fragments.",
   "Juste : les fragments peuvent prendre des chemins différents.",
   "Faux : un switch (commutateur) ne traite pas les paquets IP.",
   "Faux : rien n'oblige tous les fragments à passer par lui."
  ],
  "fiche": "acces--02-trames-mtu-erreurs"
 },
 {
  "id": "acc-28",
  "category": "acces",
  "theme": "MTU et fragmentation",
  "question": "Un paquet IPv6 est trop grand pour le lien suivant. Que fait le routeur ?",
  "explanation": "C'est la base de la path MTU discovery (découverte de la taille maximale). Bloquer ces messages provoque des pannes difficiles à comprendre.",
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
   "Faux : la source ne pourrait pas découvrir la bonne taille.",
   "Faux : en IPv6, seule la source peut fragmenter.",
   "Faux : IPv6 ne prévoit pas cette opération.",
   "Juste : la source réduit alors la taille de ses paquets."
  ],
  "fiche": "acces--02-trames-mtu-erreurs"
 },
 {
  "id": "acc-29",
  "category": "acces",
  "theme": "Partage du médium",
  "question": "Plusieurs stations partagent un même canal. Quel protocole d'accès évite les collisions par construction ?",
  "explanation": "On distingue deux familles : le partage réglé, sans collision (TDMA, FDMA, jeton), et la contention (ALOHA, CSMA).",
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
   "Juste : dans ce réseau (anneau à jeton), seule la station qui détient le jeton émet.",
   "Faux : il détecte les collisions, il ne les empêche pas.",
   "Faux : deux stations peuvent choisir le même slot (tranche de temps).",
   "Faux : deux stations peuvent démarrer ensemble quand le canal se libère."
  ],
  "fiche": "acces--03-partager-un-medium"
 },
 {
  "id": "atk-01",
  "category": "securite",
  "theme": "Configuration du réseau",
  "question": "Une machine se branche sur un réseau et demande une adresse IP avec DHCP. Dans quel ordre les messages sont-ils échangés ?",
  "explanation": "Le client reçoit aussi l'adresse du routeur de sortie et celle des résolveurs DNS.",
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
   "Faux : le client doit d'abord découvrir les serveurs.",
   "Faux : le client ne peut pas choisir avant d'avoir reçu une offre.",
   "Juste : le client cherche, le serveur propose, le client choisit, le serveur confirme.",
   "Faux : le serveur ne propose rien sans avoir été sollicité."
  ],
  "fiche": "securite--01-configuration-du-reseau"
 },
 {
  "id": "atk-02",
  "category": "securite",
  "theme": "Configuration du réseau",
  "question": "Un attaquant installe un faux serveur DHCP sur un réseau local. Que peut-il imposer aux victimes ?",
  "explanation": "Le client n'a aucun moyen simple de reconnaître le vrai serveur. Il accepte souvent la première offre reçue.",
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
   "Juste : il choisit alors les adresses rendues pour chaque nom.",
   "Faux : DHCP ne modifie pas cette liste.",
   "Faux : DHCP configure IP, pas l'adresse de la carte.",
   "Juste : tout le trafic vers l'extérieur passe alors par lui."
  ],
  "fiche": "securite--01-configuration-du-reseau"
 },
 {
  "id": "atk-03",
  "category": "securite",
  "theme": "Configuration du réseau",
  "question": "Un attaquant branche un faux serveur DHCP sur une prise du réseau de l'entreprise. Quelle mesure le bloque ?",
  "explanation": "Le switch connaît le port du vrai serveur. Il jette les offres venues d'ailleurs.",
  "source": "RFC 7513 ; documentation Cisco IOS, DHCP Snooping",
  "level": "avance",
  "no_expand": [
   "IOS"
  ],
  "options": [
   "N'accepter les offres DHCP que sur les ports désignés du switch (commutateur)",
   "Allonger la durée des baux distribués par le vrai serveur",
   "Chiffrer les réponses du résolveur DNS avec TLS",
   "Interdire tout broadcast (diffusion) sur tous les ports du switch"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : c'est le DHCP snooping (surveillance des baux).",
   "Faux : un nouvel arrivant peut toujours être trompé.",
   "Faux : l'attaque a lieu avant, au moment de la configuration.",
   "Faux : cela casserait DHCP et d'autres services légitimes."
  ],
  "fiche": "securite--01-configuration-du-reseau"
 },
 {
  "id": "atk-04",
  "category": "securite",
  "theme": "Attaques sur le chemin",
  "question": "Deux machines échangent des données sans chiffrement. Où doit se trouver un attaquant pour lire et modifier le plus facilement leurs échanges ?",
  "explanation": "Un Wi-Fi ouvert place facilement un attaquant dans cette position.",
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
   "Juste : il peut lire les numéros de séquence et répondre au bon moment.",
   "Faux : ce site peut tromper un visiteur distrait, mais il ne voit pas passer le trafic du vrai serveur.",
   "Faux : une adresse proche ne montre pas le trafic.",
   "Faux : il doit deviner ce qu'il ne voit pas."
  ],
  "fiche": "securite--02-attaques-sur-tcp"
 },
 {
  "id": "atk-05",
  "category": "securite",
  "theme": "Attaques sur TCP",
  "question": "Un segment TCP peut porter le flag (drapeau) RST. Hors de toute attaque, à quoi sert-il ?",
  "explanation": "Un RST accepté ferme la connexion aussitôt, sans attendre les données en route.",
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
   "Faux : une nouvelle ouverture commence par un SYN.",
   "Faux : c'est le rôle du FIN.",
   "Faux : TCP le fait avec ses ACK et ses délais.",
   "Juste : par exemple après le redémarrage d'une machine."
  ],
  "fiche": "securite--02-attaques-sur-tcp"
 },
 {
  "id": "atk-06",
  "category": "securite",
  "theme": "Attaques sur TCP",
  "question": "Deux machines ont une connexion TCP ouverte. Que doit connaître un attaquant pour la couper avec un faux segment RST ?",
  "explanation": "Un RST dont le numéro est seulement proche déclenche une vérification dans les versions récentes de TCP. Cela gêne surtout les attaquants hors du chemin.",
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
   "Faux : TCP ne connaît pas les utilisateurs.",
   "Juste : il les lit facilement s'il est sur le chemin.",
   "Faux : le RST est traité par TCP, sous le chiffrement.",
   "Faux : elle n'intervient pas dans l'acceptation d'un RST."
  ],
  "fiche": "securite--02-attaques-sur-tcp"
 },
 {
  "id": "atk-07",
  "category": "securite",
  "theme": "Attaques sur TCP",
  "question": "Une connexion HTTPS, transportée par TCP, traverse un réseau hostile. Contre quoi TLS ne protège-t-il pas ?",
  "explanation": "L'en-tête TCP n'est pas protégé. Un attaquant peut donc interrompre l'échange, sans pouvoir le lire ni le modifier.",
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
   "Faux : les données sont chiffrées.",
   "Faux : le navigateur affiche un avertissement.",
   "Juste : TLS protège les données transportées, pas l'en-tête TCP, où se trouve le flag (drapeau) RST.",
   "Faux : une donnée altérée est détectée et rejetée."
  ],
  "fiche": "securite--02-attaques-sur-tcp"
 },
 {
  "id": "atk-08",
  "category": "securite",
  "theme": "Attaques sur TCP",
  "question": "Un attaquant sur le chemin injecte une fausse réponse HTTP, de même longueur que la vraie, avant celle du serveur. Que devient la vraie réponse ?",
  "explanation": "Pour TCP, seuls les numéros comptent. Seules des données authentifiées, par exemple avec TLS, révèlent la fraude.",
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
   "Faux : rien ne lui permet de distinguer les deux.",
   "Faux : la situation ressemble à une retransmission ordinaire.",
   "Juste : ses numéros de séquence sont déjà considérés comme reçus.",
   "Faux : un même numéro de séquence n'est livré qu'une fois."
  ],
  "fiche": "securite--02-attaques-sur-tcp"
 },
 {
  "id": "atk-09",
  "category": "securite",
  "theme": "Lien local",
  "question": "Que cherche un attaquant qui envoie des milliers de fausses adresses MAC à un switch (commutateur) ?",
  "explanation": "Une destination absente de la table est envoyée partout. Cette attaque s'appelle MAC flooding (inondation d'adresses). La port security, qui limite le nombre d'adresses par port, bloque l'attaque.",
  "source": "IEEE 802.1D-2004, article 7.9 ; documentation Cisco IOS, Port Security",
  "level": "base",
  "no_expand": [
   "IOS"
  ],
  "options": [
   "Remplir sa table pour que les trames partent sur tous les ports",
   "Remplacer l'adresse MAC du routeur sur chaque machine",
   "Faire redémarrer le switch sans configuration",
   "Épuiser les adresses IP du serveur DHCP"
  ],
  "answers": [
   0
  ],
  "options_explanations": [
   "Juste : il peut alors observer le trafic des autres.",
   "Faux : c'est l'ARP spoofing (empoisonnement).",
   "Faux : la configuration n'est pas effacée par cette attaque.",
   "Faux : c'est une autre attaque, avec de fausses demandes de bail."
  ],
  "fiche": "securite--03-proteger-le-lien-local"
 },
 {
  "id": "atk-10",
  "category": "securite",
  "theme": "Lien local",
  "question": "Sur un réseau local, un attaquant se fait passer pour le routeur en envoyant de fausses réponses ARP. Pourquoi cet ARP spoofing (empoisonnement) fonctionne-t-il ?",
  "explanation": "Un switch (commutateur) peut comparer les réponses ARP aux baux DHCP connus, et jeter les fausses.",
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
   "Faux : ARP n'utilise pas le DNS.",
   "Faux : elles expirent, mais l'attaquant les renouvelle.",
   "Faux : ARP ne transporte aucun secret.",
   "Juste : l'attaquant associe sa propre adresse MAC à l'adresse IP du routeur."
  ],
  "fiche": "securite--03-proteger-le-lien-local"
 },
 {
  "id": "atk-11",
  "category": "securite",
  "theme": "Lien local",
  "question": "Que fait l'authentification 802.1X sur une prise réseau ?",
  "explanation": "Le même principe sert en Wi-Fi d'entreprise. Il évite qu'une prise oubliée dans un couloir donne accès au réseau.",
  "source": "IEEE 802.1X-2020, article 6",
  "level": "avance",
  "options": [
   "Elle chiffre toutes les trames qui passent par cette prise",
   "Elle coupe le port quand le trafic dépasse un seuil",
   "Elle bloque le port tant que la machine n'est pas authentifiée",
   "Elle limite le port à une seule adresse MAC inscrite à la main"
  ],
  "answers": [
   2
  ],
  "options_explanations": [
   "Faux : le chiffrement relève d'un autre mécanisme.",
   "Faux : c'est une limitation de débit.",
   "Juste : un serveur central vérifie l'identité.",
   "Faux : c'est le filtrage par adresse, facile à contourner."
  ],
  "fiche": "securite--03-proteger-le-lien-local"
 },
 {
  "id": "atk-12",
  "category": "securite",
  "theme": "VLAN",
  "question": "Deux machines sont sur le même switch (commutateur), mais dans des VLAN différents. Comment communiquent-elles ?",
  "explanation": "Ce passage obligé permet de filtrer le trafic, par exemple entre les invités et les serveurs.",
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
   "Juste : chaque VLAN se comporte comme un réseau local séparé.",
   "Faux : un broadcast (diffusion) reste dans son VLAN.",
   "Faux : c'est possible si un routeur l'autorise.",
   "Faux : le switch isole justement les VLAN."
  ],
  "fiche": "securite--04-vlan"
 },
 {
  "id": "atk-13",
  "category": "securite",
  "theme": "VLAN",
  "question": "Un lien relie deux switches (commutateurs) et transporte plusieurs VLAN. Comment le second sait-il à quel VLAN appartient une trame ?",
  "explanation": "Un tel lien est souvent appelé « trunk ». Avec 12 bits, on peut numéroter 4094 VLAN utilisables.",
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
   "Faux : un switch n'a pas besoin de lire l'adresse IP.",
   "Juste : dans ce tag (étiquette), le numéro occupe 12 bits.",
   "Faux : le tag évite justement cela.",
   "Faux : une adresse MAC désigne une carte réseau. Elle ne contient aucun numéro de VLAN."
  ],
  "fiche": "securite--04-vlan"
 },
 {
  "id": "atk-14",
  "category": "securite",
  "theme": "Failles",
  "question": "En 2014, la faille Heartbleed d'OpenSSL permettait de lire la mémoire de serveurs web à distance. Quelle erreur l'a rendue possible ?",
  "explanation": "Des clés privées pouvaient fuiter, sans trace visible. La faille touchait OpenSSL, très répandu.",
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
   "Faux : les données fuyaient depuis la mémoire.",
   "Faux : le chiffrement n'était pas en cause.",
   "Juste : il renvoyait alors aussi le contenu voisin de sa mémoire.",
   "Faux : les certificats n'étaient pas en cause."
  ],
  "fiche": "securite--05-anatomie-d-une-attaque"
 },
 {
  "id": "atk-15",
  "category": "securite",
  "theme": "Failles",
  "question": "Une entreprise installe le même logiciel sur toutes ses machines : c'est une monoculture. Quel est le risque pour la sécurité ?",
  "explanation": "Heartbleed l'a montré : une seule erreur dans OpenSSL a rendu vulnérables beaucoup de serveurs web en même temps.",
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
   "Juste : tous utilisent le même code.",
   "Faux : les mises à jour se font machine par machine.",
   "Faux : elles ont le même logiciel, mais fonctionnent chacune de leur côté.",
   "Faux : c'est un risque commercial, pas une faille."
  ],
  "fiche": "securite--05-anatomie-d-une-attaque"
 },
 {
  "id": "atk-16",
  "category": "securite",
  "theme": "Anatomie d'une attaque",
  "question": "Sur un Wi-Fi d'hôtel, un attaquant coupe sans cesse le VPN de sa cible. Quel est son but le plus probable ?",
  "explanation": "Une attaque réussie enchaîne souvent des étapes simples et compte sur la fatigue ou la hâte de la personne visée.",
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
   "Faux : la coupure vise une seule victime.",
   "Faux : une coupure ne révèle pas la clé.",
   "Juste : son trafic devient alors exploitable.",
   "Faux : le certificat ne dépend pas des coupures."
  ],
  "fiche": "securite--05-anatomie-d-une-attaque"
 },
 {
  "id": "atk-17",
  "category": "securite",
  "theme": "Anatomie d'une attaque",
  "question": "Quelle habitude protège le mieux sur un Wi-Fi public ?",
  "explanation": "Il faut aussi que les requêtes DNS passent dans le VPN. Si le Wi-Fi impose d'abord une page de connexion, n'y saisis aucun mot de passe et n'ouvre rien d'autre avant le VPN.",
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
   "Faux : n'importe qui peut donner ce nom à son Wi-Fi.",
   "Faux : une copie peut être identique à l'original.",
   "Faux : il peut installer un résolveur ou une autorité malveillants.",
   "Juste : une erreur du VPN peut signaler une attaque."
  ],
  "fiche": "securite--05-anatomie-d-une-attaque"
 },
 {
  "id": "atk-18",
  "category": "securite",
  "theme": "DMZ",
  "question": "Une entreprise isole certains serveurs dans une DMZ, entre Internet et son réseau interne. Lesquels ?",
  "explanation": "Si un serveur de la DMZ est compromis, le réseau interne reste derrière une seconde barrière.",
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
   "Juste : par exemple un site web public ou un relais de messagerie.",
   "Faux : une DMZ héberge des services actifs.",
   "Faux : ils sont au contraire protégés et surveillés.",
   "Faux : ils restent à l'intérieur, hors d'atteinte directe."
  ],
  "fiche": "securite--06-pare-feu-et-dmz"
 },
 {
  "id": "atk-19",
  "category": "securite",
  "theme": "DMZ",
  "question": "Un serveur web public, placé dans une DMZ, enregistre les commandes des clients. Quel est le moyen le plus sûr de les transmettre au réseau interne ?",
  "explanation": "On peut aussi chiffrer les commandes avec une clé publique. Le serveur exposé ne garde alors aucun moyen de les relire.",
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
   "Faux : l'attaquant utiliserait le même accès.",
   "Juste : aucune connexion ne part de la DMZ vers l'intérieur.",
   "Faux : s'il est compromis, il atteint directement cette base.",
   "Faux : cela ouvre une porte dans le mauvais sens."
  ],
  "fiche": "securite--06-pare-feu-et-dmz"
 },
 {
  "id": "atk-20",
  "category": "securite",
  "theme": "DMZ",
  "question": "Qu'est-ce qui distingue un pare-feu stateful (à états) d'un simple filtre de paquets ?",
  "explanation": "Un simple filtre juge chaque paquet séparément, d'après ses adresses et ses ports.",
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
   "Juste : une réponse n'est admise que si une demande est partie.",
   "Faux : c'est une fonction de capture.",
   "Faux : c'est la fonction d'un NAT.",
   "Faux : c'est une fonction de filtrage applicatif."
  ],
  "fiche": "securite--06-pare-feu-et-dmz"
 },
 {
  "id": "atk-21",
  "category": "securite",
  "theme": "VPN",
  "question": "Une personne en télétravail accède au réseau de son entreprise par un VPN. Comment le VPN transporte-t-il ses paquets IP ?",
  "explanation": "À l'arrivée, le serveur déchiffre, extrait le paquet d'origine et le remet sur le réseau interne.",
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
   "Faux : le paquet extérieur suit le routage ordinaire.",
   "Faux : le but est justement d'utiliser Internet.",
   "Faux : la destination d'origine serait perdue.",
   "Juste : le contenu est en général chiffré avant l'envoi."
  ],
  "fiche": "securite--07-vpn"
 },
 {
  "id": "atk-22",
  "category": "securite",
  "theme": "VPN",
  "question": "Pourquoi un VPN utilise-t-il des clés symétriques pour chiffrer les données, après une authentification à clé publique ?",
  "explanation": "Le renouvellement régulier des clés limite les dégâts si l'une d'elles est découverte.",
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
   "Faux : les signatures à clé publique servent justement à cela.",
   "Faux : il ne dépend pas des adresses.",
   "Juste : les clés sont négociées au début, puis renouvelées.",
   "Faux : il repose au contraire sur une clé partagée."
  ],
  "fiche": "securite--07-vpn"
 },
 {
  "id": "atk-23",
  "category": "securite",
  "theme": "VPN",
  "question": "Un logiciel VPN crée sur l'ordinateur une interface réseau virtuelle, de type TUN ou TAP. Quelle est la différence ?",
  "explanation": "Ce sont des interfaces logicielles : ce qu'on y envoie est remis à un programme, comme un client VPN.",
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
   "Juste : TUN est au niveau réseau, TAP au niveau liaison.",
   "Faux : chacun peut utiliser l'une ou l'autre.",
   "Faux : les rôles sont inversés.",
   "Faux : le chiffrement est fait par le programme VPN."
  ],
  "fiche": "securite--07-vpn"
 },
 {
  "id": "atk-24",
  "category": "securite",
  "theme": "VPN",
  "question": "PPTP est un ancien protocole de VPN. Pourquoi ne faut-il plus l'utiliser ?",
  "explanation": "Des solutions plus sûres existent, comme IPsec avec IKEv2, OpenVPN ou WireGuard.",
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
   "Faux : il passe par Internet, comme les autres VPN.",
   "Faux : c'est un ancien protocole, conçu pour IPv4.",
   "Juste : un attaquant peut retrouver les secrets et entrer sur le réseau.",
   "Faux : il était au contraire très utilisé pour cela."
  ],
  "fiche": "securite--07-vpn"
 },
 {
  "id": "atk-25",
  "category": "securite",
  "theme": "VPN",
  "question": "Un ordinateur est relié au réseau interne par un VPN. Pourquoi reste-t-il un risque pour ce réseau ?",
  "explanation": "Il faut donc surveiller ces machines et limiter ce qu'elles peuvent atteindre.",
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
   "Faux : le chiffrement ne dépend pas de l'adresse.",
   "Juste : le VPN protège le transport, pas la machine.",
   "Faux : les autres machines ne dépendent pas de lui.",
   "Faux : le tunnel est chiffré, même sur un Wi-Fi public."
  ],
  "fiche": "securite--07-vpn"
 },
 {
  "id": "acr-01",
  "category": "acronymes",
  "theme": "Accès au médium",
  "question": "Dans un réseau local, que signifie MAC ?",
  "explanation": "Les adresses MAC tirent leur nom de cette sous-couche.",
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
  "explanation": "La méthode a été conçue pour Ethernet sur câble partagé.",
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
   "Faux : attendre que le canal soit libre fait déjà partie de CSMA."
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
  "explanation": "C'est la méthode d'accès de base du Wi-Fi.",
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
  "explanation": "FDMA applique la même idée aux fréquences.",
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
  "explanation": "Il permet l'écoute virtuelle : la station se tait sans même écouter le signal.",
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
  "explanation": "Le SIFS est plus court que le DIFS, ce qui donne la priorité à l'acquittement.",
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
  "explanation": "Les deux messages annoncent la durée de l'échange aux stations voisines.",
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
  "explanation": "Il fonctionnait à 100 Mbit/s. Il servait surtout de dorsale, c'est-à-dire de liaison centrale entre plusieurs réseaux locaux.",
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
  "explanation": "Ce modèle de référence compte 7 couches.",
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
  "explanation": "Il ajoute à IP des ports et un checksum (somme de contrôle), et presque rien d'autre.",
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
  "explanation": "Il fournit un flux fiable et ordonné au-dessus d'IP.",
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
  "explanation": "En IPv6, ce rôle revient à la découverte de voisins, portée par ICMP version 6.",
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
  "explanation": "La traduction des ports permet à plusieurs machines de partager une seule adresse.",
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
  "explanation": "L'abonné n'a alors plus d'adresse IPv4 publique à lui seul.",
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
  "question": "Que fait un serveur STUN ?",
  "explanation": "STUN aide à établir un chemin direct entre deux machines placées derrière des NAT.",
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
  "explanation": "Cette méthode a introduit la notation avec barre oblique, comme 10.0.0.0/8.",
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
  "explanation": "On trouve aussi Domain Name Server, qui désigne seulement un serveur de ce système.",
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
  "explanation": "Son point final, souvent omis, représente la racine.",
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
  "explanation": "Les domaines génériques, comme .com et .org, forment l'autre grande famille.",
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
  "explanation": "Il contient le numéro de version de la zone et ses durées de synchronisation.",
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
  "question": "Quel type d'enregistrement permet de trouver un nom à partir d'une adresse IP ?",
  "explanation": "C'est le sens inverse des enregistrements A et AAAA.",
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
  "explanation": "En routage, le même sigle signifie Shortest Path First.",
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
  "question": "Que signifie TTL ?",
  "explanation": "Dans l'en-tête IPv4, le même sigle compte en pratique les sauts restants.",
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
  "explanation": "Sans cet enregistrement, la zone fille est traitée comme non signée.",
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
  "explanation": "Les données de la zone, elles, sont signées par la ZSK.",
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
  "explanation": "Il contient aussi une date de début et une date de fin de validité.",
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
  "explanation": "La commande « dig +dnssec » place ce flag.",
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
  "explanation": "Elle assure aussi les fonctions de l'IANA, dont la gestion du contenu de la zone racine.",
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
  "explanation": "Un échec du serveur ou de la validation donne un autre code : SERVFAIL.",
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
  "explanation": "On lit aussi « Maximum Transfer Unit », avec le même sens.",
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
  "explanation": "Le second se calcule à partir du premier, avec une marge.",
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
  "explanation": "L'état TIME-WAIT dure deux fois cette valeur.",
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
  "explanation": "« Open » indique que la spécification est publique.",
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
  "explanation": "Chaque AS a un numéro unique, attribué par un registre régional.",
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
  "explanation": "La seconde est tirée de la première.",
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
  "explanation": "« Multiprotocole » car il peut transporter autre chose qu'IP.",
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
  "explanation": "L'adresse est prêtée pour une durée limitée, appelée bail.",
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
  "explanation": "L'image vient de la zone neutre qui sépare deux territoires.",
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
  "explanation": "Virtuel veut dire que la séparation est logique, pas physique.",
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
  "explanation": "Les deux fonctionnent ensemble dans beaucoup de VPN.",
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
  "explanation": "Leurs documents publics s'appellent des RFC.",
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
