# Observations marines (Méditerranée) — v1

Appli web installable (PWA) pour que plongeurs et pêcheurs notent en ~30 secondes
ce qu'ils ont vu ou capturé, dans un format propre pour les chercheurs.
C'est un **outil de collecte**, pas d'analyse.

## Ce que fait la v1

- **Fiche d'observation** : groupe, espèce, certitude, nombre, photo (avec repère
  de taille), date, position GPS, profondeur.
  - Plongée : température de l'eau, type de fond, comportement.
  - Pêche : longueur, poids (facultatif), méthode, relâché/gardé, effort de pêche
    (durée, nombre d'engins).
- **Identification guidée sans IA** : groupe → forme (poissons) → fiches
  d'espèces avec indices. Bouton « Je ne sais pas » pour garder seulement le
  groupe. La méthode d'identification est enregistrée.
  Recherche visible dès l'ouverture, sur toutes les espèces, tolérante aux
  fautes de frappe ; espèces récentes proposées avant le choix du groupe ;
  « même espèce que la fiche précédente » pendant une sortie.
- **Carnet d'espèces** à compléter, avec des règles pensées pour rester
  scientifique : relâché = gardé = observé ; espèce protégée = 0 point ;
  la certitude ne change pas les points ; on récompense les fiches complètes.
  Contre la triche : points seulement avec une photo prise sur place (date de
  prise de vue lue dans la photo, à moins de 24 h de la fiche). C'est un frein,
  pas une preuve : une date peut être modifiée.
  Ni la quantité ni la nouveauté : chaque espèce rapporte les points de sa
  meilleure fiche, une seule fois (10 poissons en 10 fiches = pas plus qu'en
  une). « Je ne sais pas » compte comme une espèce à identifier, une fois par
  sortie et par groupe, pour ne pas pousser à deviner.
- **Confidentialité** : tout reste sur le téléphone. Position exacte gardée
  localement ; à l'export, zone approximative (1, 5 ou 10 km, 5 km par défaut).
- **Export** CSV (colonnes Darwin Core, le standard de la biodiversité) ou
  CSV + photos en .zip.
  L'appli compte les fiches pas encore exportées (ou modifiées depuis le
  dernier export) et l'affiche sur la liste des fiches et dans les Réglages.
- **Hors ligne** : marche sans réseau une fois ouverte une première fois.

Hors v1 : comptes, carte, classement, partage social, IA.

## Sorties

Les fiches d'une même plongée ou partie de pêche sont regroupées dans une
« sortie » (colonne `eventID`), créée toute seule à la première fiche. En fin
de sortie, on note une seule fois l'heure de début et de fin et le nombre
d'engins (pêche) ou la profondeur maximale (plongée). Une sortie sans rien vu
ni pris peut être notée : elle sort dans l'export avec
`sortie_sans_observation = oui`. Une sortie se ferme seule 6 h après la
dernière fiche, ou si l'on passe de la pêche à la plongée.

## Liste d'espèces

150 espèces (99 poissons, 43 crustacés, 8 céphalopodes), noms vérifiés dans
WoRMS, chacune avec une photo de référence (téléchargée automatiquement à la
première ouverture pour marcher hors réseau). **À valider par un spécialiste.**
Si l'espèce n'est pas dans la liste, l'utilisateur peut écrire son nom : il est
exporté dans la colonne `autre_espece_a_verifier`. La colonne
`photo_jointe` dit si la fiche a une photo prise par l'utilisateur (ce n'est pas
un jugement de qualité), `photo_date_prise_de_vue` et `photo_prise_sur_place`
(oui / non / inconnu) disent si cette photo date bien de la sortie, et `type_longueur` dit ce qui a été mesuré
(longueur totale, largeur de carapace, longueur du manteau…).
Détails et limites : [docs/SOURCES.md](docs/SOURCES.md).

## Mettre en ligne (GitHub Pages)

1. Sur GitHub : **Settings → Pages**.
2. Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
3. L'appli sera à l'adresse `https://<votre-compte>.github.io/appli-observation-marin/`.
4. Sur le téléphone : ouvrir l'adresse, puis « Ajouter à l'écran d'accueil ».

## Modifier l'appli

Pas d'outil à installer : ce sont de simples fichiers HTML, CSS et JavaScript.

| Fichier | Rôle |
| --- | --- |
| `index.html` | Les écrans |
| `css/style.css` | L'apparence |
| `js/species.js` | La liste d'espèces |
| `js/scoring.js` | Les règles du carnet (points, médailles) |
| `js/export.js` | Le format du fichier exporté |
| `js/app.js` | Le fonctionnement des écrans |
| `js/db.js` | L'enregistrement sur le téléphone |
| `sw.js` | Le mode hors ligne |

Après toute modification, augmentez `CACHE_VERSION` dans `sw.js`, sinon les
téléphones garderont l'ancienne version.

Pour tester sur ordinateur : `python3 -m http.server` dans ce dossier, puis
ouvrir http://localhost:8000.
