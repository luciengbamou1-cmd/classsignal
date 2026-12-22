# Journal des changements de ClassSignal

> Mis à jour le 22 décembre 2026.
> Ce journal s'appuie uniquement sur l'historique public du dépôt (commits, pull requests et issues). Il raconte les choses simplement et distingue ce qui est dans `main`, ce qui est en cours de relecture et ce qui a été fermé sans fusion.

## 21 décembre 2026 — Naissance du projet

- **Première version de ClassSignal** ([commit `7468822`](https://github.com/sudomarc/classsignal/commit/7468822)) : l'application transforme un bloc de messages WhatsApp en calendrier vérifiable.
  - Elle s'ouvre directement dans un navigateur, sans installation ni étape de compilation.
  - L'étudiant colle ses messages ; le programme repère les événements datés (contrôles, TP, réunions, annulations, corrections).
  - Chaque événement candidat s'affiche dans une carte avec sa phrase d'origine et des boutons pour le confirmer, le corriger ou le rejeter (le bouton « Corriger » ne fonctionne pas encore correctement ; une correction est proposée dans la PR #14).
  - Des vérifications automatiques signalent une date passée, un doublon probable, un conflit de créneau, une heure manquante ou une date ambiguë.
  - Les événements confirmés apparaissent dans un calendrier par jour et peuvent être téléchargés en fichier `.ics` pour un autre agenda.
  - Une démo de six messages fictifs permet de tester l'outil sans données réelles.
- **Onze issues ouvertes** ([#1 à #11](https://github.com/sudomarc/classsignal/issues?q=is%3Aissue)) pour organiser la suite : sécurité, extraction assistée par IA, export `.ics`, tests, déploiement, soumission Devpost, documentation et tests mobiles.

## 22 décembre 2026 — Documentation, tests et correctifs

### Ce qui est arrivé dans `main`

- **Rapport de test mobile et captures** ([PR #12](https://github.com/sudomarc/classsignal/pull/12), issue [#11](https://github.com/sudomarc/classsignal/issues/11)) : ajout de `rapport-mobile.md` et de captures dans `captures-mobile/`. Le test a été fait dans un navigateur en émulation de téléphone et a révélé deux problèmes : un débordement horizontal avec une URL longue, et un bouton « Corriger » qui ne gardait pas le formulaire ouvert.
- **Visuels pour la présentation** ([PR #13](https://github.com/sudomarc/classsignal/pull/13), issue [#10](https://github.com/sudomarc/classsignal/issues/10)) : ajout du logo ClassSignal et de trois captures de démonstration dans `assets/`.
- **Guide de test manuel** ([PR #15](https://github.com/sudomarc/classsignal/pull/15), issue [#8](https://github.com/sudomarc/classsignal/issues/8)) : ajout de `TEST-MANUEL.md`, avec un parcours de test à suivre et une check-list pour la démo.
- **Relecture des textes de l'interface** ([PR #16](https://github.com/sudomarc/classsignal/pull/16), issue [#9](https://github.com/sudomarc/classsignal/issues/9)) : ajout de `textes-interface.md` pour relire les formulations affichées à l'étudiant.
- **Dix annonces de classe fictives** ([PR #17](https://github.com/sudomarc/classsignal/pull/17), issue [#7](https://github.com/sudomarc/classsignal/issues/7)) : ajout de `demo-messages.md` avec des exemples supplémentaires, vérifiés pour être compris par l'extraction.
- **Déploiement public manuel** ([PR #24](https://github.com/sudomarc/classsignal/pull/24), issue [#5](https://github.com/sudomarc/classsignal/issues/5)) : ajout du workflow GitHub Actions « Déploiement manuel — GitHub Pages » et de la procédure `docs/deploiement.md`. GitHub Pages a été activé et le déploiement manuel a réussi : la démo est en ligne sur [sudomarc.github.io/classsignal](https://sudomarc.github.io/classsignal/) (et avec `?demo=1`). Il reste à ajouter le lien dans le README et une capture mobile dans l'issue #5.

### Ce qui est en cours de relecture

- **Sécurité, tests, IA optionnelle et export `.ics`** ([PR #14](https://github.com/sudomarc/classsignal/pull/14), ouverte par `sudomarc`) : cette PR n'est pas encore fusionnée dans `main`. Elle traite les issues [#1](https://github.com/sudomarc/classsignal/issues/1), [#2](https://github.com/sudomarc/classsignal/issues/2), [#3](https://github.com/sudomarc/classsignal/issues/3) et [#4](https://github.com/sudomarc/classsignal/issues/4), et reprend aussi le correctif du débordement d'URL longue ([#18](https://github.com/sudomarc/classsignal/issues/18)).
  - **Tests automatiques** : 64 tests avec `node:test`, lancés par `npm test`, couvrent l'extraction, les dates relatives, les avertissements, les corrections, l'IA avec repli, la démo et l'export `.ics`.
  - **Sécurité** : le texte collé est échappé avant d'être affiché, pour qu'un message ne puisse pas injecter de code dans la page.
  - **Extraction assistée par IA, en option** : si un point d'entrée est configuré, l'application peut demander des événements à un service externe ; sinon, ou en cas d'échec, elle utilise l'analyse locale. Aucune clé API n'est stockée dans le navigateur.
  - **Export `.ics`** : le fuseau `Africa/Conakry`, les rappels et le pliage des lignes selon la norme RFC 5545 sont ajoutés.
  - **Démo mise à jour** : les dates sont actualisées et un vrai conflit de créneau est introduit pour la démonstration.
  - **Corrections plus strictes** : une correction ne crée plus d'événement toute seule et ne s'applique qu'à un événement de même matière.
  - **Correctif du bouton « Corriger »** : le formulaire reste ouvert après le rafraîchissement de l'affichage.
  - **URL longues sur mobile** : les cartes et le calendrier ne débordent plus horizontalement.
  - **Kit de soumission Devpost** : brouillon de page et script vidéo ajoutés dans `docs/submission/`.
  - **À retenir** : aucun vrai modèle d'IA n'a été appelé pendant les tests (le chemin a été vérifié avec un faux service local), et l'import dans Google Calendar n'a pas été testé dans un vrai compte. Ces points restent à confirmer avant de les présenter comme terminés.
- **Inventaire des boutons et gestes de l'interface** ([PR #31](https://github.com/sudomarc/classsignal/pull/31) et [PR #33](https://github.com/sudomarc/classsignal/pull/33), issue [#22](https://github.com/sudomarc/classsignal/issues/22)) : ajout de `gestes-interface.md` pour décrire chaque bouton et action dans l'ordre du parcours. Plusieurs propositions sont ouvertes en parallèle.
- **Journal des changements** ([PR #32](https://github.com/sudomarc/classsignal/pull/32), issue [#23](https://github.com/sudomarc/classsignal/issues/23)) : proposition de ce document, en attente de relecture.

### PR ouvertes puis fermées sans fusion

- Le 22 décembre, plusieurs PR ont été ouvertes puis fermées sans être fusionnées : [#25](https://github.com/sudomarc/classsignal/pull/25) et [#26](https://github.com/sudomarc/classsignal/pull/26) (préparation Devpost), [#27](https://github.com/sudomarc/classsignal/pull/27) (glossaire), [#28](https://github.com/sudomarc/classsignal/pull/28) (URL longues), [#29](https://github.com/sudomarc/classsignal/pull/29) (journal) et [#30](https://github.com/sudomarc/classsignal/pull/30) (inventaire de l'interface).
- Le correctif du débordement d'URL longue est repris dans la PR #14. L'inventaire de l'interface est repris dans les PR #31 et #33.
- **Nouvelles issues** : les issues [#18](https://github.com/sudomarc/classsignal/issues/18) à [#23](https://github.com/sudomarc/classsignal/issues/23) sont ouvertes pour suivre les correctifs et la documentation (FAQ, idées de noms, inventaire de l'interface, journal des changements).

## Où en est le projet au 22 décembre 2026

- `main` contient la première version fonctionnelle de ClassSignal, le rapport de test mobile, les visuels, le guide de test manuel, la relecture des textes, les annonces fictives et le workflow de déploiement manuel GitHub Pages.
- La démo publique est en ligne sur [sudomarc.github.io/classsignal](https://sudomarc.github.io/classsignal/), mais le lien n'est pas encore ajouté dans le README et la capture mobile de preuve manque dans l'issue #5.
- La PR #14 n'est pas encore fusionnée : les tests (64/64 sur sa branche), la sécurité, l'IA optionnelle, l'export `.ics` corrigé et le correctif d'URL longue sont prêts à être relus, pas encore dans `main`.
- Les PR #31, #32 et #33 (inventaire de l'interface et journal) sont en attente de relecture.
- La soumission Devpost n'est pas encore finalisée ; elle demande une action manuelle (tournage de la vidéo, création de la page Devpost).

## Sources

- Commits de `main` : [`7468822`](https://github.com/sudomarc/classsignal/commit/7468822), [`b0e24ba`](https://github.com/sudomarc/classsignal/commit/b0e24ba), [`6c02bf5`](https://github.com/sudomarc/classsignal/commit/6c02bf5), [`cf1b7e2`](https://github.com/sudomarc/classsignal/commit/cf1b7e2), [`4d9a132`](https://github.com/sudomarc/classsignal/commit/4d9a132), [`d8192f6`](https://github.com/sudomarc/classsignal/commit/d8192f6), [`5d20a3b`](https://github.com/sudomarc/classsignal/commit/5d20a3b), [`ac273b9`](https://github.com/sudomarc/classsignal/commit/ac273b9).
- Pull requests : [#12](https://github.com/sudomarc/classsignal/pull/12), [#13](https://github.com/sudomarc/classsignal/pull/13), [#14](https://github.com/sudomarc/classsignal/pull/14), [#15](https://github.com/sudomarc/classsignal/pull/15), [#16](https://github.com/sudomarc/classsignal/pull/16), [#17](https://github.com/sudomarc/classsignal/pull/17), [#24](https://github.com/sudomarc/classsignal/pull/24) à [#33](https://github.com/sudomarc/classsignal/pull/33).
- Issues : [#1](https://github.com/sudomarc/classsignal/issues/1) à [#11](https://github.com/sudomarc/classsignal/issues/11), [#18](https://github.com/sudomarc/classsignal/issues/18) à [#23](https://github.com/sudomarc/classsignal/issues/23).
