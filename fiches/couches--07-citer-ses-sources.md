# Réutiliser et citer ses sources

**S'appuyer sur le travail des autres est normal. Le présenter comme le sien est un plagiat.**

:::situation
Inès écrit un petit serveur web de 240 lignes, avec un rapport qui l'explique. Une fonction de 36 lignes vient d'un site public. Inès en a modifié 12 lignes. L'algorithme de mise en cache est inspiré d'un article, sans une ligne copiée. Et un ami a trouvé une erreur bien cachée. Que faut-il signaler, et comment ?
:::

## Les mots à connaître

- **Plagiat** : présenter comme sien le travail d'une autre personne.
- **Source** : l'endroit précis d'où vient un élément, avec son auteur quand il est connu.
- **Licence** : le texte par lequel l'auteur dit ce qu'il autorise, et à quelles conditions.

## Deux questions différentes

On les confond souvent. La première concerne **l'honnêteté**, la seconde concerne **le droit**. Répondre à l'une ne dispense pas de l'autre.

```duel
titre: Citer et avoir le droit
# Citer
- « D'où cela vient-il ? »
- On indique l'auteur et l'adresse
- Vaut aussi pour une simple idée
# Avoir le droit
- « Ai-je l'autorisation ? »
- On lit la licence et on la respecte
- Vaut pour le texte ou le code repris
```

:::piege
« Le site est public, donc je peux me servir. » **Public ne veut pas dire libre.** Tout le monde peut lire la page, mais l'auteur garde ses droits. En France, reproduire une œuvre demande en principe son accord (Code de la propriété intellectuelle, article L. 122-4). La loi prévoit des exceptions, dont la courte citation (article L. 122-5). Elle doit servir un but précis, comme critiquer, enseigner ou informer, et indiquer clairement l'auteur et la source.
:::

## La méthode, avant de réutiliser

```flux
titre: Que faire d'un élément trouvé ailleurs ?
Noter la source tout de suite :: L'adresse précise de la page et la date. Une heure plus tard, tu ne la retrouveras peut-être plus.
Lire la licence :: Autorise-t-elle la réutilisation ? Demande-t-elle de garder le nom de l'auteur ? Sans licence, ne suppose pas que tu as le droit.
Comprendre l'élément :: Tu dois pouvoir expliquer pourquoi tu l'as choisi et quelles sont ses limites.
L'intégrer en marquant ses bords :: On doit voir où commence et où finit ce qui n'est pas de toi.
Décrire tes modifications :: Une version adaptée garde une origine. Dis ce que tu as changé, et pourquoi.
```

## Que citer, et comment

| Élément repris | Ce qu'on indique |
| --- | --- |
| Code trouvé en ligne | L'adresse précise, la licence, les modifications |
| Texte repris mot à mot | Des guillemets et la référence |
| Idée ou algorithme | La référence, même après reformulation |
| Aide d'une personne ou d'un outil | Qui, ou quoi, et pour quelle partie |

Dans du code, la citation se place juste au-dessus de l'élément repris :

```
# Début du code repris
# Source : https://example.com/lire-requete
# Auteur : C. Martin, licence MIT
# Texte de la licence : voir LICENCES.txt
# Modifié : délai maximal de 5 s ajouté
def lire_requete(connexion):
    ...
# Fin du code repris
```

La licence MIT est courte et très répandue. Elle autorise la réutilisation, à condition de garder la mention de droit d'auteur et le **texte complet** de la licence. La nommer ne suffit donc pas : on joint ce texte au programme, ici dans `LICENCES.txt`.

```champs
titre: Ce que chaque ligne apporte au lecteur
Source : adresse de la page exacte! :: Le lecteur peut **vérifier**. L'accueil du site ne suffit pas, il devrait tout fouiller.
Auteur et droits : nom | licence :: L'auteur est reconnu, et le lecteur sait à quelles conditions il peut réutiliser à son tour.
Modifications : ce qui a changé! :: Ton apport devient visible. Sans cette ligne, on ne saurait pas distinguer ton travail de l'original.
```

:::exemple
Revenons au programme d'Inès : 240 lignes, dont 36 dans la fonction reprise.

- Part reprise : 36 / 240 = 0,15, soit **15 %** du programme.
- Lignes de cette fonction restées identiques : 36 − 12 = **24**.
- Lignes écrites par Inès elle-même : 240 − 36 = **204**, soit **85 %**. Une partie suit l'idée de l'article, qu'elle cite aussi.

Sans citation, si quelqu'un reconnaît la fonction, il doutera des 240 lignes. Avec une citation, le partage est clair, et les 204 autres lignes sont portées à son crédit.
:::

Inès signale donc trois choses. Au-dessus de la fonction : la source, la licence et les 12 lignes modifiées. Dans le rapport : la référence de l'article qui a inspiré le cache, même sans copie. Enfin, l'aide de son ami, en précisant l'erreur trouvée.

## Reformuler sans plagier

Changer quelques mots ne transforme pas un texte en travail personnel. Voici deux façons d'utiliser la phrase : « Le cache évite de refaire tout le chemin. »

```duel
titre: La même idée, deux attitudes
# Usage honnête
- « Selon Martin, le cache “évite de refaire tout le chemin”. Mes mesures le confirment. »
- Guillemets et auteur
- Un apport personnel
# Plagiat
- « Le cache empêche de refaire le trajet entier. »
- Quelques mots remplacés
- Aucune référence
```

:::pourquoi
Citer ne sert pas qu'à éviter un reproche. Le lecteur peut remonter à la source, vérifier, et corriger si elle contenait une erreur. Et toi, dans six mois, tu sauras d'où venait cette fonction étrange.
:::

En cas de doute, cite. Une citation de trop ne gêne presque personne. Une citation oubliée peut faire perdre la confiance du lecteur.

## À retenir

- Réutiliser est admis. Cacher l'origine ne l'est pas.
- Modifier ne suffit pas : une version adaptée garde une origine.
- Public ne veut pas dire libre : il faut lire la licence et la respecter.
- Une idée se cite aussi, même quand le texte ou le code est entièrement nouveau.
- Expliquer un choix et ses limites montre qu'on l'a compris.

## Questions types

? Tu reprends une fonction trouvée sur un site public et tu en modifies un tiers. Que dois-tu faire ?
! D'abord, vérifier que la licence permet la réutilisation, et respecter ses conditions. Ensuite, indiquer l'adresse précise, l'auteur s'il est connu, la licence et tes modifications. Le fait que le site soit public ne donne pas de droit. Le fait d'avoir modifié le code n'efface pas son origine.

? Tu t'inspires d'une solution sans en copier une seule ligne. Faut-il quand même la citer ?
! Oui. L'idée vient de quelqu'un d'autre, même si le texte ou le code est nouveau. La présenter sans référence laisserait croire qu'elle est de toi. Il suffit de donner la référence et de dire ce que tu en as tiré.

? Une personne craint que citer ses sources diminue la valeur de son travail. Que lui répondre ?
! C'est plutôt l'inverse. La citation sépare clairement l'apport personnel du reste, donc elle met cet apport en valeur. Elle permet aussi au lecteur de vérifier. Enfin, expliquer pourquoi on a choisi un élément, et quelles sont ses limites, montre qu'on le maîtrise.

? Un outil ou un ami t'a aidé à corriger une partie d'un programme. Que faut-il indiquer ?
! Qui, ou quel outil, t'a aidé, et pour quelle partie. Une formule vague comme « avec de l'aide » ne permet pas de savoir ce que tu as fait toi-même. Une phrase précise suffit, par exemple : « Mon ami Karim a trouvé l'erreur dans la lecture de la ligne vide. »
