# La cryptographie utile au réseau

**Une empreinte résume un message. Une signature prouve qui l'a produit. Un certificat relie une clé à une identité.**

## L'empreinte (hachage)

- Taille fixe, quelle que soit l'entrée.
- Même entrée, même empreinte.
- Sens unique : on ne retrouve pas l'entrée.
- Un seul bit changé donne une empreinte très différente.
- On ne sait pas fabriquer deux messages de même empreinte. C'est ce qui permet de signer l'empreinte.

## La signature

| Étape | Qui | Avec quoi |
| --- | --- | --- |
| Signer | L'auteur | Sa clé **privée**, sur l'empreinte du message |
| Vérifier | Tout le monde | Sa clé **publique**, et le message reçu |

Une signature garantit l'origine et l'intégrité. Elle **ne cache pas** le contenu.

## Le certificat

- Une autorité signe l'association entre une clé publique et une identité, souvent un nom de domaine.
- Point faible du web : n'importe quelle autorité reconnue peut certifier n'importe quel nom. Une seule autorité compromise suffit.
- DNSSEC évite ce problème : seule la zone parente garantit la clé de sa zone fille.

## Gérer les clés

- Grande clé : plus solide, mais signatures plus lourdes et plus lentes.
- On prévoit un renouvellement, surtout pour une petite clé très utilisée.
- Le chiffrement à clé publique est lent : on l'utilise pour s'authentifier et convenir d'une clé symétrique.

## Questions types

? Avec quelle clé signe-t-on, et avec laquelle vérifie-t-on ?
! On signe avec sa clé privée. Tout le monde vérifie avec la clé publique correspondante.

? Un site affiche un cadenas. Qu'est-ce qui est réellement prouvé ?
! Le serveur possède la clé privée d'un certificat délivré pour ce nom par une autorité reconnue. Rien n'est dit sur l'honnêteté du site.
