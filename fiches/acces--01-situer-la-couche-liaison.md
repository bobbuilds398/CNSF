# Situer la couche liaison

**Elle transmet des données entre des interfaces raccordées au même lien, et rien de plus.**

## Qu'est-ce qu'un lien ?

- Pour IP : des interfaces qui se joignent **sans passer par un routeur**. Le TTL ne change pas.
- Ce n'est pas forcément un câble : plusieurs commutateurs reliés, ou un réseau Wi-Fi, forment un seul lien.

## Ce qu'elle fait

- Mettre les données en **trames**.
- Désigner les interfaces par une adresse.
- Détecter les erreurs.
- Régler l'accès au médium, s'il est partagé.
- Indiquer à qui remettre le contenu (EtherType).

Elle ne garantit **pas** la livraison jusqu'à la destination finale.

## « MAC » : attention au mot

- MAC désigne l'**accès au médium**, une partie seulement de la couche liaison. « Couche MAC » est donc imprécis.
- De même, « adresse MAC » désigne en fait une **adresse de couche liaison**. L'expression reste d'usage courant.
- Cette adresse n'est pas hiérarchique : elle ne dit pas où se trouve la machine.

## Le commutateur

- Il apprend en lisant l'adresse **source** des trames.
- Destination connue : un seul port. Destination inconnue ou diffusion : tous les ports, sauf celui d'arrivée.

## Questions types

? Deux ordinateurs sont reliés à deux commutateurs différents, eux-mêmes reliés. Sont-ils sur le même lien pour IP ?
! Oui, en l'absence de VLAN qui les sépare. Un paquet passe de l'un à l'autre sans routeur.

? La couche liaison garantit-elle que le paquet atteindra sa destination ?
! Non. Elle ne s'occupe que du lien. Ethernet ne retransmet même pas une trame corrompue.
