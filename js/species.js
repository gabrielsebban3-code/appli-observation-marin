/*
 * Liste d'espèces de départ — À VALIDER PAR UN SPÉCIALISTE.
 *
 * - Les noms scientifiques et les identifiants AphiaID ont été vérifiés
 *   dans WoRMS (World Register of Marine Species, https://www.marinespecies.org)
 *   le 2026-12-01. Ce sont les noms « acceptés » par WoRMS à cette date.
 * - Les noms français et les indices d'identification (champ `hint`) sont
 *   des aides de terrain rédigées pour l'appli : ils doivent être relus par
 *   un biologiste avant diffusion publique.
 * - `alien: true` : espèce notée « Alien » (non indigène) en Méditerranée
 *   dans les distributions WoRMS (vérifié le 2026-12-01).
 * - `protected` : seulement les espèces dont le statut a été vérifié dans
 *   une source officielle (voir docs/SOURCES.md). Aucune règle de pêche
 *   détaillée n'est affichée dans l'appli.
 *
 * Pour ajouter une espèce : vérifier le nom sur WoRMS, copier l'AphiaID,
 * et ajouter une ligne ci-dessous. Voir docs/SOURCES.md.
 */

const GROUPS = [
  { id: "poisson", label: "Poisson", icon: "🐟" },
  { id: "crabe", label: "Crabe", icon: "🦀" },
  { id: "crevette", label: "Crevette", icon: "🦐" },
  { id: "langouste_homard", label: "Langouste / homard", icon: "🦞" },
  { id: "autre", label: "Autre", icon: "❔" },
];

// Formes de poissons utilisées par le questionnaire guidé.
const FISH_SHAPES = [
  { id: "serpent", label: "Allongé comme un serpent, sans nageoires séparées visibles" },
  { id: "pleine_eau", label: "Fuselé, nage en pleine eau (souvent en banc)" },
  { id: "ovale", label: "Ovale et aplati sur les côtés (forme de sar ou de daurade)" },
  { id: "fond", label: "Grosse tête, posé sur le fond ou près des roches" },
  { id: "labre", label: "Allongé et très coloré, nage près des roches" },
  { id: "autre", label: "Forme inhabituelle (tube, ballon…)" },
];

const MERU_SOURCE =
  "Moratoire sur la pêche des mérous en Méditerranée française (DIRM Méditerranée, note de présentation 2023, reconduction pour 10 ans).";
const CORB_SOURCE =
  "Moratoire sur la pêche du corb en Méditerranée française (communiqué de l'État, reconduction pour 10 ans).";

const SPECIES = [
  // ---------- Poissons ----------
  { sci: "Dicentrarchus labrax", aphia: 126975, fr: "Loup (bar)", group: "poisson", shape: "pleine_eau",
    hint: "Corps argenté et allongé, deux nageoires dorsales séparées, tache sombre sur l'opercule." },
  { sci: "Sparus aurata", aphia: 151523, fr: "Daurade royale", group: "poisson", shape: "ovale",
    hint: "Bande dorée entre les yeux, tache sombre en haut de l'opercule." },
  { sci: "Diplodus sargus", aphia: 127053, fr: "Sar commun", group: "poisson", shape: "ovale",
    hint: "Fines bandes verticales sombres, tache noire sur la base de la queue." },
  { sci: "Diplodus vulgaris", aphia: 127054, fr: "Sar à tête noire", group: "poisson", shape: "ovale",
    hint: "Deux larges bandes noires : une sur la nuque, une à la base de la queue." },
  { sci: "Diplodus puntazzo", aphia: 127052, fr: "Sar à museau pointu", group: "poisson", shape: "ovale",
    hint: "Museau nettement pointu, bandes verticales sombres." },
  { sci: "Oblada melanurus", aphia: 1577363, fr: "Oblade", group: "poisson", shape: "ovale",
    hint: "Tache noire bordée de blanc à la base de la queue, nage en pleine eau." },
  { sci: "Sarpa salpa", aphia: 127064, fr: "Saupe", group: "poisson", shape: "ovale",
    hint: "Lignes jaune doré le long du corps, souvent en bancs près des herbiers." },
  { sci: "Boops boops", aphia: 127047, fr: "Bogue", group: "poisson", shape: "pleine_eau",
    hint: "Gros œil, corps fuselé avec de fines lignes dorées." },
  { sci: "Pagellus erythrinus", aphia: 127060, fr: "Pageot commun", group: "poisson", shape: "ovale",
    hint: "Corps rosé à rougeâtre, profil de tête arrondi." },
  { sci: "Lithognathus mormyrus", aphia: 127055, fr: "Marbré", group: "poisson", shape: "ovale",
    hint: "Bandes verticales sombres fines et régulières, fonds sableux." },
  { sci: "Spondyliosoma cantharus", aphia: 127066, fr: "Griset (dorade grise)", group: "poisson", shape: "ovale",
    hint: "Gris argenté avec des lignes longitudinales, petite bouche." },
  { sci: "Dentex dentex", aphia: 273962, fr: "Denti", group: "poisson", shape: "ovale",
    hint: "Grand sparidé aux dents fortes, petites taches bleutées chez les jeunes." },
  { sci: "Mullus surmuletus", aphia: 126986, fr: "Rouget de roche", group: "poisson", shape: "fond",
    hint: "Deux barbillons sous le menton, fouille le sable." },
  { sci: "Serranus scriba", aphia: 127043, fr: "Serran écriture", group: "poisson", shape: "fond",
    hint: "Dessins en forme d'écriture sur la tête, tache bleue sur le ventre." },
  { sci: "Serranus cabrilla", aphia: 127041, fr: "Serran chèvre", group: "poisson", shape: "fond",
    hint: "Bandes verticales et lignes obliques sur la joue." },
  { sci: "Epinephelus marginatus", aphia: 127036, fr: "Mérou brun", group: "poisson", shape: "fond",
    hint: "Grand poisson brun marbré de taches claires, grosse tête.",
    protected: MERU_SOURCE },
  { sci: "Scorpaena porcus", aphia: 127247, fr: "Rascasse brune", group: "poisson", shape: "fond",
    hint: "Petite rascasse brune, lambeaux de peau au-dessus des yeux. Épines piquantes." },
  { sci: "Scorpaena scrofa", aphia: 127248, fr: "Chapon (rascasse rouge)", group: "poisson", shape: "fond",
    hint: "Grande rascasse rouge, nombreux lambeaux de peau sur le menton. Épines piquantes." },
  { sci: "Symphodus tinca", aphia: 273575, fr: "Crénilabre paon", group: "poisson", shape: "labre",
    hint: "Labre coloré au museau un peu pointu, motifs variables selon le sexe." },
  { sci: "Coris julis", aphia: 126963, fr: "Girelle", group: "poisson", shape: "labre",
    hint: "Petit poisson très allongé ; le mâle a une bande orange en zigzag." },
  { sci: "Thalassoma pavo", aphia: 126970, fr: "Girelle paon", group: "poisson", shape: "labre",
    hint: "Vert à turquoise avec des lignes bleues sur la tête." },
  { sci: "Chromis chromis", aphia: 127000, fr: "Castagnole", group: "poisson", shape: "ovale",
    hint: "Petit poisson brun foncé (bleu vif chez les jeunes), queue fourchue, en bancs." },
  { sci: "Sciaena umbra", aphia: 127010, fr: "Corb", group: "poisson", shape: "ovale",
    hint: "Brun bronze, bord des nageoires ventrales noir, se cache dans les failles.",
    protected: CORB_SOURCE },
  { sci: "Muraena helena", aphia: 126303, fr: "Murène", group: "poisson", shape: "serpent",
    hint: "Corps de serpent marbré de jaune, tête dans un trou." },
  { sci: "Conger conger", aphia: 126285, fr: "Congre", group: "poisson", shape: "serpent",
    hint: "Corps de serpent gris uniforme, nageoire dorsale bien visible." },
  { sci: "Seriola dumerili", aphia: 126816, fr: "Sériole", group: "poisson", shape: "pleine_eau",
    hint: "Grand poisson de pleine eau, bande sombre oblique à travers l'œil." },
  { sci: "Sarda sarda", aphia: 127021, fr: "Bonite à dos rayé", group: "poisson", shape: "pleine_eau",
    hint: "Thonidé aux lignes obliques sombres sur le dos." },
  { sci: "Scomber scombrus", aphia: 127023, fr: "Maquereau", group: "poisson", shape: "pleine_eau",
    hint: "Dos vert-bleu avec des zébrures sombres, ventre argenté." },
  { sci: "Trachurus trachurus", aphia: 126822, fr: "Chinchard", group: "poisson", shape: "pleine_eau",
    hint: "Rangée d'écailles dures le long de la ligne latérale." },
  { sci: "Mugil cephalus", aphia: 126983, fr: "Mulet cabot", group: "poisson", shape: "pleine_eau",
    hint: "Tête large et aplatie, lignes grises le long du corps." },
  { sci: "Labrus merula", aphia: 126967, fr: "Merle", group: "poisson", shape: "labre",
    hint: "Labre trapu bleu-noir à vert sombre." },
  { sci: "Trachinus draco", aphia: 127082, fr: "Grande vive", group: "poisson", shape: "fond",
    hint: "Enfouie dans le sable, yeux sur le dessus. Épines venimeuses : ne pas toucher." },
  { sci: "Sphyraena viridensis", aphia: 127069, fr: "Barracuda à bouche jaune", group: "poisson", shape: "pleine_eau",
    hint: "Corps très allongé, grande bouche, en bancs." },
  { sci: "Pterois miles", aphia: 218077, fr: "Rascasse volante (poisson-lion)", group: "poisson", shape: "fond",
    hint: "Rayures rouges et blanches, grandes nageoires en éventail. Épines venimeuses.",
    alien: true },
  { sci: "Siganus luridus", aphia: 127044, fr: "Sigan sombre (poisson-lapin)", group: "poisson", shape: "ovale",
    hint: "Ovale brun-vert, broute les algues. Épines venimeuses.",
    alien: true },
  { sci: "Lagocephalus sceleratus", aphia: 219954, fr: "Poisson-ballon à taches blanches", group: "poisson", shape: "autre",
    hint: "Dos gris semé de petites taches blanches, se gonfle. Réputé très toxique : ne pas consommer.",
    alien: true },
  { sci: "Fistularia commersonii", aphia: 217966, fr: "Poisson-flûte", group: "poisson", shape: "autre",
    hint: "Corps en tube très long et fin, long filament au bout de la queue.",
    alien: true },

  // ---------- Crabes ----------
  { sci: "Callinectes sapidus", aphia: 107379, fr: "Crabe bleu", group: "crabe",
    hint: "Pinces bleues (pointes rouges chez la femelle), longue épine de chaque côté de la carapace.",
    alien: true },
  { sci: "Portunus segnis", aphia: 1061760, fr: "Crabe nageur bleu tacheté", group: "crabe",
    hint: "Carapace tachetée de clair, longues pinces fines, pattes en palette pour nager.",
    alien: true },
  { sci: "Carcinus aestuarii", aphia: 107380, fr: "Crabe vert de Méditerranée", group: "crabe",
    hint: "Carapace vert sombre avec des dents sur le bord avant, lagunes et ports." },
  { sci: "Maja squinado", aphia: 107350, fr: "Araignée de mer", group: "crabe",
    hint: "Carapace en forme de poire couverte d'épines, longues pattes." },
  { sci: "Eriphia verrucosa", aphia: 107409, fr: "Crabe verruqueux", group: "crabe",
    hint: "Crabe trapu à pinces puissantes, carapace granuleuse, sous les pierres du bord." },
  { sci: "Pachygrapsus marmoratus", aphia: 107455, fr: "Crabe marbré", group: "crabe",
    hint: "Carapace carrée marbrée, court vite sur les rochers au bord de l'eau." },
  { sci: "Dromia personata", aphia: 107258, fr: "Dromie", group: "crabe",
    hint: "Crabe velu et bombé, porte souvent une éponge sur le dos." },
  { sci: "Calappa granulata", aphia: 107268, fr: "Crabe honteux", group: "crabe",
    hint: "Grosses pinces aplaties repliées devant la « face », comme s'il se cachait." },
  { sci: "Percnon gibbesi", aphia: 107458, fr: "Crabe plat (percnon)", group: "crabe",
    hint: "Crabe très plat, pattes longues annelées de jaune, sur les rochers peu profonds.",
    alien: true },

  // ---------- Crevettes ----------
  { sci: "Palaemon serratus", aphia: 107616, fr: "Crevette rose (bouquet)", group: "crevette",
    hint: "Crevette translucide à fines lignes rouges, rostre recourbé vers le haut." },
  { sci: "Palaemon elegans", aphia: 107614, fr: "Crevette des rochers", group: "crevette",
    hint: "Petite crevette transparente, mouchetée de jaune et de bleu, flaques et rochers." },
  { sci: "Lysmata seticaudata", aphia: 107528, fr: "Crevette nettoyeuse (lysmate)", group: "crevette",
    hint: "Rayée de rouge et de blanc, longues antennes blanches." },
  { sci: "Parapenaeus longirostris", aphia: 107109, fr: "Crevette rose du large", group: "crevette",
    hint: "Crevette rose pâle des fonds vaseux profonds (pêche au chalut)." },
  { sci: "Aristeus antennatus", aphia: 107083, fr: "Crevette rouge", group: "crevette",
    hint: "Crevette rouge vif à très longues antennes, grands fonds." },
  { sci: "Penaeus kerathurus", aphia: 1809195, fr: "Caramote", group: "crevette",
    hint: "Grande crevette rayée de bandes brunes transversales, fonds sableux." },

  // ---------- Langoustes, homards, cigales ----------
  { sci: "Palinurus elephas", aphia: 107703, fr: "Langouste rouge", group: "langouste_homard",
    hint: "Pas de grosses pinces, très longues antennes épineuses, carapace rouge-brun." },
  { sci: "Homarus gammarus", aphia: 107253, fr: "Homard européen", group: "langouste_homard",
    hint: "Deux grosses pinces, carapace bleu sombre." },
  { sci: "Scyllarides latus", aphia: 107708, fr: "Grande cigale", group: "langouste_homard",
    hint: "Large et aplatie, antennes transformées en plaques, sans pinces." },
  { sci: "Scyllarus arctus", aphia: 107709, fr: "Petite cigale", group: "langouste_homard",
    hint: "Comme la grande cigale mais petite (moins de 15 cm environ)." },
  { sci: "Nephrops norvegicus", aphia: 107254, fr: "Langoustine", group: "langouste_homard",
    hint: "Rose orangé, longues pinces fines, fonds vaseux profonds." },

  // ---------- Autres crustacés ----------
  { sci: "Squilla mantis", aphia: 136137, fr: "Squille (galère)", group: "autre",
    hint: "Corps allongé et segmenté, pattes ravisseuses comme une mante, taches en œil sur la queue." },
  { sci: "Dardanus calidus", aphia: 107198, fr: "Bernard-l'ermite rouge", group: "autre",
    hint: "Pagure rouge vif vivant dans une coquille, souvent avec des anémones." },
  { sci: "Galathea strigosa", aphia: 107155, fr: "Galathée", group: "autre",
    hint: "Corps aplati rouge strié de bleu, abdomen replié dessous, sous les pierres." },
].map((s) => ({ ...s, id: s.sci.toLowerCase().replace(/[^a-z]+/g, "-") }));

const SPECIES_BY_ID = Object.fromEntries(SPECIES.map((s) => [s.id, s]));
