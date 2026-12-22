# Design — vérification fiable des annonces

## Intention
Ajouter une suite de tests automatisés sans dépendance pour verrouiller les règles qui rendent le calendrier fiable : résolution des dates, corrections, détection des alertes et conservation de la phrase source.

## Objectifs
- Tester une date passée, un doublon probable, un conflit de créneau et une heure manquante.
- Tester l’ambiguïté de « lundi prochain » et la résolution d’un vendredi annoncé vendredi soir.
- Tester la correction « lundi 21, pas lundi 28 ».
- Vérifier qu’un événement confirmé/exporté conserve sa phrase source.
- Fournir une commande locale simple et une sortie exploitable dans une PR.

## Hors périmètre
- Pas de framework de test externe.
- Pas de tests end-to-end navigateur dans cette issue.
- Pas de connexion WhatsApp ni de changement de format métier.

## Contraintes
Le projet est statique et ne possède actuellement pas de `package.json`. Les tests utiliseront `node:test` et `node:assert/strict`, disponibles dans Node.js moderne, et seront lancés par `npm test`.

## Approches considérées
1. **Tests Node.js natifs — retenue.** Aucun package à installer, rapide et adapté aux fonctions déterministes déjà exportées par `app.js`.
2. Jest/Vitest. Plus riche, mais ajoute des dépendances et une configuration inutiles pour ce MVP.
3. Tests navigateur. Couvre l’interface, mais est plus lourd et ne remplace pas les tests unitaires des règles de dates.

## Conception retenue
- Créer `test/app.test.js` avec des cas lisibles et des dates de référence fixes.
- Exporter `resolveDate` si nécessaire pour tester directement ses décisions calendaires.
- Ajouter un `package.json` minimal avec le script `npm test`.
- Tester `extractEvents`, `verifyEvent` et `buildICS` via l’API CommonJS existante.
- Garder les corrections minimales et ajouter des tests de régression avant toute modification comportementale.

## Décisions laissées au builder
Le builder choisira les détails d’assertion et la version minimale de Node compatible avec `node:test`. Toute divergence entre le comportement actuel et les règles de l’issue devra être signalée avant correction.
