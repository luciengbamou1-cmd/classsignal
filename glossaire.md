# Glossaire de ClassSignal

Définitions des termes utilisés dans le README et dans l'interface, une phrase par terme.

| Terme | Définition |
|---|---|
| Annonce | Message d'un groupe de classe qui contient une information datée (contrôle, TP, réunion, annulation ou correction). |
| Annulation | Annonce indiquant qu'un événement prévu n'aura pas lieu, signalée par le badge « Annulation » et la mention « Annulé : » dans le calendrier. |
| App native | Application mobile installée sur un téléphone, hors du périmètre de ClassSignal qui reste une application web. |
| Auteur | Nom du membre du groupe affiché sous la phrase source pour indiquer qui a écrit le message. |
| Avertissement | Message jaune affiché sur une carte pour signaler un point à vérifier avant de confirmer (date passée, doublon, conflit, heure manquante ou date ambiguë). |
| Badge | Étiquette courte affichée sur une carte pour signaler un type d'annonce, par exemple « Annulation » ou « Correction détectée ». |
| Calendrier confirmé | Liste des événements explicitement confirmés par l'étudiant, regroupés par jour dans la section « 3. Ton calendrier confirmé ». |
| Calendrier fiable | Calendrier dont chaque événement peut être rattaché à sa phrase source et vérifié avant d'y entrer. |
| Candidat | Événement extrait d'une annonce mais pas encore confirmé, affiché dans la section « 2. À confirmer ». |
| Carte | Élément de l'interface qui présente un candidat avec son titre, sa date, sa phrase source, ses avertissements et ses actions. |
| ClassSignal | Application qui transforme les annonces WhatsApp d'une classe en calendrier vérifiable. |
| Clé API | Secret permettant d'appeler un service d'IA externe, que ClassSignal ne stocke pas dans le navigateur. |
| Cloudflare Pages | Service d'hébergement statique alternatif cité dans le README pour publier les fichiers du site sans build. |
| Code | Ensemble des fonctions déterministes de `app.js` qui vérifient dates, conflits, doublons et export, par opposition à l'IA. |
| Compte | Espace utilisateur protégé par des identifiants, hors du périmètre de ClassSignal. |
| Confirmation | Action de l'étudiant qui valide un candidat et le fait passer dans le calendrier confirmé. |
| Conflit de créneau | Avertissement signalant qu'un événement partage la même date et la même heure qu'un autre événement de titre différent. |
| Connexion WhatsApp automatique | Import direct des messages depuis WhatsApp, hors du périmètre : l'utilisateur colle lui-même le texte dans ClassSignal. |
| Correction | Annonce qui remplace la date d'un événement déjà détecté, par exemple « lundi 28, pas lundi 4 ». |
| Corriger | Action de la carte destinée à ouvrir le formulaire de modification manuelle du titre, de la date et de l'heure d'un candidat. |
| Date passée | Avertissement signalant que la date de l'événement est antérieure à la date du jour. |
| Date relative | Date exprimée par rapport au message (« demain », « lundi prochain », « vendredi ») et convertie en date absolue par le parseur. |
| Date relative ambiguë | Avertissement signalant qu'une date relative comme « lundi prochain » a été résolue par convention et doit être vérifiée. |
| Démo | Jeu de six messages fictifs chargé par le bouton « Charger la démo » ou par l'URL `?demo=1`. |
| Déploiement | Mise en ligne des fichiers statiques du site sur un hébergement comme GitHub Pages. |
| Description de l'événement | Champ `DESCRIPTION` du fichier `.ics` qui contient la phrase source et l'auteur du message. |
| Déterministe | Se dit d'un calcul qui donne toujours le même résultat pour la même entrée, comme le parseur local. |
| Données fictives | Noms, messages et situations inventés pour la démo, sans aucune donnée personnelle réelle. |
| Doublon probable | Avertissement signalant qu'un événement a le même titre et la même date qu'un événement déjà confirmé. |
| Étudiant | Utilisateur qui colle les annonces, vérifie les candidats et confirme, corrige ou rejette les événements. |
| Événement | Information datée extraite d'une annonce, avec titre, date, heure et lieu éventuels, matière éventuelle et phrase source. |
| Export `.ics` | Téléchargement d'un fichier `classsignal.ics` contenant les événements confirmés et leur phrase source. |
| Extraction | Étape qui transforme un bloc de messages en événements candidats, assurée par `extractEvents()`. |
| `extractEvents()` | Fonction de `app.js` qui analyse le texte collé et retourne les événements candidats. |
| ForgeHacks | Hackathon pour lequel ClassSignal a été construit, sur le track Éducation. |
| GitHub Pages | Service d'hébergement statique de GitHub utilisé pour la démo publique `https://sudomarc.github.io/classsignal/`. |
| Hackathon | Compétition limitée dans le temps où le projet est développé, ici ForgeHacks. |
| Heure manquante | Avertissement signalant qu'aucune heure n'a été trouvée dans l'annonce et que l'événement est traité en journée entière. |
| IA | Composant optionnel qui peut proposer des événements, toujours vérifiés par le code puis par l'étudiant. |
| Journée entière | Mode d'affichage d'un événement sans heure, dont la date est conservée sans créneau horaire. |
| MVP | Première version minimale mais utilisable du produit, ici l'application ClassSignal. |
| Notification push | Alerte envoyée par un service externe vers le navigateur ou le téléphone, hors du périmètre de ClassSignal. |
| Parseur local | Analyse déterministe des messages exécutée dans le navigateur, utilisée seule ou comme repli de l'IA. |
| Phrase source | Extrait mot pour mot du message WhatsApp d'origine, affiché sur chaque carte et conservé dans l'export. |
| Rejeter | Action qui retire un candidat de la section « À confirmer » sans l'ajouter au calendrier. |
| Résolution | Ligne indiquant comment une date relative a été convertie en date absolue, par exemple « demain → mercredi 23 décembre 2026 ». |
| Responsive | Mise en page qui s'adapte à la largeur de l'écran, notamment sur téléphone. |
| Sans build | Fonctionnement sans étape de compilation : les fichiers `index.html`, `styles.css` et `app.js` s'ouvrent directement dans un navigateur. |
| Schéma | Structure commune des événements extraits (`title`, `date`, `time`, `place`, `subject`, `source_sentence`, `confidence`). |
| Track Éducation | Catégorie du hackathon ForgeHacks dans laquelle ClassSignal est présenté. |
| Vérification | Étape déterministe qui signale date passée, doublon, conflit, heure manquante et date ambiguë avant toute confirmation. |
| `verifyEvent()` | Fonction de `app.js` qui calcule les avertissements d'un événement candidat. |
| WhatsApp | Application de messagerie dont le format des messages est utilisé comme entrée, sans connexion automatique. |
