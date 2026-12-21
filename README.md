# ClassSignal

Les annonces WhatsApp de la classe, transformées en calendrier fiable.
**L'IA propose, le code vérifie, l'étudiant confirme.** Aucun événement
n'existe sans sa phrase source.

Projet ForgeHacks (track Éducation), 20–27 décembre 2026.

## Lancer

Aucun build. Ouvrir `index.html` dans un navigateur, ou servir le dossier :

```bash
python3 -m http.server 8765
# http://localhost:8765/index.html?demo=1
```

Déployable tel quel sur GitHub Pages / Cloudflare Pages (fichiers statiques).

## Comment ça marche

1. Coller un bloc de messages WhatsApp (ou « Charger la démo » : 6 messages fictifs).
2. `extractEvents()` dans `app.js` rend des candidats au schéma
   `{title, date, time, place, subject, source_sentence, confidence}`.
   Ce soir : parseur local déterministe (dates relatives « lundi prochain »,
   « demain », dates explicites « jeudi 7 janvier », échéances « vendredi 23h59 »,
   annulations, et **corrections d'annonces précédentes** : « lundi 21, pas
   lundi 28 » remplace la date du contrôle déjà détecté).
   La fonction est isolée pour brancher ensuite une vraie extraction IA
   rendant le même schéma — aucune clé API dans ce MVP.
3. `verifyEvent()` vérifie par le code : date passée, doublon probable,
   conflit de créneau, heure manquante (journée entière signalée),
   date relative ambiguë.
4. Cartes de confirmation : phrase source mot pour mot, Confirmer /
   Corriger (titre, date, heure) / Rejeter.
5. Calendrier confirmé par jour + export `.ics` téléchargeable
   (la phrase source part dans la description de l'événement).

## Hors périmètre

Pas de connexion WhatsApp automatique, pas de comptes, pas de notifications
push, pas d'app native. Web responsive uniquement. Données de démo 100 %
fictives.
