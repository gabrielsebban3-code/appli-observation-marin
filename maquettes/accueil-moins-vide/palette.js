/* Palette « bouée » : le moussaillon prend un bleu de travail à la place du vert. */
(() => {
  if (new URLSearchParams(location.search).get("pal") !== "bouee") return;
  const swap = { "#3f8a68": "#2463a6", "#2d6a4f": "#174a80", "#d6e9e3": "#dce8f5", "#2b7a78": "#22707f" };
  const orig = Mascot.svg;
  Mascot.svg = (...a) => Object.entries(swap).reduce((t, [k, v]) => t.replaceAll(k, v), orig(...a));
})();
