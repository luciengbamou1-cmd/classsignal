# Guide de test manuel — ClassSignal

Ce guide permet de tester ClassSignal à la main, sans connaissance préalable du projet. Il couvre le parcours de démonstration : ouvrir la page, charger la démo, confirmer, corriger, rejeter et exporter le calendrier `.ics`.

> **Version testée** : commit `7468822` (MVP ForgeHacks).
> Les anomalies détaillées du test mobile sont documentées dans le rapport de l'issue #11.

---

## 1. Avant de commencer

- Un navigateur récent (Chrome, Firefox, Edge ou Safari).
- Aucun compte, aucune clé API et aucune connexion WhatsApp ne sont nécessaires.
- Utiliser **uniquement les données fictives de la démo** ou les exemples fournis dans ce guide.
- Ne jamais coller de vraies conversations WhatsApp ni de données personnelles.

Le test dure environ 10 à 15 minutes.

## 2. Lancer l'application

### Option A — Ouvrir directement le fichier

Ouvrir `index.html` dans le navigateur.

### Option B — Servir le dossier (recommandé)

Dans un terminal, à la racine du projet :

```bash
python3 -m http.server 8765
```

Sous Windows, si `python3` n'est pas reconnu :

```powershell
python -m http.server 8765
```

Puis ouvrir :

```text
http://localhost:8765/index.html
```

Pour charger la démo automatiquement, ajouter `?demo=1` :

```text
http://localhost:8765/index.html?demo=1
```

---

## 3. Parcours de test

### Étape 1 — Vérifier l'écran d'accueil

**Action** : ouvrir la page sans cliquer sur aucun bouton.

**Résultat attendu** :

- [ ] Le titre **ClassSignal** et la tagline « L'IA propose, le code vérifie, l'étudiant confirme. » sont visibles.
- [ ] La section **1. Colle les annonces de la classe** est affichée avec un textarea vide.
- [ ] Les boutons **Analyser** et **Charger la démo** sont visibles.
- [ ] La section **2. À confirmer** n'est pas affichée.
- [ ] La section **3. Ton calendrier confirmé** affiche « Aucun événement confirmé pour le moment. ».
- [ ] Le bouton **Télécharger l'export .ics** est désactivé (grisé).
- [ ] Le pied de page « Aucun événement n'existe sans sa source. C'est ça, un calendrier fiable. » est visible.

### Étape 2 — Charger la démo

**Action** : cliquer sur **Charger la démo**.

**Résultat attendu** :

- [ ] Le textarea contient les 6 messages fictifs de la démo.
- [ ] La section **2. À confirmer (5)** apparaît.
- [ ] Le message de résultat indique que 5 événements candidats ont été détectés.
- [ ] Cinq cartes sont affichées, dans cet ordre :

| Carte | Date affichée | Heure | Badge / particularité |
|---|---|---|---|
| **Contrôle d'algèbre** | lundi 21 décembre 2026 (ancienne date « lundi 28 décembre 2026 » barrée) | journée entière | Badge **Correction détectée** ; avertissements **Date passée** et **Heure manquante** |
| **Rendre le TP d'algo** | vendredi 25 décembre 2026 | 23h59 | — |
| **Évaluation d'anglais** | jeudi 7 janvier 2027 | journée entière | Avertissement **Heure manquante** |
| **Cours de physique** | dimanche 20 décembre 2026 | journée entière | Badge **Annulation** ; avertissements **Date passée** et **Heure manquante** |
| **Réunion du club robotique** | samedi 26 décembre 2026 | 10h00 | Lieu **Salle B12** |

> Les avertissements **Date passée** dépendent de la date du jour. Ce tableau correspond à un test effectué le 22 décembre 2026. Les autres valeurs (dates calculées, heures, lieux) sont fixes pour cette démo.

### Étape 3 — Vérifier une carte de confirmation

**Action** : lire la carte **Rendre le TP d'algo**.

**Résultat attendu** :

- [ ] Le titre **Rendre le TP d'algo** est visible.
- [ ] La date **vendredi 25 décembre 2026**, l'heure **23h59** et la matière **Algo** sont affichées.
- [ ] La ligne de résolution indique `vendredi → vendredi 25 décembre 2026`.
- [ ] La phrase source est affichée entre guillemets : « on rend le TP d'algo vendredi 23h59 sur la plateforme, pas d'excuses cette fois ».
- [ ] L'auteur **Sara** est affiché sous la citation.
- [ ] Les boutons **Confirmer**, **Corriger** et **Rejeter** sont visibles.

La carte **Contrôle d'algèbre** doit également afficher **deux** citations : le message d'origine et le message de correction.

### Étape 4 — Confirmer un événement

**Action** : sur la carte **Rendre le TP d'algo**, cliquer sur **Confirmer**.

**Résultat attendu** :

- [ ] La carte disparaît de la section « À confirmer ».
- [ ] Le compteur passe à **2. À confirmer (4)**.
- [ ] Le calendrier affiche une journée **Vendredi 25 décembre 2026** avec l'événement `23h59 — Rendre le TP d'algo`.
- [ ] Le bouton **Télécharger l'export .ics** devient actif.

### Étape 5 — Rejeter un événement

**Action** : sur la carte **Évaluation d'anglais**, cliquer sur **Rejeter**.

**Résultat attendu** :

- [ ] La carte disparaît de la section « À confirmer ».
- [ ] Le compteur passe à **2. À confirmer (3)**.
- [ ] Aucun événement « Évaluation d'anglais » n'apparaît dans le calendrier.
- [ ] L'événement **Rendre le TP d'algo** reste dans le calendrier.

### Étape 6 — Corriger un événement

**Action** : sur la carte **Réunion du club robotique**, cliquer sur **Corriger**.

**Résultat attendu (comportement cible)** :

- [ ] Un formulaire s'ouvre avec les champs **Titre**, **Date** et **Heure**, préremplis avec les valeurs de la carte.
- [ ] Le bouton **Enregistrer** est visible.
- [ ] Modifier le titre en `Réunion robotique`, puis cliquer sur **Enregistrer**.
- [ ] La carte affiche le nouveau titre.
- [ ] La ligne de résolution indique que la date a été corrigée manuellement.
- [ ] Le compteur « À confirmer » ne change pas.

> **Anomalie connue au commit `7468822`** : le bouton **Corriger** n'ouvre pas le formulaire (voir `BUG-02` dans le rapport de l'issue #11). Si c'est le cas pendant le test, noter l'échec, puis continuer avec les étapes 7 et 8.

### Étape 7 — Exporter le calendrier `.ics`

**Action** : cliquer sur **Télécharger l'export .ics**.

**Résultat attendu** :

- [ ] Un fichier nommé `classsignal.ics` est téléchargé.
- [ ] En ouvrant le fichier dans un éditeur de texte, il contient :
  - `BEGIN:VCALENDAR` au début ;
  - `BEGIN:VEVENT` et `END:VEVENT` pour l'événement confirmé ;
  - `SUMMARY:Rendre le TP d'algo` ;
  - `DTSTART:20261225T235900` et `DTEND:20261226T005900` ;
  - une `DESCRIPTION` contenant la phrase source et l'auteur Sara ;
  - `END:VCALENDAR` à la fin.
- [ ] Le fichier ne contient pas l'événement rejeté **Évaluation d'anglais**.
- [ ] Optionnel : importer le fichier dans un agenda (Google Agenda, Apple Calendrier, etc.) et vérifier que l'événement apparaît le 25 décembre 2026 à 23h59.

### Étape 8 — Vérifier l'état vide (optionnel)

**Action** : vider le textarea, puis cliquer sur **Analyser**.

**Résultat attendu** :

- [ ] Le message « Aucun événement détecté. Colle des messages avec des dates (ex. « contrôle lundi 21 »). » s'affiche.
- [ ] La section « 2. À confirmer » est masquée.
- [ ] Le calendrier conserve l'événement déjà confirmé.
- [ ] Le bouton d'export reste actif.

### Étape 9 — Tester un collage manuel (optionnel)

**Action** : vider le textarea, coller le bloc fictif suivant, puis cliquer sur **Analyser** :

```text
[12/22, 08:00] Délégué: contrôle d'algèbre lundi 28 à 8h en salle A12
[12/22, 08:05] Sara: TP d'algo vendredi 23h59
```

**Résultat attendu** :

- [ ] Deux cartes sont proposées.
- [ ] **Contrôle d'algèbre** est prévu le lundi 28 décembre 2026 à 08h00, en salle A12.
- [ ] **Rendre le TP d'algo** est prévu le vendredi 25 décembre 2026 à 23h59.
- [ ] Chaque carte affiche sa phrase source complète.

---

## 4. Checklist de démonstration

À utiliser juste avant une présentation :

- [ ] La page s'ouvre sans erreur.
- [ ] La démo charge bien **5 événements candidats**.
- [ ] Chaque carte montre sa **phrase source** et son auteur.
- [ ] Le badge **Correction détectée** est visible sur le contrôle d'algèbre.
- [ ] Le badge **Annulation** est visible sur le cours de physique.
- [ ] Une carte peut être **confirmée** et apparaît dans le calendrier.
- [ ] Une carte peut être **rejetée** sans apparaître dans le calendrier.
- [ ] Le bouton **Corriger** ouvre le formulaire (ou l'anomalie connue est signalée).
- [ ] Le bouton **Télécharger l'export .ics** produit un fichier valide.
- [ ] Aucune donnée réelle n'est visible.

## 5. Anomalies connues

| Anomalie | Comportement observé | Référence |
|---|---|---|
| **Corriger** n'ouvre pas le formulaire | La carte reste inchangée après le clic | `BUG-02`, rapport de l'issue #11 |
| Débordement horizontal avec une URL longue | La page s'élargit au-delà de l'écran si une phrase source contient une URL très longue | `BUG-01`, rapport de l'issue #11 |

## 6. Dépannage

- **La page est blanche** : vérifier que JavaScript est activé, puis relancer avec la commande `python -m http.server 8765` et ouvrir `http://localhost:8765/index.html`.
- **Aucune carte n'apparaît** : cliquer sur **Charger la démo**. Si le problème persiste, vérifier que le textarea contient bien des messages avec une date.
- **Le bouton d'export est grisé** : confirmer au moins une carte. L'export ne contient que les événements confirmés.
- **Le fichier `.ics` ne se télécharge pas** : vérifier les autorisations de téléchargement du navigateur, puis réessayer.
- **Le formulaire de correction ne s'ouvre pas** : anomalie connue `BUG-02` (voir section 5), ne pas modifier le code pendant le test.
- **Les dates ou les avertissements semblent différents** : les mentions « Date passée » dépendent de la date du jour ; les dates calculées à partir de la démo sont fixes.

## 7. Ce qu'il ne faut pas faire

- Ne pas coller de vraies conversations WhatsApp.
- Ne pas saisir de nom, numéro ou donnée personnelle.
- Ne pas modifier `index.html`, `styles.css` ou `app.js` pendant le test.
- Ne pas ajouter de clé API : ce MVP ne fait aucun appel à un service externe.

## 8. Journal de test

À remplir après le passage :

| Élément | Valeur |
|---|---|
| Date | |
| Testeur | |
| Navigateur / version | |
| Résultat global | ☐ OK ☐ Problèmes détectés |
| Problèmes rencontrés | |
