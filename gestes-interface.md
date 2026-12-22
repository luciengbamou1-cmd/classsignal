# Inventaire des boutons, raccourcis et gestes de l'interface — Issue #22

## Cadre

| Élément | Valeur |
|---|---|
| Issue | #22 — Inventaire des raccourcis et gestes de l'interface |
| Date | 22 décembre 2026 |
| Commit de référence | `635e140` (`main`) |
| Périmètre | Boutons, champs et actions visibles, dans l'ordre du parcours |
| Méthode | Lecture de `index.html` et `app.js`, recoupée avec `rapport-mobile.md` et `textes-interface.md` |
| Règle | Inventaire uniquement : aucun fichier de code n'est modifié |

> La PR #14 n'est pas encore fusionnée. Elle contient un correctif pour le bouton « Corriger » (BUG-02) et le repli des URL longues (#18) ; elle est signalée comme évolution à venir, pas comme l'état actuel.

---

## Parcours en un coup d'œil

1. **Entrer** dans l'application (page normale ou URL `?demo=1`).
2. **Coller** un bloc de messages dans la zone de texte, ou charger la démo.
3. **Analyser** les messages pour obtenir des cartes « À confirmer ».
4. **Confirmer**, **corriger** ou **rejeter** chaque carte.
5. **Consulter** le calendrier confirmé et **télécharger** l'export `.ics`.

---

## 1. Entrée dans l'application

| Élément | Type | Ce que ça fait | Effet visible | Remarque |
|---|---|---|---|---|
| `?demo=1` (ou tout paramètre `demo` dans l'URL) | Action automatique au chargement | Remplit la zone de texte avec les 6 messages de démonstration et lance l'analyse | Le textarea contient la démo et les cartes candidates apparaissent | Se déclenche dès que le paramètre `demo` est présent dans l'URL (`index.html?demo=1`) |
| Zone de texte `#input` | Champ de saisie | Permet de coller ou de taper les messages WhatsApp | Le texte saisi reste dans la page ; rien n'est analysé avant un clic sur « Analyser » | Le placeholder montre un exemple de message ; `Entrée` ajoute un retour à la ligne, ne lance pas l'analyse |

---

## 2. Section « 1. Colle les annonces de la classe »

| Élément | Type | Ce que ça fait | Effet visible | Remarque |
|---|---|---|---|---|
| **Analyser** (`#analyze-btn`) | Bouton | Lit le contenu de la zone de texte et lance `extractEvents()` | Affiche le message de résultat et la section « 2. À confirmer » avec les cartes trouvées, ou un message « Aucun événement détecté » | Relance l'analyse : la liste des candidats en attente est remplacée ; les événements déjà confirmés restent dans le calendrier |
| **Charger la démo** (`#demo-btn`) | Bouton | Remplace le contenu de la zone de texte par les 6 messages fictifs, puis lance l'analyse | Le textarea est rempli et les cartes de la démo apparaissent | Écrase sans confirmation un texte déjà saisi dans la zone |

---

## 3. Section « 2. À confirmer (N) »

Cette section n'est visible que lorsqu'au moins un candidat est en attente. Chaque carte est un ensemble d'informations (titre, date, heure, lieu, matière, avertissements, phrase source) et de boutons d'action.

| Élément | Type | Ce que ça fait | Effet visible | Remarque |
|---|---|---|---|---|
| **Confirmer** (`data-action="confirm"`) | Bouton de carte | Ajoute le candidat au calendrier confirmé et le retire de la liste « À confirmer » | La carte disparaît des candidats, l'événement apparaît dans « 3. Ton calendrier confirmé », le compteur baisse et le bouton d'export peut s'activer | Les avertissements (doublon, conflit, date passée, etc.) informent mais ne bloquent pas la confirmation |
| **Corriger** (`data-action="edit"`) | Bouton de carte | Doit afficher le formulaire de modification de la carte (titre, date, heure) | **Sur `main`, le formulaire reste masqué à cause de BUG-02** : le clic redessine la carte et remasque le formulaire | Le correctif est proposé dans la PR #14, non fusionnée |
| **Titre**, **Date**, **Heure** (formulaire `.edit`) | Champs de saisie | Permettent de préparer une modification manuelle du candidat | Champs visibles uniquement si le formulaire est ouvert | Inaccessibles sur `main` à cause de BUG-02 |
| **Enregistrer** (`data-action="save"`) | Bouton du formulaire | Applique le titre, la date et l'heure saisis au candidat, puis redessine la liste | Le candidat reste dans « À confirmer » avec ses nouvelles valeurs et la mention « corrigé manuellement par l'étudiant » | Un titre vide conserve l'ancien titre ; une heure vide produit un événement en journée entière ; inutilisable sur `main` tant que BUG-02 n'est pas corrigé |
| **Rejeter** (`data-action="reject"`) | Bouton de carte | Retire le candidat de la liste « À confirmer » sans l'ajouter au calendrier | La carte disparaît et le compteur baisse | Aucune confirmation demandée et aucune action d'annulation possible |

---

## 4. Section « 3. Ton calendrier confirmé »

| Élément | Type | Ce que ça fait | Effet visible | Remarque |
|---|---|---|---|---|
| **Télécharger l'export .ics** (`#ics-btn`) | Bouton | Génère un fichier `classsignal.ics` avec les événements confirmés et leur phrase source, puis le télécharge | Le navigateur télécharge `classsignal.ics` | Désactivé tant qu'aucun événement n'est confirmé ; réactivé dès qu'un événement est confirmé |

Le contenu du calendrier confirmé (jours, heures, titres, lieux) est affiché mais n'est pas cliquable : il n'y a pas d'action sur un événement déjà confirmé.

---

## 5. Raccourcis clavier et gestes tactiles

| Élément | Présent ? | Détail |
|---|---|---|
| URL `?demo=1` | Oui | Seul raccourci fonctionnel : présent dans l'URL, il charge la démo au démarrage |
| Navigation clavier native | Oui, comportement du navigateur | `Tab` passe d'un contrôle à l'autre ; `Entrée` ou `Espace` active un bouton qui a le focus ; `Entrée` dans la zone de texte ajoute un retour à la ligne |
| Tap tactile sur les boutons | Oui, comportement natif | Les boutons sont des `<button>` HTML standard, utilisables au doigt sur téléphone |
| Raccourci clavier personnalisé | Non | Aucun écouteur `keydown` / `keyup` dans `app.js` ; aucune combinaison de touches dédiée |
| Geste tactile spécifique | Non | Pas de balayage (swipe), d'appui long, de glisser-déposer ni de pincement personnalisé |
| Raccourci d'analyse | Non | Aucun bouton « Analyser » sur `Ctrl+Entrée` ou équivalent ; il faut cliquer sur le bouton |

---

## 6. Éléments affichés mais non interactifs

- Badges « Annulation » et « Correction détectée ».
- Avertissements (« Date passée — à vérifier », « Doublon probable — déjà confirmé », « Conflit — même créneau qu'un autre événement », « Date relative ambiguë — vérifie le calcul », « Heure manquante — journée entière »).
- Ligne de résolution de la date et citation de la phrase source avec son auteur.
- Titres, dates, heures et lieux dans le calendrier confirmé.

---

## 7. Actions absentes de l'interface

- Pas de suppression ni de modification d'un événement déjà confirmé.
- Pas de bouton « Réinitialiser » ou « Tout effacer ».
- Pas de bouton « Annuler » dans le formulaire de correction.
- Pas d'import Google Calendar, pas de compte, pas de notifications push.
- Pas d'export `.ics` d'un seul événement : l'export porte sur tout le calendrier confirmé.

---

## 8. Limites constatées

- **BUG-02** : sur `main`, le bouton « Corriger » n'ouvre pas le formulaire (le rendu remasque `.edit`). Le formulaire et « Enregistrer » sont donc décrits à partir du code, mais inaccessibles à l'écran.
- **Analyser** remplace les candidats en attente sans demander confirmation ; un texte modifié ou une carte en attente est perdu si on relance l'analyse.
- **Rejeter** n'offre ni confirmation ni annulation.
- **Confirmer** ne bloque pas un doublon ou un conflit : les avertissements restent informatifs.
- La PR #14, non fusionnée, ajoute un point d'entrée IA optionnel, le correctif de BUG-02 et le repli des URL longues (#18) ; cet inventaire décrit uniquement `main`.

---

## Couverture de l'inventaire

- [x] Entrée dans l'application et paramètre `?demo=1`
- [x] Section 1 : zone de texte, `Analyser`, `Charger la démo`
- [x] Section 2 : `Confirmer`, `Corriger`, `Rejeter`, formulaire `Titre` / `Date` / `Heure`, `Enregistrer`
- [x] Section 3 : `Télécharger l'export .ics`
- [x] Raccourcis clavier et gestes tactiles
- [x] Éléments non interactifs
- [x] Actions absentes
- [x] Limites et renvoi vers la PR #14

## Confirmation

- Documentation uniquement : seul `gestes-interface.md` est ajouté.
- Aucun fichier `index.html`, `app.js` ou `styles.css` n'est modifié.
