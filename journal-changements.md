# Journal des changements de ClassSignal

> Mis à jour le 23 décembre 2026.
> Ce journal s'appuie uniquement sur l'historique public du dépôt (commits, pull requests et issues). Il raconte les choses simplement et distingue ce qui est dans `main`, ce qui a été fermé sans fusion et ce qui reste ouvert.

## 21 décembre 2026 — Naissance du projet

- **Première version de ClassSignal** ([commit `7468822`](https://github.com/sudomarc/classsignal/commit/7468822)) : l'application transforme un bloc de messages WhatsApp en calendrier vérifiable.
  - Elle s'ouvre directement dans un navigateur, sans installation ni étape de compilation.
  - L'étudiant colle ses messages ; le programme repère les événements datés (contrôles, TP, réunions, annulations, corrections).
  - Chaque événement candidat s'affiche dans une carte avec sa phrase d'origine et des boutons pour le confirmer, le corriger ou le rejeter (le bouton « Corriger » ne fonctionnait pas encore correctement à ce stade ; il a été corrigé depuis dans la PR #14).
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
- **Déploiement public manuel** ([PR #24](https://github.com/sudomarc/classsignal/pull/24), issue [#5](https://github.com/sudomarc/classsignal/issues/5)) : ajout du workflow GitHub Actions « Déploiement manuel — GitHub Pages » et de la procédure `docs/deploiement.md`. GitHub Pages a été activé et le déploiement manuel a réussi : la démo est en ligne sur [sudomarc.github.io/classsignal](https://sudomarc.github.io/classsignal/) (et avec `?demo=1`).

### PR ouvertes puis fermées sans fusion

- Le 22 décembre, plusieurs PR ont été ouvertes puis fermées sans être fusionnées : [#25](https://github.com/sudomarc/classsignal/pull/25) et [#26](https://github.com/sudomarc/classsignal/pull/26) (préparation Devpost), [#27](https://github.com/sudomarc/classsignal/pull/27) (glossaire), [#28](https://github.com/sudomarc/classsignal/pull/28) (URL longues), [#29](https://github.com/sudomarc/classsignal/pull/29) (journal) et [#30](https://github.com/sudomarc/classsignal/pull/30) (inventaire de l'interface).
- Le correctif du débordement d'URL longue est repris dans la PR #14. L'inventaire de l'interface et le journal sont repris dans les PR #33 et #34.
- **Nouvelles issues** : les issues [#18](https://github.com/sudomarc/classsignal/issues/18) à [#23](https://github.com/sudomarc/classsignal/issues/23) sont ouvertes pour suivre les correctifs et la documentation (FAQ, idées de noms, inventaire de l'interface, journal des changements).

## 23 décembre 2026 — Fusion de la PR #14, documentation et clôture

### Ce qui est arrivé dans `main`

- **Sécurité, tests, IA optionnelle et export `.ics`** ([PR #14](https://github.com/sudomarc/classsignal/pull/14), fusionnée dans `main` au commit [`9d66bae`](https://github.com/sudomarc/classsignal/commit/9d66bae)) : elle traite les issues [#1](https://github.com/sudomarc/classsignal/issues/1), [#2](https://github.com/sudomarc/classsignal/issues/2), [#3](https://github.com/sudomarc/classsignal/issues/3) et [#4](https://github.com/sudomarc/classsignal/issues/4), et reprend aussi le correctif du débordement d'URL longue ([#18](https://github.com/sudomarc/classsignal/issues/18)).
  - **Tests automatiques** : 64 tests avec `node:test`, lancés par `npm test`, couvrent l'extraction, les dates relatives, les avertissements, les corrections, l'IA avec repli, la démo et l'export `.ics`.
  - **Sécurité** : le texte collé est échappé avant d'être affiché, pour qu'un message ne puisse pas injecter de code dans la page.
  - **Extraction assistée par IA, en option** : si un point d'entrée est configuré, l'application peut demander des événements à un service externe ; sinon, ou en cas d'échec, elle utilise l'analyse locale. Aucune clé API n'est stockée dans le navigateur.
  - **Export `.ics`** : le fuseau `Africa/Conakry`, les rappels et le pliage des lignes selon la norme RFC 5545 sont ajoutés.
  - **Démo mise à jour** : les dates sont actualisées et un vrai conflit de créneau est introduit pour la démonstration.
  - **Corrections plus strictes** : une correction ne crée plus d'événement toute seule et ne s'applique qu'à un événement de même matière.
  - **Correctif du bouton « Corriger »** : le formulaire reste ouvert après le rafraîchissement de l'affichage.
  - **URL longues sur mobile** : les cartes et le calendrier ne débordent plus horizontalement ; vérifié à 320, 390 et 412 px ([rapport mobile](rapport-mobile.md#correctif-vérifié--issue-18)).
  - **Kit de soumission Devpost** : brouillon de page et script vidéo ajoutés dans `docs/submission/`.
  - **À retenir** : aucun vrai modèle d'IA n'a été appelé pendant les tests (le chemin a été vérifié avec un faux service local), et l'import dans Google Calendar n'a pas été testé dans un vrai compte. Ces limites restent documentées.
- **Inventaire des boutons et gestes de l'interface** ([PR #33](https://github.com/sudomarc/classsignal/pull/33), issue [#22](https://github.com/sudomarc/classsignal/issues/22)) : ajout de `gestes-interface.md` pour décrire chaque bouton et action dans l'ordre du parcours.
- **Journal des changements** ([PR #34](https://github.com/sudomarc/classsignal/pull/34), issue [#23](https://github.com/sudomarc/classsignal/issues/23)) : ajout de `journal-changements.md`, puis mise à jour après le déploiement.
- **Glossaire** ([PR #35](https://github.com/sudomarc/classsignal/pull/35), issue [#19](https://github.com/sudomarc/classsignal/issues/19)) : ajout de `glossaire.md` avec les termes du README et de l'interface.
- **FAQ** ([PR #36](https://github.com/sudomarc/classsignal/pull/36), issue [#20](https://github.com/sudomarc/classsignal/issues/20)) : ajout de `faq.md` avec dix questions et réponses pour de futurs utilisateurs.
- **Idées de noms** ([PR #37](https://github.com/sudomarc/classsignal/pull/37), issue [#21](https://github.com/sudomarc/classsignal/issues/21)) : ajout de `idees-noms.md` avec quinze noms pour de futures fonctions, sans développement associé.
- Les PR [#31](https://github.com/sudomarc/classsignal/pull/31) et [#32](https://github.com/sudomarc/classsignal/pull/32) ont été fermées sans fusion, remplacées par les PR #33 et #34. Les issues [#19](https://github.com/sudomarc/classsignal/issues/19) à [#23](https://github.com/sudomarc/classsignal/issues/23) ont été fermées à la fusion de leurs PR respectives.

### Déploiement, preuves et clôture des issues traitées

- **Démo publique à jour** : le déploiement manuel GitHub Pages a été relancé le 23 décembre sur `main` (`9d66bae`) et a réussi. Le lien est maintenant dans le [README](README.md#démo-en-ligne), avec la procédure mise à jour dans `docs/deploiement.md`.
- **Capture mobile de la démo publique** : `captures-mobile/demo-publique-mobile-390.png` montre la démo `?demo=1` à 390 px, avec 5 cartes et aucun débordement horizontal ([issue #5](https://github.com/sudomarc/classsignal/issues/5)).
- **Correctif URL longue vérifié** : captures après correctif à 320, 390 et 412 px dans `captures-mobile/bug-01-corrige-*.png`, avec `scrollWidth = clientWidth` aux trois largeurs ([issue #18](https://github.com/sudomarc/classsignal/issues/18)).
- **Issues clôturées comme traitées** : [#1](https://github.com/sudomarc/classsignal/issues/1), [#3](https://github.com/sudomarc/classsignal/issues/3), [#4](https://github.com/sudomarc/classsignal/issues/4), [#5](https://github.com/sudomarc/classsignal/issues/5) et [#18](https://github.com/sudomarc/classsignal/issues/18) sont clôturées avec cette mise à jour.
- **Issues encore ouvertes** : [#6](https://github.com/sudomarc/classsignal/issues/6) (soumission Devpost et vidéo, à faire pour le 26 au soir) et les nouvelles fonctionnalités [#38](https://github.com/sudomarc/classsignal/issues/38) à [#41](https://github.com/sudomarc/classsignal/issues/41).

## Où en est le projet au 23 décembre 2026

- `main` est au commit [`9d66bae`](https://github.com/sudomarc/classsignal/commit/9d66bae) et contient la première version fonctionnelle de ClassSignal, le rapport de test mobile, les visuels, le guide de test manuel, la relecture des textes, les annonces fictives, le workflow de déploiement manuel GitHub Pages, la sécurité, l'IA optionnelle avec repli, l'export `.ics` corrigé, les tests automatiques et la documentation (glossaire, FAQ, idées de noms, gestes de l'interface, journal).
- La démo publique est en ligne sur [sudomarc.github.io/classsignal](https://sudomarc.github.io/classsignal/) et son lien est dans le README.
- La soumission Devpost n'est pas encore finalisée ; elle demande une action manuelle (tournage de la vidéo, création de la page Devpost) avant le 26 décembre au soir.

## Sources

- Commits de `main` : [`7468822`](https://github.com/sudomarc/classsignal/commit/7468822), [`b0e24ba`](https://github.com/sudomarc/classsignal/commit/b0e24ba), [`6c02bf5`](https://github.com/sudomarc/classsignal/commit/6c02bf5), [`cf1b7e2`](https://github.com/sudomarc/classsignal/commit/cf1b7e2), [`4d9a132`](https://github.com/sudomarc/classsignal/commit/4d9a132), [`d8192f6`](https://github.com/sudomarc/classsignal/commit/d8192f6), [`5d20a3b`](https://github.com/sudomarc/classsignal/commit/5d20a3b), [`ac273b9`](https://github.com/sudomarc/classsignal/commit/ac273b9), [`9d66bae`](https://github.com/sudomarc/classsignal/commit/9d66bae).
- Pull requests : [#12](https://github.com/sudomarc/classsignal/pull/12), [#13](https://github.com/sudomarc/classsignal/pull/13), [#14](https://github.com/sudomarc/classsignal/pull/14), [#15](https://github.com/sudomarc/classsignal/pull/15), [#16](https://github.com/sudomarc/classsignal/pull/16), [#17](https://github.com/sudomarc/classsignal/pull/17), [#24](https://github.com/sudomarc/classsignal/pull/24) à [#37](https://github.com/sudomarc/classsignal/pull/37).
- Issues : [#1](https://github.com/sudomarc/classsignal/issues/1) à [#23](https://github.com/sudomarc/classsignal/issues/23), [#38](https://github.com/sudomarc/classsignal/issues/38) à [#41](https://github.com/sudomarc/classsignal/issues/41).
