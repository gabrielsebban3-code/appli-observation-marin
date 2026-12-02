/*
 * Le personnage de l'appli : le moussaillon (proposition A, choisie par
 * Gabriel le 2026-12-02). Petit pêcheur-scientifique dessiné en SVG, sans
 * image externe. Cinq expressions : accueil, reflechit, content, felicite,
 * avertit. Il n'apparaît qu'aux moments clés (accueil, fiche enregistrée,
 * nouvelle espèce, première utilisation, rappel d'envoi), jamais pendant
 * la saisie.
 */
const Mascot = (() => {
  const NAME = "Gabriel"; // prénom du personnage : à changer ici seulement
  const C = {
    ink: "#22303a",
    skin: "#f2cfae",
    skinShade: "#e2b28c",
    cheek: "#e59a86",
    navy: "#0f4c5c",
    navyDark: "#0a3742",
    teal: "#2b7a78",
    green: "#3f8a68",
    greenDark: "#2d6a4f",
    pale: "#d6e9e3",
    cream: "#fffaf1",
    paper: "#f3ead8",
    beard: "#7b6a5a",
    glass: "#e8f3f1",
  };
  const S = 2.2; // épaisseur du trait

  // ---------- Pièces communes ----------
  function arm(sx, sy, hx, hy, sleeve, bend = 0) {
    const mx = (sx + hx) / 2 + bend;
    const my = (sy + hy) / 2 + Math.abs(bend) * 0.3;
    const d = `M${sx} ${sy} Q${mx} ${my} ${hx} ${hy}`;
    return `<path d="${d}" stroke="${C.ink}" stroke-width="12.5" fill="none" stroke-linecap="round"/>
      <path d="${d}" stroke="${sleeve}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  }
  function hand(x, y, finger = false, r = 5.2) {
    let f = "";
    if (finger) f = `<rect x="${x - 1.9}" y="${y - r - 7}" width="3.8" height="9" rx="1.9" fill="${C.skin}" stroke="${C.ink}" stroke-width="${S * 0.8}"/>`;
    return `${f}<circle cx="${x}" cy="${y}" r="${r}" fill="${C.skin}" stroke="${C.ink}" stroke-width="${S * 0.9}"/>`;
  }
  function thumb(x, y) {
    return `<rect x="${x - 1.9}" y="${y - 12}" width="3.8" height="8" rx="1.9" fill="${C.skin}" stroke="${C.ink}" stroke-width="${S * 0.8}"/>
      <circle cx="${x}" cy="${y}" r="5.2" fill="${C.skin}" stroke="${C.ink}" stroke-width="${S * 0.9}"/>`;
  }
  // Loupe tenue par la main (x, y) ; angle en degrés
  function loupe(x, y, angle = -35, size = 10) {
    return `<g transform="translate(${x} ${y}) rotate(${angle})">
      <rect x="-2.4" y="-17" width="4.8" height="18" rx="2" fill="${C.navyDark}" stroke="${C.ink}" stroke-width="${S * 0.8}"/>
      <circle cx="0" cy="${-(size + 15)}" r="${size}" fill="${C.glass}" stroke="${C.ink}" stroke-width="${S}"/>
      <circle cx="0" cy="${-(size + 15)}" r="${size - 2.6}" fill="none" stroke="${C.teal}" stroke-width="1.6"/>
      <path d="M${-size * 0.45} ${-(size + 15) - size * 0.35} q${size * 0.2} ${-size * 0.3} ${size * 0.55} ${-size * 0.3}" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>`;
  }
  // Carnet ouvert ou fermé
  function carnet(x, y, open = false, angle = 0) {
    if (open)
      return `<g transform="translate(${x} ${y}) rotate(${angle})">
        <path d="M-15 -10 L0 -7 L15 -10 L15 8 L0 11 L-15 8 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="${S}" stroke-linejoin="round"/>
        <path d="M0 -7 L0 11" stroke="${C.ink}" stroke-width="1.4"/>
        <path d="M-12 -4 L-3 -3 M-12 0 L-3 1 M-12 4 L-6 4.6 M3 -3 L12 -4 M3 1 L10 0" stroke="${C.teal}" stroke-width="1.3" stroke-linecap="round"/>
      </g>`;
    return `<g transform="translate(${x} ${y}) rotate(${angle})">
      <rect x="-9" y="-12" width="18" height="24" rx="1.5" fill="${C.teal}" stroke="${C.ink}" stroke-width="${S}"/>
      <path d="M-5 -12 L-5 12" stroke="${C.ink}" stroke-width="1.3"/>
      <rect x="-1" y="-5" width="8" height="5" fill="${C.cream}" stroke="${C.ink}" stroke-width="1"/>
    </g>`;
  }
  function crayon(x, y, angle) {
    return `<g transform="translate(${x} ${y}) rotate(${angle})">
      <rect x="-1.8" y="-13" width="3.6" height="13" fill="${C.green}" stroke="${C.ink}" stroke-width="1.2"/>
      <path d="M-1.8 0 L0 4 L1.8 0 Z" fill="${C.skin}" stroke="${C.ink}" stroke-width="1.1" stroke-linejoin="round"/>
    </g>`;
  }
  function stars(list) {
    return list
      .map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z" fill="${C.teal}"/>`)
      .join("");
  }

  // ---------- Visages ----------
  // cx, cy : centre entre les yeux ; gap : écart des yeux ; k : échelle
  function face(expr, cx, cy, gap, k = 1, opts = {}) {
    const lx = cx - gap, rx = cx + gap;
    const ey = cy;
    const my = cy + 11 * k;
    const ink = C.ink;
    let eyes = "", brows = "", mouth = "", extra = "";
    const dot = (x, y, dx = 0, dy = 0) =>
      `<ellipse cx="${x + dx}" cy="${y + dy}" rx="${2.6 * k}" ry="${3.2 * k}" fill="${ink}"/><circle cx="${x + dx + 0.9 * k}" cy="${y + dy - 1.2 * k}" r="${0.9 * k}" fill="#fff"/>`;
    const arcEye = (x, y) => `<path d="M${x - 3.4 * k} ${y + 1 * k} Q${x} ${y - 4 * k} ${x + 3.4 * k} ${y + 1 * k}" stroke="${ink}" stroke-width="${2.2 * k}" fill="none" stroke-linecap="round"/>`;
    const brow = (x, y, tilt) =>
      `<path d="M${x - 4 * k} ${y + tilt} L${x + 4 * k} ${y - tilt}" stroke="${ink}" stroke-width="${1.9 * k}" stroke-linecap="round"/>`;
    const by = ey - 7.5 * k;
    switch (expr) {
      case "accueil":
        eyes = dot(lx, ey) + dot(rx, ey);
        brows = brow(lx, by, 0.6) + brow(rx, by, -0.6);
        mouth = `<path d="M${cx - 6 * k} ${my - 1} Q${cx} ${my + 6 * k} ${cx + 6 * k} ${my - 1}" stroke="${ink}" stroke-width="${2 * k}" fill="none" stroke-linecap="round"/>`;
        break;
      case "reflechit":
        eyes = dot(lx, ey, 1.4 * k, -1.6 * k) + dot(rx, ey, 1.4 * k, -1.6 * k);
        brows = brow(lx, by + 1, 0) + `<path d="M${rx - 4 * k} ${by - 1} Q${rx} ${by - 4.5 * k} ${rx + 4 * k} ${by - 1.5}" stroke="${ink}" stroke-width="${1.9 * k}" fill="none" stroke-linecap="round"/>`;
        mouth = `<path d="M${cx - 3 * k} ${my + 1} Q${cx + 1 * k} ${my - 0.5} ${cx + 4.5 * k} ${my + 0.5}" stroke="${ink}" stroke-width="${2 * k}" fill="none" stroke-linecap="round"/>`;
        break;
      case "content":
        eyes = arcEye(lx, ey) + arcEye(rx, ey);
        brows = brow(lx, by - 1, 0.4) + brow(rx, by - 1, -0.4);
        mouth = `<path d="M${cx - 7 * k} ${my - 2} Q${cx} ${my + 7.5 * k} ${cx + 7 * k} ${my - 2}" stroke="${ink}" stroke-width="${2.1 * k}" fill="none" stroke-linecap="round"/>`;
        break;
      case "felicite":
        eyes = arcEye(lx, ey) + arcEye(rx, ey);
        brows = brow(lx, by - 2.5, 0.8) + brow(rx, by - 2.5, -0.8);
        mouth = `<path d="M${cx - 7 * k} ${my - 2.5} Q${cx} ${my - 1.5} ${cx + 7 * k} ${my - 2.5} Q${cx + 5 * k} ${my + 8 * k} ${cx} ${my + 8 * k} Q${cx - 5 * k} ${my + 8 * k} ${cx - 7 * k} ${my - 2.5} Z" fill="${C.navyDark}" stroke="${ink}" stroke-width="${1.6 * k}" stroke-linejoin="round"/>
          <path d="M${cx - 3.5 * k} ${my + 5.5 * k} Q${cx} ${my + 3.2 * k} ${cx + 3.5 * k} ${my + 5.5 * k}" fill="${C.cheek}"/>`;
        break;
      case "avertit":
        eyes = dot(lx, ey) + dot(rx, ey);
        // sourcils inquiets (l'intérieur relevé), pas fâchés
        brows = `<path d="M${lx - 4 * k} ${by + 1.5} L${lx + 3.5 * k} ${by - 2}" stroke="${ink}" stroke-width="${1.9 * k}" stroke-linecap="round"/>
          <path d="M${rx - 3.5 * k} ${by - 2} L${rx + 4 * k} ${by + 1.5}" stroke="${ink}" stroke-width="${1.9 * k}" stroke-linecap="round"/>`;
        mouth = `<path d="M${cx - 5 * k} ${my + 1} q${2.5 * k} ${-2.5 * k} ${5 * k} 0 t${5 * k} 0" stroke="${ink}" stroke-width="${2 * k}" fill="none" stroke-linecap="round"/>`;
        break;
    }
    const cheeks = opts.noCheeks
      ? ""
      : `<ellipse cx="${lx - 4 * k}" cy="${my - 3 * k}" rx="${3.6 * k}" ry="${2.2 * k}" fill="${C.cheek}" opacity=".55"/><ellipse cx="${rx + 4 * k}" cy="${my - 3 * k}" rx="${3.6 * k}" ry="${2.2 * k}" fill="${C.cheek}" opacity=".55"/>`;
    return cheeks + `<g class="m-eyes">${eyes}</g>` + brows + mouth + extra;
  }

  // ---------- A : « Le moussaillon » (rond, marinière, loupe) ----------
  function A(expr) {
    const sl = C.navy; // manches de la vareuse
    const shL = [44, 96], shR = [76, 96];
    const P = {
      accueil: { l: [36, 126], r: [100, 64], lb: -6, rb: 10, lItem: "loupe", rWave: true },
      reflechit: { l: [56, 82], r: [86, 126], lb: -16, rb: 6, lItem: null, rItem: "loupe" },
      content: { l: [38, 124], r: [84, 124], lb: -6, rb: 6, rItem: "loupe" },
      felicite: { l: [22, 62], r: [98, 62], lb: -10, rb: 10, lThumb: true, rThumb: true },
      avertit: { l: [36, 126], r: [96, 70], lb: -6, rb: 10, rFinger: true, lItem: "loupe" },
      // Découverte d'une espèce : il lève sa loupe bien haut
      decouvre: { l: [34, 120], r: [100, 60], lb: -6, rb: 12, rItem: "loupeHaut", lThumb: true },
    }[expr];
    let s = `<ellipse cx="60" cy="146" rx="30" ry="4" fill="${C.ink}" opacity=".12"/>`;
    // jambes / bottes
    s += `<path d="M46 132 L46 143 L57 143 L57 132 Z M63 132 L63 143 L74 143 L74 132 Z" fill="${C.greenDark}" stroke="${C.ink}" stroke-width="${S}" stroke-linejoin="round"/>`;
    // corps : vareuse rayée
    s += `<defs><clipPath id="a-body-${expr}"><path d="M40 98 C40 88 50 84 60 84 C70 84 80 88 80 98 L83 134 L37 134 Z"/></clipPath></defs>`;
    s += `<path d="M40 98 C40 88 50 84 60 84 C70 84 80 88 80 98 L83 134 L37 134 Z" fill="${C.cream}"/>`;
    s += `<g clip-path="url(#a-body-${expr})" fill="${C.navy}">${[91, 98, 105].map((y) => `<rect x="30" y="${y}" width="60" height="3"/>`).join("")}</g>`;
    s += `<path d="M40 98 C40 88 50 84 60 84 C70 84 80 88 80 98 L83 134 L37 134 Z" fill="none" stroke="${C.ink}" stroke-width="${S}" stroke-linejoin="round"/>`;
    // salopette de pêcheur par-dessus la marinière (bretelles, bavette, poche + calepin)
    s += `<path d="M42 106 L78 106 L83 134 L37 134 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="${S}" stroke-linejoin="round"/>`;
    s += `<path d="M47 106 L45 88 M73 106 L75 88" stroke="${C.ink}" stroke-width="6.5" stroke-linecap="round"/><path d="M47 106 L45 88 M73 106 L75 88" stroke="${C.green}" stroke-width="3.5" stroke-linecap="round"/>`;
    s += `<circle cx="47" cy="104" r="1.8" fill="${C.cream}" stroke="${C.ink}" stroke-width="1"/><circle cx="73" cy="104" r="1.8" fill="${C.cream}" stroke="${C.ink}" stroke-width="1"/>`;
    s += `<rect x="61" y="108" width="7" height="10" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.1" transform="rotate(8 64 113)"/><path d="M56 112 L72 112 L71 124 L57 124 Z" fill="${C.greenDark}" stroke="${C.ink}" stroke-width="${S * 0.8}" stroke-linejoin="round"/>`;
    // bras
    s += arm(shL[0], shL[1], P.l[0], P.l[1], sl, P.lb) + arm(shR[0], shR[1], P.r[0], P.r[1], sl, P.rb);
    // tête
    s += `<path d="M30 54 C30 34 44 24 60 24 C76 24 90 34 90 54 C90 72 77 84 60 84 C43 84 30 72 30 54 Z" fill="${C.skin}" stroke="${C.ink}" stroke-width="${S}"/>`;
    s += `<ellipse cx="29.5" cy="57" rx="4" ry="6" fill="${C.skin}" stroke="${C.ink}" stroke-width="${S}"/><ellipse cx="90.5" cy="57" rx="4" ry="6" fill="${C.skin}" stroke="${C.ink}" stroke-width="${S}"/>`;
    // bonnet : calotte + revers côtelé
    s += `<path d="M31 44 C31 22 45 12 60 12 C75 12 89 22 89 44 Z" fill="${C.teal}" stroke="${C.ink}" stroke-width="${S}" stroke-linejoin="round"/>`;
    s += `<rect x="28" y="38" width="64" height="11" rx="2.5" fill="${C.teal}" stroke="${C.ink}" stroke-width="${S}"/>`;
    s += `<path d="${[34, 40, 46, 52, 58, 64, 70, 76, 82, 88].map((x) => `M${x} 40.5 L${x} 46.5`).join(" ")}" stroke="${C.ink}" stroke-width="1" opacity=".45"/>`;
    s += `<path d="M44 20 Q52 15 60 16" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".5"/>`;
    // visage
    s += face(expr === "decouvre" ? "felicite" : expr, 60, 60, 10.5, 1.05);
    // nez
    s += `<path d="M58.5 66 Q60 68.5 62 66" stroke="${C.skinShade}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    // mains + objets
    if (P.lItem === "loupe") s += loupe(P.l[0], P.l[1], -20);
    if (P.rItem === "loupe") s += loupe(P.r[0], P.r[1], 25);
    if (P.rItem === "loupeHaut") s += loupe(P.r[0], P.r[1], 12, 12);
    s += P.lThumb ? thumb(P.l[0], P.l[1]) : hand(P.l[0], P.l[1]);
    s += P.rThumb ? thumb(P.r[0], P.r[1]) : hand(P.r[0], P.r[1], P.rFinger);
    if (P.rWave) s += `<path d="M106 54 q3 4 0 8 M110 51 q4 6 0 12" stroke="${C.teal}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    if (expr === "felicite") s += stars([[12, 44, 0.9], [106, 40, 1.1], [100, 22, 0.7]]);
    if (expr === "decouvre") s += stars([[14, 50, 0.8], [116, 22, 1], [84, 14, 0.7]]);
    if (expr === "reflechit") s += `<circle cx="96" cy="36" r="2" fill="${C.teal}"/><circle cx="102" cy="27" r="3" fill="${C.teal}"/><circle cx="110" cy="16" r="4.2" fill="${C.teal}"/>`;
    if (expr === "avertit") s += `<path d="M14 40 L14 52 M14 57 L14 58" stroke="${C.teal}" stroke-width="3.4" stroke-linecap="round"/>`;
    return s;
  }

  const VARIANTS = { A };
  const EXPRESSIONS = ["accueil", "reflechit", "content", "felicite", "avertit", "decouvre"];
  const LABELS = { accueil: "Accueil", reflechit: "Réfléchit", content: "Content", felicite: "Félicite", avertit: "Avertit", decouvre: "Découvre" };

  // Ids uniques : le même dessin peut apparaître deux fois dans la page.
  let n = 0;
  function svg(expr, cls = "") {
    const id = `m${++n}`;
    const body = A(expr).replaceAll(`a-body-${expr}`, `a-body-${id}`);
    return `<svg class="mascot ${cls}" viewBox="0 0 120 150" aria-hidden="true" focusable="false">${body}</svg>`;
  }
  return { svg, EXPRESSIONS, LABELS, NAME };
})();
