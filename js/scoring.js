/*
 * Règles du carnet d'espèces.
 *
 * Principes (décidés pour que le jeu reste scientifique) :
 * 1. Une photo sous l'eau, une prise relâchée et une prise gardée comptent
 *    exactement pareil : le devenir de l'animal ne change rien aux points.
 * 2. Une espèce protégée ne rapporte jamais rien (0 point, pas de médaille),
 *    pour ne jamais encourager sa capture. La fiche reste enregistrée et
 *    exportée : elle est précieuse pour les chercheurs.
 * 3. On récompense surtout une fiche complète (photo, repère de taille,
 *    position, profondeur, mesure), pas seulement la nouveauté.
 * 4. Dire « incertain » ne coûte rien : la certitude n'influence pas les
 *    points, pour ne pas pousser à surestimer son identification.
 * 5. Contre la triche (décidé le 2026-12-02) : une fiche ne rapporte des
 *    points que si elle a une photo prise sur place, c'est-à-dire dont la
 *    date de prise de vue (EXIF) est à moins de 24 h de la fiche. Sinon la
 *    fiche est gardée et exportée, l'espèce est « à confirmer », 0 point.
 *    Ce n'est pas une preuve (une date se modifie), c'est un frein.
 * 6. Ni la quantité ni la nouveauté (décidé le 2026-12-02) : chaque espèce
 *    rapporte les points de sa MEILLEURE fiche, une seule fois. Une autre
 *    fiche de la même espèce ne rapporte rien de plus, sauf si elle est plus
 *    complète (on ne compte que la différence). Ainsi, noter 10 poissons en
 *    10 fiches ne rapporte pas plus qu'en une seule, et prendre plus de
 *    poissons ne rapporte rien. Plus de bonus « nouvelle espèce ».
 * 7. « Je ne sais pas » ne doit pas valoir moins qu'une espèce devinée : une
 *    fiche sans espèce (ou « autre espèce ») compte comme une espèce à
 *    identifier, une fois par sortie et par groupe, avec les mêmes points.
 */
const Scoring = (() => {
  const POINTS = {
    fiche: 1,
    photo: 2,
    repere: 1,
    position: 1,
    profondeur: 1,
    mesure: 1, // longueur (pêche) ou température de l'eau (plongée)
  };

  function isProtected(obs) {
    const sp = obs.speciesId && SPECIES_BY_ID[obs.speciesId];
    return !!(sp && sp.protected);
  }

  // Photo jointe ET prise à moins de 24 h de la fiche (voir js/exif.js).
  function isVerified(obs) {
    return !!(obs.hasPhoto && obs.photoRecente);
  }

  function hasMesure(obs) {
    return obs.mode === "peche" ? isNum(obs.longueurCm) : isNum(obs.temperatureEau);
  }

  function isNum(v) {
    return v !== null && v !== undefined && v !== "" && !isNaN(Number(v));
  }

  // Détail des points d'une fiche (sans le bonus de nouvelle espèce).
  function breakdown(obs) {
    if (isProtected(obs)) return { total: 0, items: [], protected: true };
    if (!isVerified(obs)) return { total: 0, items: [], protected: false, unconfirmed: true };
    const items = [["Fiche enregistrée", POINTS.fiche]];
    if (obs.hasPhoto) items.push(["Photo", POINTS.photo]);
    if (obs.hasPhoto && obs.repereTaille) items.push(["Repère de taille sur la photo", POINTS.repere]);
    if (isNum(obs.lat) && isNum(obs.lon)) items.push(["Position", POINTS.position]);
    if (isNum(obs.profondeur)) items.push(["Profondeur", POINTS.profondeur]);
    if (hasMesure(obs)) items.push([obs.mode === "peche" ? "Longueur mesurée" : "Température de l'eau", POINTS.mesure]);
    return { total: items.reduce((a, [, p]) => a + p, 0), items, protected: false };
  }

  function isComplete(obs) {
    return isVerified(obs) && obs.repereTaille && isNum(obs.lat) && isNum(obs.profondeur) && hasMesure(obs);
  }

  // Calcule l'état du carnet à partir de toutes les fiches.
  // Total = somme, pour chaque espèce (ou espèce à identifier), des points
  // de sa meilleure fiche. Les fiches en plus ne rapportent rien.
  function carnet(observations) {
    const perSpecies = {};
    const best = {}; // clé -> points de la meilleure fiche
    for (const obs of observations) {
      const b = breakdown(obs);
      let key = null;
      if (obs.speciesId && SPECIES_BY_ID[obs.speciesId]) {
        const entry = (perSpecies[obs.speciesId] ||= { count: 0, photo: false, complete: false, points: 0 });
        entry.count += 1;
        if (isVerified(obs)) entry.photo = true;
        if (isComplete(obs)) entry.complete = true;
        key = `sp:${obs.speciesId}`;
      } else if (obs.group) {
        // Espèce à identifier : une par sortie et par groupe (un nom tapé ne compte pas à part).
        key = `inc:${obs.sortieId || obs.id}:${obs.group}`;
      }
      if (key && b.total > (best[key] || 0)) best[key] = b.total;
    }
    let total = 0;
    for (const [key, pts] of Object.entries(best)) {
      total += pts;
      if (key.startsWith("sp:")) perSpecies[key.slice(3)].points = pts;
    }
    return { total, perSpecies };
  }

  // Médaille d'une espèce dans le carnet.
  function medal(speciesId, entry) {
    const sp = SPECIES_BY_ID[speciesId];
    if (!entry) return null;
    if (sp && sp.protected) return { id: "protegee", label: "Observée — espèce protégée, aucun point" };
    if (entry.complete) return { id: "or", label: "Fiche complète" };
    if (entry.photo) return { id: "argent", label: "Avec photo" };
    return { id: "bronze", label: "À confirmer : photo prise sur place manquante" };
  }

  // Niveaux : seulement de la progression personnelle (pas de classement).
  const LEVELS = [
    { min: 0, name: "Moussaillon" },
    { min: 15, name: "Matelot" },
    { min: 40, name: "Observateur" },
    { min: 80, name: "Naturaliste" },
    { min: 150, name: "Biologiste de terrain" },
    { min: 300, name: "Océanographe" },
  ];

  function level(points) {
    let i = 0;
    while (i + 1 < LEVELS.length && points >= LEVELS[i + 1].min) i++;
    const cur = LEVELS[i];
    const next = LEVELS[i + 1] || null;
    const progress = next ? (points - cur.min) / (next.min - cur.min) : 1;
    return { name: cur.name, rank: i + 1, next, progress };
  }

  return { POINTS, LEVELS, breakdown, carnet, medal, level, isProtected, isComplete, isVerified };
})();
