/* Interface de l'appli. Aucune bibliothèque externe, aucun outil de compilation. */
(() => {
  const APP_VERSION = "1.9.0";
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const TITLES = {
    home: "Accueil",
    onboarding: "Observations marines",
    list: "Mes fiches",
    form: "Nouvelle observation",
    carnet: "Mon carnet d'espèces",
    settings: "Réglages",
  };

  const state = {
    role: null, // "plongee" | "peche" | "both"
    precision: 0.05,
    editing: null, // observation en cours d'édition (ou null pour une nouvelle)
    draft: null, // valeurs de la fiche en cours
    photoBlob: null, // nouvelle photo choisie
    photoRemoved: false,
    identify: null, // état du questionnaire
  };

  // ---------- Utilitaires ----------
  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  function uid() {
    if (crypto.randomUUID) return crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
    });
  }

  function localDatetimeValue(d = new Date()) {
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function numOrNull(v) {
    if (v === "" || v === null || v === undefined) return null;
    const n = Number(v);
    return isNaN(n) ? null : n;
  }

  function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d)) return iso;
    return d.toLocaleString("fr-FR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  }

  let toastTimer = null;
  // expr : expression du personnage à côté du message (seulement aux moments clés)
  function toast(html, ms = 3500, expr = null) {
    const t = $("#toast");
    t.classList.toggle("with-mascot", !!expr);
    t.innerHTML = expr ? `${Mascot.svg(expr)}<span>${html}</span>` : html;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), ms);
  }
  // Un toucher sur le message le ferme : il ne doit jamais gêner la saisie.
  $("#toast").addEventListener("click", () => ($("#toast").hidden = true));

  function groupOf(id) {
    return GROUPS.find((g) => g.id === id);
  }
  function gc(groupId) {
    return `--gc: var(--g-${groupId || "autre"})`;
  }

  function updateLevel(points) {
    const L = Scoring.level(points);
    const chip = $("#level-chip");
    if (chip) {
      chip.textContent = `Niv. ${L.rank} · ${L.name}`;
      chip.hidden = false;
    }
    $("#level-name").textContent = `Niveau ${L.rank} · ${L.name}`;
    $("#level-next").textContent = L.next ? `${points} / ${L.next.min} pts` : `${points} pts`;
    $("#level-bar").style.width = `${Math.round(L.progress * 100)}%`;
  }

  // Nouvelle espèce : planche du carnet, le dessin se colore, Gabriel lève sa loupe.
  function celebrate(sp, points) {
    const box = $("#celebrate");
    box.style.cssText = gc(sp.group);
    box.innerHTML = `
      <div class="reveal" role="dialog" aria-label="Nouvelle espèce dans ton carnet">
        <p class="hand reveal-kicker">Nouvelle espèce dans ton carnet !</p>
        <div class="reveal-art">
          <div class="art">${Drawings.forSpecies(sp, "colorin")}</div>
          ${Mascot.svg("decouvre", "pop")}
        </div>
        <div class="label reveal-label"><span class="sp-fr">${esc(sp.fr)}</span><span class="latin">${esc(sp.sci)}</span></div>
        <div class="reveal-tags">${speciesBadges(sp)}</div>
        <span class="stamp stamp-pts"><b>+${points}</b><small>points</small></span>
        <p class="muted small reveal-close">Touche pour continuer</p>
      </div>`;
    box.hidden = false;
    vibrate(30);
    const close = () => { box.hidden = true; box.innerHTML = ""; box.removeEventListener("click", close); };
    box.addEventListener("click", close);
    setTimeout(close, 6000);
  }

  // Petit retour au toucher (Android ; iPhone l'ignore). Jamais de son.
  // Petite vibration. Android : navigator.vibrate. iPhone (Safari 18 et plus) n'a
  // pas cette fonction : on touche un interrupteur caché (<input switch>), ce qui
  // donne un léger retour haptique. Doit être appelé pendant un geste de l'utilisateur.
  let hapticLabel = null;
  function vibrate(ms) {
    try {
      if (navigator.vibrate) return void navigator.vibrate(ms);
      if (!hapticLabel) {
        hapticLabel = document.createElement("label");
        hapticLabel.className = "haptic";
        hapticLabel.setAttribute("aria-hidden", "true");
        hapticLabel.innerHTML = '<input type="checkbox" switch tabindex="-1">';
        document.body.appendChild(hapticLabel);
      }
      hapticLabel.click();
    } catch (e) {
      /* rien */
    }
  }

  // Tampon posé à l'enregistrement : décoratif, ne bloque rien, disparaît seul.
  function stampSaved(text) {
    const el = document.createElement("div");
    el.className = "save-stamp";
    el.setAttribute("aria-hidden", "true");
    el.textContent = text;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1300);
  }


  // Photo de référence (Wikimedia Commons) ; à défaut, le dessin de la forme.
  function refPhoto(sp, cls = "") {
    const ph = typeof PHOTOS !== "undefined" && PHOTOS[sp.id];
    if (!ph) return `<span class="ref-photo is-drawing ${cls}">${Drawings.forSpecies(sp)}</span>`;
    return `<span class="ref-photo ${cls}"><img src="${ph.thumb}" crossorigin="anonymous" referrerpolicy="no-referrer" alt="" loading="lazy" decoding="async" data-sp="${sp.id}"></span>`;
  }

  function photoCredit(sp) {
    const ph = typeof PHOTOS !== "undefined" && PHOTOS[sp.id];
    if (!ph) return "";
    return `<a class="credit" href="${ph.page}" target="_blank" rel="noopener">Photo : ${esc(ph.author || "voir Wikimedia Commons")} · ${esc(ph.license)}</a>`;
  }

  // Si une photo ne charge pas (hors ligne avant la première visite), on montre le dessin.
  document.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (!(img instanceof HTMLImageElement) || !img.dataset.sp) return;
      // Sur la planche, pas de second dessin : on retire simplement la photo.
      const fig = img.closest(".plate-photo");
      if (fig) return fig.remove();
      const box = img.parentElement;
      box.classList.add("is-drawing");
      box.innerHTML = Drawings.forSpecies(SPECIES_BY_ID[img.dataset.sp]);
    },
    true
  );

  function speciesBadges(sp) {
    if (!sp) return "";
    let b = "";
    if (sp.protected) b += `<span class="tag tag-protected" title="${esc(sp.protected)}">Protégée</span>`;
    if (sp.alien) b += `<span class="tag tag-alien">Non indigène</span>`;
    return b;
  }

  // Redimensionne une photo pour économiser la place sur le téléphone.
  async function resizePhoto(file, max = 1600) {
    try {
      const img = await new Promise((resolve, reject) => {
        const i = new Image();
        i.onload = () => resolve(i);
        i.onerror = reject;
        i.src = URL.createObjectURL(file);
      });
      const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(img.src);
      const blob = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.85));
      return blob || null;
    } catch {
      // On ne garde jamais le fichier d'origine : il contient souvent la position GPS exacte.
      return null;
    }
  }

  // ---------- Sorties ----------
  // Une sortie regroupe les observations d'une même plongée ou partie de pêche.
  // Elle est créée toute seule à la première fiche, et se ferme quand on la
  // termine, quand on change de type de sortie, ou 6 h après la dernière fiche.
  const SORTIE_GAP_MS = 6 * 3600 * 1000;

  async function loadOpenSortie() {
    const id = await DB.getSetting("openSortieId");
    let s = id ? await DB.getSortie(id) : null;
    if (s && !s.closed && Date.now() - new Date(s.last || s.debut).getTime() > SORTIE_GAP_MS) {
      s.closed = true;
      s.fin = s.fin || s.last || s.debut;
      await DB.putSortie(s);
    }
    state.sortie = s && !s.closed ? s : null;
    if (!state.sortie && id) await DB.setSetting("openSortieId", null);
    return state.sortie;
  }

  async function attachToSortie(obs) {
    let s = await loadOpenSortie();
    const t = obs.datetime || localDatetimeValue();
    if (s && (s.mode !== obs.mode || Math.abs(new Date(t) - new Date(s.last || s.debut)) > SORTIE_GAP_MS)) {
      s.closed = true;
      s.fin = s.fin || s.last || s.debut;
      await DB.putSortie(s);
      s = null;
    }
    if (!s) {
      s = { id: uid(), mode: obs.mode, debut: t, last: t, closed: false, lat: obs.lat, lon: obs.lon, gpsAccuracy: obs.gpsAccuracy ?? null, createdAt: new Date().toISOString() };
    } else {
      if (t < s.debut) s.debut = t;
      if (t > (s.last || "")) s.last = t;
    }
    await DB.putSortie(s);
    await DB.setSetting("openSortieId", s.id);
    state.sortie = s;
    return s.id;
  }

  async function sortieCount(id) {
    return (await DB.allObservations()).filter((o) => o.sortieId === id).length;
  }

  function hourLabel(dt) {
    const d = new Date(dt);
    return isNaN(d) ? "" : `${d.getHours()} h ${String(d.getMinutes()).padStart(2, "0")}`;
  }

  async function renderSortieBar() {
    const bar = $("#sortie-bar");
    if (!bar) return;
    if (state.editing) {
      bar.hidden = true;
      return;
    }
    bar.hidden = false;
    const s = await loadOpenSortie();
    if (s) {
      const n = await sortieCount(s.id);
      const last = (await DB.allObservations())
        .filter((o) => o.sortieId === s.id && o.speciesId && SPECIES_BY_ID[o.speciesId])
        .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""))[0];
      const again = last && !state.draft?.speciesId && state.draft?.idMethod !== "groupe seulement"
        ? `<button type="button" class="btn-link sortie-empty" id="btn-again" data-obs="${last.id}">Même espèce que la fiche précédente : ${esc(SPECIES_BY_ID[last.speciesId].fr)}</button>`
        : "";
      bar.innerHTML = `<p class="sortie-txt"><strong>Sortie en cours</strong> · ${s.mode === "peche" ? "pêche" : "plongée"} depuis ${esc(hourLabel(s.debut))} · ${n} fiche${n > 1 ? "s" : ""}</p>
        <button type="button" class="btn small" id="btn-sortie-end">Terminer la sortie</button>${again}`;
    } else {
      bar.innerHTML = `<button type="button" class="btn-link sortie-empty" id="btn-sortie-empty">Sortie terminée sans rien voir ni prendre ? La noter</button>`;
    }
  }

  async function openSortieModal(sortie) {
    state.sortieEdit = sortie;
    const n = sortie.isNew ? 0 : await sortieCount(sortie.id);
    $("#sortie-title").textContent = n ? "Terminer la sortie" : "Sortie sans observation";
    $("#sortie-summary").textContent = n
      ? `${n} fiche${n > 1 ? "s" : ""} dans cette sortie. Le temps passé et le matériel permettent aux chercheurs de comparer les sorties entre elles.`
      : "Aucune fiche : la sortie sera notée « sans observation ». C'est une donnée utile, elle montre où et quand on n'a rien vu ni pris.";
    $("#s-debut").value = sortie.debut || "";
    $("#s-fin").value = sortie.fin || localDatetimeValue();
    $("#s-engins").value = sortie.nombreEngins ?? "";
    $("#s-profmax").value = sortie.profondeurMax ?? "";
    $("#s-notes").value = sortie.notes || "";
    $$("[data-sortie-only]").forEach((el) => (el.hidden = el.dataset.sortieOnly !== sortie.mode));
    $("#sortie-error").hidden = true;
    $("#sortie-modal").hidden = false;
  }

  $("#sortie-bar").addEventListener("click", async (e) => {
    const again = e.target.closest("#btn-again");
    if (again) {
      // Même espèce, même méthode ; la certitude, la photo et les mesures restent à remplir.
      const prev = await DB.getObservation(again.dataset.obs);
      if (!prev) return;
      Object.assign(state.draft, { mode: prev.mode, group: prev.group, speciesId: prev.speciesId, idMethod: prev.idMethod, methodePeche: prev.methodePeche || null });
      setSeg("mode-seg", state.draft.mode);
      setSeg("methode-seg", state.draft.methodePeche);
      applyMode();
      renderGroupChips();
      renderSelectedSpecies();
      again.remove();
      scheduleDraftSave();
      revealCertitude();
      return;
    }
    if (e.target.closest("#btn-sortie-end") && state.sortie) {
      openSortieModal({ ...state.sortie });
    } else if (e.target.closest("#btn-sortie-empty")) {
      const now = new Date();
      openSortieModal({
        id: uid(), isNew: true, mode: state.draft.mode,
        debut: localDatetimeValue(new Date(now.getTime() - 2 * 3600 * 1000)), fin: localDatetimeValue(now),
        lat: numOrNull($("#f-lat").value), lon: numOrNull($("#f-lon").value), gpsAccuracy: state.draft.gpsAccuracy ?? null,
      });
    }
  });

  $("#sortie-cancel").addEventListener("click", () => ($("#sortie-modal").hidden = true));

  $("#sortie-save").addEventListener("click", async () => {
    const s = state.sortieEdit;
    const debut = $("#s-debut").value;
    const fin = $("#s-fin").value;
    const errors = [];
    if (!debut || !fin) errors.push("Indique le début et la fin de la sortie.");
    else if (fin < debut) errors.push("La fin doit être après le début.");
    else if (new Date(fin) - new Date(debut) > 48 * 3600 * 1000) errors.push("Une sortie dure au plus 48 h. Vérifie les dates.");
    const engins = numOrNull($("#s-engins").value);
    const profMax = numOrNull($("#s-profmax").value);
    if (s.mode === "peche" && engins !== null && (engins < 0 || engins > 500)) errors.push("Le nombre d'engins doit être entre 0 et 500.");
    if (s.mode === "plongee" && profMax !== null && (profMax < 0 || profMax > 300)) errors.push("La profondeur maximale doit être entre 0 et 300 m.");
    if (errors.length) {
      $("#sortie-error").innerHTML = errors.map(esc).join("<br>");
      $("#sortie-error").hidden = false;
      return;
    }
    const saved = {
      ...s, debut, fin, last: s.last || fin,
      dureeMin: Math.round((new Date(fin) - new Date(debut)) / 60000),
      nombreEngins: s.mode === "peche" ? engins : null,
      profondeurMax: s.mode === "plongee" ? profMax : null,
      notes: $("#s-notes").value.trim(),
      closed: true,
      createdAt: s.createdAt || new Date().toISOString(),
    };
    delete saved.isNew;
    await DB.putSortie(saved);
    if ((await DB.getSetting("openSortieId")) === saved.id) await DB.setSetting("openSortieId", null);
    state.sortie = null;
    $("#sortie-modal").hidden = true;
    toast(s.isNew ? "Sortie sans observation enregistrée. Merci, c'est utile aussi." : "Sortie terminée et enregistrée.");
    renderSortieBar();
  });

  // ---------- Navigation ----------
  function show(view) {
    $("#toast").hidden = true; // un message ne suit pas d'un écran à l'autre
    $$(".view").forEach((v) => (v.hidden = v.id !== `view-${view}`));
    $("#view-title").textContent = view === "form" && state.editing ? "Modifier la fiche" : TITLES[view];
    $("#tabbar").hidden = view === "onboarding";
    document.body.classList.toggle("has-savebar", view === "form");
    $$("#tabbar button").forEach((b) => b.classList.toggle("active", b.dataset.go === view));
    window.scrollTo(0, 0);
    if (view === "home") renderHome();
    if (view === "list") renderList();
    if (view === "carnet") renderCarnet();
    if (view === "settings") renderSettings();
  }

  $("#btn-top").addEventListener("click", () => {
    if (!$("#view-form").hidden) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    } else {
      // Revient à la saisie sans effacer ce qui était déjà rempli.
      if (state.draft) show("form");
      else openForm(null);
    }
  });

  document.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (!go) return;
    if (go.dataset.go === "form") {
      // Une fiche commencée n'est jamais effacée par l'onglet « Nouvelle ».
      if (state.draft && !state.editing) show("form");
      else openForm(null);
    } else show(go.dataset.go);
  });

  // ---------- Glisser pour changer d'écran ----------
  // L'écran suit le doigt et l'écran voisin arrive à côté, comme un livre qu'on
  // feuillette. Jamais depuis un champ de saisie, ni quand une fenêtre (planche,
  // célébration) est ouverte. Les 24 px du bord gauche restent au geste « retour ».
  const SWIPE_ORDER = ["home", "form", "list", "carnet", "settings"];
  const RENDER = { home: () => renderHome(), list: () => renderList(), carnet: () => renderCarnet(), settings: () => renderSettings() };
  let sw = null;
  function swipeBlocked(target) {
    if ($("#tabbar").hidden || !$("#plate").hidden || !$("#celebrate").hidden) return true;
    return !!target.closest("input, textarea, select, [contenteditable], .no-swipe");
  }
  function currentView() {
    const b = $("#tabbar button.active");
    return b ? b.dataset.go : null;
  }
  function placeNeighbor(view) {
    if (sw.nb && sw.nbView === view) return;
    if (sw.nb) resetEl(sw.nb, true);
    sw.nb = null;
    sw.nbView = view;
    if (!view) return;
    const el = $(`#view-${view}`);
    const main = $("#app");
    const mainTop = main.getBoundingClientRect().top + window.scrollY;
    el.hidden = false;
    el.style.position = "absolute";
    el.style.left = sw.cur.offsetLeft + "px";
    el.style.width = sw.cur.offsetWidth + "px";
    el.style.top = sw.cur.offsetTop + Math.max(0, window.scrollY - mainTop - sw.cur.offsetTop) + "px";
    if (RENDER[view]) RENDER[view]();
    sw.nb = el;
  }
  function resetEl(el, hide) {
    el.style.cssText = "";
    if (hide) el.hidden = true;
  }
  function setX(dx, animate) {
    const tr = animate ? "transform 220ms cubic-bezier(.2,.8,.3,1)" : "none";
    sw.cur.style.transition = tr;
    sw.cur.style.transform = `translateX(${dx}px)`;
    if (sw.nb) {
      sw.nb.style.transition = tr;
      sw.nb.style.transform = `translateX(${dx + (sw.dir > 0 ? sw.W : -sw.W)}px)`;
    }
  }
  const appEl = $("#app");
  appEl.addEventListener(
    "touchstart",
    (e) => {
      if (sw && sw.settling) return;
      const t = e.touches[0];
      const cur = currentView();
      sw = e.touches.length === 1 && t.clientX > 24 && cur && !swipeBlocked(e.target) ? { x: t.clientX, y: t.clientY, t: Date.now(), lock: null, view: cur } : null;
    },
    { passive: true }
  );
  appEl.addEventListener(
    "touchmove",
    (e) => {
      if (!sw || sw.settling) return;
      const t = e.touches[0];
      const dx = t.clientX - sw.x, dy = t.clientY - sw.y;
      if (sw.lock === null) {
        if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          sw.lock = "x";
          sw.cur = $(`#view-${sw.view}`);
          sw.W = window.innerWidth;
          document.body.classList.add("swiping");
        } else if (Math.abs(dy) > 10) sw = null;
        if (!sw || sw.lock !== "x") return;
      }
      if (e.cancelable) e.preventDefault();
      const i = SWIPE_ORDER.indexOf(sw.view);
      sw.dir = dx < 0 ? 1 : -1;
      placeNeighbor(SWIPE_ORDER[i + sw.dir] || null);
      // Au bout de la liste, l'écran résiste au lieu de partir.
      sw.dx = sw.nb ? dx : dx * 0.25;
      sw.lastX = t.clientX;
      sw.lastT = Date.now();
      setX(sw.dx, false);
    },
    { passive: false }
  );
  function endSwipe(cancel) {
    if (!sw || sw.settling) return;
    if (sw.lock !== "x") return (sw = null);
    const s = sw;
    const v = (s.dx || 0) / Math.max(1, Date.now() - s.t);
    const go = !cancel && s.nb && (Math.abs(s.dx) > s.W * 0.28 || (Math.abs(v) > 0.45 && Math.abs(s.dx) > 30));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    s.settling = true;
    if (go) vibrate(12); // pendant le geste : obligatoire pour l'iPhone
    setX(go ? -s.dir * s.W : 0, !reduce);
    setTimeout(
      () => {
        resetEl(s.cur, false);
        if (s.nb) resetEl(s.nb, !go);
        document.body.classList.remove("swiping");
        sw = null;
        if (go) $(`#tabbar [data-go="${s.nbView}"]`).click();
      },
      reduce ? 0 : 230
    );
  }
  appEl.addEventListener("touchend", () => endSwipe(false), { passive: true });
  appEl.addEventListener("touchcancel", () => endSwipe(true), { passive: true });

  // ---------- Premier lancement ----------
  $("#role-choices").addEventListener("click", async (e) => {
    const b = e.target.closest("[data-role]");
    if (!b) return;
    state.role = b.dataset.role;
    await DB.setSetting("role", state.role);
    await DB.setSetting("precision", state.precision);
    show("list");
  });

  // ---------- Suivi de l'export ----------
  // Une fiche est « à exporter » si elle n'a jamais été exportée, ou si elle a
  // été modifiée depuis. C'est le seul moyen pour qu'elle arrive aux chercheurs.
  function isPendingExport(o) {
    return !o.exportedAt || (o.updatedAt && o.updatedAt > o.exportedAt);
  }
  function pendingText(n) {
    return n === 1 ? "1 fiche pas encore exportée" : `${n} fiches pas encore exportées`;
  }
  function dayLabel(iso) {
    const d = new Date(iso);
    return isNaN(d) ? "" : d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  }

  // ---------- Accueil ----------
  const LONG_ABSENCE_MS = 30 * 24 * 3600 * 1000;

  function homeMessage(obs) {
    if (!obs.length) return [`Salut, moi c'est ${Mascot.NAME} !`, "Après chaque sortie, note ce que tu as vu. Ça prend 30 secondes."];
    const lastTime = Math.max(...obs.map((o) => new Date(o.datetime || o.createdAt || 0).getTime() || 0));
    if (Date.now() - lastTime > LONG_ABSENCE_MS) return ["Ça faisait un moment !", "Les sars ont demandé de tes nouvelles. On note ta prochaine sortie ?"];
    const today = new Date().toDateString();
    const n = obs.filter((o) => o.datetime && new Date(o.datetime).toDateString() === today).length;
    if (n) return [`${n} fiche${n > 1 ? "s" : ""} aujourd'hui, bien joué.`, "Un oubli ? Le gros bouton est juste en dessous."];
    return ["Te revoilà !", "Alors, qu'est-ce que tu as vu aujourd'hui ?"];
  }

  // Conseil du jour : un par jour, pris dans js/conseils.js, adapté au profil.
  function tipOfTheDay() {
    const list = CONSEILS.filter((c) => c.moment === "conseil" && (c.mode === "tous" || state.role === "both" || c.mode === state.role));
    if (!list.length) return null;
    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
    return list[day % list.length];
  }

  async function renderHome() {
    const obs = await DB.allObservations();
    const [title, line] = homeMessage(obs);
    const d = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    $("#home-date").textContent = d.charAt(0).toUpperCase() + d.slice(1);
    $("#home-mascot").innerHTML = Mascot.svg("accueil", "blink");
    $("#home-say").innerHTML = `<strong>${esc(title)}</strong> ${esc(line)}`;

    const tip = tipOfTheDay();
    $("#tip").textContent = tip ? tip.texte : "";
    $("#tip-kind").textContent = tip && tip.id.startsWith("utilite") ? "À quoi ça sert" : "Astuce de terrain";
    $("#tip-src").innerHTML = !tip
      ? ""
      : "Source : " + (tip.source.url ? `<a href="${esc(tip.source.url)}" target="_blank" rel="noopener">${esc(tip.source.titre)}</a>` : esc(tip.source.titre));

    // Aperçu du carnet, sans pression : combien d'espèces, et les dernières notées.
    const c = Scoring.carnet(obs);
    const found = Object.keys(c.perSpecies);
    const sum = $("#home-carnet-sum");
    const row = $("#home-carnet-row");
    const stamp = $("#home-stamp");
    if (!found.length) {
      sum.textContent = "Chaque espèce que tu notes rejoint ton carnet. Il t'attend.";
      row.hidden = true;
      stamp.hidden = true;
    } else {
      stamp.innerHTML = `<b>${found.length}</b><small>espèce${found.length > 1 ? "s" : ""}</small>`;
      stamp.hidden = false;
      sum.textContent = found.length > 1 ? "Les dernières notées :" : "La première notée :";
      const recent = [];
      obs
        .filter((o) => o.speciesId && c.perSpecies[o.speciesId])
        .sort((a, b) => (b.datetime || "").localeCompare(a.datetime || ""))
        .forEach((o) => !recent.includes(o.speciesId) && recent.push(o.speciesId));
      row.innerHTML = recent
        .slice(0, 4)
        .map((id) => SPECIES_BY_ID[id])
        .map(
          (sp) =>
            `<figure class="specimen">${Drawings.forSpecies(sp)}<svg class="string" viewBox="0 0 20 16" aria-hidden="true"><path d="M10 0 C 6 5, 14 9, 9 16"/></svg><figcaption class="label">${esc(sp.fr.replace(/ \(.*\)/, ""))}</figcaption></figure>`
        )
        .join("");
      row.hidden = false;
    }

    // Ligne discrète : fiches qui ne sont pas encore parties vers les chercheurs.
    const pending = obs.filter(isPendingExport).length;
    $("#home-pending").hidden = !pending || !$("#home-remind").hidden;
    $("#home-pending-txt").textContent = pendingText(pending);
  }

  /*
   * Rappel d'envoi (apparence seulement). La logique — envoi automatique
   * coupé, fin de sortie, une fois par mois au plus, jamais pendant la
   * saisie — est faite avec l'envoi automatique. Ici : l'affichage.
   * onAction(action) reçoit "envoyer", "plus-tard" ou "ne-plus-rappeler".
   */
  function showSendReminder(n, onAction) {
    const box = $("#home-remind");
    box.innerHTML = `<div class="remind-in">${Mascot.svg("reflechit")}<div>
        <p><strong>Tu as ${n} fiche${n > 1 ? "s" : ""} qui n'${n > 1 ? "ont" : "a"} pas rejoint les chercheurs.</strong> On les envoie ?</p>
        <div class="acts"><button type="button" class="btn fill" data-act="envoyer">Envoyer</button><button type="button" class="btn" data-act="plus-tard">Plus tard</button></div>
        <button type="button" class="btn-link" data-act="ne-plus-rappeler">Ne plus me le rappeler</button>
        <p class="who">Partagé : espèce, date, zone approximative, jamais ton nom. Ta position exacte reste sur ton téléphone.</p>
      </div></div>`;
    box.hidden = false;
    $("#home-pending").hidden = true;
    box.onclick = (e) => {
      const b = e.target.closest("[data-act]");
      if (!b) return;
      box.hidden = true;
      box.innerHTML = "";
      if (onAction) onAction(b.dataset.act);
      renderHome();
    };
  }
  // Exposé pour les tests et les captures (aucune donnée modifiée).
  window.ObsMarines = Object.assign(window.ObsMarines || {}, { showSendReminder, celebrate: (sp, pts) => celebrate(sp, pts), stampSaved: (t) => stampSaved(t) });

  // ---------- Liste ----------
  async function renderList() {
    const obs = (await DB.allObservations()).sort((a, b) => (b.datetime || "").localeCompare(a.datetime || ""));
    const pending = obs.filter(isPendingExport).length;
    $("#export-pending").hidden = pending === 0;
    $("#export-pending-txt").textContent = `${pendingText(pending)}. ${pending === 1 ? "Elle ne quitte ce téléphone que si tu l'exportes." : "Elles ne quittent ce téléphone que si tu les exportes."}`;
    const c = Scoring.carnet(obs);
    $("#stat-fiches").textContent = obs.length;
    $("#stat-especes").textContent = Object.keys(c.perSpecies).length;
    $("#stat-points").textContent = c.total;
    updateLevel(c.total);
    $("#list-empty").hidden = obs.length > 0;
    const box = $("#list-items");
    box.innerHTML = "";
    for (const o of obs) {
      const sp = o.speciesId ? SPECIES_BY_ID[o.speciesId] : null;
      const g = GROUPS.find((x) => x.id === o.group);
      const el = document.createElement("button");
      el.className = "obs-item";
      el.style.cssText = gc(o.group);
      el.innerHTML = `
        <div class="thumb">${o.hasPhoto ? "" : sp ? refPhoto(sp, "fill") : Drawings.forGroup(o.group)}</div>
        <div class="obs-text">
          <div class="obs-title">${esc(sp ? sp.fr : o.autreEspece ? o.autreEspece + " (à vérifier)" : (g ? g.label + " (espèce inconnue)" : "Observation"))} ${speciesBadges(sp)}</div>
          ${sp ? `<div class="latin muted small">${esc(sp.sci)}</div>` : ""}
          <div class="obs-meta">${o.mode === "peche" ? "Pêche" : "Plongée"} · ${esc(formatDate(o.datetime))}${o.profondeur != null ? ` · ${o.profondeur} m` : ""}${o.hasPhoto ? " · photo jointe" : ""}</div>
        </div>`;
      el.addEventListener("click", () => openForm(o));
      box.appendChild(el);
      if (o.hasPhoto) {
        DB.getPhoto(o.id).then((blob) => {
          if (!blob) return;
          const img = document.createElement("img");
          img.src = URL.createObjectURL(blob);
          img.alt = "";
          $(".thumb", el).appendChild(img);
        });
      }
    }
  }

  // ---------- Formulaire ----------
  function setSeg(id, value) {
    $$(`#${id} button`).forEach((b) => b.classList.toggle("on", (b.dataset.v ?? b.dataset.mode ?? b.dataset.role) === value));
  }

  function bindSeg(id, key) {
    $(`#${id}`).addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const v = b.dataset.v ?? b.dataset.mode;
      state.draft[key] = state.draft[key] === v && key !== "mode" ? null : v;
      setSeg(id, state.draft[key]);
      if (key === "mode") {
        applyMode();
        state.lastMode = v;
        DB.setSetting("lastMode", v);
      }
    });
  }

  const MODE_HINT = {
    plongee: "Fiche de plongée : tu pourras noter la température de l'eau, le type de fond et le comportement.",
    peche: "Fiche de pêche : tu pourras noter la longueur, si l'animal est relâché ou gardé, la méthode et le poids.",
  };
  function applyMode() {
    $$("[data-only]").forEach((el) => (el.hidden = el.dataset.only !== state.draft.mode));
    $("#mode-hint").textContent = MODE_HINT[state.draft.mode] || "";
  }

  // Ce que « longueur » veut dire selon l'animal, pour des mesures comparables.
  const LENGTH_TYPE = {
    poisson: ["Longueur totale", "du museau au bout de la queue"],
    crabe: ["Largeur de carapace", "au plus large"],
    crevette: ["Longueur totale", "du rostre au bout de la queue"],
    langouste_homard: ["Longueur de carapace", "de l'œil au bord arrière de la carapace"],
    cephalopode: ["Longueur du manteau", "sans les bras"],
    autre: ["Longueur totale", ""],
  };
  // Au-delà, c'est presque sûrement une faute de frappe (thon rouge : jusqu'à 3 m environ).
  const LENGTH_MAX = { poisson: 400, crabe: 40, crevette: 40, langouste_homard: 80, cephalopode: 150, autre: 60 };
  function updateLengthLabel() {
    const t = LENGTH_TYPE[state.draft.group] || ["Longueur", ""];
    const lbl = $("label[for=f-longueur]");
    if (lbl) lbl.innerHTML = `${esc(t[0])}${t[1] ? `<span class="lbl-sub">${esc(t[1])}</span>` : ""}`;
  }

  function renderGroupChips() {
    updateLengthLabel();
    $("#group-chips").innerHTML = GROUPS.map(
      (g) => `<button type="button" class="chip ${state.draft.group === g.id ? "on" : ""}" data-group="${g.id}">${Drawings.forGroup(g.id)}<span>${esc(g.label)}</span></button>`
    ).join("");
  }

  $("#group-chips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-group]");
    if (!b) return;
    const g = b.dataset.group;
    if (state.draft.group !== g) {
      state.draft.group = g;
      // Une espèce d'un autre groupe n'a plus de sens.
      const sp = state.draft.speciesId && SPECIES_BY_ID[state.draft.speciesId];
      if (sp && sp.group !== g) {
        state.draft.speciesId = null;
        state.draft.idMethod = null;
      }
    }
    renderGroupChips();
    renderSelectedSpecies();
  });

  // Recherche d'espèce tolérante aux fautes de frappe (« loupe », « rouje »…).
  function editDistance(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++)
      for (let j = 1; j <= b.length; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    return d[a.length][b.length];
  }
  // Écart entre un mot tapé et le début d'un mot du nom (0 = identique).
  function wordGap(qw, w) {
    if (w.startsWith(qw)) return 0;
    const max = qw.length >= 7 ? 2 : qw.length >= 4 ? 1 : 0;
    if (!max) return Infinity;
    let best = Infinity;
    for (let len = Math.max(1, qw.length - 1); len <= Math.min(w.length, qw.length + 1); len++) best = Math.min(best, editDistance(qw, w.slice(0, len)));
    return best <= max ? best : Infinity;
  }
  function searchSpecies(raw) {
    const q = normalize(raw.trim());
    if (!q) return [];
    const qWords = q.split(/[^a-z0-9]+/).filter(Boolean);
    const scored = [];
    for (const sp of SPECIES) {
      const name = `${normalize(sp.fr)} ${normalize(sp.sci)}`;
      if (name.includes(q)) { scored.push([0, sp]); continue; }
      const words = name.split(/[^a-z0-9]+/).filter(Boolean);
      let total = 0;
      for (const qw of qWords) {
        const g = Math.min(...words.map((w) => wordGap(qw, w)));
        if (g === Infinity) { total = Infinity; break; }
        total += g;
      }
      if (total !== Infinity) scored.push([1 + total, sp]);
    }
    return scored.sort((a, b) => a[0] - b[0]).map(([, sp]) => sp);
  }

  // Liste rapide : un toucher sur une espèce suffit.
  const speciesRow = (sp) => `<button type="button" class="sp-row" data-quick="${sp.id}">${refPhoto(sp, "row")}<span class="sp-row-txt"><span class="fr">${esc(sp.fr)} ${speciesBadges(sp)}</span><span class="latin">${esc(sp.sci)}</span></span></button>`;
  function renderSpeciesQuick() {
    const raw = $("#species-filter").value.trim();
    const q = normalize(raw);
    const chosen = state.draft.speciesId && SPECIES_BY_ID[state.draft.speciesId];
    const unknown = !chosen && state.draft.idMethod === "groupe seulement";
    const choosing = !chosen && !unknown;
    // La recherche est visible dès l'ouverture : pas besoin de choisir le groupe avant.
    $("#species-search-wrap").hidden = !choosing;
    $("#group-chips").hidden = choosing && !!q;
    // Espèces récentes (tous groupes) avant même le choix du groupe.
    const recentAll = (state.recent || []).map((id) => SPECIES_BY_ID[id]).filter(Boolean);
    const recentTop = choosing && !q && !state.draft.group && recentAll.length > 0;
    $("#species-recent").hidden = !recentTop;
    $("#species-recent").innerHTML = recentTop ? `<p class="quick-head">Tes espèces récentes</p>${recentAll.slice(0, 6).map(speciesRow).join("")}` : "";
    const picker = $("#species-picker");
    picker.hidden = !choosing || (!q && !state.draft.group);
    if (picker.hidden) return;
    let list = q ? searchSpecies(raw) : SPECIES.filter((sp) => sp.group === state.draft.group);
    const row = speciesRow;
    let recentHtml = "";
    if (!q) {
      const recent = (state.recent || []).map((id) => SPECIES_BY_ID[id]).filter((sp) => sp && sp.group === state.draft.group);
      if (recent.length) {
        recentHtml = `<p class="quick-head">Tes espèces récentes</p>${recent.map(row).join("")}<p class="quick-head">Toutes les espèces</p>`;
        list = list.filter((sp) => !recent.includes(sp));
      }
    }
    $("#species-quick").innerHTML = list.length || recentHtml
      ? recentHtml + list.map(row).join("")
      : `<p class="hint" style="padding:0 12px 6px">Aucune espèce de la liste ne correspond.</p>
         ${q ? `<button type="button" class="btn-link other-add" data-other="1">Noter « ${esc($("#species-filter").value.trim())} » comme autre espèce</button>` : ""}`;
  }

  $("#species-filter").addEventListener("input", renderSpeciesQuick);

  // Après le choix de l'espèce, la certitude (seul choix obligatoire restant) vient à l'écran.
  function revealCertitude() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    $("#certitude-seg").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  }

  function onQuickClick(e) {
    if (e.target.closest("[data-other]")) {
      const typed = $("#species-filter").value.trim();
      state.draft.speciesId = null;
      state.draft.idMethod = "groupe seulement";
      state.draft.autreEspece = typed;
      // Sans groupe choisi, on le demande ensuite (le nom tapé est gardé).
      renderSelectedSpecies();
      return;
    }
    const b = e.target.closest("[data-quick]");
    if (!b) return;
    const sp = SPECIES_BY_ID[b.dataset.quick];
    state.draft.speciesId = sp.id;
    state.draft.group = sp.group;
    state.draft.idMethod = $("#species-filter").value.trim() ? "liste (recherche)" : "liste";
    $("#species-filter").value = "";
    renderGroupChips();
    renderSelectedSpecies();
    revealCertitude();
  }
  $("#species-quick").addEventListener("click", onQuickClick);
  $("#species-recent").addEventListener("click", onQuickClick);

  function renderSelectedSpecies() {
    const box = $("#species-selected");
    const sp = state.draft.speciesId && SPECIES_BY_ID[state.draft.speciesId];
    const unknown = !sp && state.draft.idMethod === "groupe seulement";
    box.hidden = !sp && !unknown;
    if (sp || unknown) $("#species-filter").value = "";
    renderSpeciesQuick();
    const again = $("#btn-again");
    if (again) again.hidden = !!(sp || unknown);
    const change = `<button type="button" class="btn-link change" id="btn-change-species">Changer</button>`;
    if (sp) {
      box.innerHTML = `${change}<div class="sel-main">${refPhoto(sp, "sel")}<div><span class="fr">${esc(sp.fr)}</span><span class="latin">${esc(sp.sci)}</span></div></div>
        ${speciesBadges(sp) ? `<div class="meta">${speciesBadges(sp)}</div>` : ""}
        ${sp.protected ? `<p class="note protected">Espèce protégée : ne la prélève pas. L'observer et la photographier est très utile, mais cette fiche ne rapporte aucun point.</p>` : ""}
        ${sp.alien ? `<p class="note alien">Espèce non indigène en Méditerranée : ton signalement intéresse beaucoup les chercheurs.</p>` : ""}`;
    } else if (unknown) {
      box.innerHTML = `${change}<span class="fr">${state.draft.autreEspece ? "Autre espèce" : "Espèce non identifiée"}</span><span class="latin" style="font-style:normal">Le groupe est enregistré. C'est mieux qu'une espèce devinée.</span>
        <label class="other-lbl" for="f-autre-espece">Tu penses à une espèce absente de la liste ? (facultatif)</label>
        <input id="f-autre-espece" type="text" autocomplete="off" placeholder="Nom commun ou scientifique" value="${esc(state.draft.autreEspece || "")}">
        <p class="hint">Ce nom sera transmis marqué « à vérifier ».</p>`;
    }
  }

  $("#species-selected").addEventListener("input", (e) => {
    if (e.target.id === "f-autre-espece") state.draft.autreEspece = e.target.value;
  });

  $("#species-selected").addEventListener("click", (e) => {
    if (!e.target.closest("#btn-change-species")) return;
    state.draft.speciesId = null;
    state.draft.idMethod = null;
    renderSelectedSpecies();
  });

  $("#btn-unknown").addEventListener("click", () => {
    state.draft.speciesId = null;
    state.draft.idMethod = "groupe seulement";
    renderSelectedSpecies();
  });

  // Photo
  $("#f-photo").addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    // Date de prise de vue lue AVANT le ré-encodage (qui efface les métadonnées).
    const photoDate = await Exif.dateTaken(file);
    const blob = await resizePhoto(file);
    e.target.value = "";
    if (!blob) return toast("Cette photo n'a pas pu être lue. Essaie-en une autre.");
    state.photoBlob = blob;
    state.photoDate = photoDate;
    state.photoRemoved = false;
    showPhoto(state.photoBlob);
    e.target.value = "";
    scheduleDraftSave();
  });

  $("#btn-photo-remove").addEventListener("click", () => {
    state.photoBlob = null;
    state.photoDate = null;
    state.photoRemoved = true;
    showPhoto(null);
  });

  function showPhoto(blob) {
    const box = $("#photo-preview");
    const img = $("img", box);
    if (img.src) URL.revokeObjectURL(img.src);
    if (blob) {
      img.src = URL.createObjectURL(blob);
      box.hidden = false;
    } else {
      img.removeAttribute("src");
      box.hidden = true;
    }
    $("#photo-zone").hidden = !!blob;
    updatePhotoDateHint();
  }

  // Dit tout de suite si la photo comptera pour les points (date de prise de vue).
  function updatePhotoDateHint() {
    const el = $("#photo-date-hint");
    if (!el) return;
    if ($("#photo-preview").hidden) { el.textContent = ""; return; }
    const d = state.photoDate;
    const dt = $("#f-datetime").value || localDatetimeValue();
    if (d && Exif.isRecent(d, dt)) {
      el.textContent = `Photo prise le ${formatDate(d)} : elle compte pour les points.`;
      el.classList.remove("warn");
    } else {
      el.textContent = d
        ? `Photo prise le ${formatDate(d)}, à plus de 24 h de la fiche : la fiche est gardée, mais sans points.`
        : "Date de prise de vue introuvable (image enregistrée ou transférée ?) : la fiche est gardée, mais sans points.";
      el.classList.add("warn");
    }
  }

  // GPS (fonctionne sans réseau : le GPS du téléphone suffit)
  function updateReadout() {
    const dt = $("#f-datetime").value;
    $("#ro-date").textContent = dt ? new Date(dt).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "—";
    const lat = numOrNull($("#f-lat").value), lon = numOrNull($("#f-lon").value);
    const ro = $("#ro-pos");
    if (lat !== null && lon !== null) {
      ro.textContent = `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? "N" : "S"}\n${Math.abs(lon).toFixed(4)}° ${lon >= 0 ? "E" : "O"}`;
    } else if (!ro.hasAttribute("data-searching")) {
      ro.textContent = "non renseignée";
    }
  }
  ["#f-datetime", "#f-lat", "#f-lon"].forEach((id) => $(id).addEventListener("input", updateReadout));
  $("#f-datetime").addEventListener("input", updatePhotoDateHint);

  function locate() {
    const status = $("#gps-status");
    const ro = $("#ro-pos");
    if (!("geolocation" in navigator)) {
      status.textContent = "Position indisponible sur cet appareil.";
      updateReadout();
      return;
    }
    status.textContent = "Recherche du signal GPS…";
    ro.setAttribute("data-searching", "1");
    ro.textContent = "recherche…";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        $("#f-lat").value = pos.coords.latitude.toFixed(6);
        $("#f-lon").value = pos.coords.longitude.toFixed(6);
        state.draft.gpsAccuracy = Math.round(pos.coords.accuracy);
        status.textContent = `Position enregistrée (précision ~${state.draft.gpsAccuracy} m).`;
        ro.removeAttribute("data-searching");
        updateReadout();
      },
      (err) => {
        status.textContent =
          err.code === 1 ? "Accès à la position refusé. Tu peux la saisir à la main." : "Pas de signal GPS pour l'instant. Réessaie ou saisis-la à la main.";
        ro.removeAttribute("data-searching");
        updateReadout();
        setWhereEdit(true);
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 60000 }
    );
  }
  $("#btn-gps").addEventListener("click", locate);

  // Un toucher sur la date ou la position ouvre la correction juste en dessous.
  function setWhereEdit(open) {
    $("#where-edit").hidden = !open;
    $("#btn-readout").setAttribute("aria-expanded", String(open));
    $("#btn-readout .ro-edit").textContent = open ? "Fermer" : "Corriger";
  }
  $("#btn-readout").addEventListener("click", () => setWhereEdit($("#where-edit").hidden));

  ["certitude-seg", "methode-seg", "devenir-seg"].forEach((id) => bindSeg(id, { "certitude-seg": "certitude", "methode-seg": "methodePeche", "devenir-seg": "devenir" }[id]));
  bindSeg("mode-seg", "mode");

  // ---------- Brouillon ----------
  // La fiche en cours est gardée sur le téléphone à chaque changement : si
  // l'appli est fermée (appel, batterie, mauvais geste), on la retrouve.
  const DRAFT_FIELDS = ["#f-nombre", "#f-datetime", "#f-lat", "#f-lon", "#f-profondeur", "#f-temperature", "#f-fond", "#f-comportement", "#f-longueur", "#f-poids", "#f-notes"];
  const USER_FIELDS = ["#f-profondeur", "#f-temperature", "#f-fond", "#f-comportement", "#f-longueur", "#f-poids", "#f-notes"];
  let draftTimer = null;

  // L'utilisateur a-t-il commencé quelque chose ? (la date et le GPS se remplissent seuls)
  function draftTouched() {
    const d = state.draft;
    if (!d || state.editing) return false;
    return !!(d.group || d.speciesId || d.certitude || d.devenir || d.methodePeche || state.photoBlob || $("#f-repere").checked ||
      USER_FIELDS.some((id) => $(id).value !== "") || $("#f-nombre").value !== "1");
  }

  function scheduleDraftSave() {
    if (state.editing || !state.draft) return;
    $("#btn-discard").hidden = !draftTouched();
    clearTimeout(draftTimer);
    draftTimer = setTimeout(saveDraft, 150);
  }

  async function saveDraft() {
    clearTimeout(draftTimer);
    if (state.editing || !state.draft) return;
    try {
      if (!draftTouched()) return await DB.setSetting("draft", null);
      const fields = {};
      DRAFT_FIELDS.forEach((id) => (fields[id] = $(id).value));
      fields.repere = $("#f-repere").checked;
      await DB.setSetting("draft", { draft: { ...state.draft }, fields, photoBlob: state.photoBlob || null, photoDate: state.photoDate || null, savedAt: new Date().toISOString() });
    } catch (e) {
      /* stockage indisponible : la saisie reste à l'écran */
    }
  }

  async function clearDraft() {
    clearTimeout(draftTimer);
    try {
      await DB.setSetting("draft", null);
    } catch (e) {
      /* rien à faire */
    }
  }

  ["input", "change", "click"].forEach((ev) => $("#obs-form").addEventListener(ev, () => setTimeout(scheduleDraftSave, 0)));
  document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && saveDraft());
  window.addEventListener("pagehide", () => saveDraft());

  $("#btn-discard").addEventListener("click", async () => {
    state.draft = null;
    await clearDraft();
    await openForm(null);
    toast("Fiche vidée.");
  });

  async function openForm(obs) {
    state.editing = obs || null;
    state.photoBlob = null;
    let saved = null;
    if (!obs) {
      try {
        saved = await DB.getSetting("draft");
      } catch (e) {
        saved = null;
      }
    }
    state.photoDate = obs?.photoDate || saved?.photoDate || null;
    state.photoRemoved = false;
    const defaultMode = state.lastMode || (state.role === "peche" ? "peche" : "plongee");
    state.draft = obs
      ? { ...obs }
      : saved
        ? { ...saved.draft }
        : { mode: defaultMode, group: null, speciesId: null, idMethod: null, certitude: null, methodePeche: null, devenir: null, gpsAccuracy: null };

    // Espèces notées récemment (8 au plus, la plus récente d'abord).
    const past = (await DB.allObservations()).filter((o) => o.speciesId).sort((a, b) => (b.datetime || "").localeCompare(a.datetime || ""));
    state.recent = [...new Set(past.map((o) => o.speciesId))].slice(0, 8);

    renderSortieBar();
    setSeg("mode-seg", state.draft.mode);
    applyMode();
    renderGroupChips();
    renderSelectedSpecies();
    setSeg("certitude-seg", state.draft.certitude);
    setSeg("methode-seg", state.draft.methodePeche);
    setSeg("devenir-seg", state.draft.devenir);

    const f = (id, v) => ($(id).value = v ?? "");
    f("#f-nombre", obs ? obs.nombre : 1);
    f("#f-datetime", obs ? obs.datetime : localDatetimeValue());
    f("#f-lat", obs?.lat);
    f("#f-lon", obs?.lon);
    f("#f-profondeur", obs?.profondeur);
    f("#f-temperature", obs?.temperatureEau);
    f("#f-fond", obs?.typeFond);
    f("#f-comportement", obs?.comportement);
    f("#f-longueur", obs?.longueurCm);
    f("#f-poids", obs?.poidsG);
    f("#f-notes", obs?.notes);
    $("#f-repere").checked = !!obs?.repereTaille;
    if (saved) {
      DRAFT_FIELDS.forEach((id) => ($(id).value = saved.fields[id] ?? ""));
      $("#f-repere").checked = !!saved.fields.repere;
    }
    const hasPos = obs?.lat != null || !!saved?.fields["#f-lat"];
    $("#gps-status").textContent = hasPos ? "Position enregistrée." : "";
    $$("details.more", $("#obs-form")).forEach((d) => (d.open = false));
    setWhereEdit(false);
    $("#form-error").hidden = true;
    $("#btn-delete").hidden = !obs;
    $("#btn-discard").hidden = !saved;
    $("#btn-save").textContent = obs ? "Enregistrer les modifications" : "Enregistrer l'observation";

    showPhoto(null);
    if (obs?.hasPhoto) {
      const blob = await DB.getPhoto(obs.id);
      if (blob) showPhoto(blob);
    }
    if (saved?.photoBlob) {
      state.photoBlob = saved.photoBlob;
      showPhoto(saved.photoBlob);
    }
    show("form");
    updateReadout();
    // Fiche reprise : on garde la position notée au moment de l'observation.
    if (!obs && !hasPos) locate();
    if (saved) toast("Fiche en cours reprise là où tu l'avais laissée.");
  }

  function saveErrorText(err) {
    const full = err && (err.name === "QuotaExceededError" || /quota/i.test(String(err.message || err.name || "")));
    return full
      ? "La fiche n'a pas été enregistrée : le téléphone manque de place. Ta saisie est gardée à l'écran. Exporte tes fiches (Réglages) ou libère de la place, puis touche à nouveau Enregistrer."
      : "La fiche n'a pas été enregistrée à cause d'une erreur du téléphone. Ta saisie est gardée à l'écran : touche à nouveau Enregistrer.";
  }

  $("#obs-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    // Un seul enregistrement à la fois : un double toucher ne crée pas deux fiches.
    if (state.saving) return;
    state.saving = true;
    $("#btn-save").disabled = true;
    try {
      await submitForm();
    } catch (err) {
      const box = $("#form-error");
      box.textContent = saveErrorText(err);
      box.hidden = false;
      box.scrollIntoView({ behavior: "smooth", block: "center" });
      saveDraft();
    } finally {
      state.saving = false;
      $("#btn-save").disabled = false;
    }
  });

  async function submitForm() {
    const d = state.draft;
    const errors = [];
    if (!d.group) errors.push("Choisis un groupe (poisson, crabe…).");
    if (!d.certitude) errors.push("Indique ta certitude sur l'identification.");
    const lat = numOrNull($("#f-lat").value);
    const lon = numOrNull($("#f-lon").value);
    if ((lat === null) !== (lon === null)) errors.push("Indique la latitude et la longitude, ou aucune des deux.");
    if (lat !== null && (lat < -90 || lat > 90 || lon < -180 || lon > 180)) errors.push("La position saisie n'est pas valide.");
    // Valeurs impossibles (souvent une faute de frappe : 300 au lieu de 30).
    const BOUNDS = [
      ["#f-profondeur", 0, 1000, "La profondeur doit être entre 0 et 1000 m."],
      ["#f-longueur", 0.1, LENGTH_MAX[d.group] || 400, `${(LENGTH_TYPE[d.group] || ["Longueur"])[0]} : au plus ${LENGTH_MAX[d.group] || 400} cm pour ce groupe. Vérifie la valeur et l'unité (cm).`],
      ["#f-poids", 1, 700000, "Le poids doit être en grammes, entre 1 g et 700 kg."],
      ["#f-temperature", 0, 35, "La température de l'eau doit être entre 0 et 35 °C."],
      ["#f-nombre", 1, 100000, "Le nombre d'individus doit être d'au moins 1."],
    ];
    for (const [id, min, max, msg] of BOUNDS) {
      const el = $(id);
      if (!el || el.closest("[hidden]")) continue;
      const v = numOrNull(el.value);
      if (v !== null && (v < min || v > max)) errors.push(msg);
    }
    if (errors.length) {
      const box = $("#form-error");
      box.innerHTML = errors.map(esc).join("<br>");
      box.hidden = false;
      box.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const id = state.editing ? state.editing.id : uid();
    const hadPhoto = !!state.editing?.hasPhoto;
    const hasPhoto = !!state.photoBlob || (hadPhoto && !state.photoRemoved);
    const isPeche = d.mode === "peche";
    const isPlongee = d.mode === "plongee";

    const obs = {
      id,
      createdAt: state.editing?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      role: state.role,
      mode: d.mode,
      datetime: $("#f-datetime").value || localDatetimeValue(),
      lat,
      lon,
      gpsAccuracy: lat === null ? null : d.gpsAccuracy ?? null,
      profondeur: numOrNull($("#f-profondeur").value),
      group: d.group,
      speciesId: d.speciesId || null,
      idMethod: d.speciesId ? d.idMethod || "liste" : "groupe seulement",
      autreEspece: d.speciesId ? "" : (d.autreEspece || "").trim(),
      certitude: d.certitude,
      nombre: numOrNull($("#f-nombre").value),
      hasPhoto,
      // Date de prise de vue (EXIF) et contrôle « prise à moins de 24 h de la fiche ».
      photoDate: hasPhoto ? state.photoDate || null : null,
      photoRecente: hasPhoto && Exif.isRecent(state.photoDate, $("#f-datetime").value || localDatetimeValue()),
      repereTaille: hasPhoto && $("#f-repere").checked,
      notes: $("#f-notes").value.trim(),
      // plongée
      temperatureEau: isPlongee ? numOrNull($("#f-temperature").value) : null,
      typeFond: isPlongee ? $("#f-fond").value : "",
      comportement: isPlongee ? $("#f-comportement").value : "",
      // pêche
      longueurCm: isPeche ? numOrNull($("#f-longueur").value) : null,
      typeLongueur: isPeche && numOrNull($("#f-longueur").value) != null ? (LENGTH_TYPE[d.group] || ["Longueur"])[0] : "",
      poidsG: isPeche ? numOrNull($("#f-poids").value) : null,
      methodePeche: isPeche ? d.methodePeche || "" : "",
      devenir: isPeche ? d.devenir || "" : "",
      // L'effort de pêche est maintenant noté une seule fois, sur la sortie.
      dureePecheMin: state.editing?.dureePecheMin ?? null,
      nombreEngins: state.editing?.nombreEngins ?? null,
      sortieId: state.editing?.sortieId || null,
      // Date du dernier export (une fiche modifiée depuis repasse « à exporter »).
      exportedAt: state.editing?.exportedAt || null,
    };

    if (!obs.sortieId) obs.sortieId = await attachToSortie(obs);
    const before = Scoring.carnet(await DB.allObservations());
    await DB.saveObservation(obs, state.photoBlob, !hasPhoto && hadPhoto);
    // Enregistrée : la fiche en cours n'est plus un brouillon.
    const wasEditing = !!state.editing;
    state.draft = null;
    if (!wasEditing) await clearDraft();
    checkStorage();
    const after = Scoring.carnet(await DB.allObservations());

    const b = Scoring.breakdown(obs);
    const sp = obs.speciesId && SPECIES_BY_ID[obs.speciesId];
    let msg;
    if (b.protected) {
      msg = "Fiche enregistrée. Espèce protégée : aucun point, mais merci, cette observation compte beaucoup pour les chercheurs.";
    } else {
      const gained = after.total - before.total;
      const isNew = sp && !before.perSpecies[obs.speciesId];
      if (gained > 0) msg = `Fiche enregistrée · <strong>+${gained} pts</strong>`;
      else if (b.unconfirmed)
        msg = isNew
          ? `${esc(sp.fr)} : à confirmer avec une photo prise sur place. Pas de points, mais ta fiche compte pour les chercheurs.`
          : "Noté, sans points : il manque une photo prise sur place. Ta fiche compte quand même pour les chercheurs.";
      else if (gained < 0) msg = `Fiche enregistrée · ${gained} pts (fiche moins complète qu'avant)`;
      else msg = "Fiche enregistrée. Ton carnet en a déjà une aussi complète : merci, chaque fiche compte pour les chercheurs.";
      if (isNew && !b.unconfirmed) msg += `<br>Nouvelle espèce dans ton carnet : ${esc(sp.fr)}.`;
    }
    // Nouvelle fiche : on reste sur la saisie, prête pour la suivante.
    if (wasEditing) show("list");
    else await openForm(null);
    // La fête seulement quand l'espèce entre vraiment au carnet (photo prise sur place).
    const wasVerified = sp && before.perSpecies[obs.speciesId] && before.perSpecies[obs.speciesId].photo;
    const isNewSp = sp && !b.protected && !b.unconfirmed && !wasVerified;
    if (isNewSp && !wasEditing && after.total > before.total) celebrate(sp, after.total - before.total);
    else {
      stampSaved(!b.protected && !b.unconfirmed && Scoring.isComplete(obs) ? "Fiche complète" : "Noté");
      vibrate(20);
    }
    if (!(isNewSp && !wasEditing && after.total > before.total)) toast(msg, 5000, b.unconfirmed ? "avertit" : Scoring.isComplete(obs) ? "felicite" : "content");
  }

  $("#btn-delete").addEventListener("click", async () => {
    if (!state.editing) return;
    if (!window.confirm("Supprimer définitivement cette fiche ?")) return;
    await DB.deleteObservation(state.editing.id);
    toast("Fiche supprimée.");
    show("list");
  });

  // ---------- Questionnaire d'identification ----------
  function openIdentify() {
    state.identify = { group: state.draft.group, shape: null, query: "" };
    $("#identify-search").value = "";
    $("#identify-modal").hidden = false;
    renderIdentify();
  }

  function closeIdentify() {
    $("#identify-modal").hidden = true;
  }

  $("#btn-identify").addEventListener("click", openIdentify);
  $("#identify-close").addEventListener("click", closeIdentify);
  $("#identify-back").addEventListener("click", () => {
    const s = state.identify;
    if (s.query) {
      s.query = "";
      $("#identify-search").value = "";
    } else if (s.shape) s.shape = null;
    else if (s.group) s.group = null;
    else return closeIdentify();
    renderIdentify();
  });
  $("#identify-search").addEventListener("input", (e) => {
    state.identify.query = e.target.value.trim();
    renderIdentify();
  });

  function normalize(s) {
    return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }

  function speciesCard(sp) {
    return `<div class="sp-card">
      <button type="button" class="sp-card-pick" data-pick="${sp.id}">
        ${refPhoto(sp, "card")}
        <span class="sp-name">${esc(sp.fr)} ${speciesBadges(sp)}</span>
        <span class="latin">${esc(sp.sci)}</span>
        <span class="small hint-txt">${esc(sp.hint)}</span>
      </button>
      ${photoCredit(sp)}
    </div>`;
  }

  function renderIdentify() {
    const s = state.identify;
    const body = $("#identify-body");
    let html = "";
    if (s.query) {
      const res = searchSpecies(s.query);
      $("#identify-title").textContent = "Recherche";
      html = res.length ? res.map(speciesCard).join("") : `<p class="muted">Aucune espèce trouvée dans la liste.</p>`;
      body.innerHTML = html;
      s.method = "liste";
      return;
    }
    if (!s.group) {
      $("#identify-title").textContent = "1. Quel groupe ?";
      html = `<div class="choice-grid">${GROUPS.map((g) => `<button type="button" class="choice" data-g="${g.id}">${Drawings.forGroup(g.id, "big")}${esc(g.label)}</button>`).join("")}</div>`;
    } else if (s.group === "poisson" && !s.shape) {
      $("#identify-title").textContent = "2. Quelle forme ?";
      html = `<div class="option-list">${FISH_SHAPES.map((f) => `<button type="button" class="option" data-shape="${f.id}">${Drawings.forShape(f.id === "autre" ? "autre" : f.id, "opt")}<span>${esc(f.label)}</span></button>`).join("")}</div>`;
    } else {
      const list = SPECIES.filter((sp) => sp.group === s.group && (!s.shape || sp.shape === s.shape));
      $("#identify-title").textContent = s.group === "poisson" ? "3. Laquelle ressemble le plus ?" : "2. Laquelle ressemble le plus ?";
      html = list.map(speciesCard).join("");
      html += `<button type="button" class="btn btn-block none-opt" data-none="1">Aucune ne correspond, ou je ne suis pas sûr : garder seulement le groupe</button>`;
      html += `<p class="muted small">Liste de ${SPECIES.length} espèces courantes. Si ton animal n'y est pas, garde le groupe : tu pourras écrire le nom auquel tu penses.</p>`;
    }
    s.method = "questionnaire guidé";
    body.innerHTML = html;
  }

  $("#identify-body").addEventListener("click", (e) => {
    const s = state.identify;
    const g = e.target.closest("[data-g]");
    const shape = e.target.closest("[data-shape]");
    const pick = e.target.closest("[data-pick]");
    const none = e.target.closest("[data-none]");
    if (g) {
      s.group = g.dataset.g;
      renderIdentify();
    } else if (shape) {
      s.shape = shape.dataset.shape;
      renderIdentify();
    } else if (pick) {
      const sp = SPECIES_BY_ID[pick.dataset.pick];
      state.draft.speciesId = sp.id;
      state.draft.group = sp.group;
      state.draft.idMethod = s.method;
      renderGroupChips();
      renderSelectedSpecies();
      closeIdentify();
      scheduleDraftSave();
    } else if (none) {
      state.draft.group = s.group;
      state.draft.speciesId = null;
      state.draft.idMethod = "groupe seulement";
      renderGroupChips();
      renderSelectedSpecies();
      closeIdentify();
      scheduleDraftSave();
    }
  });

  // ---------- Carnet ----------
  function renderRules() {
    const P = Scoring.POINTS;
    $("#rules-list").innerHTML = [
      `Les points ne comptent qu'avec une photo prise sur place : l'appli lit sa date de prise de vue, qui doit être à moins de 24 h de la fiche. Sans elle, la fiche est gardée et exportée, l'espèce est « à confirmer », sans points.`,
      `Chaque espèce rapporte les points de sa meilleure fiche, une seule fois. Une autre fiche de la même espèce ne rapporte rien de plus, sauf si elle est plus complète. Noter plus, ou prendre plus, ne rapporte donc rien.`,
      `Points d'une fiche : fiche avec photo +${P.fiche} · photo +${P.photo} · repère de taille +${P.repere} · position +${P.position} · profondeur +${P.profondeur} · longueur mesurée (pêche) ou température de l'eau (plongée) +${P.mesure}`,
      `« Je ne sais pas » vaut autant qu'une espèce nommée : une fiche sans espèce compte comme une espèce à identifier, une fois par sortie et par groupe.`,
      `Une prise relâchée, une prise gardée et une simple observation valent exactement pareil.`,
      `Ta certitude ne change pas les points : dire « incertain » ou « je ne sais pas » est toujours bienvenu.`,
      `Les espèces protégées ne rapportent jamais de point. Observe-les sans les prélever.`,
      `Médailles : à confirmer (sans photo prise sur place) · avec photo · fiche complète (photo + repère + position + profondeur + mesure).`,
    ]
      .map((t) => `<li>${esc(t)}</li>`)
      .join("");
  }

  // Médailles dessinées (pas d'emoji) : une pastille avec un liseré.
  const MEDAL_ICON = {
    bronze: `<svg viewBox="0 0 20 20" class="medal-svg m-aconfirmer"><circle cx="10" cy="10" r="7.5"/></svg>`,
    argent: `<svg viewBox="0 0 20 20" class="medal-svg m-argent"><circle cx="10" cy="10" r="7.5"/><circle cx="10" cy="10" r="4.5" class="in"/></svg>`,
    or: `<svg viewBox="0 0 20 20" class="medal-svg m-or"><circle cx="10" cy="10" r="7.5"/><circle cx="10" cy="10" r="4.5" class="in"/></svg>`,
    protegee: `<svg viewBox="0 0 20 20" class="medal-svg m-protegee"><path d="M10 2 L17 5 V10 C17 14 14 17 10 18 C6 17 3 14 3 10 V5 Z"/></svg>`,
  };

  async function renderCarnet() {
    const c = Scoring.carnet(await DB.allObservations());
    const found = Object.keys(c.perSpecies).length;
    $("#carnet-count").textContent = `sur ${SPECIES.length} espèces`;
    $("#carnet-stamp-n").textContent = found;
    $("#carnet-points").textContent = c.total;
    updateLevel(c.total);
    renderRules();
    const LEGEND = { bronze: "à confirmer", argent: "avec photo", or: "fiche complète" };
    $("#medal-legend").innerHTML =
      ["bronze", "argent", "or"].map((id) => `<span>${MEDAL_ICON[id]} ${LEGEND[id]}</span>`).join("") +
      `<span>${MEDAL_ICON.protegee} protégée, aucun point</span>`;
    $("#carnet-groups").innerHTML = GROUPS.map((g) => {
      const list = SPECIES.filter((sp) => sp.group === g.id);
      const found = list.filter((sp) => c.perSpecies[sp.id]);
      const todo = list.filter((sp) => !c.perSpecies[sp.id]);
      const num = (sp) => String(SPECIES.indexOf(sp) + 1).padStart(3, "0");
      const cards = found
        .map((sp) => {
          const e = c.perSpecies[sp.id];
          const m = Scoring.medal(sp.id, e);
          return `<div class="carnet-card found ${m.id === "or" ? "gold" : ""} ${sp.protected ? "is-protected" : ""}" title="${esc(m.label)}" role="button" tabindex="0" data-plate="${sp.id}" aria-label="Planche : ${esc(sp.fr)}">
              <div class="art">${Drawings.forSpecies(sp)}</div>
              <span class="num">N° ${num(sp)}</span>
              <span class="medal">${MEDAL_ICON[m.id]}</span>
              <div class="body">
                <div class="sp-name">${esc(sp.fr)}</div>
                <div class="latin">${esc(sp.sci)}</div>
                <div class="tags">${speciesBadges(sp)}</div>
                <div class="tiny">${e.count} fiche${e.count > 1 ? "s" : ""} · ${esc(m.label)}</div>
              </div>
            </div>`;
        })
        .join("");
      const rows = todo
        .map(
          (sp) =>
            `<li class="todo-row" role="button" tabindex="0" data-plate="${sp.id}">${Drawings.forSpecies(sp, "todo")}<span class="todo-txt"><span class="sp-name">${esc(sp.fr)}</span><span class="latin">${esc(sp.sci)}</span></span><span class="num tiny">N° ${num(sp)}</span></li>`
        )
        .join("");
      return `<section class="carnet-group" data-group="${g.id}">
          <h3 class="group-title">${Drawings.forGroup(g.id, "mini")} ${esc(g.label)} <span class="count num">${found.length} / ${list.length}</span></h3>
          <span class="bar"><span style="width:${Math.round((found.length / list.length) * 100)}%"></span></span>
          ${cards ? `<div class="carnet-grid">${cards}</div>` : ""}
          ${rows ? `<p class="todo-head">À découvrir</p><ul class="todo-list">${rows}</ul>` : ""}
        </section>`;
    }).join("");
  }

  // ---------- Planche d'une espèce (lecture seule) ----------
  // Tout vient de la liste d'espèces et des fiches de l'utilisateur : aucune taille
  // d'espèce inventée. La règle graduée ne montre que SA plus grande mesure.
  function rulerSvg(maxCm) {
    const top = Math.max(10, Math.ceil(maxCm / 10) * 10);
    const W = 280, x0 = 8, x1 = W - 8, k = (x1 - x0) / top;
    let ticks = "";
    for (let c = 0; c <= top; c++) {
      const x = (x0 + c * k).toFixed(1);
      const h = c % 10 === 0 ? 12 : c % 5 === 0 ? 8 : 4;
      if (top > 60 && c % 5) continue;
      ticks += `<line x1="${x}" y1="22" x2="${x}" y2="${22 - h}"/>`;
      if (c % 10 === 0) ticks += `<text x="${x}" y="36">${c}</text>`;
    }
    const xm = (x0 + maxCm * k).toFixed(1);
    return `<svg class="ruler" viewBox="0 0 ${W} 40" aria-hidden="true"><rect x="2" y="2" width="${W - 4}" height="22" rx="1"/>${ticks}<path class="mark" d="M${xm} 0 L${xm} 24"/></svg>`;
  }

  async function openPlate(id) {
    const sp = SPECIES_BY_ID[id];
    if (!sp) return;
    const obs = (await DB.allObservations()).filter((o) => o.speciesId === id);
    const e = Scoring.carnet(obs).perSpecies[id];
    const m = e ? Scoring.medal(id, e) : null;
    const num = String(SPECIES.indexOf(sp) + 1).padStart(3, "0");
    const lengths = obs.map((o) => o.longueurCm).filter((x) => typeof x === "number" && x > 0);
    const maxL = lengths.length ? Math.max(...lengths) : null;
    const first = obs.map((o) => o.datetime || o.createdAt).filter(Boolean).sort()[0];
    const ph = typeof PHOTOS !== "undefined" && PHOTOS[sp.id];
    const el = $("#plate");
    el.innerHTML = `
      <div class="plate" role="dialog" aria-modal="true" aria-label="Planche : ${esc(sp.fr)}">
        <p class="plate-num">Planche N° ${num}</p>
        <div class="plate-art ${e ? "" : "is-todo"}">${Drawings.forSpecies(sp, e ? "" : "todo")}</div>
        <h2 class="plate-name"><span class="label">${esc(sp.fr)}</span></h2>
        <p class="latin plate-latin">${esc(sp.sci)}</p>
        ${speciesBadges(sp) ? `<div class="tags">${speciesBadges(sp)}</div>` : ""}
        ${sp.hint ? `<p class="plate-hint"><span class="hand">À reconnaître :</span> ${esc(sp.hint)}</p>` : ""}
        ${maxL ? `<figure class="plate-ruler">${rulerSvg(maxL)}<figcaption>Ta plus grande mesure : <b>${String(maxL).replace(".", ",")} cm</b></figcaption></figure>` : ""}
        ${ph ? `<figure class="plate-photo"><span class="corners">${refPhoto(sp)}</span><figcaption>Photo de référence. ${photoCredit(sp)}</figcaption></figure>` : ""}
        <p class="plate-stats">${e ? `${e.count} fiche${e.count > 1 ? "s" : ""} · ${esc(m.label)}${first ? ` · notée pour la 1re fois le ${esc(dayLabel(first))}` : ""}` : "Pas encore dans ton carnet."}</p>
        <button type="button" class="btn plate-close">Fermer</button>
      </div>`;
    el.hidden = false;
    document.body.classList.add("no-scroll");
    $(".plate-close", el).focus();
  }
  function closePlate() {
    const el = $("#plate");
    if (el.hidden) return;
    el.hidden = true;
    el.innerHTML = "";
    document.body.classList.remove("no-scroll");
  }
  $("#carnet-groups").addEventListener("click", (e) => {
    const c = e.target.closest("[data-plate]");
    if (c) openPlate(c.dataset.plate);
  });
  $("#carnet-groups").addEventListener("keydown", (e) => {
    const c = e.target.closest("[data-plate]");
    if (c && (e.key === "Enter" || e.key === " ")) (e.preventDefault(), openPlate(c.dataset.plate));
  });
  $("#plate").addEventListener("click", (e) => {
    if (e.target.id === "plate" || e.target.closest(".plate-close")) closePlate();
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && closePlate());

  // ---------- Réglages ----------
  async function renderSettings() {
    setSeg("settings-role", state.role);
    $("#settings-precision").value = String(state.precision);
    const obs = await DB.allObservations();
    const photos = obs.filter((o) => o.hasPhoto).length;
    const pending = obs.filter(isPendingExport).length;
    const last = await DB.getSetting("lastExportAt");
    $("#export-summary").textContent =
      `${obs.length} fiche${obs.length > 1 ? "s" : ""}, dont ${photos} avec photo. ` +
      (obs.length ? (pending ? `${pendingText(pending)}.` : "Toutes ont été exportées.") : "") +
      (last ? ` Dernier export : ${dayLabel(last)}.` : obs.length ? " Aucun export pour l'instant." : "");
    const lastBackup = await DB.getSetting("lastBackupAt");
    $("#backup-status").textContent = lastBackup ? `Dernière sauvegarde : ${dayLabel(lastBackup)}.` : obs.length ? "Aucune sauvegarde pour l'instant." : "";
    $("#species-total").textContent = SPECIES.length;
    $("#app-version").textContent = APP_VERSION;
  }

  $("#settings-role").addEventListener("click", async (e) => {
    const b = e.target.closest("[data-role]");
    if (!b) return;
    state.role = b.dataset.role;
    await DB.setSetting("role", state.role);
    setSeg("settings-role", state.role);
    toast("Profil mis à jour.");
  });

  $("#settings-precision").addEventListener("change", async (e) => {
    state.precision = Number(e.target.value);
    await DB.setSetting("precision", state.precision);
    toast("Préférence enregistrée.");
  });

  function exportOptions() {
    const labels = { 0.01: "1 km", 0.05: "5 km", 0.1: "10 km" };
    return { step: state.precision, label: labels[state.precision] || "" };
  }

  $("#btn-export-csv").addEventListener("click", async () => {
    const obs = await DB.allObservations();
    const sorties = await DB.allSorties();
    if (!obs.length && !sorties.length) return toast("Aucune fiche à exporter.");
    await Exporter.exportCSV(obs, { ...exportOptions(), sorties });
    await markAllExported(obs, sorties);
  });

  // Après un export : chaque fiche et sortie reçoit la date de l'export.
  async function markAllExported(obs, sorties) {
    const at = new Date().toISOString();
    try {
      await DB.markExported(obs.map((o) => o.id), sorties.map((s) => s.id), at);
      await DB.setSetting("lastExportAt", at);
      toast(`Fichier créé avec ${obs.length} fiche${obs.length > 1 ? "s" : ""}. Envoie-le au laboratoire ou à l'association de ton choix.`, 5000);
    } catch (e) {
      /* le fichier est créé ; seul le compteur ne sera pas à jour */
    }
    renderSettings();
  }

  // Photos de référence : rangées dans le même cache que celui du service
  // worker, pour être visibles en mer. Lancé tout seul à l'ouverture si le
  // téléphone a du réseau, et depuis le bouton des Réglages.
  const PHOTO_CACHE = "obs-marines-photos-v2"; // même nom que dans sw.js
  let photoJob = null;
  function cachePhotos(onProgress) {
    if (photoJob) return photoJob;
    photoJob = (async () => {
      const urls = Object.values(PHOTOS).map((p) => p.thumb);
      if (!("caches" in window)) return { ok: 0, total: urls.length };
      const cache = await caches.open(PHOTO_CACHE);
      let ok = 0;
      let i = 0;
      const worker = async () => {
        while (i < urls.length) {
          const u = urls[i++];
          try {
            if (!(await cache.match(u, { ignoreVary: true }))) {
              const res = await fetch(u, { mode: "cors", credentials: "omit", referrerPolicy: "no-referrer" });
              if (res.ok) await cache.put(u, res);
              else throw new Error("photo indisponible");
            }
            ok++;
          } catch (e) {
            /* photo indisponible : on continue */
          }
          if (onProgress) onProgress(ok, urls.length);
        }
      };
      await Promise.all([1, 2, 3, 4].map(worker));
      await DB.setSetting("photosCachedV3", ok);
      return { ok, total: urls.length };
    })().finally(() => (photoJob = null));
    return photoJob;
  }

  function photoStatusText(ok, total) {
    return ok === total ? `Les ${ok} photos sont disponibles hors ligne.` : `${ok} photos sur ${total} disponibles hors ligne. Réessaie avec une meilleure connexion.`;
  }

  $("#btn-photos-offline").addEventListener("click", async () => {
    const status = $("#photos-offline-status");
    status.textContent = "Téléchargement…";
    const r = await cachePhotos((ok, total) => (status.textContent = `Téléchargement… ${ok} / ${total}`));
    status.textContent = photoStatusText(r.ok, r.total);
  });

  $("#btn-export-zip").addEventListener("click", async () => {
    const obs = await DB.allObservations();
    const sorties = await DB.allSorties();
    if (!obs.length && !sorties.length) return toast("Aucune fiche à exporter.");
    toast("Préparation du fichier…");
    await Exporter.exportZip(obs, { ...exportOptions(), sorties });
    await markAllExported(obs, sorties);
  });

  // ---------- Sauvegarde et restauration ----------
  $("#btn-backup").addEventListener("click", async () => {
    const status = $("#backup-status");
    try {
      status.textContent = "Préparation de la sauvegarde…";
      const b = await Backup.create();
      if (!b.count) {
        status.textContent = "";
        return toast("Aucune fiche à sauvegarder.");
      }
      const how = await Backup.shareOrDownload(b.blob, b.name);
      if (how === "cancelled") {
        status.textContent = "Sauvegarde annulée.";
        return;
      }
      await DB.setSetting("lastBackupAt", new Date().toISOString());
      toast(`Sauvegarde créée : ${b.count} fiche${b.count > 1 ? "s" : ""}, ${b.photos} photo${b.photos > 1 ? "s" : ""}.`, 4500);
    } catch (e) {
      status.textContent = "La sauvegarde n'a pas pu être créée. Réessaie, ou libère de la place sur le téléphone.";
      return;
    }
    renderSettings();
  });

  $("#btn-restore").addEventListener("click", () => $("#restore-file").click());
  $("#restore-file").addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file) return;
    const status = $("#backup-status");
    status.textContent = "Restauration…";
    try {
      const r = await Backup.restore(file);
      const parts = [];
      if (r.added) parts.push(`${r.added} fiche${r.added > 1 ? "s" : ""} ajoutée${r.added > 1 ? "s" : ""}`);
      if (r.updated) parts.push(`${r.updated} mise${r.updated > 1 ? "s" : ""} à jour`);
      if (r.unchanged) parts.push(`${r.unchanged} déjà présente${r.unchanged > 1 ? "s" : ""}`);
      state.role = (await DB.getSetting("role")) || state.role;
      const p = await DB.getSetting("precision");
      if (p !== undefined) state.precision = p;
      updateLevel(Scoring.carnet(await DB.allObservations()).total);
      await renderSettings();
      status.textContent = `Restauration terminée : ${parts.join(", ") || "aucune fiche dans ce fichier"}.`;
    } catch (err) {
      status.textContent = err && err.message ? err.message : "Ce fichier n'a pas pu être lu.";
    }
  });

  $("#btn-wipe").addEventListener("click", async () => {
    if (!window.confirm("Effacer toutes tes fiches et photos de ce téléphone ? Pense à exporter avant. Cette action est définitive.")) return;
    const obs = await DB.allObservations();
    for (const o of obs) await DB.deleteObservation(o.id);
    for (const s of await DB.allSorties()) await DB.deleteSortie(s.id);
    await DB.setSetting("openSortieId", null);
    state.sortie = null;
    toast("Toutes les fiches ont été effacées.");
    renderSettings();
  });

  // ---------- Hors ligne ----------
  function updateOnline() {
    $("#offline-badge").hidden = navigator.onLine;
  }
  window.addEventListener("online", updateOnline);
  window.addEventListener("offline", updateOnline);

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  // Demande au navigateur de ne pas effacer les données en cas de manque de place.
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

  $("#btn-privacy-ok").addEventListener("click", () => {
    $("#privacy-note").hidden = true;
    DB.setSetting("privacySeen", true).then(showInstallNote);
  });

  // ---------- Aide à l'installation ----------
  // Une appli installée est rouverte (un onglet s'oublie) et, sur iPhone,
  // ses données ne sont pas effacées après 7 jours sans visite.
  let installPrompt = null;
  const isStandalone = () =>
    window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const isIOS = () =>
    /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  async function showInstallNote() {
    if (isStandalone() || (await DB.getSetting("installNoteClosed"))) return;
    if (!(await DB.getSetting("privacySeen"))) return; // une information à la fois
    if (isIOS()) {
      $("#install-ios").hidden = false;
      $("#install-note").hidden = false;
    } else if (installPrompt) {
      $("#install-android").hidden = false;
      $("#install-note").hidden = false;
    }
  }
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    installPrompt = e;
    showInstallNote();
  });
  window.addEventListener("appinstalled", () => {
    $("#install-note").hidden = true;
    installPrompt = null;
  });
  $("#btn-install").addEventListener("click", async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    try {
      await installPrompt.userChoice;
    } catch (e) {
      /* choix indisponible */
    }
    installPrompt = null;
    $("#install-note").hidden = true;
  });
  $("#btn-install-close").addEventListener("click", () => {
    $("#install-note").hidden = true;
    DB.setSetting("installNoteClosed", true);
  });

  // Prévient AVANT que le stockage soit plein (sinon les fiches ne s'enregistrent plus).
  async function checkStorage() {
    try {
      if (!navigator.storage || !navigator.storage.estimate) return;
      const { usage = 0, quota = 0 } = await navigator.storage.estimate();
      const low = quota > 0 && (quota - usage < 50 * 1024 * 1024 || usage / quota > 0.9);
      $("#storage-note").hidden = !low;
    } catch (e) {
      /* estimation indisponible */
    }
  }

  // ---------- Démarrage ----------
  (async () => {
    updateOnline();
    state.role = await DB.getSetting("role");
    const p = await DB.getSetting("precision");
    if (p !== undefined) state.precision = p;
    state.lastMode = await DB.getSetting("lastMode");
    if (!state.role) {
      // Plus d'écran d'accueil : l'appli s'ouvre directement sur la saisie.
      state.role = "both";
      await DB.setSetting("role", state.role);
    }
    $("#privacy-note").hidden = !!(await DB.getSetting("privacySeen"));
    showInstallNote();
    updateLevel(Scoring.carnet(await DB.allObservations()).total);
    // L'accueil ne doit jamais retarder la saisie : pendant une sortie en cours,
    // ou s'il reste une fiche commencée, on ouvre directement sur la saisie.
    let draftLeft = null;
    try {
      draftLeft = await DB.getSetting("draft");
    } catch (e) {
      draftLeft = null;
    }
    if ((await loadOpenSortie()) || draftLeft) openForm(null);
    else show("home");
    checkStorage();
    // Photos de référence : téléchargées dès la première ouverture avec réseau.
    const cached = (await DB.getSetting("photosCachedV3")) || 0;
    if (navigator.onLine && cached < Object.keys(PHOTOS).length) {
      cachePhotos().then((r) => {
        const st = $("#photos-offline-status");
        if (st) st.textContent = photoStatusText(r.ok, r.total);
      });
    }
  })();
})();
