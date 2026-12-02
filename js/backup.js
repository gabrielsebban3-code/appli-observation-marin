/*
 * Sauvegarde complète du carnet et restauration (sans serveur).
 *
 * Différent de l'export pour les chercheurs (CSV) : la sauvegarde garde
 * TOUT ce qu'il faut pour retrouver son carnet sur un autre téléphone,
 * y compris la position exacte. C'est un fichier personnel, à garder pour soi.
 *
 * Format : un .zip (sans compression) qui contient
 *   - sauvegarde.json : { format, version, createdAt, observations, sorties, settings }
 *   - photos/<id>.jpg  : les photos des fiches
 * La restauration fusionne : une fiche déjà présente n'est remplacée que si
 * la sauvegarde en a une version plus récente. Rien n'est effacé.
 */
const Backup = (() => {
  const FORMAT = "observations-marines-sauvegarde";
  const VERSION = 1;
  const SETTINGS_KEPT = ["role", "precision"];

  async function create() {
    const observations = await DB.allObservations();
    const sorties = await DB.allSorties();
    const settings = {};
    for (const k of SETTINGS_KEPT) {
      const v = await DB.getSetting(k);
      if (v !== undefined) settings[k] = v;
    }
    const data = { format: FORMAT, version: VERSION, createdAt: new Date().toISOString(), observations, sorties, settings };
    const files = [{ name: "sauvegarde.json", data: new TextEncoder().encode(JSON.stringify(data)) }];
    let photos = 0;
    for (const o of observations) {
      if (!o.hasPhoto) continue;
      const blob = await DB.getPhoto(o.id);
      if (blob) {
        files.push({ name: `photos/${o.id}.jpg`, data: blob });
        photos++;
      }
    }
    const blob = await Exporter.makeZip(files);
    const name = `sauvegarde-carnet-marin-${data.createdAt.slice(0, 10)}.zip`;
    return { blob, name, count: observations.length, photos };
  }

  // Propose le menu de partage du téléphone (Fichiers, Drive, mail à soi…),
  // sinon télécharge le fichier. Renvoie "shared", "downloaded" ou "cancelled".
  async function shareOrDownload(blob, name) {
    try {
      const file = new File([blob], name, { type: "application/zip" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: "Sauvegarde de mon carnet marin" });
        return "shared";
      }
    } catch (e) {
      if (e && e.name === "AbortError") return "cancelled";
      /* partage indisponible : on télécharge */
    }
    Exporter.download(blob, name);
    return "downloaded";
  }

  // Lit un .zip sans compression (celui que crée l'appli).
  async function readZip(blob) {
    const buf = new Uint8Array(await blob.arrayBuffer());
    const v = new DataView(buf.buffer);
    let end = -1;
    for (let i = buf.length - 22; i >= Math.max(0, buf.length - 22 - 65535); i--) {
      if (v.getUint32(i, true) === 0x06054b50) { end = i; break; }
    }
    if (end < 0) throw new Error("Ce fichier n'est pas une sauvegarde de l'appli.");
    const count = v.getUint16(end + 10, true);
    let p = v.getUint32(end + 16, true);
    const dec = new TextDecoder();
    const entries = {};
    for (let n = 0; n < count; n++) {
      if (v.getUint32(p, true) !== 0x02014b50) throw new Error("Fichier de sauvegarde abîmé.");
      const method = v.getUint16(p + 10, true);
      const size = v.getUint32(p + 20, true);
      const nameLen = v.getUint16(p + 28, true);
      const extraLen = v.getUint16(p + 30, true);
      const commentLen = v.getUint16(p + 32, true);
      const local = v.getUint32(p + 42, true);
      const name = dec.decode(buf.subarray(p + 46, p + 46 + nameLen));
      if (method !== 0) throw new Error("Ce fichier a été recompressé : utilisez le fichier d'origine créé par l'appli.");
      const lName = v.getUint16(local + 26, true);
      const lExtra = v.getUint16(local + 28, true);
      const start = local + 30 + lName + lExtra;
      entries[name] = buf.subarray(start, start + size);
      p += 46 + nameLen + extraLen + commentLen;
    }
    return entries;
  }

  function newer(a, b) {
    const t = (x) => x.updatedAt || x.createdAt || x.datetime || "";
    return t(a) > t(b);
  }

  async function restore(file) {
    const entries = await readZip(file);
    if (!entries["sauvegarde.json"]) throw new Error("Ce fichier n'est pas une sauvegarde de l'appli.");
    let data;
    try {
      data = JSON.parse(new TextDecoder().decode(entries["sauvegarde.json"]));
    } catch (e) {
      throw new Error("Fichier de sauvegarde abîmé.");
    }
    if (data.format !== FORMAT || !Array.isArray(data.observations)) throw new Error("Ce fichier n'est pas une sauvegarde de l'appli.");
    if (data.version > VERSION) throw new Error("Sauvegarde faite avec une version plus récente de l'appli : mettez l'appli à jour.");

    const result = { added: 0, updated: 0, unchanged: 0, sorties: 0 };
    for (const o of data.observations) {
      if (!o || typeof o.id !== "string") continue;
      const current = await DB.getObservation(o.id);
      if (current && !newer(o, current)) { result.unchanged++; continue; }
      const bytes = entries[`photos/${o.id}.jpg`];
      const photo = bytes ? new Blob([bytes], { type: "image/jpeg" }) : null;
      await DB.saveObservation(o, photo, !photo && current && current.hasPhoto && !o.hasPhoto);
      current ? result.updated++ : result.added++;
    }
    for (const s of data.sorties || []) {
      if (!s || typeof s.id !== "string") continue;
      const current = await DB.getSortie(s.id);
      if (current && !newer(s, current)) continue;
      await DB.putSortie(s);
      result.sorties++;
    }
    // Réglages : seulement s'ils ne sont pas déjà choisis sur ce téléphone.
    for (const k of SETTINGS_KEPT) {
      if (data.settings && data.settings[k] !== undefined && (await DB.getSetting(k)) === undefined) {
        await DB.setSetting(k, data.settings[k]);
      }
    }
    return result;
  }

  return { create, shareOrDownload, restore, readZip };
})();
