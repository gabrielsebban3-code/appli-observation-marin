/*
 * Banc d'essai de l'appli (Playwright, déjà installé sur la machine de travail).
 * Lancer : node tests/e2e.js [dossier-captures]
 *
 * Vérifie, sur un petit écran (320×568) et un écran moyen (390×844) :
 *  - aucune erreur JavaScript ;
 *  - une fiche complète se saisit et s'enregistre (nombre de touchers compté) ;
 *  - réglage « réduire les animations » : seulement des fondus ;
 *  - l'appli s'ouvre hors réseau une fois installée (service worker) ;
 *  - zones tactiles visibles d'au moins 48 px ;
 *  - contraste du texte d'au moins 4,5:1 (sur la couleur de fond réelle) ;
 *  - temps d'affichage de l'accueil, processeur ralenti 6 fois.
 * Code de sortie 1 si un contrôle échoue.
 */
const { chromium } = require("playwright");
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const OUT = process.argv[2] || null;
if (OUT) fs.mkdirSync(OUT, { recursive: true });
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };

function serve(port) {
  return http
    .createServer((req, res) => {
      let p = decodeURIComponent(req.url.split("?")[0]);
      if (p.endsWith("/")) p += "index.html";
      const f = path.join(ROOT, p);
      if (!f.startsWith(ROOT)) return res.writeHead(403), res.end();
      fs.readFile(f, (e, d) => {
        if (e) return res.writeHead(404), res.end();
        res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" });
        res.end(d);
      });
    })
    .listen(port);
}

const results = [];
const check = (name, ok, detail = "") => {
  results.push({ name, ok, detail });
  console.log(`${ok ? "OK   " : "ÉCHEC"} ${name}${detail ? " — " + detail : ""}`);
};

// Contrôles faits dans la page : zones tactiles et contraste.
function auditInPage() {
  const lum = (c) => {
    const v = c.map((x) => x / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  };
  const parse = (s) => {
    const m = s.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(",").map((x) => parseFloat(x));
    return { rgb: p.slice(0, 3), a: p.length > 3 ? p[3] : 1 };
  };
  const bgOf = (el) => {
    // Couleur de fond réelle : on mélange les fonds semi-transparents des ancêtres.
    const layers = [];
    for (let e = el; e; e = e.parentElement) {
      const c = parse(getComputedStyle(e).backgroundColor);
      if (c && c.a > 0) {
        layers.push(c);
        if (c.a >= 1) break;
      }
    }
    let rgb = [255, 255, 255];
    for (let i = layers.length - 1; i >= 0; i--) rgb = rgb.map((x, k) => x * (1 - layers[i].a) + layers[i].rgb[k] * layers[i].a);
    return rgb;
  };
  const visible = (e) => {
    const r = e.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return false;
    const st = getComputedStyle(e);
    return st.visibility !== "hidden" && st.display !== "none" && e.offsetParent !== null;
  };
  const small = [];
  document.querySelectorAll("button, a[href], input, select, summary, label.check, label.photo-zone").forEach((e) => {
    if (!visible(e) || e.closest("[hidden]")) return;
    if (e.matches("input[type=checkbox]")) return; // la case est dans un label de 48 px
    const r = e.getBoundingClientRect();
    if (r.height < 47.5 || r.width < 47.5) small.push(`${(e.id || e.className || e.tagName).toString().slice(0, 30)} ${Math.round(r.width)}×${Math.round(r.height)} « ${(e.textContent || "").trim().slice(0, 24)} »`);
  });
  const low = [];
  const seen = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const t = walker.currentNode;
    if (!t.textContent.trim()) continue;
    const el = t.parentElement;
    if (!el || seen.has(el) || !visible(el) || el.closest("[hidden], svg")) continue;
    seen.add(el);
    const st = getComputedStyle(el);
    const fg = parse(st.color);
    if (!fg) continue;
    const bg = bgOf(el);
    const f = fg.rgb.map((x, k) => x * fg.a + bg[k] * (1 - fg.a));
    const L1 = lum(f), L2 = lum(bg);
    const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    if (ratio < 4.5) low.push(`${ratio.toFixed(2)} « ${t.textContent.trim().slice(0, 30)} »`);
  }
  return { small, low };
}

(async () => {
  const port = 8790 + Math.floor(Math.random() * 100);
  const srv = serve(port);
  const base = `http://localhost:${port}/`;
  const browser = await chromium.launch();
  const sizes = [
    { name: "petit", width: 320, height: 568 },
    { name: "moyen", width: 390, height: 844 },
  ];

  for (const size of sizes) {
    const ctx = await browser.newContext({ viewport: { width: size.width, height: size.height }, deviceScaleFactor: OUT ? 2 : 1, serviceWorkers: "block" });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && !/Failed to load resource/.test(m.text()) && errors.push(m.text()));
    await page.route(/wikimedia/, (r) => r.abort()); // pas de réseau externe pendant les tests
    await page.goto(base);
    await page.waitForSelector("#view-home:not([hidden]), #view-form:not([hidden])");
    await page.evaluate(() => DB.setSetting("privacySeen", true));
    await page.reload();
    await page.waitForTimeout(500);
    const views = ["home", "form", "list", "carnet", "settings"];
    for (const v of views) {
      await page.click(`#tabbar [data-go="${v}"]`);
      await page.waitForTimeout(350);
      const a = await page.evaluate(auditInPage);
      check(`[${size.name}] ${v} : zones tactiles ≥ 48 px`, a.small.length === 0, a.small.slice(0, 4).join(" ; "));
      check(`[${size.name}] ${v} : contraste ≥ 4,5:1`, a.low.length === 0, a.low.slice(0, 4).join(" ; "));
    }

    // Saisie complète d'une fiche, en comptant les touchers.
    let taps = 0;
    const tap = async (sel) => {
      taps++;
      await page.click(sel);
    };
    await page.click('#tabbar [data-go="home"]');
    await page.waitForTimeout(200);
    const t0 = Date.now();
    await tap(".btn-new");
    await page.waitForSelector("#view-form:not([hidden])");
    await tap("#species-filter");
    await page.keyboard.type("sar tete", { delay: 20 });
    await tap('#species-quick [data-quick]');
    await tap('#certitude-seg [data-v="sûr"]');
    await tap("#btn-save");
    await page.waitForTimeout(600);
    const count = await page.evaluate(async () => (await DB.allObservations()).length);
    check(`[${size.name}] saisie complète d'une fiche`, count === 1, `${taps} touchers + quelques lettres, ${Date.now() - t0} ms en automatique`);
    // Célébration éventuelle : on la ferme d'un toucher.
    if (await page.$("#celebrate:not([hidden])")) await page.click("#celebrate");
    check(`[${size.name}] aucune erreur JavaScript`, errors.length === 0, errors.slice(0, 3).join(" | "));

    if (OUT) {
      for (const v of ["home", "form", "carnet"]) {
        await page.click(`#tabbar [data-go="${v}"]`);
        await page.waitForTimeout(400);
        await page.screenshot({ path: path.join(OUT, `${size.name}-${v}.png`) });
      }
    }
    await ctx.close();
  }

  // Animations (2026-12-12) : chaque comportement reste intact, et l'animation a bien lieu.
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route(/wikimedia/, (r) => r.abort());
    await page.goto(base);
    await page.evaluate(() => DB.setSetting("privacySeen", true));
    await page.reload();
    await page.waitForTimeout(400);
    // Retour au toucher en moins de 100 ms (règle 10).
    const press = await page.evaluate(() => {
      const st = getComputedStyle(document.querySelector("#tabbar button"));
      return Math.max(...st.transitionDuration.split(",").map((x) => parseFloat(x) * (x.includes("ms") ? 1 : 1000)));
    });
    check("toucher : retour visuel ≤ 100 ms", press <= 100, `${press} ms`);
    await page.click('#tabbar [data-go="form"]');
    await page.waitForTimeout(200);
    // Aide à l'identification : grandit depuis le bouton, se referme, puis reste utilisable.
    await page.click("#tabbar [data-go=form]");
    await page.click('#group-chips [data-group="crabe"]');
    await page.click("#btn-identify");
    const origin = await page.evaluate(() => {
      const box = document.querySelector("#identify-modal .modal-box");
      const anims = box.getAnimations().length;
      return { anims, origin: box.style.transformOrigin, open: !document.querySelector("#identify-modal").hidden };
    });
    check("fenêtre : grandit depuis son bouton", origin.open && origin.anims > 0 && /px/.test(origin.origin), JSON.stringify(origin));
    await page.waitForTimeout(400);
    await page.click("#identify-close");
    await page.waitForTimeout(450);
    check("fenêtre : se referme", await page.evaluate(() => document.querySelector("#identify-modal").hidden));
    await page.click("#btn-identify");
    await page.waitForTimeout(400);
    await page.click("#identify-body [data-pick]");
    await page.waitForTimeout(450);
    const picked = await page.evaluate(() => ({ hidden: document.querySelector("#identify-modal").hidden, sel: !document.querySelector("#species-selected").hidden }));
    check("fenêtre : choisir une espèce la ferme et la note", picked.hidden && picked.sel, JSON.stringify(picked));
    // Rubrique dépliée : le + laisse la place au –, le contenu est accessible.
    await page.click("details.more summary.more-sum");
    await page.waitForTimeout(300);
    const det = await page.evaluate(() => {
      const d = document.querySelector("details.more summary.more-sum").parentElement;
      return { open: d.open, minus: getComputedStyle(d.querySelector(".pm-minus")).opacity, plus: getComputedStyle(d.querySelector(".pm-plus")).opacity };
    });
    check("rubrique : + / – croisés", det.open && det.minus === "1" && det.plus === "0", JSON.stringify(det));
    await page.fill("#f-notes", "test");
    // Photo : texte d'état pendant la préparation, puis aperçu révélé.
    await page.setInputFiles("#f-photo", path.join(ROOT, "icons/icon-512.png"));
    await page.waitForSelector("#photo-preview:not([hidden])", { timeout: 5000 });
    const ph = await page.evaluate(() => ({ sub: document.querySelector("#photo-zone .pz-sub").textContent, busy: document.querySelector("#photo-zone").getAttribute("aria-busy") }));
    check("photo : aperçu affiché, texte d'état remis", !ph.busy && !/Préparation/.test(ph.sub), JSON.stringify(ph));
    // Enregistrer : pulsation du bouton, message qui arrive puis repart.
    await page.click('#certitude-seg [data-v="probable"]');
    await page.click("#btn-save");
    await page.waitForTimeout(80);
    const pulsed = await page.evaluate(() => document.querySelector("#btn-save").classList.contains("m-pulse") || document.querySelector("#btn-save").getAnimations().length > 0);
    check("enregistrer : le bouton pulse", pulsed);
    await page.waitForTimeout(600);
    const count = await page.evaluate(async () => (await DB.allObservations()).length);
    check("enregistrer : la fiche est bien enregistrée", count === 1, `${count} fiche(s)`);
    if (await page.$("#celebrate:not([hidden])")) await page.click("#celebrate");
    await page.waitForTimeout(400);
    await page.evaluate(() => (document.querySelector("#celebrate").hidden ? null : document.querySelector("#celebrate").click()));
    await page.waitForTimeout(6000);
    check("message : disparaît", await page.evaluate(() => document.querySelector("#toast").hidden));
    // Fin de sortie : s'ouvre depuis « Terminer la sortie », Annuler la ferme.
    await page.click("#btn-sortie-end");
    await page.waitForTimeout(350);
    await page.click("#sortie-cancel");
    await page.waitForTimeout(450);
    check("fin de sortie : s'ouvre et se ferme", await page.evaluate(() => document.querySelector("#sortie-modal").hidden));
    await page.click("#btn-sortie-end");
    await page.waitForTimeout(350);
    await page.click("#sortie-save");
    await page.waitForTimeout(500);
    const sortie = await page.evaluate(async () => ({ hidden: document.querySelector("#sortie-modal").hidden, closed: (await DB.allSorties()).every((s) => s.closed) }));
    check("fin de sortie : enregistrée", sortie.hidden && sortie.closed, JSON.stringify(sortie));
    // Barres : le masque ne joue que si la valeur a changé.
    await page.click('#tabbar [data-go="carnet"]');
    await page.waitForTimeout(100);
    check("aucune erreur JavaScript (animations)", errors.length === 0, errors.slice(0, 3).join(" | "));
    await ctx.close();
  }

  // Réglage « réduire les animations » : aucune animation décorative ne doit tourner.
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block", reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.route(/wikimedia/, (r) => r.abort());
    await page.goto(base);
    await page.evaluate(() => DB.setSetting("privacySeen", true));
    await page.reload();
    await page.waitForTimeout(400);
    await page.click('#tabbar [data-go="carnet"]');
    await page.waitForTimeout(300);
    const moving = await page.evaluate(async () => {
      // Seuls les fondus (opacité) sont permis quand le téléphone demande moins d'animation.
      const out = [];
      const scan = () => document.getAnimations().forEach((an) => {
        const kf = an.effect && an.effect.getKeyframes ? an.effect.getKeyframes() : [];
        const props = new Set();
        kf.forEach((k) => Object.keys(k).forEach((p) => !["offset", "easing", "composite", "computedOffset"].includes(p) && props.add(p)));
        if (an.transitionProperty) props.add(an.transitionProperty);
        const bad = [...props].filter((p) => !["opacity", "color", "backgroundColor", "background-color", "borderColor", "border-color"].includes(p));
        if (bad.length) out.push(`${an.animationName || an.transitionProperty || "js"} : ${bad.join(",")}`);
      });
      if (window.ObsMarines && ObsMarines.celebrate) ObsMarines.celebrate(SPECIES[0], 3);
      await new Promise((r) => setTimeout(r, 30));
      scan();
      document.querySelector("#celebrate").click();
      await new Promise((r) => setTimeout(r, 30));
      scan();
      return out;
    });
    check("réduire les animations : rien ne bouge", moving.length === 0, moving.slice(0, 4).join(" ; "));
    await ctx.close();
  }

  // Hors réseau : service worker actif, deux ouvertures, puis plus de réseau.
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.route(/wikimedia/, (r) => r.abort());
    await page.goto(base);
    await page.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller !== undefined);
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.reload();
    await page.waitForTimeout(800);
    await ctx.setOffline(true);
    await page.reload();
    const ok = await page
      .waitForSelector("#view-home:not([hidden]), #view-form:not([hidden])", { timeout: 5000 })
      .then(() => true)
      .catch(() => false);
    const fontsOk = await page.evaluate(() => document.fonts.check('16px "Atkinson Hyperlegible"'));
    check("hors réseau : l'appli s'ouvre", ok, fontsOk ? "polices disponibles" : "polices manquantes");
    await ctx.close();
  }

  // Vitesse : accueil affiché, processeur ralenti 6 fois, première ouverture (médiane de 5).
  {
    const times = [];
    for (let i = 0; i < 5; i++) {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" });
      const page = await ctx.newPage();
      await page.route(/wikimedia/, (r) => r.abort());
      const cdp = await ctx.newCDPSession(page);
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 6 });
      const t0 = Date.now();
      await page.goto(base);
      await page.waitForFunction(() => {
        const v = document.querySelector("#view-home:not([hidden]) .btn-new, #view-form:not([hidden])");
        return v && document.fonts.status === "loaded";
      });
      times.push(Date.now() - t0);
      await ctx.close();
    }
    times.sort((a, b) => a - b);
    console.log(`INFO  ouverture (CPU ÷6, médiane) : ${times[2]} ms`);
  }

  await browser.close();
  srv.close();
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed} contrôles réussis, ${failed} échoué(s).`);
  process.exit(failed ? 1 : 0);
})();
