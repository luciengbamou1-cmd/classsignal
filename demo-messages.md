# 10 annonces de classe fictives — Issue #7

Ce fichier propose dix annonces de classe **100 % fictives** pour enrichir les démos de ClassSignal. Elles complètent les six messages de `DEMO_MESSAGES` sans les remplacer.

## Règles

- Aucun nom réel, aucun groupe réel, aucun message copié depuis WhatsApp.
- Les personnes et les situations sont inventées. Toute ressemblance avec des personnes ou des établissements réels serait fortuite.
- Les dates sont relatives à un bloc de messages daté du **22 au 25 décembre 2026** ; les événements tombent en décembre 2026 et janvier 2027.
- Les résultats indiqués ci-dessous ont été vérifiés avec `extractEvents()` du commit `7468822`, le 22 décembre 2026.
- Les avertissements « Date passée » dépendent de la date du jour ; les autres valeurs sont fixes.
- Ce fichier est un vivier : relire chaque annonce avant de choisir celles qui entrent dans la démo.

## Synthèse

| # | Type | Date | Heure | Intérêt pour la démo |
|---|---|---|---|---|
| 1 | Évaluation déplacée | mardi 12 janvier 2027 | 10h00 | Montre une date corrigée par une nouvelle annonce |
| 2 | Salle changée | lundi 4 janvier 2027 | 08h00 | Montre un lieu corrigé |
| 3 | Cours annulé | mercredi 23 décembre 2026 | — | Badge « Annulation » |
| 4 | Échéance de TP | vendredi 8 janvier 2027 | 23h59 | Heure limite tardive |
| 5 | Réunion | samedi 9 janvier 2027 | 14h00 | Lieu et heure |
| 6 | Correction | mardi 5 janvier 2027 | 10h00 | Ancienne et nouvelle date conservées |
| 7 | Conflit de créneau | mardi 12 janvier 2027 | 10h00 | Conflit avec l'annonce 1 |
| 8 | Date relative ambiguë | lundi 4 janvier 2027 | 08h00 | « lundi prochain » signalé |
| 9 | Évaluation | lundi 18 janvier 2027 | 09h00 | Cas simple et complet |
| 10 | Remise de dossier | vendredi 22 janvier 2027 | 17h00 | Titre de secours à relire |

---

## Annonce 1 — Évaluation déplacée

**Contexte** : l'évaluation d'anglais change de date ; la nouvelle date est annoncée en premier.

```text
[12/22, 08:05] Délégué: L'évaluation d'anglais est déplacée au mardi 12 janvier à 10h, salle C21 (au lieu du jeudi 7 janvier).
```

**Lecture attendue**

- Titre : `Évaluation d'anglais`
- Date : mardi 12 janvier 2027
- Heure : 10h00
- Lieu : Salle C21
- Résolution : `mardi 12 janvier → mardi 12 janvier 2027`
- Particularité : aucun avertissement.

## Annonce 2 — Salle changée

**Contexte** : le cours de physique change de salle.

```text
[12/22, 08:20] Fatou: Le cours de physique de lundi 4 janvier à 8h se fera en salle B14, pas en salle A12.
```

**Lecture attendue**

- Titre : `Cours de physique`
- Date : lundi 4 janvier 2027
- Heure : 08h00
- Lieu : Salle B14
- Résolution : `lundi 4 janvier → lundi 4 janvier 2027`
- Particularité : la première salle citée est retenue ; la salle A12 n'apparaît pas.

## Annonce 3 — Cours annulé

**Contexte** : annulation d'un cours le lendemain du message.

```text
[12/22, 12:10] Moussa: Le cours de maths de demain est annulé, la prof est malade.
```

**Lecture attendue**

- Titre : `Cours de maths`
- Date : mercredi 23 décembre 2026
- Heure : aucune → `journée entière`
- Badge : `Annulation`
- Résolution : `demain → mercredi 23 décembre 2026`
- Particularité : aucun avertissement le 22 décembre 2026 ; « Date passée » apparaît si l'annonce est analysée après le 23 décembre.

## Annonce 4 — Échéance de TP

**Contexte** : rendu de TP avec une heure limite.

```text
[12/23, 09:00] Awa: Le TP d'algorithmique est à rendre vendredi 8 janvier avant 23h59 sur la plateforme.
```

**Lecture attendue**

- Titre : `Rendre le TP d'algorithmique`
- Date : vendredi 8 janvier 2027
- Heure : 23h59
- Résolution : `vendredi 8 janvier → vendredi 8 janvier 2027`
- Particularité : aucun avertissement.

## Annonce 5 — Réunion

**Contexte** : réunion d'un club avec heure et lieu.

```text
[12/23, 18:30] Ibrahima: Réunion du club robotique samedi 9 janvier à 14h dans la salle B12, apportez vos cartes.
```

**Lecture attendue**

- Titre : `Réunion du club robotique`
- Date : samedi 9 janvier 2027
- Heure : 14h00
- Lieu : Salle B12
- Résolution : `samedi 9 janvier → samedi 9 janvier 2027`
- Particularité : aucun avertissement.

## Annonce 6 — Correction d'une annonce

**Contexte** : la date du contrôle d'histoire est d'abord annoncée au 12 janvier, puis corrigée au 5 janvier. **Analyser les deux messages ensemble** pour que la correction s'applique.

```text
[12/24, 10:00] Délégué: Contrôle d'histoire mardi 12 janvier à 10h, chapitres 4 et 5.
[12/24, 18:15] Délégué: Correction : le contrôle d'histoire c'est mardi 5 janvier, pas mardi 12 janvier.
```

**Lecture attendue**

- Titre : `Contrôle d'histoire`
- Date finale : mardi 5 janvier 2027
- Ancienne date : mardi 12 janvier 2027
- Heure : 10h00
- Badge : `Correction détectée`
- Résolution : `correction : mardi 12 → mardi 5 (mardi 5 janvier 2027)`
- Particularité : les deux phrases source sont conservées.

## Annonce 7 — Conflit de créneau

**Contexte** : un contrôle de chimie est prévu au même créneau que l'évaluation d'anglais de l'annonce 1.

```text
[12/24, 19:00] Fatou: Le contrôle de chimie aura lieu mardi 12 janvier à 10h en salle C21.
```

**Lecture attendue**

- Titre : `Contrôle de chimie`
- Date : mardi 12 janvier 2027
- Heure : 10h00
- Lieu : Salle C21
- Résolution : `mardi 12 janvier → mardi 12 janvier 2027`
- Particularité : si les annonces 1 et 7 sont analysées ensemble, chacune reçoit l'avertissement `Conflit — même créneau qu'un autre événement`.

## Annonce 8 — Date relative ambiguë

**Contexte** : une réunion de préparation est annoncée « lundi prochain », une formulation que ClassSignal signale comme ambiguë.

```text
[12/25, 08:00] Moussa: Réunion de préparation de la sortie lundi prochain à 8h devant l'entrée principale.
```

**Lecture attendue**

- Titre : `Réunion de préparation de la sortie`
- Date : lundi 4 janvier 2027
- Heure : 08h00
- Résolution : `lundi prochain → lundi 4 janvier 2027 (à confirmer)`
- Avertissement : `Date relative ambiguë — vérifie le calcul`
- Particularité : aucune salle n'est indiquée ; le lieu reste vide.

## Annonce 9 — Évaluation

**Contexte** : évaluation simple, avec heure, salle et durée.

```text
[12/25, 09:30] Awa: Évaluation d'espagnol lundi 18 janvier à 9h, salle D05, 2 heures.
```

**Lecture attendue**

- Titre : `Évaluation d'espagnol`
- Date : lundi 18 janvier 2027
- Heure : 09h00
- Lieu : Salle D05
- Résolution : `lundi 18 janvier → lundi 18 janvier 2027`
- Particularité : la durée « 2 heures » n'est pas reprise dans le titre.

## Annonce 10 — Remise de dossier

**Contexte** : rappel d'une remise de dossier avec une date et une heure limites.

```text
[12/25, 17:00] Ibrahima: Rappel : la remise du dossier de stage est fixée au vendredi 22 janvier à 17h au secrétariat, salle E01.
```

**Lecture attendue**

- Titre : `Rappel : la remise du dossier de stage est fixée au vendredi` (titre de secours limité à 60 caractères)
- Date : vendredi 22 janvier 2027
- Heure : 17h00
- Lieu : Salle E01
- Résolution : `vendredi 22 janvier → vendredi 22 janvier 2027`
- Particularité : le titre de secours est coupé au milieu de la phrase. Cette annonce est utile pour repérer les cas où aucune règle de titre ne s'applique ; elle n'est pas recommandée telle quelle pour une démo publique.

---

## Sélection proposée pour une démo

Pour une démo courte, garder :

1. **Annonce 3** — annulation, pour le badge.
2. **Annonce 6** — correction, pour les deux dates et les deux sources.
3. **Annonce 1 + 7** — conflit de créneau.
4. **Annonce 4** — échéance de TP avec heure limite.
5. **Annonce 8** — date relative ambiguë.

Les annonces 2, 5 et 9 complètent la variété (salle, réunion, évaluation). L'annonce 10 sert de cas limite pour la relecture des titres.

## Vérification

- Les dix blocs ont été passés dans `extractEvents()` le 22 décembre 2026.
- Aucun message ne contient de donnée réelle.
- Aucun fichier `app.js`, `index.html` ou `styles.css` n'est modifié par cette proposition.
