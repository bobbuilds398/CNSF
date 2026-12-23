// Catégories du quiz et des fiches, dans l'ordre d'apprentissage. Pour en ajouter une :
// ajoute une entrée ici, puis un fichier questions/<nom>.json avec "category": "<id>",
// et lance tools/build.py.
window.QUIZ_CATEGORIES = [
  { id: "couches", title: "Communication et couches", description: "Pile, encapsulation, sablier, démultiplexage, HTTP, observation du trafic" },
  { id: "dns", title: "DNS", description: "Espace de noms, enregistrements, résolution, cache, attaques, outil dig" },
  { id: "dnssec", title: "DNSSEC", description: "Cryptographie à clé publique, chaîne de confiance, zone signée, pannes" },
  { id: "transport", title: "Couche transport", description: "Bit alterné, fenêtres, états de TCP, congestion, Tahoe, Reno, Vegas" },
  { id: "ip", title: "Couche réseau", description: "Circuits et paquets, en-tête IP, plus long préfixe, attribution, NAT" },
  { id: "routage", title: "Routage", description: "Vecteur de distances, comptage à l'infini, vecteur de chemins, état de liens" },
  { id: "acces", title: "Couche liaison", description: "Lien, trames, MTU, erreurs, ALOHA, CSMA, Ethernet, Wi-Fi" },
  { id: "securite", title: "Sécurité du réseau", description: "DHCP, TCP, ARP, VLAN, anatomie d'une attaque, DMZ, VPN" },
  { id: "acronymes", title: "Acronymes", description: "Les sigles du réseau : CSMA/CD, NAPT, OSPF, RRSIG…" }
];
