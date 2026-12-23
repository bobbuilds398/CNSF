# DNSSEC : la chaîne de confiance

**DNSSEC signe les données du DNS. Un résolveur vérifie chaque signature en partant d'une seule clé connue d'avance, celle de la racine.**

## Ce que DNSSEC apporte, ou pas

| Garanti | Non garanti |
| --- | --- |
| Authenticité de l'origine | Confidentialité : tout reste en clair |
| Intégrité des données | Disponibilité, protection contre le déni de service |
| Preuve qu'un nom n'existe pas | Honnêteté du site derrière l'adresse |

## Deux clés par zone

| | KSK | ZSK |
| --- | --- | --- |
| Signe | L'ensemble DNSKEY de la zone | Toutes les autres données sur lesquelles la zone fait autorité |
| Drapeaux du DNSKEY | 257 | 256 |
| Connue du parent | Oui, par une empreinte : le DS | Non |
| Changement | Rare, car il faut prévenir le parent | Facile, reste interne à la zone |

La séparation est une **convention**, pas une obligation : une clé unique peut jouer les deux rôles.

## De la racine à la réponse

{{fig:chaine}}

1. Le résolveur possède la KSK de la racine : c'est l'**ancre de confiance**.
2. La KSK valide l'ensemble DNSKEY, donc la ZSK qui s'y trouve.
3. La ZSK valide le DS de la zone fille.
4. Le DS est l'empreinte de la KSK de la fille. On recommence un niveau plus bas.
5. Au dernier niveau, la ZSK valide l'enregistrement demandé.

## Ce qui n'est pas signé

- Les NS de **délégation**, côté parent, et les **glue records** ne sont pas signés : le parent n'a pas autorité sur eux.
- Le **DS**, lui, est signé par le parent.
- Les NS au **sommet** de la zone fille sont signés par la fille.

## À retenir

- On signe un **RRset** entier, jamais un enregistrement isolé.
- Le DS se trouve chez le **parent**.

## Questions types

? Qui signe le DS de exemple.fr ?
! La zone .fr, avec sa ZSK en général. Le DS se trouve chez le parent.

? Comment la ZSK devient-elle digne de confiance ?
! Elle fait partie de l'ensemble DNSKEY, qui est signé par la KSK. Et la KSK correspond au DS du parent.

? DNSSEC empêche-t-il un observateur de voir quels noms sont demandés ?
! Non. Il signe, il ne chiffre pas. DNS sur TLS ou sur HTTPS répondent à ce besoin.
