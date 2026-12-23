# FAQ de ClassSignal — Issue #20

Dix questions qu'un étudiant pourrait se poser sur ClassSignal, avec des réponses courtes et honnêtes. Les réponses décrivent la version actuelle de `main` (commit `ac273b9`) et signalent ce qui n'existe pas encore ou ce qui reste dans une PR non fusionnée.

## 1. Qu'est-ce que ClassSignal ?

ClassSignal est une application web qui transforme un bloc de messages WhatsApp d'une classe en calendrier vérifiable : chaque événement extrait garde sa phrase source et doit être confirmé par l'étudiant avant d'entrer dans le calendrier.

## 2. Faut-il installer une application ou créer un compte ?

Non : ClassSignal s'ouvre directement dans un navigateur, sans installation ni étape de compilation, et il n'y a ni inscription ni compte utilisateur.

## 3. ClassSignal se connecte-t-il tout seul à WhatsApp ?

Non : il faut copier un bloc de messages du groupe WhatsApp et le coller dans la zone de texte, ou cliquer sur « Charger la démo » ; aucune connexion automatique à WhatsApp n'est prévue.

## 4. Mes messages sont-ils envoyés à un service extérieur ?

Dans la version actuelle de `main`, non : l'analyse est faite localement dans le navigateur par le parseur de `app.js`, sans appel à un serveur par l'application. Une extraction assistée par IA optionnelle est proposée dans la PR #14 non fusionnée ; aucune clé API n'est stockée dans le navigateur et l'analyse locale reste le repli.

## 5. Comment un message devient-il un événement ?

Le parseur local `extractEvents()` repère les informations datées (contrôles, TP, réunions, annulations, corrections) et crée des candidats qui conservent la phrase source mot pour mot ; rien n'entre dans le calendrier sans une confirmation de l'étudiant.

## 6. Pourquoi ma carte affiche-t-elle un avertissement ?

Le code `verifyEvent()` signale une date passée, un doublon probable, un conflit de créneau, une heure manquante (événement en journée entière) ou une date relative ambiguë ; ces avertissements aident à vérifier la carte mais ne bloquent pas la confirmation.

## 7. Puis-je faire confiance aux dates calculées ?

Le code convertit les dates relatives (« demain », « vendredi 23h59 », « lundi prochain ») et affiche sa résolution pour que vous puissiez la contrôler ; les cas ambigus comme « lundi prochain » sont signalés, et une correction dans le groupe remplace la date de l'événement ciblé. Vérifiez toujours la phrase source avant de confirmer.

## 8. Le bouton « Corriger » fonctionne-t-il ?

Pas dans la version actuelle de `main` : le formulaire de modification reste masqué à cause de l'anomalie BUG-02 signalée dans le rapport mobile. Un correctif est proposé dans la PR #14 non fusionnée ; en attendant, on peut rejeter le candidat puis relancer l'analyse après avoir corrigé le texte collé.

## 9. Comment ajouter les événements à mon agenda ?

Après avoir confirmé au moins un événement, le bouton « Télécharger l'export .ics » génère un fichier `classsignal.ics` contenant les événements confirmés et leur phrase source dans la description, à importer dans une application d'agenda. Dans `main`, le fuseau horaire et les rappels ne sont pas encore finalisés : la PR #14 non fusionnée propose le fuseau `Africa/Conakry` et des rappels, et l'import dans un vrai compte Google Calendar n'a pas été vérifié.

## 10. Puis-je tester sans utiliser de vraies données ?

Oui : le bouton « Charger la démo » ou l'URL `?demo=1` charge six messages fictifs, sans aucune donnée personnelle réelle ; la démo publique est accessible sur https://sudomarc.github.io/classsignal/ (et avec `?demo=1`).

## Ce que ClassSignal ne fait pas à ce jour

- Pas de connexion automatique à WhatsApp.
- Pas de compte ni de connexion utilisateur.
- Pas de notifications push ni d'application native.
- Pas de suppression ni de modification d'un événement déjà confirmé.
- Pas d'import direct dans Google Calendar.
- Les données de démo fournies sont 100 % fictives et ne contiennent aucune donnée personnelle réelle.
