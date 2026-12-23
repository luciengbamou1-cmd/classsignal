# ClassSignal — brouillon de soumission Devpost

> Brouillon à relire et à adapter avant soumission. Les crochets [ ] = à compléter par l'équipe.
> Deadline : dimanche 27 décembre 2026, 17h00 (heure de Conakry). Soumettre le samedi 26 au soir.

## Titre
ClassSignal

## Track
Éducation

## Phrase d'accroche
Colle les annonces WhatsApp de ta classe : ClassSignal en sort un calendrier fiable, où chaque événement garde sa phrase source.

## Le problème
Dans une classe, les dates importantes (contrôles, TP à rendre, cours annulés, réunions) sont annoncées dans un groupe WhatsApp, noyées entre les messages. Elles se corrigent, se contredisent, et les étudiants les ratent. Un outil qui « devine » les dates risque de créer de faux événements dans le calendrier d'un étudiant.

## Notre approche
**L'IA propose, le code vérifie, l'étudiant confirme.**

1. **Extraction** : l'étudiant colle un bloc de messages. `extractEvents()` produit des candidats au schéma `{title, date, time, place, subject, source_sentence, confidence}`. Un chemin d'extraction IA est branché sur le même schéma : il est utilisé si un endpoint est configuré, et l'app repasse sur le parseur local en cas d'erreur, de délai ou de réponse invalide. [À confirmer : endpoint IA réellement déployé pour la démo, ou démo en parseur local seul.]
2. **Vérification par le code** (pas par l'IA) : date passée, doublon probable, conflit de créneau, heure manquante, date relative ambiguë (« lundi prochain »).
3. **Corrections** : « lundi 21, pas lundi 28 » remplace la date de l'événement déjà détecté, et les deux phrases sources sont conservées.
4. **Confirmation** : chaque carte montre la phrase source mot pour mot. Rien n'est créé en silence.
5. **Export** : fichier `.ics` au fuseau Africa/Conakry, rappel à 06h pour les événements du matin, phrase source dans la description de l'événement.

## Impact
- Aucun événement n'existe sans sa phrase source : l'étudiant peut toujours vérifier d'où vient une date.
- Les erreurs de date relative sont signalées avant d'entrer dans le calendrier.
- Pas de compte, pas de connexion WhatsApp, pas de clé API dans le client : le prototype fonctionne en navigateur.

## Usage de l'IA
L'extraction peut être faite par un modèle, mais chaque sortie est validée : schéma, date réelle, heure valide, et phrase source présente mot pour mot dans le texte collé. Une paraphrase est rejetée. La vérification de conflit et de date passée reste du code déterministe.

## Données
Données de démo 100 % fictives (6 messages). Aucune donnée réelle d'étudiant dans le repo ni dans les prompts.

## Technologie
- HTML, CSS et JavaScript sans build ni dépendance, pour une démo ouvrable dans un navigateur.
- Tests avec `node:test` (49 tests), lancés par `npm test`.
- Export `.ics` conforme RFC 5545 (VTIMEZONE, lignes pliées à 75 octets).

## Limites connues
- Le fuseau est fixé à Africa/Conakry (pas de choix utilisateur).
- L'import réel dans Google Calendar n'a pas été vérifié de bout en bout. [À compléter après test.]
- Le chemin IA n'est pas actif sans endpoint configuré.
- Les corrections ne passent que par le parseur local.

## Liens
- Démo : [URL publique, issue #5]
- Dépôt : https://github.com/sudomarc/classsignal
- Vidéo (≤ 3 min, viser ~60 s) : [URL publique de la vidéo]

## Équipe
- [Nom du responsable] — [rôle]
- [Coéquipier, s'il participe officiellement à Devpost]
