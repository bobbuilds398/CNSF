<!-- avancé -->
# Comptage à l'infini

**Après une panne, deux routeurs peuvent se renvoyer une route périmée et augmenter sa distance pas à pas, longtemps, voire sans fin.**

## Le mécanisme

Coûts : x–y = 1, y–z = 1, x–z = 65. Le lien x–y tombe.

1. y perd sa route directe. Mais z annonce encore x à 2, **par y**.
2. y croit z et passe à 3. z apprend que y est à 3 et passe à 4. Puis 5, 6, 7…
3. Le comptage s'arrête quand la route passe 65 : z choisit enfin son lien direct.

{{fig:infini}}

Si le lien x–z n'existe pas, rien n'arrête le comptage, sauf la valeur choisie comme « infini ». Pendant ce temps, les paquets **tournent en boucle** entre y et z.

## Les parades

| Parade | Règle | Limite |
| --- | --- | --- |
| Horizon partagé (*split horizon*) | Ne pas annoncer une route au voisin qui l'a fournie | Boucles à deux routeurs seulement |
| Retour empoisonné (*poison reverse*) | L'annoncer à ce voisin, mais avec un coût infini | Boucles à deux seulement, messages plus gros |
| Mises à jour déclenchées | Annoncer un changement sans attendre la prochaine échéance | Réduit le risque sans l'annuler |
| Infini petit (16 dans RIP) | Arrêter le comptage tôt | Limite la taille du réseau |

Avec l'horizon partagé, un routeur envoie donc un vecteur **différent à chaque voisin**.

## Pourquoi trois routeurs suffisent à tout casser

x, y et z forment un triangle, avec des liens de coût 1. Seul y est relié à une destination w, et ce lien tombe. z a appris la route de y : il annonce donc l'infini à y, mais il annonce encore à x l'ancienne distance vers w. x la croit et l'annonce à y, qui l'annonce à z. L'information périmée fait le tour du triangle : chacun l'a reçue d'un voisin **autre** que celui à qui il l'annonce. La distance augmente alors de 3 par tour.

## À retenir

- S'il reste un autre chemin, le comptage finit par s'arrêter, mais trop **tard**. Sinon, seul un infini fixé d'avance l'arrête.
- Un protocole à état de liens évite ce comptage, car chaque routeur possède la carte.

## Questions types

? Pourquoi l'horizon partagé ne règle-t-il pas une boucle à trois routeurs ?
! Chaque routeur a reçu la route d'un voisin autre que celui à qui il l'annonce. La règle ne s'applique donc jamais, et l'information périmée tourne.

? Quelle différence entre horizon partagé et retour empoisonné ?
! Le premier se tait. Le second annonce explicitement un coût infini, ce qui coupe la boucle à deux aussitôt, au prix de messages plus gros.

? Pourquoi l'infini vaut-il 16 dans RIP ?
! C'est un compromis : le comptage s'arrête vite, mais le réseau est limité à 15 sauts.
