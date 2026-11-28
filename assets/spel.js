// K0/T0R spelhulp: terugknop + aanraakknoppen op mobiel.
// Voeg toe aan een spel, vlak voor </body>:
//   <script src="../../assets/spel.js"></script>
//
// Opties (als data-attributen op die <script>-tag):
//   data-esc="nee"            Esc gaat NIET terug naar de startpagina (als het spel Esc zelf gebruikt)
//   data-knoppen="pijlen,spatie"
//                             welke aanraakknoppen er komen. Mogelijk:
//                             pijlen (alle vier), links-rechts, boven-onder, spatie, enter
//   data-actie="Bijt"         tekst op de actieknop (standaard "A")
//   data-extra="KeyB:Straal,KeyP:Pauze"
//                             extra kleine knoppen (toetscode:tekst), rechts boven de actieknop
//   data-laag="4"             z-index van de aanraakknoppen (lager dan de menu's van het spel)
// Aanraakknoppen testen op de pc: zet ?aanraak=1 achter de URL.
(function () {
  const script = document.currentScript;
  const opt = (script && script.dataset) || {};
  const basis = script ? new URL("../", script.src).href : "../../";
  const escAan = opt.esc !== "nee";
  const knoppen = (opt.knoppen || "pijlen,spatie").split(",").map(s => s.trim());
  const actieTekst = opt.actie || "A";
  const extra = (opt.extra || "").split(",").map(s => s.trim()).filter(Boolean)
    .map(s => { const i = s.indexOf(":"); return i < 0 ? [s, s.replace(/^Key|^Digit/, "")] : [s.slice(0, i), s.slice(i + 1)]; });

  const laag = opt.laag || "99998";
  const aanraak =
    /[?&]aanraak=1/.test(location.search) ||
    (matchMedia("(pointer: coarse)").matches && !matchMedia("(pointer: fine)").matches);

  const css = document.createElement("style");
  css.textContent = `
    @font-face { font-family: "K0T0R Pixel"; src: url("${basis}assets/pixel-font/press-start-2p.woff2") format("woff2"); }
    .k0t0r-terug { position: fixed; top: 12px; left: 12px; z-index: 99999;
      font-family: "K0T0R Pixel", monospace; font-size: 12px; padding: 10px 12px;
      background: #1b1f3a; color: #ffd84a; border: 4px solid #fff;
      box-shadow: 4px 4px 0 #12152b; text-decoration: none; cursor: pointer; }
    .k0t0r-terug:hover { border-color: #ffd84a; }
    .k0t0r-pad { position: fixed; z-index: ${laag}; bottom: 18px; display: grid; gap: 6px;
      touch-action: none; user-select: none; -webkit-user-select: none; }
    .k0t0r-pad.links { left: 18px; grid-template-columns: repeat(3, 64px); grid-template-rows: repeat(3, 64px); }
    .k0t0r-pad.rechts { right: 18px; grid-template-columns: repeat(2, auto); align-items: end; gap: 14px; }
    .k0t0r-knop { display: flex; align-items: center; justify-content: center;
      font-family: "K0T0R Pixel", monospace; font-size: 18px; color: #fff;
      background: rgba(27, 31, 58, 0.55); border: 4px solid rgba(255, 255, 255, 0.85);
      touch-action: none; -webkit-tap-highlight-color: transparent; }
    .k0t0r-knop.in { background: rgba(255, 216, 74, 0.75); color: #1b1f3a; border-color: #ffd84a; }
    .k0t0r-knop.actie { width: 92px; height: 92px; border-radius: 50%; font-size: 14px;
      background: rgba(255, 111, 181, 0.6); padding: 6px; text-align: center; line-height: 1.4; }
    .k0t0r-extra { position: fixed; z-index: ${laag}; right: 18px; bottom: 124px; display: flex; gap: 8px; }
    .k0t0r-knop.klein { min-width: 64px; height: 48px; padding: 0 10px; font-size: 10px;
      background: rgba(169, 139, 255, 0.6); }
    .k0t0r-knop.enter { width: 72px; height: 72px; border-radius: 50%; font-size: 11px;
      background: rgba(62, 198, 193, 0.6); }
    html.k0t0r-aanraak, html.k0t0r-aanraak body { overscroll-behavior: none; touch-action: none; }`;
  document.head.appendChild(css);

  // Toets namaken, inclusief keyCode/which voor oudere spelcode
  const TOETS = {
    ArrowUp: ["ArrowUp", 38], ArrowDown: ["ArrowDown", 40],
    ArrowLeft: ["ArrowLeft", 37], ArrowRight: ["ArrowRight", 39],
    " ": ["Space", 32], Enter: ["Enter", 13],
  };
  function toets(key) {
    if (TOETS[key]) return [key, ...TOETS[key]];
    const m = /^(Key|Digit)(.)$/.exec(key); // bv. KeyB -> b / 66
    if (m) return [m[2].toLowerCase(), key, m[2].toUpperCase().charCodeAt(0)];
    return [key, key, 0];
  }
  function stuur(type, k) {
    const [key, code, keyCode] = toets(k);
    const ev = new KeyboardEvent(type, { key, code, bubbles: true, cancelable: true });
    Object.defineProperty(ev, "keyCode", { get: () => keyCode });
    Object.defineProperty(ev, "which", { get: () => keyCode });
    (document.activeElement || document.body).dispatchEvent(ev);
  }

  const pijl = rot => `<svg viewBox="0 0 7 7" width="28" height="28" shape-rendering="crispEdges" style="transform:rotate(${rot}deg)"><path fill="currentColor" d="M3 1h1v1h1v1h1v1h1v1H0V4h1V3h1V2h1z"/></svg>`;
  const PIJL = { op: pijl(0), rechts: pijl(90), neer: pijl(180), links: pijl(270) };

  function knop(label, key, klasse, plek) {
    const b = document.createElement("div");
    b.className = "k0t0r-knop " + (klasse || "");
    if (PIJL[label]) b.innerHTML = PIJL[label]; else b.textContent = label;
    if (plek) b.style.gridArea = plek;
    let actief = false;
    const neer = e => { e.preventDefault(); if (actief) return; actief = true; b.classList.add("in"); stuur("keydown", key); };
    const op = e => { e.preventDefault(); if (!actief) return; actief = false; b.classList.remove("in"); stuur("keyup", key); };
    b.addEventListener("pointerdown", e => { try { b.setPointerCapture(e.pointerId); } catch (_) {} neer(e); });
    b.addEventListener("pointerup", op);
    b.addEventListener("pointercancel", op);
    b.addEventListener("lostpointercapture", op);
    b.addEventListener("contextmenu", e => e.preventDefault());
    return b;
  }

  function plaats() {
    const terug = document.createElement("a");
    terug.className = "k0t0r-terug";
    terug.href = basis;
    terug.textContent = "\u25C4 Terug";
    terug.tabIndex = -1; // pijltjes/spatie blijven bij het spel
    document.body.appendChild(terug);

    if (!aanraak) return;
    document.documentElement.classList.add("k0t0r-aanraak");

    const heeft = k => knoppen.includes(k);
    const lr = heeft("pijlen") || heeft("links-rechts");
    const bo = heeft("pijlen") || heeft("boven-onder");
    if (lr || bo) {
      const pad = document.createElement("div");
      pad.className = "k0t0r-pad links";
      if (bo) pad.append(knop("op", "ArrowUp", "", "1 / 2"));
      if (lr) pad.append(knop("links", "ArrowLeft", "", "2 / 1"), knop("rechts", "ArrowRight", "", "2 / 3"));
      if (bo) pad.append(knop("neer", "ArrowDown", "", "3 / 2"));
      document.body.appendChild(pad);
    }
    if (heeft("spatie") || heeft("enter")) {
      const pad = document.createElement("div");
      pad.className = "k0t0r-pad rechts";
      if (heeft("enter")) pad.append(knop("OK", "Enter", "enter"));
      if (heeft("spatie")) pad.append(knop(actieTekst, " ", "actie"));
      document.body.appendChild(pad);
    }
    if (extra.length) {
      const rij = document.createElement("div");
      rij.className = "k0t0r-extra";
      extra.forEach(([code, tekst]) => rij.append(knop(tekst, code, "klein")));
      document.body.appendChild(rij);
    }
  }
  if (document.body) plaats(); else document.addEventListener("DOMContentLoaded", plaats);

  if (escAan) {
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") location.href = basis;
    });
  }
})();
