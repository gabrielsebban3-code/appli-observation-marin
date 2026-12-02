/*
 * Export des données : un fichier CSV (colonnes compatibles Darwin Core,
 * le format standard de la biodiversité) et, au choix, un .zip contenant
 * le CSV et les photos.
 */
const Exporter = (() => {
  const APP_VERSION = "1.0.0";

  const MODE_LABEL = { plongee: "plongée", peche: "pêche" };

  // Arrondit une coordonnée sur une grille de `step` degrés (zone approximative).
  function blur(value, step) {
    if (value === null || value === undefined || value === "") return "";
    const v = Number(value);
    if (!step) return v.toFixed(5);
    const decimals = Math.max(0, Math.ceil(-Math.log10(step)));
    return (Math.round(v / step) * step).toFixed(decimals);
  }

  function uncertaintyMeters(step, gpsAccuracy) {
    if (!step) return gpsAccuracy ? Math.round(gpsAccuracy) : "";
    // Demi-diagonale d'une case de la grille, en mètres (approximation).
    return Math.round((step * 111000 * Math.SQRT2) / 2);
  }

  function photoName(obs) {
    return obs.hasPhoto ? `photos/${obs.id}.jpg` : "";
  }

  const COLUMNS = [
    // Darwin Core
    ["occurrenceID", (o) => o.id],
    ["eventID", (o) => o.sortieId || ""],
    ["basisOfRecord", () => "HumanObservation"],
    ["eventDate", (o) => withOffset(o.datetime)],
    ["samplingProtocol", (o) => (o.mode === "peche" ? `pêche - ${o.methodePeche || "non précisé"}` : "plongée")],
    ["decimalLatitude", (o, opt) => blur(o.lat, opt.step)],
    ["decimalLongitude", (o, opt) => blur(o.lon, opt.step)],
    ["coordinateUncertaintyInMeters", (o, opt) => (o.lat !== null && o.lat !== undefined && o.lat !== "" ? uncertaintyMeters(opt.step, o.gpsAccuracy) : "")],
    ["geodeticDatum", (o) => (o.lat !== null && o.lat !== undefined && o.lat !== "" ? "WGS84" : "")],
    ["minimumDepthInMeters", (o) => val(o.profondeur)],
    ["maximumDepthInMeters", (o) => val(o.profondeur)],
    ["scientificName", (o) => sp(o)?.sci || ""],
    ["scientificNameID", (o) => (sp(o) ? `urn:lsid:marinespecies.org:taxname:${sp(o).aphia}` : "")],
    ["vernacularName", (o) => sp(o)?.fr || ""],
    ["individualCount", (o) => val(o.nombre)],
    ["associatedMedia", (o) => photoName(o)],
    ["occurrenceRemarks", (o) => o.notes || ""],
    // Champs propres à l'appli
    ["groupe", (o) => GROUPS.find((g) => g.id === o.group)?.label || ""],
    ["certitude_identification", (o) => o.certitude || ""],
    ["methode_identification", (o) => o.idMethod || ""],
    ["autre_espece_a_verifier", (o) => (o.speciesId ? "" : o.autreEspece || "")],
    ["photo_jointe", (o) => (o.hasPhoto ? "oui" : "non")],
    ["photo_date_prise_de_vue", (o) => (o.hasPhoto && o.photoDate ? o.photoDate : "")],
    ["photo_prise_sur_place", (o) => (!o.hasPhoto ? "" : !o.photoDate ? "inconnu" : o.photoRecente ? "oui" : "non")],
    ["type_sortie", (o) => MODE_LABEL[o.mode] || ""],
    ["temperature_eau_c", (o) => val(o.temperatureEau)],
    ["type_fond", (o) => o.typeFond || ""],
    ["comportement", (o) => o.comportement || ""],
    ["longueur_cm", (o) => val(o.longueurCm)],
    ["type_longueur", (o) => (o.longueurCm != null ? o.typeLongueur || "" : "")],
    ["poids_g", (o) => val(o.poidsG)],
    ["methode_peche", (o) => o.methodePeche || ""],
    ["devenir", (o) => o.devenir || ""],
    ["repere_taille_sur_photo", (o) => (o.hasPhoto ? (o.repereTaille ? "oui" : "non") : "")],
    ["sortie_debut", (o, opt) => withOffset(S(o, opt)?.debut || "")],
    ["sortie_fin", (o, opt) => withOffset(S(o, opt)?.fin || "")],
    ["duree_sortie_min", (o, opt) => (S(o, opt) ? val(S(o, opt).dureeMin) : val(o.dureePecheMin))],
    ["nombre_engins", (o, opt) => (S(o, opt) ? val(S(o, opt).nombreEngins) : val(o.nombreEngins))],
    ["profondeur_max_sortie_m", (o, opt) => val(S(o, opt)?.profondeurMax)],
    ["sortie_terminee", (o, opt) => (S(o, opt) ? (S(o, opt).closed ? "oui" : "non (en cours)") : "")],
    ["sortie_sans_observation", (o) => (o.isEmptySortie ? "oui" : o.sortieId ? "non" : "")],
    ["statut_espece", (o) => (sp(o)?.protected ? "protégée" : sp(o)?.alien ? "non indigène" : "")],
    ["precision_position", (o, opt) => (opt.step ? `zone ~${opt.label}` : "exacte")],
    ["version_appli", () => APP_VERSION],
  ];

  // Ajoute le décalage horaire du téléphone (ex. 2026-07-14T10:30+02:00).
  function withOffset(local) {
    if (!local) return "";
    const d = new Date(local);
    if (isNaN(d)) return local;
    const off = -d.getTimezoneOffset();
    const sign = off >= 0 ? "+" : "-";
    const pad = (n) => String(Math.floor(Math.abs(n))).padStart(2, "0");
    return `${local.slice(0, 16)}${sign}${pad(off / 60)}:${pad(off % 60)}`;
  }

  function sp(o) {
    return o.speciesId ? SPECIES_BY_ID[o.speciesId] : null;
  }
  function val(v) {
    return v === null || v === undefined ? "" : String(v);
  }

  function csvCell(v) {
    let s = String(v ?? "");
    // Texte libre commençant par = + - @ : Excel l'exécuterait comme une formule.
    if (/^[=+\-@\t\r]/.test(s) && isNaN(Number(s))) s = "'" + s;
    return /[",;\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }

  function S(o, opt) {
    return o.sortieId && opt.sortiesById ? opt.sortiesById[o.sortieId] || null : null;
  }

  // Colonnes remplies pour une sortie sans aucune observation.
  const EMPTY_SORTIE_COLS = new Set(["eventID", "eventDate", "samplingProtocol", "decimalLatitude", "decimalLongitude",
    "coordinateUncertaintyInMeters", "geodeticDatum", "occurrenceRemarks", "type_sortie", "sortie_debut", "sortie_fin",
    "duree_sortie_min", "nombre_engins", "profondeur_max_sortie_m", "sortie_terminee", "sortie_sans_observation",
    "precision_position", "version_appli"]);

  function toCSV(observations, opt) {
    const sorties = opt.sorties || [];
    opt = { ...opt, sortiesById: Object.fromEntries(sorties.map((s) => [s.id, s])) };
    const used = new Set(observations.map((o) => o.sortieId).filter(Boolean));
    // Une sortie terminée sans fiche devient une ligne à part (donnée d'absence).
    const empty = sorties.filter((s) => s.closed && !used.has(s.id)).map((s) => ({
      isEmptySortie: true, sortieId: s.id, id: "", mode: s.mode, datetime: s.debut,
      lat: s.lat ?? null, lon: s.lon ?? null, gpsAccuracy: s.gpsAccuracy ?? null, notes: s.notes || "",
    }));
    const rows = [COLUMNS.map(([h]) => h).join(",")];
    const sorted = [...observations, ...empty].sort((a, b) => (a.datetime || "").localeCompare(b.datetime || ""));
    for (const o of sorted) {
      rows.push(COLUMNS.map(([h, f]) => csvCell(o.isEmptySortie && !EMPTY_SORTIE_COLS.has(h) ? "" : f(o, opt))).join(","));
    }
    // BOM pour qu'Excel lise correctement les accents.
    return "﻿" + rows.join("\r\n") + "\r\n";
  }

  // ---------- Petit créateur de .zip (sans compression) ----------
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function dosDateTime(d) {
    const time = (d.getHours() << 11) | (d.getMinutes() << 5) | Math.floor(d.getSeconds() / 2);
    const date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    return { time, date };
  }

  async function makeZip(files) {
    const enc = new TextEncoder();
    const parts = [];
    const central = [];
    let offset = 0;
    const { time, date } = dosDateTime(new Date());
    for (const f of files) {
      const name = enc.encode(f.name);
      const data = f.data instanceof Uint8Array ? f.data : new Uint8Array(await f.data.arrayBuffer());
      const crc = crc32(data);
      const local = new DataView(new ArrayBuffer(30));
      local.setUint32(0, 0x04034b50, true);
      local.setUint16(4, 20, true);
      local.setUint16(6, 0x0800, true); // noms en UTF-8
      local.setUint16(8, 0, true); // pas de compression
      local.setUint16(10, time, true);
      local.setUint16(12, date, true);
      local.setUint32(14, crc, true);
      local.setUint32(18, data.length, true);
      local.setUint32(22, data.length, true);
      local.setUint16(26, name.length, true);
      local.setUint16(28, 0, true);
      parts.push(new Uint8Array(local.buffer), name, data);

      const cd = new DataView(new ArrayBuffer(46));
      cd.setUint32(0, 0x02014b50, true);
      cd.setUint16(4, 20, true);
      cd.setUint16(6, 20, true);
      cd.setUint16(8, 0x0800, true);
      cd.setUint16(10, 0, true);
      cd.setUint16(12, time, true);
      cd.setUint16(14, date, true);
      cd.setUint32(16, crc, true);
      cd.setUint32(20, data.length, true);
      cd.setUint32(24, data.length, true);
      cd.setUint16(28, name.length, true);
      cd.setUint32(42, offset, true);
      central.push(new Uint8Array(cd.buffer), name);
      offset += 30 + name.length + data.length;
    }
    const cdSize = central.reduce((a, p) => a + p.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true);
    end.setUint32(12, cdSize, true);
    end.setUint32(16, offset, true);
    return new Blob([...parts, ...central, new Uint8Array(end.buffer)], { type: "application/zip" });
  }

  function download(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  function stamp() {
    return new Date().toISOString().slice(0, 10);
  }

  async function exportCSV(observations, opt) {
    const blob = new Blob([toCSV(observations, opt)], { type: "text/csv;charset=utf-8" });
    download(blob, `observations-marines-${stamp()}.csv`);
  }

  async function exportZip(observations, opt) {
    const files = [{ name: "observations.csv", data: new TextEncoder().encode(toCSV(observations, opt)) }];
    for (const o of observations) {
      if (!o.hasPhoto) continue;
      const blob = await DB.getPhoto(o.id);
      if (blob) files.push({ name: photoName(o), data: blob });
    }
    download(await makeZip(files), `observations-marines-${stamp()}.zip`);
  }

  return { toCSV, exportCSV, exportZip, blur, makeZip, crc32, download };
})();
