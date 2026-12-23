# Adresses privées et NAT

**Faute d'adresses IPv4 en nombre suffisant, un réseau utilise des adresses privées en interne et partage une adresse publique grâce au NAT.**

## Le problème

- IPv4 : adresses de 32 bits, soit environ 4,3 milliards. IPv6 : 128 bits.
- Un particulier qui reçoit un préfixe IPv6 en /56 dispose de 2^8 = **256** sous-réseaux /64.

## Les adresses à reconnaître

| Bloc | Usage | Référence |
| --- | --- | --- |
| 10.0.0.0/8 | Privé | RFC 1918 |
| 172.16.0.0/12 (172.16 à 172.31) | Privé | RFC 1918 |
| 192.168.0.0/16 | Privé | RFC 1918 |
| 100.64.0.0/10 | Partagé, entre un opérateur et ses abonnés (CGN) | RFC 6598 |

Une adresse privée n'est pas routée sur Internet. Deux réseaux différents peuvent utiliser la même.

## NAPT : traduire aussi les ports

Traduire seulement l'adresse ne suffit pas : si deux machines utilisent le même port source, le routeur ne sait plus à qui rendre la réponse. NAPT remplace donc aussi le **port source**.

{{fig:napt}}

- **En sortie**, le routeur remplace la source, puis note la correspondance dans sa table.
- **Au retour**, il lit le port de **destination**, retrouve la ligne et rétablit l'adresse et le port internes.
- Il recalcule aussi les sommes de contrôle d'IP et de TCP ou UDP.

## Ce que le NAT coûte

- L'adresse n'identifie plus une machine de bout en bout.
- Le routeur garde un **état** par flux : s'il redémarre, les connexions tombent.
- Les protocoles qui transportent des adresses IP dans leurs données sont perturbés.

## À retenir

- Le NAT n'est pas un pare-feu. Il bloque les connexions entrantes par absence de correspondance, pas par une politique de sécurité.

## Questions types

? 172.20.5.1 est-elle une adresse privée ? Et 172.32.0.1 ?
! La première, oui : le bloc 172.16.0.0/12 va de 172.16 à 172.31. La seconde, non.

? Pourquoi faut-il traduire aussi les ports ?
! Deux machines internes peuvent utiliser le même port source vers le même serveur. Sans port distinct, le routeur ne saurait pas à qui rendre la réponse.

? Pourquoi le NAT gêne-t-il certains protocoles ?
! Certains écrivent une adresse IP ou un port dans leurs données. Le NAT ne traduit que les en-têtes : le correspondant reçoit une adresse privée inutilisable.
