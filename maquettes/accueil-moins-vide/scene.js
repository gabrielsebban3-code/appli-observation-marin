/*
 * Décors au trait pour les maquettes d'accueil : même trait que js/drawings.js
 * (bleu marine, remplissages très pâles), aucune image externe.
 */
const Scene = (() => {
  let NAVY, SOFT, SHEET, W1, W2, SAND, BLADE;
  function colors() {
    const cs = getComputedStyle(document.body), v = (n) => cs.getPropertyValue(n).trim();
    NAVY = v("--navy"); SOFT = v("--sea-soft"); SHEET = v("--sheet"); W1 = v("--water1"); W2 = v("--water2"); SAND = v("--sand"); BLADE = v("--blade");
  }
  // Contenu d'un dessin de js/drawings.js, sans sa balise <svg>, placé dans le décor.
  function piece(sp, x, y, s, fill = SOFT, flip = false) {
    const raw = Drawings.forSpecies(sp, "");
    const inner = raw.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
    const tr = flip ? `translate(${x + 120 * s} ${y}) scale(${-s} ${s})` : `translate(${x} ${y}) scale(${s})`;
    return `<g class="drawing" transform="${tr}" style="--fill:${fill};stroke-width:${(2 / s).toFixed(2)}">${inner}</g>`;
  }
  const sp = (sci) => SPECIES.find((s) => s.sci === sci);

  function blades(x0, base, n, h, seed = 1) {
    let out = "";
    for (let i = 0; i < n; i++) {
      const x = x0 + i * 7 + ((i * 37 + seed * 11) % 5);
      const hh = h * (0.65 + ((i * 53 + seed * 7) % 35) / 100);
      const lean = ((i * 29 + seed) % 2 ? 1 : -1) * (6 + (i % 3) * 4);
      out += `<path d="M${x} ${base} C ${x + lean * 0.2} ${base - hh * 0.5}, ${x + lean} ${base - hh * 0.8}, ${x + lean * 1.3} ${base - hh}"/>`;
    }
    return `<g fill="none" stroke="${BLADE}" stroke-width="1.6" stroke-linecap="round" opacity=".85">${out}</g>`;
  }
  function bubbles(list) {
    return `<g fill="none" stroke="${NAVY}" stroke-width="1" opacity=".55">${list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`;
  }
  function waves(y, w, amp = 3, step = 24, op = 1, sw = 1.6) {
    let d = `M0 ${y}`;
    for (let x = 0; x < w; x += step) d += ` q ${step / 4} ${-amp}, ${step / 2} 0 t ${step / 2} 0`;
    return `<path d="${d}" fill="none" stroke="${NAVY}" stroke-width="${sw}" stroke-linecap="round" opacity="${op}"/>`;
  }

  // Bande basse pour la proposition B : un fond côtier vu en coupe, 400 × 92.
  function strip() {
    colors();
    return `<svg class="sea" viewBox="0 0 400 92" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      ${waves(22, 420, 2.5, 26, .35, 1.2)}
      ${waves(30, 420, 2, 34, .18, 1)}
      <path d="M0 84 C 60 78, 120 86, 180 82 S 300 78, 400 84 L400 92 L0 92 Z" fill="${SAND}" stroke="${NAVY}" stroke-width="1.2"/>
      <path d="M8 84 C 10 62, 28 52, 46 56 C 58 46, 82 50, 88 66 C 96 68, 100 78, 98 84" fill="${SAND}" stroke="${NAVY}" stroke-width="1.4"/>
      <g stroke="${NAVY}" stroke-width=".8" opacity=".4"><path d="M24 70 l6 -6 M32 74 l8 -8 M52 66 l8 -8 M62 70 l8 -8 M72 74 l6 -6"/></g>
      ${blades(110, 84, 9, 46, 2)}
      ${piece(sp("Coris julis"), 170, 36, .42, SOFT)}
      ${piece(sp("Diplodus vulgaris"), 222, 52, .3, SOFT, true)}
      ${piece(sp("Callinectes sapidus"), 244, 66, .28, SOFT)}
      ${bubbles([[160, 40, 2], [164, 32, 1.4], [158, 25, 1]])}
    </svg>`;
  }

  // Grande planche pour la proposition C : surface, barque, herbier, rochers, 400 × 250.
  function planche() {
    colors();
    const m = Mascot.svg("accueil").replace('<svg class="mascot "', '<svg x="268" y="36" width="66" height="83"');
    return `<svg class="sea" viewBox="0 0 400 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id="eau" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${W1}"/><stop offset="1" stop-color="${W2}"/></linearGradient></defs>
      <path d="M0 108 L400 108 L400 250 L0 250 Z" fill="url(#eau)"/>
      ${waves(108, 420, 3, 24, 1, 1.6)}
      ${waves(120, 420, 2, 32, .3, 1)}
      ${waves(132, 420, 2, 40, .15, 1)}
      <!-- barque et moussaillon -->
      ${m}
      <path d="M326 74 L388 30" stroke="${NAVY}" stroke-width="2" stroke-linecap="round"/>
      <path d="M388 30 C 392 80, 380 130, 372 176" fill="none" stroke="${NAVY}" stroke-width=".9" opacity=".7"/>
      <path d="M372 176 c 0 6 6 6 6 0" fill="none" stroke="${NAVY}" stroke-width="1.2"/>
      <path d="M252 98 L356 98 C 352 114, 340 120, 304 120 C 272 120, 260 114, 252 98 Z" fill="${SHEET}" stroke="${NAVY}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M258 106 L350 106" stroke="${NAVY}" stroke-width="1" opacity=".5"/>
      <!-- rochers à gauche -->
      <path d="M0 250 L0 150 C 14 128, 40 124, 56 138 C 70 120, 100 126, 108 150 C 124 156, 132 180, 128 208 C 136 214, 140 236, 138 250 Z" fill="${SAND}" stroke="${NAVY}" stroke-width="1.8" stroke-linejoin="round"/>
      <g stroke="${NAVY}" stroke-width=".9" opacity=".35"><path d="M18 170 l10 -10 M26 180 l14 -14 M60 160 l12 -12 M70 172 l14 -14 M86 166 l10 -10 M40 200 l14 -14 M90 200 l14 -14 M100 220 l12 -12 M20 220 l14 -14"/></g>
      <!-- sable -->
      <path d="M128 236 C 190 226, 250 240, 310 232 S 380 228, 400 232 L400 250 L128 250 Z" fill="${SAND}" stroke="${NAVY}" stroke-width="1.4"/>
      <g fill="${NAVY}" opacity=".35"><circle cx="180" cy="242" r="1"/><circle cx="220" cy="244" r="1"/><circle cx="262" cy="241" r="1"/><circle cx="300" cy="245" r="1"/><circle cx="350" cy="240" r="1"/></g>
      <!-- herbier -->
      ${blades(144, 236, 14, 78, 3)}
      <!-- habitants -->
      ${piece(sp("Diplodus sargus"), 200, 140, .55, SHEET)}
      ${piece(sp("Coris julis"), 112, 150, .4, SHEET, true)}
      ${piece(sp("Callinectes sapidus"), 290, 190, .42, SHEET)}
      ${piece(sp("Octopus vulgaris"), 56, 118, .42, SHEET)}
      ${bubbles([[230, 136, 2.2], [234, 126, 1.6], [228, 118, 1.1]])}
    </svg>`;
  }
  return { strip, planche, piece };
})();
