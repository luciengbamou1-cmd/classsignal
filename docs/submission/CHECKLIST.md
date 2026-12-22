# Checklist de soumission Devpost — Issue #6

> **Deadline** : dimanche 27 décembre 2026, 17h00 (heure de Conakry).
> **Cible** : soumettre le **samedi 26 au soir**, pas le 27.
>
> Cette check-list prépare la soumission. La page Devpost et la vidéo restent à créer par l'équipe.

## État actuel

| Élément | État | Référence |
|---|---|---|
| Texte de la page Devpost | Brouillon rédigé | `docs/submission/devpost.md` (PR #14) |
| Script de la vidéo | Brouillon rédigé, à corriger | `docs/submission/video-script.md` (PR #14) |
| Démo publique | En attente de l'activation de GitHub Pages | Issue #5, PR #24 |
| Vidéo | À enregistrer | — |
| Page Devpost | À créer | — |
| Coéquipier | À confirmer avec le responsable | — |
| Soumission | À faire le 26 au soir | — |

## Écarts à corriger avant d'utiliser le brouillon

- **Nombre de tests** : le brouillon annonce 49 tests ; la branche de la PR #14 en compte **54** au commit `da7c422`. Mettre à jour le chiffre ou écrire « plus de 50 tests ».
- **Script vidéo** : la démo de la branche #14 corrige « lundi 28, pas lundi 4 » (et non « lundi 21, pas lundi 28 »). Le conflit oppose le contrôle d'algèbre et le cours de maths le lundi 28 décembre à 10h.
- **Démo** : si la PR #14 n'est pas fusionnée avant le tournage, ne pas annoncer le fuseau Africa/Conakry, les rappels ni le chemin IA dans la vidéo ou la page. S'en tenir à ce que montre réellement la démo publique.
- **IA** : sans endpoint configuré, dire « analyse locale » à l'écran et à l'oral. Ne pas laisser croire qu'un modèle tourne.
- **Import Google Calendar** : ne pas affirmer qu'il a été vérifié s'il ne l'a pas été.

## 1. Avant de tourner la vidéo

- [ ] Fusionner ou écarter la PR #14 ; noter la version exacte utilisée pour la démo.
- [ ] Vérifier que la démo publique (#5) répond et que `?demo=1` fonctionne.
- [ ] Relire le script vidéo et corriger les écarts ci-dessus.
- [ ] Vérifier qu'aucune donnée réelle n'apparaît dans le navigateur, les onglets ou les notifications.
- [ ] Préparer un navigateur propre, en navigation privée, en 1280×720.
- [ ] Prévoir un plan mobile rapide (390 px de large).

## 2. Enregistrer la vidéo

- [ ] Durée cible : environ 60 secondes (3 minutes maximum).
- [ ] Parcours à montrer : annonce collée → extraction avec phrase source → correction → conflit détecté → confirmation → export `.ics`.
- [ ] Voix off ou sous-titres : reprendre le script, sans jargon inutile.
- [ ] Aucune information personnelle visible (noms réels, numéros, groupes).
- [ ] Publier la vidéo sur YouTube (publique ou non répertoriée).
- [ ] Vérifier le lien de la vidéo en navigation privée.

## 3. Créer la page Devpost

- [ ] Titre : `ClassSignal`.
- [ ] Track : **Éducation**.
- [ ] Phrase d'accroche : reprendre le brouillon.
- [ ] Problème : les dates de classe se perdent dans le groupe WhatsApp.
- [ ] Approche technique : « L'IA propose, le code vérifie, l'étudiant confirme », schéma des événements, vérifications par le code, corrections.
- [ ] Impact : chaque événement garde sa phrase source ; aucune création silencieuse.
- [ ] Usage de l'IA : extraction optionnelle, validation de la sortie, repli local.
- [ ] Données : démo 100 % fictive.
- [ ] Technologies : HTML, CSS, JavaScript, Node.js, export `.ics`.
- [ ] Limites connues : les annoncer honnêtement (fuseau fixe, import Google Calendar non vérifié, IA inactive sans endpoint).
- [ ] Liens : démo publique (#5), dépôt `https://github.com/sudomarc/classsignal`, vidéo.
- [ ] Visuels : logo `assets/logo-classsignal.png` et captures `assets/` ou `captures-mobile/`.
- [ ] Équipe : ajouter le coéquipier s'il participe officiellement.
- [ ] Relecture orthographique et vérification de tous les liens.

## 4. Soumettre

- [ ] Soumettre le **samedi 26 décembre au soir**.
- [ ] Vérifier que la page est acceptée et qu'une confirmation est reçue.
- [ ] Ouvrir la page soumise et la vidéo en navigation privée.
- [ ] Partager le lien dans l'issue #6 avec une capture de la page soumise.
- [ ] Fermer l'issue #6 une fois la page et la vidéo vérifiées.

## Preuve de fin attendue pour #6

- [ ] Page Devpost soumise, avec le track Éducation.
- [ ] Lien de la page partagé.
- [ ] Vidéo publique vérifiée en navigation privée.
- [ ] Lien de démo et dépôt présents sur la page.
- [ ] Aucune donnée réelle.
