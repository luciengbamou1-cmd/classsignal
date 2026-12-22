# Déploiement public — Issue #5

## Décision proposée

**Hébergement** : GitHub Pages, sur le dépôt public `sudomarc/classsignal`.

**Mode** : déploiement **manuel** déclenché par un responsable, via GitHub Actions. Aucun déploiement automatique n'est déclenché par un push.

**URL cible** : https://sudomarc.github.io/classsignal/

**URL avec chargement automatique de la démo** : https://sudomarc.github.io/classsignal/index.html?demo=1

> Le site n'est pas encore en ligne : l'activation de GitHub Pages demande les droits d'administration du dépôt. Les étapes ci-dessous sont à faire par le responsable.

## Prérequis

- Être administrateur du dépôt `sudomarc/classsignal`.
- Le dépôt est public (c'est le cas).

## Activation (une seule fois)

1. Ouvrir **Settings → Pages** du dépôt.
2. Dans **Build and deployment**, choisir **Source : GitHub Actions**.
3. Enregistrer si un bouton est proposé.

## Déploiement manuel

1. Ouvrir l'onglet **Actions** du dépôt.
2. Sélectionner le workflow **« Déploiement manuel — GitHub Pages »**.
3. Cliquer sur **Run workflow**, choisir la branche `main`, puis **Run workflow**.
4. Attendre que le job `deploy` soit vert.
5. Ouvrir https://sudomarc.github.io/classsignal/ dans une navigation privée.

Le workflow ne déploie que les fichiers utiles au site :

- `index.html`
- `styles.css`
- `app.js`
- `assets/` (logo et captures)

Les tests, la documentation, les captures mobiles et les fichiers de travail ne sont pas publiés.

## Vérification après déploiement

- [ ] La page d'accueil se charge sans erreur dans une navigation privée.
- [ ] Le logo et la mise en page sont visibles.
- [ ] « Charger la démo » affiche les cartes et les phrases source.
- [ ] `?demo=1` lance l'analyse automatiquement.
- [ ] Le rendu est correct à 390 px de large (mobile).
- [ ] Le mode sombre du navigateur reste lisible.
- [ ] Le bouton d'export `.ics` fonctionne.
- [ ] Une capture mobile est ajoutée à la preuve de fin.

## Après vérification

- [ ] Ajouter le lien de démo dans `README.md`.
- [ ] Ajouter le lien de démo et la vidéo dans la page Devpost (issue #6).
- [ ] Coller l'URL et la capture mobile dans l'issue #5, puis la fermer.

## Alternative — Cloudflare Pages

Si GitHub Pages n'est pas retenu :

1. Créer un projet Cloudflare Pages connecté au dépôt `sudomarc/classsignal`.
2. Branche de production : `main`.
3. Commande de build : aucune.
4. Répertoire de sortie : `/`.
5. Désactiver les déploiements automatiques si un déploiement manuel est souhaité.

Cloudflare Pages déploie par défaut à chaque push : vérifier ce réglage avant de l'activer.

## Retour arrière

- Relancer le workflow sur le commit précédent, ou désactiver GitHub Pages dans **Settings → Pages**.
- Aucun secret ni service externe n'est nécessaire pour le site : le retour arrière ne touche que la publication statique.

## Pourquoi pas de déploiement automatique

Le projet est un MVP de hackathon : une version non vérifiée ne doit pas partir en ligne sur un simple push. Le déclenchement manuel permet de vérifier les tests et la démo avant publication.
