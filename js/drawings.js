/*
 * Dessins au trait (style carnet de terrain), sans emoji.
 * Chaque silhouette suit la forme utilisée par le questionnaire
 * d'identification (FISH_SHAPES), la forme des céphalopodes (poulpe,
 * seiche, calmar), ou le groupe pour les crustacés.
 * Trait : currentColor. Remplissage léger : var(--fill, none).
 */
const Drawings = (() => {
  const P = {
    // Fuselé, nage en pleine eau (bar, maquereau…)
    pleine_eau: `
      <path class="b" d="M10 30 C25 16 60 14 88 26 L104 14 L100 30 L104 46 L88 34 C60 46 25 44 10 30 Z"/>
      <path d="M44 19 L52 9 L62 18 M68 21 L73 13 L79 23 M60 41 L66 47 L72 39"/>
      <path d="M30 22 Q35 30 30 38"/>
      <path class="fine" d="M32 30 Q60 27 86 30"/>
      <circle class="eye" cx="21" cy="27" r="2.3"/>`,
    // Ovale et aplati (sar, daurade…)
    ovale: `
      <path class="b" d="M12 32 C18 14 50 6 78 18 C84 22 88 26 90 30 L108 16 L104 32 L108 48 L90 36 C84 44 50 56 18 42 C14 40 12 36 12 32 Z"/>
      <path d="M32 13 C48 3 70 6 82 19 M60 49 L70 54 L80 42"/>
      <path d="M36 18 Q42 30 36 43"/>
      <path class="fine" d="M50 20 L50 44 M62 21 L62 45 M74 24 L74 41"/>
      <circle class="eye" cx="25" cy="27" r="2.5"/>`,
    // Grosse tête, posé sur le fond (rascasse, mérou…)
    fond: `
      <path class="b" d="M10 36 C10 22 30 14 50 18 C70 20 86 26 96 32 L110 24 L108 36 L110 48 L96 40 C80 46 50 50 30 48 C18 46 10 42 10 36 Z"/>
      <path d="M36 18 L38 7 L44 19 L47 8 L52 20 L56 10 L60 21 L64 13 L70 23"/>
      <path d="M10 37 L19 38 M23 17 L21 11 M30 15 L30 10"/>
      <path class="fine" d="M40 33 Q48 46 58 41 M40 33 Q51 41 59 36 M40 33 Q50 44 58 45"/>
      <circle class="eye" cx="28" cy="25" r="3"/>`,
    // Allongé et coloré, près des roches (girelle, crénilabre…)
    labre: `
      <path class="b" d="M10 31 C20 22 50 20 90 26 C92 26 94 28 95 28 C104 22 110 24 110 31 C110 38 104 40 95 34 C94 34 92 36 90 36 C50 42 20 40 10 31 Z"/>
      <path d="M30 23 C50 15 75 17 90 25 M55 39 C70 41 82 39 90 36"/>
      <path class="fine" d="M26 31 C50 34 70 32 92 31"/>
      <path d="M10 31 L16 32"/>
      <circle class="eye" cx="20" cy="28" r="2.2"/>`,
    // Allongé comme un serpent (murène, congre)
    serpent: `
      <path class="b" d="M8 34 C14 24 28 22 40 28 C54 36 64 18 80 22 C94 26 100 38 112 36 C106 44 94 42 82 34 C68 30 60 46 42 40 C30 36 22 42 8 38 Z"/>
      <path class="fine" d="M24 25 C32 24 38 28 42 31 C52 37 62 21 80 24 C92 27 98 35 108 37"/>
      <path d="M8 36 L17 35"/>
      <circle class="eye" cx="16" cy="29" r="2"/>`,
    // Forme inhabituelle : ballon
    autre: `
      <path class="b" d="M28 32 C28 16 44 8 58 10 C74 12 80 24 80 32 L96 22 L96 42 L80 32 C80 44 72 54 56 54 C40 54 28 46 28 32 Z"/>
      <path d="M64 13 L70 6 L74 15 M60 52 L66 58 L70 50 M28 32 L23 33"/>
      <circle class="dot" cx="52" cy="38" r="1.6"/><circle class="dot" cx="62" cy="30" r="1.6"/><circle class="dot" cx="66" cy="42" r="1.6"/><circle class="dot" cx="48" cy="46" r="1.6"/><circle class="dot" cx="56" cy="22" r="1.6"/>
      <circle class="eye" cx="40" cy="24" r="3"/>`,
    // Poisson plat vu de dessus (sole, barbue…) : yeux du même côté, nageoire en frange
    plat: `
      <path class="fine" d="M15 25 C22 11 48 5 68 7 C84 9 93 16 96 25 M15 35 C22 49 48 55 68 53 C84 51 93 44 96 35"/>
      <path class="b" d="M12 30 C12 16 38 10 60 11 C78 12 92 20 94 30 C92 40 78 48 60 49 C38 50 12 44 12 30 Z"/>
      <path class="b" d="M94 30 L109 21 L107 30 L109 39 Z"/>
      <path d="M14 31 Q19 33 17 37"/>
      <path class="fine" d="M38 30 Q64 28 92 30"/>
      <circle class="dot" cx="50" cy="22" r="1.5"/><circle class="dot" cx="66" cy="38" r="1.5"/><circle class="dot" cx="74" cy="22" r="1.5"/><circle class="dot" cx="48" cy="39" r="1.5"/>
      <circle class="eye" cx="25" cy="22" r="2.3"/><circle class="eye" cx="31" cy="16.5" r="2.3"/>`,
    // Poulpe : manteau arrondi, huit bras qui s'enroulent
    poulpe: `
      <path class="b" d="M18 24 C18 10 32 4 44 8 C55 12 58 22 54 30 C50 37 40 39 32 37 C24 35 18 31 18 24 Z"/>
      <path d="M52 32 C64 36 76 32 86 38 C93 42 91 51 84 49 M47 37 C53 46 64 48 71 55 M41 38 C41 47 47 53 44 58 M35 38 C29 45 31 53 25 56 M55 27 C68 27 82 21 95 25 C104 28 103 38 96 36 M28 36 C20 41 12 43 8 51"/>
      <circle class="dot" cx="62" cy="34" r="1.1"/><circle class="dot" cx="70" cy="33.5" r="1.1"/><circle class="dot" cx="78" cy="34" r="1.1"/>
      <circle class="eye" cx="44" cy="25" r="2.4"/>`,
    // Seiche : manteau ovale bordé d'une nageoire, bras courts
    seiche: `
      <path class="fine" d="M42 23 C56 11 90 9 107 23 M42 37 C56 49 90 51 107 37"/>
      <path class="b" d="M40 30 C40 19 60 15 82 16 C98 18 108 24 108 30 C108 36 98 42 82 44 C60 45 40 41 40 30 Z"/>
      <path class="b" d="M27 30 C27 24 33 22 40 24 L40 36 C33 38 27 36 27 30 Z"/>
      <path d="M27 28 L12 22 M27 30 L9 30 M27 32 L12 38 M28 26 L16 16 M28 34 L16 44"/>
      <path class="fine" d="M60 19 Q64 30 60 41 M72 18 Q76 30 72 42 M84 19 Q88 30 84 41"/>
      <circle class="eye" cx="35" cy="28" r="2.2"/>`,
    // Calmar : long tube, nageoires en losange à l'arrière
    calmar: `
      <path class="b" d="M86 25 L103 13 L111 30 L103 47 L86 35 Z"/>
      <path class="b" d="M34 30 C34 25 44 23 60 23 L96 25 C102 27 106 29 108 30 C106 31 102 33 96 35 L60 37 C44 37 34 35 34 30 Z"/>
      <path d="M34 27 L27 27 C23 27 23 33 27 33 L34 33"/>
      <path d="M24 28 L7 23 M24 30 L5 30 M24 32 L7 37 M24 29 C15 24 9 17 3 15 M24 31 C15 36 9 43 3 45"/>
      <path class="fine" d="M44 27 Q70 28 94 28"/>
      <circle class="eye" cx="30" cy="30" r="2"/>`,
    // Poisson-flûte (tube allongé, filament à la queue)
    flute: `
      <path class="b" d="M6 31 C20 30 34 29 44 28 C64 27 82 28 96 30 L104 25 L104 37 L96 32 C82 34 64 35 44 34 C34 33 20 32 6 31 Z"/>
      <path d="M104 31 L117 31 M70 28 L76 24 L80 29 M70 34 L76 38 L80 33"/>
      <circle class="eye" cx="42" cy="30" r="2"/>`,
    crabe: `
      <path class="b" d="M30 34 C30 22 46 16 60 16 C74 16 90 22 90 34 C90 42 76 46 60 46 C44 46 30 42 30 34 Z"/>
      <path d="M52 17 L50 11 M68 17 L70 11"/>
      <circle class="eye" cx="50" cy="10" r="2"/><circle class="eye" cx="70" cy="10" r="2"/>
      <path d="M34 29 L22 22 M22 22 C14 18 12 10 20 8 C22 12 24 14 28 14 C24 16 22 20 22 22"/>
      <path d="M86 29 L98 22 M98 22 C106 18 108 10 100 8 C98 12 96 14 92 14 C96 16 98 20 98 22"/>
      <path d="M34 38 L22 42 L16 50 M38 42 L28 48 L24 56 M44 45 L38 52 L36 58 M86 38 L98 42 L104 50 M82 42 L92 48 L96 56 M76 45 L82 52 L84 58"/>`,
    crevette: `
      <path class="b" d="M18 26 C30 18 50 18 62 22 C76 26 88 34 90 44 C90 48 88 50 84 50 C84 44 78 38 68 36 C54 34 36 36 24 34 C18 32 16 28 18 26 Z"/>
      <path d="M84 50 L78 58 M84 50 L90 58 M84 50 L84 59 M18 26 L6 22"/>
      <path class="fine" d="M20 26 C10 14 4 8 2 6 M22 25 C30 10 44 6 60 4"/>
      <path d="M30 34 L28 42 M36 35 L35 43 M42 35 L42 43 M48 35 L49 42"/>
      <path class="fine" d="M62 22 Q60 30 64 36 M72 26 Q70 32 74 38 M80 32 Q78 38 82 42"/>
      <circle class="eye" cx="24" cy="25" r="2"/>`,
    // Langouste vue de profil : carapace épineuse, queue segmentée en éventail, grosses antennes
    langouste_homard: `
      <path class="b" d="M14 30 C14 22 22 18 34 19 L56 21 L60 22 C70 22 82 23 92 26 C96 28 96 34 92 36 C82 39 70 40 60 40 L56 41 L34 42 C22 43 14 38 14 30 Z"/>
      <path d="M92 26 L108 18 L112 31 L108 44 L92 36"/>
      <path class="fine" d="M60 22 L60 40 M70 22.5 L70 39.5 M80 23.5 L80 38.5 M100 22 L102 31 L100 40"/>
      <path d="M22 20 L20 15 M30 19 L29 14 M40 20 L40 15 M48 20.5 L49 16"/>
      <path class="thick" d="M18 24 C10 14 6 8 2 2 M18 25 C12 18 10 12 12 4"/>
      <path d="M26 42 L22 52 M34 42 L32 53 M42 42 L42 53 M50 41 L52 52"/>
      <circle class="eye" cx="20" cy="27" r="2"/>`,
    // Bernard-l'ermite dans sa coquille
    groupe_autre: `
      <path class="b" d="M56 50 C34 50 30 24 50 14 C68 6 90 18 88 36 C86 48 72 52 64 46 C56 40 60 30 68 30 C74 30 76 36 72 40"/>
      <path d="M38 40 C30 38 22 36 18 30 C14 24 22 18 28 22 L34 30"/>
      <path d="M20 26 L12 22 M36 36 L30 22 M32 36 L24 20"/>
      <circle class="eye" cx="30" cy="21" r="2"/><circle class="eye" cx="24" cy="19" r="2"/>
      <path d="M40 44 L30 52 M46 48 L40 58 M52 50 L50 59"/>`,
  };


  /*
   * Signes distinctifs propres à une espèce, posés sur la silhouette de sa
   * forme (même repère 120 × 60). Ce sont des repères visuels de dessin
   * (bandes, taches, barbillons…), pas des critères d'identification validés.
   * .mk = aplat d'encre, .mkl = trait, .fine = trait fin.
   */
  const MARKS = {
    // Daurade royale : bandeau entre les yeux, tache sur l'opercule
    "sparus-aurata": `<path class="mkl" d="M27 16 Q31 22 29 29" stroke-width="3.2"/><ellipse class="mk" cx="40" cy="22" rx="3" ry="2.2"/>`,
    // Sar commun : selle noire sur le pédoncule de la queue
    "diplodus-sargus": `<path class="mk" d="M84 21 C88 22 90 24 91 27 L91 35 C90 38 88 40 84 41 C86 34 86 28 84 21 Z"/>`,
    // Sar à tête noire : bande sur la nuque et selle sur le pédoncule
    "diplodus-vulgaris": `<path class="mk" d="M36 11 C40 10 44 10 46 11 C44 18 44 26 42 32 C40 30 38 30 36 30 C37 24 37 17 36 11 Z"/><path class="mk" d="M84 21 C88 22 90 24 91 27 L91 35 C90 38 88 40 84 41 C86 34 86 28 84 21 Z"/>`,
    // Sar à museau pointu : museau allongé, barres verticales serrées
    "diplodus-puntazzo": `<path class="mkl" d="M12 32 L5 31 L12 29"/><path class="mkl" d="M44 12 L44 49 M54 11 L54 51 M64 12 L64 50 M74 15 L74 47 M83 20 L83 42" stroke-width="2.6"/>`,
    // Oblade : tache noire cerclée de clair sur le pédoncule
    "oblada-melanurus": `<circle class="fine" cx="87" cy="31" r="7"/><circle class="mk" cx="87" cy="31" r="4"/>`,
    // Saupe : lignes dorées longitudinales
    "sarpa-salpa": `<path class="mkl" d="M24 22 Q55 16 86 26 M20 28 Q55 24 88 30 M20 34 Q55 32 88 34 M24 40 Q55 40 86 37 M30 45 Q55 47 82 41"/>`,
    // Marbré : nombreuses barres verticales fines
    "lithognathus-mormyrus": `<path class="mkl" d="M40 13 L40 47 M47 11 L47 50 M54 10 L54 51 M61 10 L61 51 M68 12 L68 50 M75 15 L75 47 M82 19 L82 43"/>`,
    // Griset : lignes longitudinales irrégulières
    "spondyliosoma-cantharus": `<path class="mkl" d="M26 22 Q40 19 52 21 M56 21 Q72 22 86 26 M22 30 Q40 28 60 29 M64 29 Q78 30 88 31 M26 38 Q44 39 66 37 M70 37 Q80 36 86 35" stroke-dasharray="7 3"/>`,
    // Pageot : ligne latérale bien marquée
    "pagellus-erythrinus": `<path class="mkl" d="M34 20 Q60 16 88 27" stroke-width="2.4"/>`,
    // Denti : grosse tête, dents en avant
    "dentex-dentex": `<path class="mkl" d="M13 34 L17 33 L15 37 L19 35"/><path class="fine" d="M30 14 Q34 24 31 34"/>`,
    // Castagnole : petite, queue très fourchue
    "chromis-chromis": `<path class="mkl" d="M100 18 L112 10 M100 46 L112 54"/>`,
    // Corb : nageoires bordées de noir
    "sciaena-umbra": `<path class="mkl" d="M60 49 L70 54 L80 42" stroke-width="3.4"/><path class="mkl" d="M104 16 L108 16 M104 48 L108 48" stroke-width="3.4"/>`,
    // Loup (bar) : tache sombre sur l'opercule
    "dicentrarchus-labrax": `<ellipse class="mk" cx="31" cy="27" rx="2.6" ry="3.4"/>`,
    // Bogue : bandes longitudinales sur le flanc
    "boops-boops": `<path class="mkl" d="M30 33 Q58 33 84 31 M32 37 Q58 38 80 35"/>`,
    // Maquereau : rayures ondulées sur le dos
    "scomber-scombrus": `<path class="mkl" d="M36 20 Q40 24 37 28 M44 19 Q49 23 45 28 M52 19 Q57 23 53 28 M60 20 Q65 23 61 28 M68 21 Q73 24 69 28 M76 23 Q80 25 77 28"/>`,
    // Bonite à dos rayé : rayures obliques sur le dos
    "sarda-sarda": `<path class="mkl" d="M34 27 L44 18 M42 27 L52 17 M50 27 L60 17 M58 27 L68 18 M66 28 L76 20 M74 28 L82 23"/>`,
    // Chinchard : ligne latérale en écailles (scutelles)
    "trachurus-trachurus": `<path class="mkl" d="M30 26 Q50 22 58 28 L62 26 L66 30 L70 28 L74 31 L78 29 L82 31 L86 30"/>`,
    // Mulet cabot : bandes grises longitudinales, tête large
    "mugil-cephalus": `<path class="mkl" d="M32 22 Q58 19 84 25 M30 27 Q58 25 86 29 M30 32 Q58 31 86 32"/><path class="mk" d="M10 30 C12 26 16 25 18 26 L18 34 C16 35 12 34 10 30 Z"/>`,
    // Sériole : bande sombre de l'œil vers la queue
    "seriola-dumerili": `<path class="mkl" d="M18 23 Q50 20 88 28" stroke-width="3"/>`,
    // Barracuda : mâchoire avancée
    "sphyraena-viridensis": `<path class="mkl" d="M10 30 L2 31 L10 33 M14 33 L6 33"/><path class="mkl" d="M38 22 L38 38 M48 21 L48 39 M58 21 L58 39 M68 23 L68 37"/>`,
    // Sardine : rangée de taches sombres derrière l'opercule
    "sardina-pilchardus": `<circle class="mk" cx="38" cy="25" r="1.8"/><circle class="mk" cx="45" cy="24.5" r="1.8"/><circle class="mk" cx="52" cy="24.5" r="1.8"/><circle class="mk" cx="59" cy="25" r="1.8"/>`,
    // Anchois : large bande argentée sur le flanc, museau pointu
    "engraulis-encrasicolus": `<path class="mkl" d="M28 30 Q58 29 86 30" stroke-width="4" stroke-opacity=".55"/><path class="mkl" d="M10 30 L4 28"/>`,
    // Mendole : tache sombre au milieu du flanc
    "spicara-maena": `<rect class="mk" x="46" y="23" width="9" height="6" rx="1.5"/>`,
    // Rouget de roche : barbillons sous le menton, bande sur le flanc
    "mullus-surmuletus": `<path class="mkl" d="M14 41 Q12 48 16 52 M18 42 Q18 49 22 52"/><path class="mkl" d="M34 34 Q60 34 92 36" stroke-dasharray="6 3"/>`,
    // Serran écriture : gribouillis sur la tête, barres sur le flanc
    "serranus-scriba": `<path class="mkl" d="M14 30 q3 -3 6 0 t6 0 M16 35 q3 -3 6 0 t6 0 M24 19 q3 2 5 -1"/><path class="mkl" d="M48 22 L48 46 M58 23 L58 46 M68 24 L68 44 M78 27 L78 42"/>`,
    // Serran chèvre : bandes horizontales et verticales
    "serranus-cabrilla": `<path class="mkl" d="M40 30 Q66 32 92 36 M40 38 Q66 40 90 40"/><path class="fine" d="M52 22 L52 46 M64 23 L64 46 M76 26 L76 43"/>`,
    // Mérou brun : grandes taches claires cernées
    "epinephelus-marginatus": `<ellipse class="fine" cx="48" cy="30" rx="5" ry="4"/><ellipse class="fine" cx="62" cy="38" rx="5" ry="4"/><ellipse class="fine" cx="64" cy="27" rx="4" ry="3.4"/><ellipse class="fine" cx="78" cy="34" rx="4.5" ry="3.6"/><ellipse class="fine" cx="46" cy="42" rx="4" ry="3"/>`,
    // Rascasse brune : lambeaux de peau au-dessus des yeux, peau marbrée
    "scorpaena-porcus": `<path class="mkl" d="M26 19 L24 12 L28 15 L29 10 L31 18"/><circle class="mk" cx="50" cy="32" r="2"/><circle class="mk" cx="62" cy="40" r="2.4"/><circle class="mk" cx="72" cy="32" r="1.8"/><circle class="mk" cx="56" cy="44" r="1.6"/>`,
    // Chapon : lambeaux de peau sous le menton, peau marbrée
    "scorpaena-scrofa": `<path class="mkl" d="M14 42 L12 48 L16 45 L17 50 L20 44"/><circle class="mk" cx="50" cy="32" r="2.4"/><circle class="mk" cx="64" cy="38" r="2.8"/><circle class="mk" cx="76" cy="31" r="2"/><circle class="mk" cx="56" cy="44" r="1.8"/>`,
    // Rascasse volante : longs rayons de nageoires, rayures
    "pterois-miles": `<path class="mkl" d="M36 18 L30 2 M44 19 L42 1 M52 20 L54 2 M60 21 L66 4 M68 23 L78 8"/><path class="mkl" d="M36 40 C34 50 30 56 24 59 M40 42 C40 52 38 57 34 60"/><path class="fine" d="M44 22 L44 47 M52 22 L52 48 M60 23 L60 47 M68 25 L68 45 M76 28 L76 43"/>`,
    // Grande vive : lignes obliques sur le flanc, épine sur l'opercule
    "trachinus-draco": `<path class="mkl" d="M44 44 L52 24 M54 44 L62 26 M64 44 L72 28 M74 42 L80 30"/><path class="mkl" d="M24 30 L14 33"/>`,
    // Crénilabre paon : lignes pointillées sur le flanc
    "symphodus-tinca": `<path class="mkl" d="M26 27 Q56 25 90 28 M26 33 Q56 33 90 32 M30 37 Q56 38 86 35" stroke-dasharray="2 4"/>`,
    // Girelle : bande en zigzag le long du flanc
    "coris-julis": `<path class="mkl" d="M26 30 L34 27 L40 32 L48 27 L54 32 L62 27 L68 32 L76 28 L84 31" stroke-width="2.6"/>`,
    // Girelle paon : barre verticale derrière la tête, flanc tacheté
    "thalassoma-pavo": `<path class="mk" d="M34 23 C37 23 39 23 40 24 L40 38 C39 39 37 39 34 39 Z"/><path class="fine" d="M50 26 L50 36 M58 26 L58 36 M66 26 L66 36 M74 26 L74 35"/>`,
    // Merle : nageoires frangées
    "labrus-merula": `<path class="fine" d="M34 22 L34 18 M44 21 L44 17 M54 21 L54 17 M64 22 L64 18 M74 23 L74 19"/>`,
    // Murène : peau constellée de taches
    "muraena-helena": `<circle class="mk" cx="26" cy="31" r="1.6"/><circle class="mk" cx="36" cy="33" r="1.8"/><circle class="mk" cx="48" cy="34" r="1.6"/><circle class="mk" cx="58" cy="28" r="1.8"/><circle class="mk" cx="68" cy="25" r="1.6"/><circle class="mk" cx="80" cy="28" r="1.8"/><circle class="mk" cx="90" cy="33" r="1.6"/><circle class="mk" cx="100" cy="37" r="1.6"/>`,
    // Congre : nageoire dorsale continue bordée de noir
    "conger-conger": `<path class="mkl" d="M28 25 C40 28 52 30 60 26 C70 20 82 20 94 25 C100 28 106 33 112 34" stroke-width="2.4"/>`,
    // Crabe bleu : longue épine de chaque côté de la carapace, pattes en palettes
    "callinectes-sapidus": `<path class="mkl" d="M30 32 L18 30 M90 32 L102 30"/><ellipse class="mk" cx="103" cy="53" rx="4" ry="2.4"/><ellipse class="mk" cx="17" cy="53" rx="4" ry="2.4"/>`,
    // Crabe nageur bleu tacheté : taches claires sur la carapace
    "portunus-segnis": `<path class="mkl" d="M30 32 L19 30 M90 32 L101 30"/><circle class="fine" cx="50" cy="28" r="3"/><circle class="fine" cx="64" cy="26" r="3"/><circle class="fine" cx="72" cy="35" r="3"/><circle class="fine" cx="54" cy="38" r="2.6"/>`,
    // Araignée de mer : carapace épineuse
    "maja-squinado": `<path class="mkl" d="M40 22 L38 17 M50 18 L49 13 M60 17 L60 12 M70 18 L71 13 M80 22 L82 17 M86 28 L91 25 M34 28 L29 25"/><circle class="mk" cx="52" cy="30" r="1.6"/><circle class="mk" cx="66" cy="30" r="1.6"/><circle class="mk" cx="59" cy="38" r="1.6"/>`,
    // Crabe verruqueux : carapace couverte de verrues
    "eriphia-verrucosa": `<circle class="mk" cx="44" cy="28" r="1.5"/><circle class="mk" cx="52" cy="24" r="1.5"/><circle class="mk" cx="60" cy="22" r="1.5"/><circle class="mk" cx="68" cy="24" r="1.5"/><circle class="mk" cx="76" cy="28" r="1.5"/><circle class="mk" cx="50" cy="34" r="1.5"/><circle class="mk" cx="70" cy="34" r="1.5"/>`,
    // Crabe marbré : marbrures sur la carapace
    "pachygrapsus-marmoratus": `<path class="fine" d="M40 26 q6 4 12 0 t12 0 t12 0 M40 34 q6 4 12 0 t12 0 t12 0"/>`,
    // Étrille : dernières pattes en palettes
    "necora-puber": `<ellipse class="mk" cx="103" cy="53" rx="4" ry="2.4"/><ellipse class="mk" cx="17" cy="53" rx="4" ry="2.4"/><path class="mkl" d="M44 18 L46 21 L48 18 L50 21 L52 18"/>`,
    // Homard : grosses pinces en avant
    "homarus-gammarus": `<path class="b" d="M16 22 C8 20 2 14 4 8 C8 6 14 10 16 14 C18 10 22 8 24 12 C22 16 20 20 16 22 Z"/><path class="b" d="M18 36 C10 40 4 48 8 52 C12 54 16 48 18 46 C20 50 24 50 26 46 C24 42 22 38 18 36 Z"/>`,
    // Langoustine : pinces longues et fines
    "nephrops-norvegicus": `<path class="mkl" d="M18 24 L6 18 L2 12 M6 18 L8 12"/><path class="mkl" d="M18 34 L6 42 L2 48 M6 42 L8 48"/>`,
    // Grande cigale : plaques aplaties à l'avant au lieu de longues antennes
    "scyllarides-latus": `<path class="b" d="M14 22 C8 20 4 22 4 26 C4 30 8 32 14 30 Z"/><path class="b" d="M14 32 C8 32 4 34 4 38 C6 42 10 42 14 38 Z"/>`,
    "scyllarus-arctus": `<path class="b" d="M14 22 C9 21 6 23 6 26 C6 29 9 30 14 29 Z"/><path class="b" d="M14 32 C9 32 6 34 6 37 C7 40 10 40 14 37 Z"/>`,
    // Squille : bandes sur la queue
  };

  function svg(key, cls = "", extra = "") {
    return `<svg class="drawing ${cls}" viewBox="0 0 120 60" aria-hidden="true">${P[key] || P.autre}${extra ? `<g class="marks">${extra}</g>` : ""}</svg>`;
  }

  // Silhouette d'une espèce : forme du poisson, sinon dessin du groupe.
  function forSpecies(sp, cls) {
    if (!sp) return svg("autre", cls);
    if (sp.id === "fistularia-commersonii") return svg("flute", cls);
    const marks = MARKS[sp.id] || "";
    if (sp.group === "poisson" || sp.group === "cephalopode") return svg(sp.shape || forGroupKey(sp.group), cls, marks);
    return svg(forGroupKey(sp.group), cls, marks);
  }

  function forGroupKey(groupId) {
    if (groupId === "poisson") return "pleine_eau";
    if (groupId === "cephalopode") return "poulpe";
    if (groupId === "autre") return "groupe_autre";
    return groupId;
  }

  function forGroup(groupId, cls) {
    return svg(forGroupKey(groupId), cls);
  }

  function forShape(shapeId, cls) {
    return svg(shapeId, cls);
  }

  return { forSpecies, forGroup, forShape, hasOwn: (sp) => !!(sp && MARKS[sp.id]) };
})();
