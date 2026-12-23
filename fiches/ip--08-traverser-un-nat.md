<!-- avancé -->
# Trafic entrant et traversée de NAT

**Un paquet entrant qui ne correspond à aucune ligne de la table est rejeté : le routeur ne sait pas à quelle machine le remettre. Un appel vocal ou un serveur domestique demande donc une aide.**

## Trois solutions

| Solution | Principe | Limite |
| --- | --- | --- |
| Redirection de port | Une ligne fixe : port public vers machine interne | Configuration manuelle, un service par port |
| Perçage (*hole punching*) avec STUN | Chacun découvre son adresse publique, puis les deux émettent en même temps | Échoue avec certains NAT |
| Relais TURN | Tout passe par un serveur public | Coût et délai |

**ICE** essaie les candidats de chaque côté et garde une paire qui fonctionne. Le relais sert de dernier recours.

## Comment un NAT choisit ses correspondances

La RFC 4787 distingue trois comportements pour UDP :

- **Indépendante de la destination** : le même port public est réutilisé quel que soit le correspondant. C'est ce que la RFC exige, et ce qui rend le perçage possible.
- **Dépendante de l'adresse** : un port public par adresse de destination.
- **Dépendante de l'adresse et du port** : un port public par couple. Le port découvert avec STUN ne vaut alors que pour le serveur STUN.

## Autres exigences utiles

- Une correspondance UDP ne doit pas expirer en moins de **2 minutes**. D'où les messages de maintien des applications.
- Le NAT doit gérer le **retour en épingle** (*hairpinning*) : deux machines internes qui se joignent par leur adresse publique.

## À retenir

- Avec un CGN, l'abonné ne contrôle pas le NAT de l'opérateur : la redirection de port sur sa box ne suffit plus.

## Questions types

? Pourquoi un appel vocal entrant échoue-t-il derrière un NAT ?
! Aucune machine interne n'a envoyé de paquet vers l'appelant : la table ne contient aucune correspondance pour lui.

? Quand faut-il un relais TURN ?
! Quand aucun chemin direct ne fonctionne, par exemple si les deux NAT attribuent un port différent à chaque destination.

? Pourquoi une application envoie-t-elle des messages de maintien ?
! Pour que le NAT ne supprime pas la correspondance pendant un silence. En UDP, il n'y a pas de fin de connexion à observer.
