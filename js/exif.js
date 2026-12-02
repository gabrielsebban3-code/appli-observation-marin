/*
 * Lecture de la date de prise de vue d'une photo JPEG (EXIF).
 *
 * Sert à limiter la triche aux points : une photo prise sur place porte
 * une date proche de celle de la fiche. Une image tirée d'Internet n'a
 * souvent aucune date, ou une date ancienne.
 * Ce n'est PAS une preuve : une date EXIF peut être modifiée. C'est un
 * frein, et une information de plus pour les chercheurs.
 *
 * La photo enregistrée est ensuite ré-encodée SANS ses métadonnées (la
 * position GPS exacte n'est jamais gardée) : on lit la date avant.
 */
const Exif = (() => {
  // Renvoie une chaîne "AAAA-MM-JJTHH:MM:SS" (heure locale de l'appareil), ou null.
  async function dateTaken(file) {
    try {
      const buf = await file.slice(0, 256 * 1024).arrayBuffer();
      const v = new DataView(buf);
      if (v.byteLength < 4 || v.getUint16(0) !== 0xffd8) return null; // pas un JPEG
      let off = 2;
      while (off + 4 <= v.byteLength) {
        const marker = v.getUint16(off);
        const size = v.getUint16(off + 2);
        if ((marker & 0xff00) !== 0xff00 || size < 2) return null;
        if (marker === 0xffe1 && off + 10 <= v.byteLength && v.getUint32(off + 4) === 0x45786966 /* "Exif" */) {
          return readTiff(v, off + 10, Math.min(v.byteLength, off + 2 + size));
        }
        if (marker === 0xffda) return null; // début de l'image : plus de métadonnées
        off += 2 + size;
      }
    } catch (e) {
      /* fichier illisible : pas de date */
    }
    return null;
  }

  function readTiff(v, start, end) {
    if (start + 8 > end) return null;
    const order = v.getUint16(start);
    const le = order === 0x4949; // "II" = petit-boutiste
    if (!le && order !== 0x4d4d) return null;
    const u16 = (o) => v.getUint16(start + o, le);
    const u32 = (o) => v.getUint32(start + o, le);
    const inRange = (o, n) => start + o >= start && start + o + n <= end;

    function entries(ifd) {
      if (!inRange(ifd, 2)) return [];
      const n = u16(ifd);
      const out = [];
      for (let i = 0; i < n && i < 200; i++) {
        const e = ifd + 2 + i * 12;
        if (!inRange(e, 12)) break;
        out.push({ tag: u16(e), type: u16(e + 2), count: u32(e + 4), valOff: e + 8 });
      }
      return out;
    }
    function ascii(entry) {
      if (entry.type !== 2 || entry.count < 19) return null;
      const o = entry.count > 4 ? u32(entry.valOff) : entry.valOff;
      if (!inRange(o, 19)) return null;
      let s = "";
      for (let i = 0; i < 19; i++) s += String.fromCharCode(v.getUint8(start + o + i));
      return s;
    }

    const ifd0 = entries(u32(4));
    let date = null;
    const exifPtr = ifd0.find((e) => e.tag === 0x8769);
    if (exifPtr) {
      const sub = entries(u32(exifPtr.valOff));
      const orig = sub.find((e) => e.tag === 0x9003) || sub.find((e) => e.tag === 0x9004);
      if (orig) date = ascii(orig);
    }
    if (!date) {
      const dt = ifd0.find((e) => e.tag === 0x0132);
      if (dt) date = ascii(dt);
    }
    const m = date && /^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2}):(\d{2})$/.exec(date);
    if (!m || m[1] === "0000") return null;
    return `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}`;
  }

  // La photo a-t-elle été prise à moins de 24 h de l'heure de la fiche ?
  const WINDOW_MS = 24 * 3600 * 1000;
  function isRecent(photoDate, obsDatetime) {
    if (!photoDate || !obsDatetime) return false;
    const p = new Date(photoDate).getTime();
    const o = new Date(obsDatetime).getTime();
    if (isNaN(p) || isNaN(o)) return false;
    if (p > Date.now() + 3600 * 1000) return false; // date dans le futur : horloge fausse ou modifiée
    return Math.abs(p - o) <= WINDOW_MS;
  }

  return { dateTaken, isRecent };
})();
