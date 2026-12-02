/*
 * Textes du personnage : conseils du jour, félicitations, avertissements.
 *
 * FICHIER FAIT POUR ÊTRE MODIFIÉ À LA MAIN. Une entrée = un texte.
 *  - texte  : ce que dit le personnage (tutoiement, phrases courtes).
 *  - moment : "conseil" (conseil du jour, page d'accueil),
 *             "felicite" (après une fiche enregistrée),
 *             "avertit" (quand quelque chose manque ou pose problème).
 *  - mode   : "plongee", "peche" ou "tous".
 *  - source : d'où vient l'information. Obligatoire.
 *             { titre, url } pour une source externe ;
 *             { titre, fichier } pour une règle de l'appli elle-même.
 *  - verifie : date à laquelle la source a été relue (AAAA-MM-JJ).
 *
 * Règles (demandées par Gabriel, 2026-12-02) :
 *  - Jamais de règle de pêche ni de taille minimale sans source officielle
 *    vérifiée. Aujourd'hui : AUCUNE. Ne pas en ajouter sans lien officiel.
 *  - Ne jamais pousser à capturer plus.
 *  - Ne jamais encourager à chercher une espèce protégée.
 *  - Une info non vérifiée n'est pas dite.
 *
 * Les définitions Darwin Core ont été relues le 2026-12-02 sur
 * https://dwc.tdwg.org/terms/ (le standard des colonnes de l'export CSV).
 */
const DWC = (term) => ({ titre: `Darwin Core, terme ${term}`, url: `https://dwc.tdwg.org/terms/#dwc:${term}` });
const REGLE = (titre, fichier) => ({ titre, fichier });

const CONSEILS = [
  // ---------- Conseils pratiques d'observation et de saisie ----------
  {
    id: "repere-taille",
    moment: "conseil",
    mode: "peche",
    texte: "Pose une règle ou ta main à côté du poisson avant la photo. Comme ça, on peut estimer sa taille.",
    source: REGLE("Colonne repere_taille_sur_photo de l'export, +1 point au carnet", "js/scoring.js"),
    verifie: "2026-12-02",
  },
  {
    id: "profondeur-avant-remonter",
    moment: "conseil",
    mode: "plongee",
    texte: "Note la profondeur avant de remonter, tant que ton ordinateur de plongée l'affiche.",
    source: DWC("minimumDepthInMeters"),
    verifie: "2026-12-02",
  },
  {
    id: "photo-de-cote",
    moment: "conseil",
    mode: "tous",
    texte: "Une photo de côté, l'animal en entier dans le cadre : c'est la forme du corps qui aide le plus à le reconnaître.",
    source: REGLE("Le questionnaire d'identification de l'appli commence par la forme du corps", "js/species.js"),
    verifie: "2026-12-02",
  },
  {
    id: "incertain-gratuit",
    moment: "conseil",
    mode: "tous",
    texte: "Pas sûr de l'espèce ? Choisis « Incertain ». Ça ne te coûte aucun point.",
    source: REGLE("Règle 4 du carnet : la certitude ne change pas les points", "js/scoring.js"),
    verifie: "2026-12-02",
  },
  {
    id: "je-ne-sais-pas",
    moment: "conseil",
    mode: "tous",
    texte: "« Je ne sais pas » vaut autant qu'une espèce devinée. Ajoute une photo, elle permettra de vérifier plus tard.",
    source: REGLE("Règle 7 du carnet : une fiche sans espèce compte comme une espèce à identifier", "js/scoring.js"),
    verifie: "2026-12-02",
  },
  {
    id: "une-fiche-par-espece",
    moment: "conseil",
    mode: "tous",
    texte: "Un banc de dix saupes ? Une seule fiche, avec le nombre d'individus.",
    source: DWC("individualCount"),
    verifie: "2026-12-02",
  },
  {
    id: "sortie-vide",
    moment: "conseil",
    mode: "tous",
    texte: "Rien vu aujourd'hui ? Termine quand même ta sortie. « Rien vu à cet endroit » est aussi une donnée.",
    source: DWC("occurrenceStatus"),
    verifie: "2026-12-02",
  },
  {
    id: "relache-pareil",
    moment: "conseil",
    mode: "peche",
    texte: "Relâché ou gardé, ta fiche compte pareil dans le carnet.",
    source: REGLE("Règle 1 du carnet : le devenir de l'animal ne change pas les points", "js/scoring.js"),
    verifie: "2026-12-02",
  },
  {
    id: "corriger-heure",
    moment: "conseil",
    mode: "tous",
    texte: "Tu remplis tes fiches le soir ? Touche « Corriger » pour remettre l'heure de l'observation.",
    source: DWC("eventDate"),
    verifie: "2026-12-02",
  },

  // ---------- À quoi sert une donnée ----------
  {
    id: "utilite-effort",
    moment: "conseil",
    mode: "peche",
    texte: "Le nombre de lignes ou de casiers, c'est ce que les chercheurs appellent l'effort de pêche.",
    source: DWC("samplingEffort"),
    verifie: "2026-12-02",
  },
  {
    id: "utilite-position",
    moment: "conseil",
    mode: "tous",
    texte: "Ta position exacte reste sur ton téléphone. Les chercheurs reçoivent une zone, avec sa taille.",
    source: DWC("coordinateUncertaintyInMeters"),
    verifie: "2026-12-02",
  },
  {
    id: "utilite-certitude",
    moment: "conseil",
    mode: "tous",
    texte: "Dire « probable » ou « incertain », c'est utile : les chercheurs savent quelle confiance accorder à ta fiche.",
    source: DWC("identificationQualifier"),
    verifie: "2026-12-02",
  },
  {
    id: "utilite-methode",
    moment: "conseil",
    mode: "peche",
    texte: "Ligne, filet ou casier : la méthode est notée avec ta fiche, les chercheurs savent comment l'animal a été trouvé.",
    source: DWC("samplingProtocol"),
    verifie: "2026-12-02",
  },

  // ---------- Félicitations (après une fiche) ----------
  {
    id: "bravo-fiche-complete",
    moment: "felicite",
    mode: "tous",
    texte: "Fiche complète : photo, taille, profondeur. Du travail de pro.",
    source: REGLE("Médaille « fiche complète » du carnet", "js/scoring.js"),
    verifie: "2026-12-02",
  },
  {
    id: "bravo-nouvelle-espece",
    moment: "felicite",
    mode: "tous",
    texte: "Nouvelle espèce dans ton carnet !",
    source: REGLE("Carnet d'espèces", "js/scoring.js"),
    verifie: "2026-12-02",
  },
  {
    id: "merci-protegee",
    moment: "felicite",
    mode: "tous",
    texte: "Espèce protégée notée. Pas de points, mais ta fiche part quand même aux chercheurs. Merci.",
    source: REGLE("Règle 2 du carnet : une espèce protégée ne rapporte jamais de points", "js/scoring.js"),
    verifie: "2026-12-02",
  },

  // ---------- Avertissements ----------
  {
    id: "photo-trop-ancienne",
    moment: "avertit",
    mode: "tous",
    texte: "Ta photo date de plus de 24 h. La fiche est gardée, mais l'espèce reste « à confirmer ».",
    source: REGLE("Règle 5 du carnet : photo prise sur place", "js/scoring.js"),
    verifie: "2026-12-02",
  },
];
