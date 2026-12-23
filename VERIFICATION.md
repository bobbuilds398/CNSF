# Vérification

## Méthode

Les 253 questions et les 57 fiches ont été relues par quatre relectures automatiques (IA) indépendantes. Aucun enseignant humain ne les a contrôlées.

| Relecture | Ce qu'elle cherche | Remarques |
| --- | --- | --- |
| Élève (2 relectures) | clarté, cohérence, propositions ambiguës, réponse devinable | 65 |
| Enseignant expert en réseau (2 relectures) | exactitude des réponses, des explications, des fiches et des sources | 49 |

Aucune bonne réponse n'était fausse. Les remarques portaient sur des propositions défendables, des explications inexactes, des sources à préciser et des fiches à corriger. Elles ont été traitées, quelques-unes avec une autre formulation que celle proposée.

Tous les calculs ont été refaits.

## Comparé au texte des documents, par extraits

- **RFC** : 768, 791, 826, 894, 896, 1034, 1035, 1122, 1662, 1812, 1912, 1918, 1930, 1958, 2026, 2131, 2181, 2308, 2317, 2453, 2637, 2663, 2764, 2993, 3022, 3031, 3168, 3222, 3225, 3550, 3552, 3596, 3710, 3833, 4033, 4034, 4035, 4274, 4291, 4632, 4787, 4861, 4903, 5011, 5155, 5227, 5452, 5681, 5961, 6056, 6298, 6520, 6598, 6781, 6888, 7020, 7208, 7282, 7513, 7766, 8200, 8201, 8445, 8489, 8656, 8767, 9110, 9112, 9276, 9293, 9364, 9499.
- **Articles et livres** : Abramson, 1970 ; Bartlett et al., 1969 ; Brakmo et Peterson, 1995 ; Fall et Floyd, 1996 ; Joncheray, 1995 ; Khanna et Zinky, 1989 ; Kleinrock et Tobagi, 1975 ; McQuillan et al., 1980 ; Peterson et Davie, section 2.5 ; Roberts, 1975 ; Saltzer et al., 1984.
- **Guides** : ANSSI, interconnexion à Internet, 2020 ; NIST SP 800-41, sections 2.1.2 et 3.1 ; IESG, procédure de vote ; ancres de confiance de l'IANA.
- **Tables des matières ou extraits publics** : IEEE 802, articles 5 et 8 ; IEEE 802.1D, articles 7.7 à 7.9 ; IEEE 802.1X, article 6 ; IEEE 802.3, article 4.2.3.2.5 ; ISO 7498-1, articles 6 et 7 ; ISO 9314-2, titre.

## Vérifié en partie

Ces RFC sont longues. Seule une partie de leur texte a pu être lue, et elle ne contenait pas toutes les sections citées : 2328, 4271, 4301, 5280, 7296.

## Pas encore vérifié

- RFC 5321, section 5.1.
- IEEE 802.1Q, article 9.6 ; IEEE 802.3, articles 3.2.7, 3.2.9, 4.2.3.3 et 4.4.2 ; IEEE 802.5 ; numéros d'articles d'IEEE 802.11.
- Tanenbaum et Wetherall ; Bertsekas et Gallager ; Norton ; Baran ; Jain ; Hamming ; Ramakrishnan et Yang ; Francois et Bonaventure ; Jacobson et Karels ; Schneier et Mudge ; Geer et al. ; Deering ; Dijkstra ; Abramson, 1977.
- La source de la question sur l'usage d'un VPN en Wi-Fi public.

## Sources corrigées après vérification

Onze questions citaient un document qui n'appuyait pas bien la réponse, ou une référence imprécise. Les réponses étaient justes, seules les sources ont changé : acc-03, acr-39, atk-07, atk-18, atk-19, cou-23, dns-13, rou-09, tra-06, tra-07, tra-09.

## Points où des documents courants se trompent

- ALOHANET était un réseau radio UHF au sol, pas un réseau satellite à l'origine.
- Codage Manchester : la convention d'IEEE 802.3 est l'inverse de celle de G. E. Thomas.
- SPF signifie Sender Policy Framework, et la RFC 7208 remplace la RFC 4408.
- Le DNS inverse d'IPv6 utilise ip6.arpa, avec un découpage par chiffre hexadécimal.
- Un préfixe /56 contient 256 sous-réseaux /64.
- ARPANET utilisait déjà un vecteur de distances en 1969, pas des tables écrites à la main.
- Tahoe avait déjà la retransmission rapide.
- Valeur du bit T de l'anneau à jeton : les sources se contredisent. Le site ne la donne pas.
