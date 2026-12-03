/*
 * Banc d'essai de l'appli (Playwright, déjà installé sur la machine de travail).
 * Lancer : node tests/e2e.js [dossier-captures]
 *
 * Vérifie, sur un petit écran (320×568) et un écran moyen (390×844) :
 *  - aucune erreur JavaScript ;
 *  - une fiche complète se saisit et s'enregistre (nombre de touchers compté) ;
 *  - la planche de l'espèce s'ouvre, se lit et se ferme ;
 *  - glisser le doigt change d'onglet, sauf depuis un champ ;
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
    // Planche de l'espèce notée : ouverture, contrôles, fermeture.
    await page.click('#tabbar [data-go="carnet"]');
    await page.waitForTimeout(350);
    await page.click(".carnet-card.found");
    await page.waitForTimeout(400);
    {
      const a = await page.evaluate(auditInPage);
      check(`[${size.name}] planche : zones tactiles ≥ 48 px`, a.small.length === 0, a.small.slice(0, 4).join(" ; "));
      check(`[${size.name}] planche : contraste ≥ 4,5:1`, a.low.length === 0, a.low.slice(0, 4).join(" ; "));
      await page.click(".plate-close");
      check(`[${size.name}] planche : se ferme`, await page.evaluate(() => document.querySelector("#plate").hidden));
    }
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

  // Glisser le doigt pour changer d'onglet ; jamais depuis un champ de saisie.
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block", hasTouch: true, isMobile: true });
    const page = await ctx.newPage();
    await page.route(/wikimedia/, (r) => r.abort());
    await page.goto(base);
    await page.evaluate(() => DB.setSetting("privacySeen", true));
    await page.reload();
    await page.waitForTimeout(400);
    const swipe = (sel, dx) =>
      page.evaluate(
        ([sel, dx]) => {
          const el = document.querySelector(sel);
          const r = el.getBoundingClientRect();
          const x = r.left + r.width / 2, y = r.top + Math.min(r.height / 2, 40);
          const mk = (cx) => new Touch({ identifier: 1, target: el, clientX: cx, clientY: y });
          el.dispatchEvent(new TouchEvent("touchstart", { bubbles: true, cancelable: true, touches: [mk(x)], changedTouches: [mk(x)] }));
          for (let k = 1; k <= 6; k++) el.dispatchEvent(new TouchEvent("touchmove", { bubbles: true, cancelable: true, touches: [mk(x + (dx * k) / 6)], changedTouches: [mk(x + (dx * k) / 6)] }));
          el.dispatchEvent(new TouchEvent("touchend", { bubbles: true, touches: [], changedTouches: [mk(x + dx)] }));
        },
        [sel, dx]
      );
    const cur = () => page.evaluate(() => document.querySelector("#tabbar button.active").dataset.go);
    await page.click('#tabbar [data-go="home"]');
    await swipe("#view-home .scene", -150);
    await page.waitForTimeout(400);
    const a = await cur();
    await swipe("#view-form h2", -150);
    await page.waitForTimeout(400);
    const b = await cur();
    await swipe("#view-list", 150);
    await page.waitForTimeout(400);
    const c = await cur();
    await swipe("#species-filter", -150);
    await page.waitForTimeout(400);
    const d = await cur();
    check("glisser : accueil → saisie → fiches → saisie", a === "form" && b === "list" && c === "form", `${a}, ${b}, ${c}`);
    check("glisser : ignoré depuis un champ de saisie", d === "form", d);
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
    const moving = await page.evaluate(() => {
      ObsMarines.stampSaved("Noté");
      const sp = SPECIES[0];
      ObsMarines.celebrate(sp, 3);
      const out = [];
      document.querySelectorAll("*").forEach((e) => {
        const st = getComputedStyle(e);
        // « -still » : simple fondu d'opacité, sans mouvement (autorisé).
        if (st.animationName && st.animationName !== "none" && !/-still$/.test(st.animationName) && parseFloat(st.animationDuration) > 0.01) out.push(`${e.tagName.toLowerCase()}.${e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className} (${st.animationName})`);
      });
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
