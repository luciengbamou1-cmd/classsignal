# Rapport de test mobile — Issue #11

## Environnement du test

| Élément | Valeur |
|---|---|
| Issue | #11 — Test sur téléphone et rapport de bugs en captures |
| Date du test | 22 décembre 2026 |
| Commit testé | `7468822` |
| URL | `http://127.0.0.1:8765/index.html` (serveur local) |
| Méthode | Chromium mobile émulé — Chrome `159.0.8154.59`, tactile activé, UA Pixel 7 / Android 14 |
| Écrans testés | 390×844 (principal, DPR 2) + 320×568, 360×800, 412×915 (DPR 2–3) |
| Jeux de données | Démo intégrée (6 messages) + annonce collée manuellement avec URL longue |

> **Important** : aucun téléphone physique n'était connecté pendant ce test. Le parcours a été exécuté dans Chromium en émulation mobile (viewport, tactile, user-agent Android). Voir la section [Limites](#limites).

---

## Résumé

| ID | Type | Étape | Gravité | Captures |
|---|---|---|---|---|
| BUG-01 | Débordement horizontal | Cartes « À confirmer » (page entière) | Gênant | 2 captures |
| BUG-02 | Fonctionnel (hors visuel) | Bouton « Corriger » | Bloquant pour la correction | 2 captures |

- **Aucun chevauchement** ni **texte illisible** détecté sur le parcours de démonstration aux largeurs 320, 360, 390 et 412 px.
- **Aucun débordement horizontal** avec le contenu de démo.
- **Un débordement horizontal** apparaît dès qu'une annonce contient un jeton insécable long (URL, mot long) dans une carte en attente de confirmation (BUG-01).
- Le bouton **Corriger** n'ouvre pas le formulaire d'édition (BUG-02, anomalie fonctionnelle constatée pendant le test du flux).

---

## Parcours testé

| # | Étape | Action | Résultat | Capture |
|---|---|---|---|---|
| 1 | Ouverture | Chargement de `index.html` sur 320, 360, 390 et 412 px | OK — header, textarea et panneaux lisibles, pas de scroll horizontal (`scrollWidth = clientWidth`) | `01-accueil.png` |
| 2 | Coller une annonce | Saisie manuelle de 2 messages puis « Analyser » | 2 candidats détectés, boutons accessibles — **BUG-01** si l'annonce contient une URL longue | `bug-01-*` |
| 3 | Charger la démo | Tap sur « Charger la démo » | 5 cartes affichées : badge « Correction détectée », badge « Annulation », avertissements « Date passée », « Heure manquante », phrases source et actions visibles et lisibles | `02-cartes-demo.png` |
| 4 | Corriger | Tap sur « Corriger » sur la première carte | **KO — BUG-02** : aucun formulaire ne s'ouvre | `bug-02-*` |
| 5 | Confirmer / Rejeter | Confirmation de 4 cartes, rejet de la 1 restante | OK — compteur mis à jour, section « À confirmer » masquée, calendrier trié par jour, mention « Annulé : » conservée | `03-calendrier-export.png` |
| 6 | Export `.ics` | Tap sur « Télécharger l'export .ics » | OK — bouton activé après confirmation, téléchargement de `classsignal.ics` (1 262 octets, 4 `VEVENT`, `BEGIN/END:VCALENDAR`, descriptions avec phrase source) | — |
| 7 | Cas limites | Dates passées, heure manquante, date ambiguë, conflit de créneau | OK — les avertissements jaunes s'affichent et se replient sur plusieurs lignes sans chevauchement ni troncature | `02-cartes-demo.png` |

---

## BUG-01 — Débordement horizontal de toute la page avec une URL longue dans une annonce

- **Type** : débordement horizontal (les panneaux et le contenu dépassent la largeur de l'écran).
- **Étape** : « 2. À confirmer » après avoir collé et analysé une annonce contenant une URL longue.
- **Gravité** : gênant (pas de blocage de l'analyse, mais lecture et navigation horizontale obligatoires).
- **Appareil / navigateur** : Chromium mobile émulé, 390×844 et 320×568, DPR 2.

### Reproduire

1. Coller ce bloc dans la zone de texte :

   ```text
   [12/22, 08:05] Sara: TP de physique vendredi 23h59 sur https://docs.google.com/document/d/1AbCdEfGhIjKlMnOpQrStUvWxYz0123456789/edit
   [12/22, 08:10] Délégué: contrôle d'algèbre lundi 28 à 8h en salle A12
   ```

2. Appuyer sur **Analyser** (ou coller puis laisser la carte « À confirmer » s'afficher).

### Attendu

La page reste à la largeur de l'écran (390 px / 320 px), l'URL se replie dans la carte et la phrase source reste lisible sans défilement horizontal.

### Observé

- Viewport **390 px** : `document.documentElement.scrollWidth = 676 px` (débordement de **286 px**).
- Viewport **320 px** : `scrollWidth = 676 px` (débordement de **356 px**).
- La grille `main` s'élargit à **655,6 px** (`grid-template-columns: 655.562px`) : les trois panneaux, le textarea et les cartes sont étirés à 655,6 px et coupés à droite de l'écran.
- Le titre de la carte (`h3`) mesure 510,1 px et la citation source (`blockquote`) 579,6 px.
- Le débordement disparaît une fois la carte confirmée ou rejetée : il est présent tant que la carte contenant l'URL est affichée dans « À confirmer ».

### Captures

Vue du haut de la page à 390×844 (les panneaux et le textarea dépassent à droite) :

![BUG-01 — panneaux étirés au-delà de l'écran](captures-mobile/bug-01-debordement-url-390-haut.png)

Vue de la carte « À confirmer » à 390×844 (titre et phrase source coupés à droite) :

![BUG-01 — URL non repliée dans la carte](captures-mobile/bug-01-debordement-url-390.png)

### Correctif vérifié — issue #18

Le correctif de débordement (`styles.css`, fusionné dans `main` avec la PR #14) a été vérifié sur la démo publique avec la même annonce à URL longue, aux largeurs 320, 390 et 412 px :

| Viewport | `scrollWidth` | `clientWidth` | Débordement horizontal |
|---|---|---|---|
| 320 px | 320 px | 320 px | aucun |
| 390 px | 390 px | 390 px | aucun |
| 412 px | 412 px | 412 px | aucun |

Captures après correctif :

![BUG-01 corrigé à 320 px](captures-mobile/bug-01-corrige-320.png)

![BUG-01 corrigé à 390 px](captures-mobile/bug-01-corrige-390.png)

![BUG-01 corrigé à 412 px](captures-mobile/bug-01-corrige-412.png)

---

## BUG-02 — Le bouton « Corriger » n'ouvre pas le formulaire d'édition

- **Type** : anomalie fonctionnelle (hors débordement / chevauchement / lisibilité).
- **Étape** : cartes « 2. À confirmer » → bouton **Corriger**.
- **Gravité** : bloquant pour le parcours de correction.
- **Appareil / navigateur** : reproduit sur les 4 largeurs testées (320, 360, 390, 412 px) en Chromium mobile émulé ; captures à 390×844.

### Reproduire

1. Charger la démo (ou analyser une annonce).
2. Sur une carte « À confirmer », appuyer sur **Corriger**.

### Attendu

Le formulaire d'édition (champs Titre, Date, Heure + bouton Enregistrer) devient visible.

### Observé

- Après le tap sur **Corriger**, la carte reste identique et le formulaire n'apparaît pas.
- L'élément `.edit` reste masqué (`hidden` avant et après le tap) ; `render()` reconstruit les cartes immédiatement après le clic.
- Vérifié sur les 4 largeurs : comportement identique. Aucun code n'a été modifié conformément aux règles de l'issue.

### Captures

Avant le tap sur « Corriger » :

![BUG-02 — avant le tap sur Corriger](captures-mobile/bug-02-corriger-avant.png)

Après le tap sur « Corriger » (capture identique à l'avant : aucun changement visuel, aucun formulaire affiché) :

![BUG-02 — après le tap sur Corriger](captures-mobile/bug-02-corriger-apres.png)

---

## Points vérifiés sans anomalie

- **Débordement** : aucun débordement horizontal avec le contenu de démo sur 320, 360, 390 et 412 px (`scrollWidth = clientWidth`).
- **Chevauchement** : aucun chevauchement détecté entre titres, badges, avertissements, citations, boutons et éléments du calendrier.
- **Lisibilité** : textes, badges, dates, montants de résolution, phrases source et avertissements lisibles ; pas de troncature hors BUG-01.
- **Cibles tactiles** : boutons et champs d'action principaux ≥ 44 px de haut ; plus petite taille de police : 12 px (badges).
- **Erreurs** : aucune erreur JavaScript dans la console (seul un 404 `favicon.ico` sans impact).
- **Export** : le fichier `classsignal.ics` contient bien les événements confirmés avec leurs dates, heures et descriptions incluant la source WhatsApp.

## Limites

- **Pas de téléphone physique** : faute d'appareil connecté, le test a été fait en **émulation mobile Chromium** (viewport 390×844 et 320×568, tactile simulé, user-agent Pixel 7 / Android 14). Les comportements propres à **Safari iOS** (clavier virtuel, champs `type="date"` / `type="time"`, téléchargement d'un blob `.ics`) restent à confirmer sur un vrai téléphone.
- Test en **portrait uniquement** ; paysage et tablette non testés.
- L'export `.ics` a été téléchargé et inspecté, mais pas importé dans un agenda réel.
- Toutes les données utilisées sont fictives ou issues de la démo.

## Confirmation

- Rapport uniquement : **aucun fichier de code modifié** (`index.html`, `styles.css`, `app.js` inchangés).
- Fichiers ajoutés : `rapport-mobile.md` et `captures-mobile/`.
