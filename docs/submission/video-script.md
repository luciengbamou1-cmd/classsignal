# Script vidéo — ClassSignal (≈ 60 s, 3 min max)

Objectif : montrer le flux complet, annonce collée → extraction avec source → vérification → confirmation → export.
Tourner sur la démo publique en navigation privée, en 1280×720 (et un plan rapide en mobile).

| Temps | Plan à l'écran | Voix off (à dire) |
|---|---|---|
| 0–8 s | Titre ClassSignal, slogan | « Les dates de classe sont annoncées dans un groupe WhatsApp, et on les rate. » |
| 8–18 s | Coller un bloc de messages (ou « Charger la démo ») → « Analyser » | « On colle les messages. ClassSignal en sort des événements candidats. » |
| 18–30 s | Zoom sur une carte : date résolue, phrase source mot pour mot | « Chaque événement garde sa phrase source. L'IA propose, le code vérifie. » |
| 30–40 s | Carte « Contrôle d'algèbre » : correction « lundi 21, pas lundi 28 » | « Une correction dans le groupe remplace la date, les deux sources restent visibles. » |
| 40–48 s | Carte « Cours de maths » : flag « Conflit — même créneau » (lundi 28, 10h, comme le contrôle d'algèbre) | « Deux événements au même créneau : le code le signale avant de confirmer. » |
| 48–54 s | Clic « Confirmer » → calendrier par jour | « Rien n'est créé sans confirmation. » |
| 54–60 s | « Télécharger l'export .ics » → fichier ouvert dans l'agenda | « Fuseau Conakry, rappel à 6h pour les cours du matin. Un calendrier fiable. » |

## À régler avant tournage
- **Conflit détecté** : réglé. La démo contient maintenant un message `cours de maths lundi 28 à 10h` qui crée un conflit avec le contrôle d'algèbre (même créneau). Vérifié par `test/demo.test.js`.
- **« Date passée »** : réglé. Les messages de démo sont datés du 22 au 24 décembre 2026, et aucun événement de la démo n'est signalé comme passé (vérifié par `test/demo.test.js`). Ce test vérifie la date de référence du 22 décembre 2026 ; si la vidéo est tournée un autre jour, relancer la démo et revérifier.
- **IA** : si aucun endpoint IA n'est déployé, dire « analyse locale » à l'écran, ne pas prétendre qu'une IA tourne.
- **Import Google Calendar** : si le plan agenda est filmé, le faire sur un vrai import.

## Publication
- Hébergement de la vidéo : [YouTube non répertorié, ou public] — à décider.
- Vérifier le lien en navigation privée avant de le mettre dans Devpost.
