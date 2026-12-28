# Vérification

## Méthode

Les 253 questions et les fiches ont été relues par quatre relectures automatiques (IA) indépendantes. Aucun enseignant humain ne les a contrôlées.

| Relecture | Ce qu'elle cherche | Remarques |
| --- | --- | --- |
| Élève (2 relectures) | clarté, cohérence, propositions ambiguës, réponse devinable | 65 |
| Enseignant expert en réseau (2 relectures) | exactitude des réponses, des explications, des fiches et des sources | 49 |

Aucune bonne réponse n'était fausse. Les remarques portaient sur des propositions défendables, des explications inexactes, des sources à préciser et des fiches à corriger. Elles ont été traitées, quelques-unes avec une autre formulation que celle proposée.

Tous les calculs ont été refaits.

Les 56 fiches ont ensuite été réécrites, avec plus de contexte, d'explications et de schémas. Quatre nouvelles relectures automatiques les ont contrôlées, comme élève et comme enseignant, avec les 253 questions. Elles ont corrigé une quarantaine de points, dont une analogie inversée sur ARP. Les nombres des exemples sont inventés pour l'illustration.

### Relecture complète par deux personnages

Toute l'application (56 fiches, leurs schémas, 253 questions) a ensuite été relue par deux personnages joués par une IA, chacun sans voir l'avis de l'autre :

| Personnage | Ce qu'il cherche | Remarques |
| --- | --- | --- |
| Experte : 25 ans de réseau, enseigne en master | faits, calculs, schémas, réponses, notions absentes | 78, aucune grave, aucune mauvaise réponse |
| Débutant : 19 ans, n'a jamais étudié le réseau, ne peut utiliser que ce que l'application lui dit | mots inexpliqués, étapes sautées, contradictions, énoncés ambigus | 236, dont 5 graves |

Presque toutes ont été appliquées. Les deux personnages ont ensuite contrôlé les corrections. L'experte a relu tout ce qui avait changé. Le débutant a relu les 16 fiches les moins claires : elles valaient de 2 à 3 sur 5, elles valent maintenant de 3,5 à 4,5.

Restent les plus difficiles pour un débutant : la traversée de NAT, les probabilités d'ALOHA et la chaîne de confiance de DNSSEC.

Ajouts non confirmés à la source : libération anticipée du jeton à 16 Mbit/s, préambule et silence entre trames d'Ethernet, estimation de 2014 sur Heartbleed.

## Ajout du 26 décembre 2026

La fiche sur les codes de réponse DNS et ses 8 questions (dns-23 à dns-30) ont été comparées aux RFC citées et au registre des codes de l'IANA. Elles n'ont pas eu de relecture indépendante, contrairement au reste. La fréquence des codes vient d'une observation publiée par Cloudflare en février 2025.

Le 28 décembre 2026, les explications des 261 questions ont été réécrites, plus longues, avec un exemple et la raison de chaque réponse. Les bonnes réponses n'ont pas changé. Deux personnages joués par une IA, une enseignante experte et un élève débutant, ont ensuite relu les 261 questions séparément. L'experte a refait les calculs et n'a trouvé aucune bonne réponse fausse. Leurs remarques, une trentaine, ont été appliquées. Limite : une partie des sources (normes IEEE, ISO, NIST, livres, articles) a été jugée de mémoire, et les corrections n'ont pas été relues une seconde fois.

## Comparé au texte des documents, par extraits

- **RFC** : 768, 791, 826, 894, 896, 1034, 1035, 1122, 1662, 1812, 1912, 1918, 1930, 1958, 2026, 2131, 2181, 2308, 2317, 2453, 2637, 2663, 2764, 2993, 3022, 3031, 3168, 3222, 3225, 3550, 3552, 3596, 3710, 3833, 4033, 4034, 4035, 4274, 4291, 4632, 4787, 4861, 4903, 5011, 5155, 5227, 5452, 5681, 5961, 6056, 6298, 6520, 6598, 6781, 6888, 7020, 7208, 7282, 7513, 7766, 8200, 8201, 8445, 8489, 8656, 8767, 8906, 8914, 9110, 9112, 9276, 9293, 9364, 9499, 9520.
- **Articles et livres** : Abramson, 1970 ; Bartlett et al., 1969 ; Brakmo et Peterson, 1995 ; Fall et Floyd, 1996 ; Joncheray, 1995 ; Khanna et Zinky, 1989 ; Kleinrock et Tobagi, 1975 ; McQuillan et al., 1980 ; Peterson et Davie, section 2.5 ; Roberts, 1975 ; Saltzer et al., 1984.
- **Guides** : ANSSI, interconnexion à Internet, 2020 ; NIST SP 800-41, sections 2.1.2 et 3.1 ; IESG, procédure de vote ; ancres de confiance de l'IANA.
- **Tables des matières ou extraits publics** : IEEE 802, articles 5 et 8 ; IEEE 802.1D, articles 7.7 à 7.9 ; IEEE 802.1X, article 6 ; IEEE 802.3, article 4.2.3.2.5 ; ISO 7498-1, articles 6 et 7 ; ISO 9314-2, titre.

Pour les livres et les normes payantes, le contrôle porte sur la table des matières publique : le titre de la section correspond, son texte n'a pas été lu. C'est le cas de IEEE 802.3 (articles 3.2.7, 3.2.9, 4.2.3.3 et 4.4.2, édition 2017 et non 2022), de Tanenbaum et Wetherall, et de Bertsekas et Gallager.

Contrôlés aussi : Hamming ; Jain, Chiu et Hawe (référence) ; Francois et Bonaventure ; Jacobson et Karels ; Schneier et Mudge ; Geer et al. ; Norton ; Deering (titre et date) ; Dijkstra ; Baran ; Ramakrishnan et Yang (référence) ; ANSSI, nomadisme numérique, version 2.0, 2023 ; RFC 1042, 3032 et 4034.

## Vérifié en partie

Ces RFC sont longues, et la fin de leur texte n'a pas pu être lue : 2328, 4271, 4301, 5280, 7296. Rien de lu dans la RFC 7296 ne dit que le chiffrement symétrique est plus rapide (question atk-22), et la RFC 4301 n'appuie atk-25 qu'indirectement. Ces réponses relèvent de connaissances courantes.

## Pas encore vérifié

- RFC 5321, section 5.1 (dns-05) : texte trop long pour être lu en entier. La RFC 974, plus ancienne, confirme la réponse.
- Numéros d'articles d'IEEE 802.11, d'IEEE 802.1Q (9.6) et d'IEEE 802.5 : aucune table des matières publique trouvée.
- Abramson, 1977 : référence vue, article non lu.
- Articles L. 122-4 et L. 122-5 du Code de la propriété intellectuelle : résumé non comparé au texte.

## Sources corrigées après vérification

Dix-neuf questions citaient un document qui n'appuyait pas bien la réponse, ou une référence imprécise. Les réponses étaient justes, seules les sources ont changé : acc-03, acr-39, atk-07, atk-18, atk-19, cou-23, dns-13, rou-09, tra-06, tra-07, tra-09, puis acc-01, acc-09, atk-17, ip-25, rou-02, rou-10, tra-22 et tra-24. La réponse de rou-10 a aussi été précisée.

## Points où des documents courants se trompent

- ALOHANET était un réseau radio UHF au sol, pas un réseau satellite à l'origine.
- Codage Manchester : la convention d'IEEE 802.3 est l'inverse de celle de G. E. Thomas.
- SPF signifie Sender Policy Framework, et la RFC 7208 remplace la RFC 4408.
- Le DNS inverse d'IPv6 utilise ip6.arpa, avec un découpage par chiffre hexadécimal.
- Un préfixe /56 contient 256 sous-réseaux /64.
- ARPANET utilisait déjà un vecteur de distances en 1969, pas des tables écrites à la main.
- Tahoe avait déjà la retransmission rapide.
- Valeur du bit T de l'anneau à jeton : les sources se contredisent. Le site ne la donne pas.
