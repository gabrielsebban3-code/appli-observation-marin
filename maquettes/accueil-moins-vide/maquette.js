/* Remplit les trois propositions. Données fictives pour l'état « rempli ». */
(() => {
  const q = new URLSearchParams(location.search);
  const V = (q.get("v") || "A").toUpperCase();
  const FULL = q.get("etat") === "rempli";
  document.body.dataset.v = V;
  document.body.dataset.pal = q.get("pal") || "actuelle";
  if (q.get("shot")) document.body.classList.add("shot");

  const sp = (sci) => SPECIES.find((s) => s.sci === sci);
  const D = (s, cls = "") => Drawings.forSpecies(s, cls);
  const total = SPECIES.length;
  const byGroup = (g) => SPECIES.filter((s) => g.includes(s.group)).length;
  const fish = byGroup(["poisson"]), crust = byGroup(["crabe", "crevette", "langouste_homard", "autre"]), ceph = byGroup(["cephalopode"]);

  // Espèces courantes, jamais protégées, montrées comme emplacements à remplir.
  const SLOTS = ["Diplodus sargus", "Coris julis", "Octopus vulgaris", "Callinectes sapidus",
    "Serranus scriba", "Sepia officinalis", "Mullus surmuletus", "Palaemon elegans"].map(sp);
  const FOUND = new Set(FULL ? ["Diplodus sargus", "Octopus vulgaris", "Callinectes sapidus", "Coris julis"] : []);
  const nFound = FULL ? 7 : 0;

  const TIP = { t: "Tu remplis tes fiches le soir ? Touche « Corriger » pour remettre l'heure de l'observation.", src: "Darwin Core, terme eventDate" };
  const BTN = `<button type="button" class="btn-new"><span class="plus" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 4v16M4 12h16"/></svg></span><span><span class="t1">Nouvelle observation</span><span class="t2">30 secondes, même sans réseau</span></span></button>`;
  const today = new Date(2026, 11, 8).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
  const cap = (s) => s[0].toUpperCase() + s.slice(1);

  // ---------- A : le carnet à remplir ----------
  const gk = (g) => g === "poisson" ? "poisson" : g === "cephalopode" ? "ceph" : "crust";
  const bar = (label, n, of, g) => `<div class="gbar g-${g}"><span>${label}</span><span class="track"><span class="fill" style="width:${(100 * n / of).toFixed(1)}%"></span></span><span class="n">${n}/${of}</span></div>`;
  const slot = (s, i) => {
    const f = FOUND.has(s.sci);
    const tag = s.alien ? `<span class="tag">invasive</span>` : "";
    return `<div class="slot g-${gk(s.group)}${f ? " found" : ""}">${D(s)}<span class="nm">${s.fr}</span>${f ? `<span class="no">noté le ${["6 déc.", "6 déc.", "29 nov.", "22 nov."][[...FOUND].indexOf(s.sci)]}</span>` : `<span class="no">${s.sci}</span>`}${tag}</div>`;
  };
  document.getElementById("A").innerHTML = `
    <div class="greet-mini">${Mascot.svg(FULL ? "content" : "accueil")}
      <p><strong>${FULL ? "Te revoilà !" : `Salut, moi c'est ${Mascot.NAME} !`}</strong><span class="muted">${FULL ? "Qu'as-tu vu aujourd'hui ?" : "Après chaque sortie, note ce que tu as vu."}</span></p></div>
    ${BTN}
    <section class="rub">
      <div class="rub-head"><h2>Mon carnet</h2><button class="btn-link">Tout voir</button></div>
      <div class="count"><span class="serif-num">${nFound}</span><span class="of">/ ${total} espèces notées</span></div>
      <div class="gbars">${bar("Poissons", FULL ? 4 : 0, fish, "poisson")}${bar("Crustacés", FULL ? 2 : 0, crust, "crust")}${bar("Céphalopodes", FULL ? 1 : 0, ceph, "ceph")}</div>
      <div class="slots">${SLOTS.map(slot).join("")}</div>
      <div class="foot small muted"><span>${FULL ? "Quelques espèces courantes, pour commencer" : "Quelques espèces courantes, pour commencer"}</span></div>
    </section>
    <p class="tipline small"><b>Astuce :</b> ${TIP.t}<span class="src">Source : ${TIP.src}</span></p>`;

  // ---------- B : le journal de bord ----------
  const sortieItems = [
    [sp("Callinectes sapidus"), "2 · gardés", "photo"],
    [sp("Diplodus sargus"), "5 · vus", "photo"],
    [sp("Octopus vulgaris"), "1 · vu", "sans photo"],
  ];
  const li = ([s, n, ph]) => `<li>${D(s)}<span class="nm">${s.fr}<span class="la">${s.sci}</span></span><span class="q">${n}<br>${ph}</span></li>`;
  document.getElementById("B").innerHTML = `
    <div class="strip">${Scene.strip()}${Mascot.svg(FULL ? "content" : "accueil")}</div>
    <div class="dateline"><p class="d">${cap(today)}</p><p class="s">${FULL ? `${Mascot.NAME} : qu'as-tu vu aujourd'hui ?` : `${Mascot.NAME} : ton carnet de terrain commence ici.`}</p></div>
    ${BTN}
    <div class="ledger">
      <div><span class="serif-num">${FULL ? 12 : 0}</span><span class="lbl">fiches</span></div>
      <div><span class="serif-num">${FULL ? 7 : 0}</span><span class="lbl">espèces sur ${total}</span></div>
      <div class="${FULL ? "warn" : ""}"><span class="serif-num">${FULL ? 3 : 0}</span><span class="lbl">à exporter${FULL ? `<br><button class="btn-link small">Exporter</button>` : ""}</span></div>
    </div>
    <section class="rub sortie${FULL ? "" : " example"}" style="border-top-width:1px;border-top-color:var(--rule)">
      <div class="rub-head"><h2>${FULL ? "Dernière sortie" : "Ta première sortie"}</h2>${FULL ? `<span class="kicker">dimanche 6 déc.</span>` : `<span class="stamp">exemple</span>`}</div>
      <div class="meta">${FULL ? `<span><b>Pêche</b> · ligne</span><span><b>2 h 30</b> en mer</span><span>Zone : <b>Côte Bleue</b></span>` : `<span><b>Plongée</b> ou <b>pêche</b></span><span>durée</span><span>zone approximative</span>`}</div>
      <ul>${sortieItems.map(li).join("")}</ul>
    </section>
    <div class="margin-note"><span class="q">“</span><div><span class="h">Conseil du jour</span><p>${TIP.t}</p><p class="src">Source : ${TIP.src}</p></div></div>`;

  // ---------- C : la planche illustrée ----------
  const STRIP = SLOTS.slice(0, 5);
  const posi = `<svg class="posi" viewBox="0 0 64 32" aria-hidden="true"><path d="M4 30 C 20 27, 44 31, 60 28" fill="none" style="stroke:var(--navy)" stroke-width="1.6"/><g fill="none" style="stroke:var(--blade)" stroke-width="1.6" stroke-linecap="round"><path d="M20 29 C 20 18, 24 10, 28 4"/><path d="M26 29 C 27 20, 32 14, 36 8"/><path d="M32 29 C 33 22, 38 18, 42 14" stroke-dasharray="2 3"/><path d="M38 29 C 40 24, 44 22, 48 22" stroke-dasharray="2 3"/></g></svg>`;
  document.getElementById("C").innerHTML = `
    <div class="scene">${Scene.planche()}<h2 class="title">${FULL ? "Te revoilà !" : "Ce que tu vois sous l'eau compte."}<em>${FULL ? "Qu'as-tu vu aujourd'hui ?" : `Chaque fiche aide les chercheurs à suivre la mer.`}</em></h2></div>
    ${BTN}
    ${FULL ? `<div class="lastf">${D(sp("Callinectes sapidus"))}<span>Dernière fiche : <b>Crabe bleu</b>, dimanche · <span class="muted">3 fiches à exporter</span> <button class="btn-link small">Exporter</button></span></div>` : ""}
    <section class="rub">
      <div class="rub-head"><h2>À quoi servent tes fiches</h2></div>
      <div class="roles">
        <div>${D(sp("Callinectes sapidus"))}<b>Les espèces qui arrivent</b><span>comme le crabe bleu, venu d'Amérique</span></div>
        <div>${D(sp("Diplodus sargus"), "faded")}<b>Celles qui se font rares</b><span>repérées quand on en voit moins</span></div>
        <div>${posi}<b>Les fonds abîmés</b><span>herbiers et roches qui changent</span></div>
      </div>
    </section>
    <section class="rub" style="border-top-width:1px;border-top-color:var(--rule)">
      <div class="rub-head"><h2>Mon carnet</h2><span class="kicker">${nFound} / ${total} espèces</span></div>
      <div class="strip-carnet">${STRIP.map((s) => `<div class="${FOUND.has(s.sci) ? "found" : ""}">${D(s)}<span>${s.fr}</span></div>`).join("")}</div>
    </section>`;
})();
