/*
 * Dessins au trait (style carnet de terrain), sans emoji.
 * Chaque silhouette suit la forme utilisée par le questionnaire
 * d'identification (FISH_SHAPES), ou le groupe pour les crustacés.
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

  function svg(key, cls = "") {
    return `<svg class="drawing ${cls}" viewBox="0 0 120 60" aria-hidden="true">${P[key] || P.autre}</svg>`;
  }

  // Silhouette d'une espèce : forme du poisson, sinon dessin du groupe.
  function forSpecies(sp, cls) {
    if (!sp) return svg("autre", cls);
    if (sp.id === "fistularia-commersonii") return svg("flute", cls);
    if (sp.group === "poisson") return svg(sp.shape || "pleine_eau", cls);
    return forGroup(sp.group, cls);
  }

  function forGroup(groupId, cls) {
    if (groupId === "poisson") return svg("pleine_eau", cls);
    if (groupId === "autre") return svg("groupe_autre", cls);
    return svg(groupId, cls);
  }

  function forShape(shapeId, cls) {
    return svg(shapeId, cls);
  }

  return { forSpecies, forGroup, forShape };
})();
