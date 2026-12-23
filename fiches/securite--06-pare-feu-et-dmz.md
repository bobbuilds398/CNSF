# Pare-feu et DMZ

**Ce qui est joignable depuis Internet est placé à part, entre deux barrières.**

{{fig:dmz}}

## Le pare-feu

- C'est un équipement, souvent un routeur, qui peut jeter un paquet pour une raison de **politique**.
- **Simple filtre** : juge chaque paquet séparément. **À états** : suit les connexions, et n'admet que les réponses attendues et les nouvelles connexions autorisées.

## Les règles d'une DMZ

| Sens | Règle |
| --- | --- |
| Internet vers DMZ | Seulement les services publiés |
| Internet vers interne | **Interdit** |
| DMZ vers interne | **Interdit**, sauf exception justifiée |
| Interne vers DMZ | Seulement ce qui est nécessaire |
| Interne vers Internet | De préférence par un proxy de la DMZ |

## Exemple : une boutique en ligne

1. Une machine interne **pousse** le contenu vers le serveur web.
2. Le serveur web enregistre les commandes, chiffrées avec une clé publique.
3. Une machine interne **vient chercher** les commandes, puis les efface.

Ici, la DMZ n'ouvre aucune connexion vers l'intérieur. Un serveur compromis reste isolé.

## À retenir

- La « DMZ » d'une box est souvent une simple redirection vers une machine, pas une vraie DMZ.
- Un NAT n'est pas un pare-feu.

## Questions types

? Où placer la base de données des clients ?
! Dans le réseau interne. La DMZ ne garde que ce qui est indispensable, le moins longtemps possible.

? Pourquoi surveiller le trafic sortant de la DMZ ?
! Un serveur web répond à des demandes. S'il ouvre lui-même des connexions inhabituelles, il est peut-être compromis.
