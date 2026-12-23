# L'espace de noms et les zones

**Le DNS est une base de données distribuée. Il associe des noms à des valeurs, et chaque partie de l'arbre est gérée par l'organisation qui en est responsable.**

## Pourquoi il existe

- Avant lui, un fichier unique, `hosts.txt`, était tenu par le centre d'information du réseau, à l'institut de recherche SRI, et copié sur chaque machine. Il ne passait pas à l'échelle : trop de mises à jour, des copies périmées, des collisions de noms.
- Le fichier local `/etc/hosts` existe toujours, et il est en général consulté avant le DNS.

Le DNS est une **application** : il utilise surtout UDP, sur le port 53, et TCP pour les réponses trop longues et les transferts de zone.

## L'arbre

- Un nom se lit de droite à gauche en partant de la racine : `www.exemple.fr.`
- Un FQDN se termine par un point, qui représente la racine. Sans ce point, un fichier de zone **ajoute l'origine** : `www.exemple.fr` devient `www.exemple.fr.exemple.fr.`
- Sous la racine, on trouve les TLD : les gTLD (`.com`, `.org`) et les ccTLD (`.fr`, `.dk`).

## Domaine et zone

- **Domaine** : tout le sous-arbre sous un nom.
- **Zone** : la partie de ce sous-arbre gérée par un même fichier de zone, sans les sous-parties déléguées.
- **Délégation** : la zone parente publie les NS de la zone fille.

## Le *glue record* (enregistrement de colle)

Si le serveur de `exemple.fr` s'appelle `ns1.exemple.fr`, il faut son adresse pour demander son adresse. Le parent fournit donc aussi l'adresse de ce serveur, dans un **glue record**. Il n'est indispensable que si le nom du serveur se trouve **dans la zone déléguée**.

## Qui administre

- L'ICANN coordonne la racine et les TLD, avec les fonctions de l'IANA.
- Chaque TLD est tenu par un **registre** (Verisign pour `.com`). Le **bureau d'enregistrement** est l'intermédiaire qui vend les noms.

## À retenir

- Une zone, c'est concrètement un fichier. Une délégation, ce sont des lignes NS dans le fichier du parent.

## Questions types

? Quelle différence entre un domaine et une zone ?
! Le domaine est tout le sous-arbre sous un nom. La zone est la partie gérée ensemble, sans les sous-domaines délégués.

? Une zone est déléguée à un serveur de noms. Quand le parent doit-il aussi publier un glue record ?
! Quand le serveur de noms porte un nom situé dans la zone qu'il sert. Sinon, il faudrait déjà avoir interrogé la zone pour trouver son serveur.

? Pourquoi hosts.txt a-t-il été abandonné ?
! Un fichier central, copié partout, ne supportait plus le nombre de machines et de mises à jour.
