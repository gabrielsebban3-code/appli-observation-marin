/*
 * Stockage local sur le téléphone (IndexedDB).
 * Rien n'est envoyé sur Internet : les données ne quittent l'appareil
 * que lorsque l'utilisateur exporte un fichier lui-même.
 */
const DB = (() => {
  const NAME = "observations-marines";
  const VERSION = 2;
  let dbPromise = null;

  function open() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(NAME, VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains("observations")) {
          db.createObjectStore("observations", { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains("photos")) {
          db.createObjectStore("photos"); // clé = id de l'observation, valeur = Blob
        }
        if (!db.objectStoreNames.contains("settings")) {
          db.createObjectStore("settings");
        }
        // Version 2 : les sorties (une sortie regroupe plusieurs observations).
        if (!db.objectStoreNames.contains("sorties")) {
          db.createObjectStore("sorties", { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  async function tx(store, mode, fn) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const t = db.transaction(store, mode);
      const s = t.objectStore(store);
      const result = fn(s);
      t.oncomplete = () => resolve(result && "result" in result ? result.result : result);
      t.onerror = () => reject(t.error);
      t.onabort = () => reject(t.error);
    });
  }

  return {
    allObservations: () => tx("observations", "readonly", (s) => s.getAll()),
    getObservation: (id) => tx("observations", "readonly", (s) => s.get(id)),
    putObservation: (o) => tx("observations", "readwrite", (s) => s.put(o)),
    // Fiche et photo écrites dans UNE seule transaction : soit tout est
    // enregistré, soit rien (pas de photo orpheline si le stockage est plein).
    saveObservation: async (o, photoBlob, removePhoto) => {
      const db = await open();
      return new Promise((resolve, reject) => {
        const t = db.transaction(["observations", "photos"], "readwrite");
        t.objectStore("observations").put(o);
        if (photoBlob) t.objectStore("photos").put(photoBlob, o.id);
        else if (removePhoto) t.objectStore("photos").delete(o.id);
        t.oncomplete = () => resolve();
        t.onerror = () => reject(t.error);
        t.onabort = () => reject(t.error);
      });
    },
    deleteObservation: async (id) => {
      await tx("observations", "readwrite", (s) => s.delete(id));
      await tx("photos", "readwrite", (s) => s.delete(id));
    },
    // Marque des fiches et des sorties comme exportées, en une seule écriture.
    markExported: async (obsIds, sortieIds, at) => {
      const db = await open();
      return new Promise((resolve, reject) => {
        const t = db.transaction(["observations", "sorties"], "readwrite");
        const mark = (store, id) => {
          const req = t.objectStore(store).get(id);
          req.onsuccess = () => req.result && t.objectStore(store).put({ ...req.result, exportedAt: at });
        };
        obsIds.forEach((id) => mark("observations", id));
        sortieIds.forEach((id) => mark("sorties", id));
        t.oncomplete = () => resolve();
        t.onerror = () => reject(t.error);
        t.onabort = () => reject(t.error);
      });
    },
    getPhoto: (id) => tx("photos", "readonly", (s) => s.get(id)),
    putPhoto: (id, blob) => tx("photos", "readwrite", (s) => s.put(blob, id)),
    deletePhoto: (id) => tx("photos", "readwrite", (s) => s.delete(id)),
    allSorties: () => tx("sorties", "readonly", (s) => s.getAll()),
    getSortie: (id) => tx("sorties", "readonly", (s) => s.get(id)),
    putSortie: (o) => tx("sorties", "readwrite", (s) => s.put(o)),
    deleteSortie: (id) => tx("sorties", "readwrite", (s) => s.delete(id)),
    getSetting: (k) => tx("settings", "readonly", (s) => s.get(k)),
    setSetting: (k, v) => tx("settings", "readwrite", (s) => s.put(v, k)),
  };
})();
