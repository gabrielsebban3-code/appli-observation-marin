/*
 * Animations de l'appli, sans librairie : l'API d'animation du navigateur
 * (element.animate) et quelques classes de css/motion.css.
 * Toutes les valeurs (durées, courbes, amplitudes) sont lues dans
 * css/motion.css : on ne règle rien ici.
 * Si le téléphone demande moins d'animation, chaque fonction fait un simple
 * fondu (opacité seule).
 */
const Motion = (() => {
  const root = document.documentElement;
  const mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  const reduced = () => mq.matches;
  const canAnimate = typeof Element !== "undefined" && "animate" in Element.prototype;

  // Lecture d'un token de css/motion.css. Lu une fois puis gardé : relire
  // le style à chaque animation forcerait un recalcul de toute la page.
  let cache = null;
  const tok = (name) => {
    if (!cache) cache = getComputedStyle(root);
    if (!(name in tokCache)) tokCache[name] = cache.getPropertyValue(name).trim();
    return tokCache[name];
  };
  let tokCache = {};
  // Le réglage « réduire les animations » change les tokens : on relit.
  if (mq.addEventListener) mq.addEventListener("change", () => { cache = null; tokCache = {}; });
  const ms = (name) => {
    const v = tok(name);
    return v.endsWith("ms") ? parseFloat(v) : v.endsWith("s") ? parseFloat(v) * 1000 : parseFloat(v) || 0;
  };
  const num = (name, fallback) => {
    const v = parseFloat(tok(name));
    return isNaN(v) ? fallback : v;
  };

  function run(el, keyframes, options) {
    if (!canAnimate || !el) return Promise.resolve();
    try {
      const a = el.animate(keyframes, options);
      return a.finished.catch(() => {});
    } catch (e) {
      return Promise.resolve();
    }
  }

  // Relance une animation CSS posée par classe.
  function restartClass(el, ...cls) {
    if (!el) return;
    el.classList.remove(...cls);
    void el.offsetWidth; // nouveau départ de l'animation
    el.classList.add(...cls);
    const done = (e) => {
      if (e.target !== el) return;
      el.classList.remove(...cls);
      el.removeEventListener("animationend", done);
      el.removeEventListener("animationcancel", done);
    };
    el.addEventListener("animationend", done);
    el.addEventListener("animationcancel", done);
  }

  // Règle 1 : l'élément touché confirme l'action réussie (pulsation + anneau).
  function pulse(el, ringColor) {
    if (!el) return;
    if (ringColor) el.style.setProperty("--ring", ringColor);
    restartClass(el, "m-pulse", "m-pulse-ring");
  }

  // Point d'origine (en px dans la boîte) : le centre du bouton déclencheur.
  function originFrom(box, from) {
    const r = from && (from.getBoundingClientRect ? from.getBoundingClientRect() : from);
    if (!r || !r.width) return "50% 100%";
    const b = box.getBoundingClientRect();
    return `${Math.round(r.left + r.width / 2 - b.left)}px ${Math.round(r.top + r.height / 2 - b.top)}px`;
  }

  // Règles 2 et 4 : la fenêtre grandit depuis le bouton qui l'a ouverte,
  // avec un léger dépassement à l'arrivée. Le fond sombre fait un fondu.
  function growFrom(box, from, backdrop) {
    const d = ms("--motion-base");
    if (backdrop) run(backdrop, [{ opacity: 0 }, { opacity: 1 }], { duration: d, easing: tok("--ease-out") });
    if (reduced()) return run(box, [{ opacity: 0 }, { opacity: 1 }], { duration: d, easing: tok("--ease-out") });
    box.style.transformOrigin = originFrom(box, from);
    return run(box, [{ opacity: 0, scale: num("--scale-grow", 0.9) }, { opacity: 1, scale: 1 }], { duration: d, easing: tok("--ease-elastic") });
  }

  // À la fermeture, elle rétrécit vers ce même point, sans rebond.
  function shrinkTo(box, from, backdrop) {
    const d = ms("--motion-base");
    if (backdrop) run(backdrop, [{ opacity: 1 }, { opacity: 0 }], { duration: d, easing: tok("--ease-in"), fill: "forwards" });
    if (reduced()) return run(box, [{ opacity: 1 }, { opacity: 0 }], { duration: d, easing: tok("--ease-in"), fill: "forwards" });
    box.style.transformOrigin = originFrom(box, from);
    return run(box, [{ opacity: 1, scale: 1 }, { opacity: 0, scale: num("--scale-grow", 0.9) }], { duration: d, easing: tok("--ease-in"), fill: "forwards" });
  }

  // Ouvre une fenêtre (élément [hidden]) en la faisant grandir depuis « from ».
  // Garde le point d'origine pour la refermer au même endroit.
  function openPanel(panel, box, from) {
    panel._motionFrom = from && from.getBoundingClientRect ? from.getBoundingClientRect() : from || null;
    panel._motionClosing = null;
    panel.style.pointerEvents = "";
    panel.hidden = false;
    // La fermeture précédente a pu laisser l'état final (opacité 0).
    (box.getAnimations ? box.getAnimations() : []).forEach((a) => a.cancel());
    (panel.getAnimations ? panel.getAnimations() : []).forEach((a) => a.cancel());
    return growFrom(box, from, panel);
  }

  function closePanel(panel, box) {
    if (panel.hidden) return Promise.resolve();
    if (panel._motionClosing) return panel._motionClosing;
    panel.style.pointerEvents = "none"; // pas de double toucher pendant la fermeture
    const p = shrinkTo(box, panel._motionFrom, panel).then(() => {
      if (panel._motionClosing !== p) return; // rouverte entre-temps
      panel.hidden = true;
      panel.style.pointerEvents = "";
      panel._motionClosing = null;
      (box.getAnimations ? box.getAnimations() : []).forEach((a) => a.cancel());
      (panel.getAnimations ? panel.getAnimations() : []).forEach((a) => a.cancel());
    });
    panel._motionClosing = p;
    return p;
  }

  // Règle 4 : un élément qui arrive (message en bas, rappel) monte et
  // dépasse à peine ; il repart en ease-in, sans rebond.
  function enter(el) {
    const d = ms("--motion-base");
    if (reduced()) return run(el, [{ opacity: 0 }, { opacity: 1 }], { duration: d, easing: tok("--ease-out") });
    const y = tok("--toast-rise") || "14px";
    return run(el, [{ opacity: 0, translate: `0 ${y}` }, { opacity: 1, translate: "0 0" }], { duration: d, easing: tok("--ease-elastic") });
  }
  function leave(el) {
    const d = ms("--motion-base");
    if (reduced()) return run(el, [{ opacity: 1 }, { opacity: 0 }], { duration: d, easing: tok("--ease-in"), fill: "forwards" });
    const y = tok("--toast-rise") || "14px";
    return run(el, [{ opacity: 1, translate: "0 0" }, { opacity: 0, translate: `0 ${y}` }], { duration: d, easing: tok("--ease-in"), fill: "forwards" });
  }

  // Règle 7 : changement d'onglet, fondu très court, aucun mouvement.
  function fadeIn(el, token = "--motion-instant") {
    return run(el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms(token), easing: tok("--ease-out") });
  }

  // Règle 5 : révélation par masque. dir "x" = de gauche à droite (photo,
  // dessin), "y" = de haut en bas (rubrique dépliée, plus court).
  function reveal(el, dir = "x") {
    if (!el) return;
    restartClass(el, dir === "y" ? "m-reveal-y" : "m-reveal-x");
  }

  // Barre de progression : le masque ne dévoile que la partie gagnée.
  // Rien ne bouge si la valeur n'a pas changé depuis la dernière fois.
  const lastBars = new Map();
  function bar(el, key, pct) {
    if (!el) return;
    const before = lastBars.get(key);
    lastBars.set(key, pct);
    if (before === undefined || pct <= before || pct <= 0) return;
    const hidden = 100 - (before / pct) * 100;
    if (reduced()) return run(el, [{ opacity: 0.3 }, { opacity: 1 }], { duration: ms("--motion-reveal"), easing: tok("--ease-out") });
    run(el, [{ clipPath: `inset(0 ${hidden}% 0 0)` }, { clipPath: "inset(0 0 0 0)" }], { duration: ms("--motion-reveal"), easing: tok("--ease-out") });
  }

  // Règle 6 : plusieurs éléments entrent en cascade, jamais tous ensemble.
  // Au-delà de --motion-stagger-max, les suivants entrent avec le dernier.
  // API native (pas de classe à relancer) : aucun recalcul forcé de la page.
  function stagger(els, startDelay = 0) {
    const step = ms("--motion-stagger");
    const max = num("--motion-stagger-max", 8);
    const d = ms("--motion-base");
    const rise = tok("--rise-stagger") || "0px";
    const kf = reduced() ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, translate: `0 ${rise}` }, { opacity: 1, translate: "0 0" }];
    [...els].forEach((el, i) => run(el, kf, { duration: d, delay: startDelay + Math.min(i, max - 1) * step, easing: tok("--ease-out"), fill: "backwards" }));
  }

  // Règle 10 : sur iPhone, Safari n'affiche l'état « pressé » (:active)
  // que si la page écoute le toucher. Écouteur passif : ne gêne pas le défilement.
  document.addEventListener("touchstart", () => {}, { passive: true });

  return { reduced, ms, pulse, growFrom, shrinkTo, openPanel, closePanel, enter, leave, fadeIn, reveal, bar, stagger };
})();
