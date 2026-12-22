# Vérification du débordement horizontal — Issue #18

## Contexte

Reproduction de `BUG-01` du rapport mobile (#11) : une annonce contenant une URL longue fait déborder toute la page en horizontal sur mobile.

Message utilisé :

```text
[12/22, 08:05] Sara: TP de physique vendredi 23h59 sur https://docs.google.com/document/d/1AbCdEfGhIjKlMnOpQrStUvWxYz0123456789/edit
[12/22, 08:10] Délégué: contrôle d'algèbre lundi 28 à 8h en salle A12
```

Environnement : Chrome `159.0.8154.59` en `headless`, émulation mobile, DPR 2, serveur local `http://127.0.0.1:8765/index.html`.

## Correctif

Modifications dans `styles.css` :

- `main` : `grid-template-columns: minmax(0, 1fr)` pour empêcher la colonne de s'élargir sur le contenu ;
- `.panel` : `min-width: 0` ;
- `.card` : `min-width: 0` et `overflow-wrap: anywhere` ;
- `.card h3` : `min-width: 0` et `overflow-wrap: anywhere` ;
- `.cal-ev` : `overflow-wrap: anywhere` pour les titres longs dans le calendrier.

## Mesures avant / après

Avant le correctif :

| Largeur | `scrollWidth` | `clientWidth` | Débordement | Panneau | Carte | Titre `h3` | Citation |
|---|---|---|---|---|---|---|---|
| 320 px | 676 px | 320 px | +356 px | 655,6 px | 613,6 px | 510,1 px | 579,6 px |
| 390 px | 676 px | 390 px | +286 px | 655,6 px | 613,6 px | 510,1 px | 579,6 px |
| 412 px | 676 px | 412 px | +264 px | 655,6 px | 613,6 px | 510,1 px | 579,6 px |

Après le correctif :

| Largeur | `scrollWidth` | `clientWidth` | Débordement | Panneau | Carte | Titre `h3` | Citation |
|---|---|---|---|---|---|---|---|
| 320 px | 320 px | 320 px | 0 | 280 px | 238 px | 204 px | 204 px |
| 390 px | 390 px | 390 px | 0 | 350 px | 308 px | 274 px | 274 px |
| 412 px | 412 px | 412 px | 0 | 372 px | 330 px | 296 px | 296 px |

Contrôles complémentaires après correctif, aux trois largeurs :

- démo chargée : `scrollWidth = clientWidth`, aucun élément ne dépasse le viewport ;
- annonce avec URL longue en attente : `scrollWidth = clientWidth`, aucun élément ne dépasse le viewport ;
- annonce avec URL longue confirmée : `scrollWidth = clientWidth`, la carte de calendrier reste dans la largeur (238 px à 320, 308 px à 390, 330 px à 412) et l'URL se replie.

## Captures

### Avant

- [320 px](avant-320.png)
- [390 px](avant-390.png)
- [412 px](avant-412.png)

### Après

- [320 px](apres-320.png)
- [390 px](apres-390.png)
- [412 px](apres-412.png)

## Fichiers modifiés

- `styles.css` : repli des jetons longs dans les cartes et le calendrier.
- `captures-18/` : captures avant/après et ce compte rendu.

Aucun fichier `index.html` ou `app.js` n'est modifié.
