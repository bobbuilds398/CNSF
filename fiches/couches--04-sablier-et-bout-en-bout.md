# Le sablier et le principe de bout en bout

**Beaucoup de technologies en bas, beaucoup d'applications en haut, un seul protocole au milieu : IP.**

## Le sablier

| Niveau | Largeur | Exemples |
| --- | --- | --- |
| Applications | Large | HTTP, DNS, SMTP |
| Transport | Moyen | TCP, UDP |
| Réseau | **Étroit** | IP |
| Liaison | Large | Ethernet, Wi-Fi, fibre |

- IP est la **couche de convergence** : une nouvelle technologie de liaison ou une nouvelle application n'a qu'à s'entendre avec lui.
- Revers : ce qui est au milieu est très difficile à changer. Le passage d'IPv4 à IPv6 dure depuis des décennies.

## Le principe de bout en bout

Les garanties sont placées dans les machines d'extrémité, pas dans les routeurs.

- Seules les extrémités savent ce dont l'application a besoin : la voix veut un délai court, un fichier veut une copie exacte.
- Les routeurs restent simples, donc rapides.
- Un nouveau transport se déploie sans changer les routeurs.
- On peut construire du fiable au-dessus du non fiable. L'inverse n'est pas possible : on ne retire pas un délai déjà ajouté.

## Internet a évolué plus qu'il n'a été conçu

- Premier message d'ARPANET : 29 octobre 1969.
- Les protocoles ont été utilisés pendant leur mise au point. Certains choix provisoires sont restés.
- Les standards viennent de l'IETF : consensus approximatif, puis évaluation par l'IESG.

## Questions types

? Pourquoi est-il si difficile de remplacer IPv4 ?
! Tout le monde l'utilise pour se comprendre. Il faut changer les machines, les routeurs et les applications, sans interrompre le service.

? Pourquoi ne pas rendre la couche réseau fiable ?
! Les retransmissions ajouteraient un délai à tous, y compris aux applications qui préfèrent perdre un paquet. Et un contrôle de bout en bout resterait nécessaire.
