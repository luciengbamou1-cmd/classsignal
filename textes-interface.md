# Relecture des textes de l'interface — Issue #9

## Cadre

| Élément | Valeur |
|---|---|
| Issue | #9 — Relecture des textes de l'interface (français) |
| Date | 22 décembre 2026 |
| Commit relu | `7468822` |
| Périmètre | Tous les textes visibles à l'écran (statiques et dynamiques) |
| Méthode | Lecture de `index.html` et `app.js`, puis vérification du rendu avec la démo (mobile 390×844) |
| Règle | Propositions uniquement : aucun fichier de code n'est modifié dans cette PR |

Conventions retenues pour les propositions :

- tutoiement, comme dans le reste de l'interface (`Colle`, `Ton calendrier`, `vérifie`) ;
- phrases courtes, orientées action ;
- vocabulaire produit conservé : `annonce`, `événement`, `phrase source`, `confirmer`, `corriger`, `rejeter`, `démo` ;
- les messages de démonstration et les phrases source ne sont **pas** réécrits : ils doivent rester fidèles aux messages d'origine.

> Le formulaire d'édition est actuellement inaccessible à cause de l'anomalie fonctionnelle signalée dans le rapport mobile (#11). Ses libellés sont tout de même relus ici, à partir du code.

---

## Synthèse

**10 corrections proposées** et **1 proposition optionnelle**. Aucune faute de français bloquante n'a été relevée ; les propositions portent surtout sur les pluriels dynamiques, la clarté et les libellés de boutons.

| ID | Emplacement | Type | Priorité |
|---|---|---|---|
| TXT-01 | Titre de l'onglet | Formulation | Basse |
| TXT-02 | Meta description | Clarté (hors écran) | Basse |
| TXT-03 | Titre « 1. Colle… » | Cohérence du ton | Basse |
| TXT-04 | Message de résultat | Pluriel / grammaire | Moyenne |
| TXT-05 | Message « aucun événement » | Clarté | Moyenne |
| TXT-06 | Avertissement heure manquante | Clarté | Basse |
| TXT-07 | Résolution d'une correction | Redondance | Moyenne |
| TXT-08 | Résolution d'une édition manuelle | Ton / cohérence | Basse |
| TXT-09 | Bouton d'export | Libellé de bouton | Moyenne |
| TXT-10 | Auteur de secours | Clarté | Basse |
| TXT-11 | Bouton « Rejeter » | Libellé (optionnel) | Basse |

---

## Propositions détaillées

### TXT-01 — Titre de l'onglet

- **Emplacement** : `index.html`, `<title>`
- **Avant** : `ClassSignal — les annonces de classe, en calendrier fiable`
- **Après** : `ClassSignal — les annonces de classe en calendrier fiable`
- **Raison** : la virgule coupe artificiellement le groupe « annonces de classe en calendrier fiable ». La phrase se lit plus naturellement sans virgule.
- **Priorité** : basse.

### TXT-02 — Meta description

- **Emplacement** : `index.html`, `<meta name="description">`
- **Avant** : `Colle les annonces WhatsApp de ta classe : ClassSignal en sort les événements avec leur phrase source, le code vérifie, tu confirmes en un tap.`
- **Après** : `Colle les annonces WhatsApp de ta classe : ClassSignal en extrait les événements avec leur phrase source. Le code vérifie, tu confirmes en un tap.`
- **Raison** : « en sort les événements » est ambigu ; « en extrait » est plus précis. La phrase est aussi plus lisible en deux phrases.
- **Portée** : texte non visible dans l'interface, mais visible dans les résultats de recherche et les aperçus de partage.
- **Priorité** : basse.

### TXT-03 — Titre de la première section

- **Emplacement** : `index.html`, premier `h2`
- **Avant** : `1. Colle les annonces de la classe`
- **Après** : `1. Colle les annonces de ta classe`
- **Raison** : cohérence avec le tutoiement et avec « ta classe » déjà utilisé dans la meta description. Le ton devient plus direct.
- **Priorité** : basse.

### TXT-04 — Message de résultat après analyse

- **Emplacement** : `app.js`, `analyze()`
- **Avant** : `5 événement(s) candidat(s) — vérifie chaque source, puis confirme en un tap.`
- **Après (1 événement)** : `1 événement candidat — vérifie sa source, puis confirme en un tap.`
- **Après (plusieurs événements)** : `5 événements candidats — vérifie chaque source, puis confirme en un tap.`
- **Raison** : supprimer les `(s)` et accorder correctement le message selon le nombre. Le singulier doit aussi utiliser « sa source » et non « chaque source ».
- **Mise en œuvre** : nécessite une condition JS sur `pending.length` (à faire après validation, hors de cette PR).
- **Priorité** : moyenne.

### TXT-05 — Message quand aucun événement n'est détecté

- **Emplacement** : `app.js`, `analyze()`
- **Avant** : `Aucun événement détecté. Colle des messages avec des dates (ex. « contrôle lundi 21 »).`
- **Après** : `Aucun événement détecté. Vérifie que tes messages contiennent une date, par exemple « contrôle lundi 21 ».`
- **Raison** : « des messages avec des dates » laisse croire qu'il faut plusieurs dates, alors qu'une seule suffit. « Vérifie que… » est plus actionnable et « par exemple » est plus lisible que l'abréviation « ex. ».
- **Priorité** : moyenne.

### TXT-06 — Avertissement « heure manquante »

- **Emplacement** : `app.js`, `verifyEvent()`
- **Avant** : `Heure manquante — journée entière`
- **Après** : `Heure manquante — événement sur la journée entière`
- **Raison** : la formulation actuelle peut faire croire que l'événement dure toute la journée, alors qu'elle signale surtout que l'heure n'a pas été trouvée et que l'événement sera affiché sans heure. La proposition explicite le comportement.
- **Alternative plus courte** : `Heure manquante — affiché en journée entière`
- **Priorité** : basse.

### TXT-07 — Ligne de résolution d'une correction

- **Emplacement** : `app.js`, `extractEvents()` (correction d'une annonce)
- **Avant** : `correction : lundi 28 → lundi 21 (lundi 21 décembre 2026)`
- **Après** : `Correction : lundi 28 → lundi 21 décembre 2026`
- **Raison** : « lundi 21 » est répété deux fois et la parenthèse alourdit la ligne. La date complète suffit à lever l'ambiguïté. La majuscule initiale rend le statut plus lisible.
- **Alternative** : `Correction appliquée : lundi 28 → lundi 21 décembre 2026`
- **Priorité** : moyenne.

### TXT-08 — Ligne de résolution après une édition manuelle

- **Emplacement** : `app.js`, action `save`
- **Avant** : `corrigé manuellement par l'étudiant`
- **Après** : `Date corrigée manuellement.`
- **Raison** : l'interface tutoie l'utilisateur ; « par l'étudiant » introduit une troisième personne inutile. Le sujet « Date » rend la ligne autonome et la ponctuation finale la distingue des libellés.
- **Note** : ce texte n'est visible que si le formulaire d'édition est accessible (voir #11).
- **Priorité** : basse.

### TXT-09 — Bouton d'export du calendrier

- **Emplacement** : `index.html`, bouton `#ics-btn`
- **Avant** : `Télécharger l'export .ics`
- **Après** : `Télécharger le calendrier (.ics)`
- **Raison** : « l'export » désigne une action interne plutôt que le fichier téléchargé. « le calendrier (.ics) » indique le contenu et le format.
- **Alternative** : `Télécharger le fichier .ics`
- **Priorité** : moyenne.

### TXT-10 — Auteur de secours d'un message

- **Emplacement** : `app.js`, `parseMessages()`
- **Avant** : `Inconnu` (affiché sous la forme `— Inconnu`)
- **Après** : `Auteur inconnu`
- **Raison** : « Inconnu » seul est abrupt et peut se lire comme un nom. « Auteur inconnu » est plus explicite dans la citation.
- **Priorité** : basse.

### TXT-11 — Bouton « Rejeter » (proposition optionnelle)

- **Emplacement** : `app.js`, actions de carte
- **Avant** : `Rejeter`
- **Après** : `Ignorer`
- **Raison** : l'action ne supprime pas un événement confirmé ; elle écarte un candidat de la liste. « Ignorer » est moins définitif que « Rejeter ».
- **À valider côté produit** : le README et le vocabulaire du projet utilisent « Rejeter ». Cette proposition est donc optionnelle.
- **Priorité** : basse.

---

## Textes relus et validés

Tous les textes suivants ont été relus et sont proposés **sans changement**.

### En-tête et pied de page

| Texte | Commentaire |
|---|---|
| `ClassSignal` | Nom du produit, inchangé. |
| `L'IA propose, le code vérifie, l'étudiant confirme.` | Clair, rythmé, cohérent avec la promesse. |
| `Aucun événement n'existe sans sa source. C'est ça, un calendrier fiable.` | Ton de marque conservé. |

### Section 1 — Saisie

| Texte | Commentaire |
|---|---|
| `Copie un bloc de messages du groupe WhatsApp et colle-le ici.` | Correct : « le » reprend « un bloc ». |
| `Aucun événement n'est créé en silence : chaque carte montre sa phrase source.` | Clair et rassurant. |
| `[12/18, 19:42] Délégué: contrôle d'algèbre lundi prochain…` | Format d'exemple WhatsApp conservé (pas d'espace avant `:`). |
| `Analyser` | Clair dans le contexte de la section. |
| `Charger la démo` | Clair et cohérent avec le vocabulaire du projet. |

### Section 2 — Cartes à confirmer

| Texte | Commentaire |
|---|---|
| `2. À confirmer (N)` | Clair. |
| `Annulation` | Badge correct. |
| `Correction détectée` | Correct : la correction est signalée avant validation. |
| `vendredi 25 décembre 2026` | Jours et mois en minuscules : conforme à l'usage français. |
| `23h59` / `08h00` | Format actuel conservé, proche de WhatsApp. Une évolution vers `23 h 59` serait possible mais non prioritaire. |
| `journée entière` | Clair dans le contexte de la date. |
| `Salle A12`, `Algèbre`, `Anglais`… | Segments générés à partir du message, corrects. |
| `demain → mercredi 23 décembre 2026` | Clair. |
| `lundi prochain → lundi 4 janvier 2027 (à confirmer)` | Clair et cohérent avec l'avertissement d'ambiguïté. |
| `Date passée — à vérifier` | Clair et concis. |
| `Doublon probable — déjà confirmé` | Clair. |
| `Conflit — même créneau qu'un autre événement` | Clair. |
| `Date relative ambiguë — vérifie le calcul` | Clair et tutoiement respecté. |
| `« [phrase source] »` et `— [auteur]` | Citation fidèle au message, à conserver. |
| `Titre`, `Date`, `Heure` | Libellés simples et suffisants. |
| `Enregistrer` | Clair. |
| `Confirmer` | Clair. |
| `Corriger` | Cohérent avec le vocabulaire produit. |

### Section 3 — Calendrier

| Texte | Commentaire |
|---|---|
| `3. Ton calendrier confirmé` | Clair et cohérent avec le tutoiement. |
| `Aucun événement confirmé pour le moment.` | Ton correct, état vide explicite. |
| `Journée entière — …` | Clair. |
| `23h59 — …` | Clair. |
| `Annulé : …` | Clair. |
| `· Salle B12` | Segments générés, corrects. |

### Titres générés

Les gabarits `Contrôle d'…`, `Contrôle de…`, `Évaluation d'…`, `Évaluation de…`, `Rendre le TP d'…`, `Cours de…`, `Réunion du…` et `Réunion de…` produisent des titres corrects. Ils ne sont pas réécrits ici : ils dépendent du contenu des annonces et doivent rester fidèles à la phrase source.

---

## Points de typographie à arbitrer globalement

Ces points ne sont pas comptés comme des corrections individuelles, car ils concerneraient presque toutes les chaînes :

- **Espaces insécables** : la copie utilise actuellement des espaces sécables avant `:` et à l'intérieur des guillemets `« »`. Une passe typographique globale pourra utiliser des espaces insécables, par exemple dans `en silence : chaque carte` et `« phrase source »`.
- **Casse des dates** : les jours et mois sont en minuscules (correct en français), mais le calendrier applique une majuscule initiale via `::first-letter`. Harmoniser visuellement si souhaité, sans changer les textes.
- **Anglicisme `tap`** : présent dans le message de résultat et la meta description. Il est compris et cohérent avec le ton du MVP ; une alternative comme « en un geste » reste possible mais n'est pas prioritaire.

---

## Couverture de la relecture

- [x] Titre de l'onglet et meta description
- [x] En-tête, tagline, pied de page
- [x] Section 1 : titres, aides, placeholder, boutons
- [x] Messages de résultat : 0 événement, 1 événement, plusieurs événements
- [x] Section 2 : titres, badges, dates, heures, lieux, matières
- [x] Lignes de résolution : date simple, date ambiguë, correction, édition manuelle
- [x] Avertissements : date passée, heure manquante, doublon, conflit, ambiguïté
- [x] Citations de phrases source et auteurs
- [x] Formulaire d'édition : libellés et bouton
- [x] Actions : confirmer, corriger, rejeter
- [x] Section 3 : calendrier vide, événements, journée entière, annulation, export
- [x] Textes hors écran : meta description, contenu de l'export `.ics`
- [x] Messages de démonstration : relus comme contenu, non réécrits

## Fichiers hors périmètre

- `DEMO_MESSAGES` : contenu fictif de démonstration, à conserver tel quel.
- Textes générés dans le fichier `.ics` (`SUMMARY`, `DESCRIPTION`) : non visibles dans l'interface, à relire séparément si l'export devient un écran.
- Titres et phrases source issus des annonces : contenu utilisateur, non réécrit.

## Confirmation

- Propositions uniquement : aucun fichier `app.js`, `index.html` ou `styles.css` n'est modifié.
- Fichier ajouté : `textes-interface.md`.
