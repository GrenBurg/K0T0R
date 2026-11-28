// K0/T0R terugknop — voeg toe aan een spel met:
//   <script src="../../assets/terug.js"></script>
// Gebruikt het spel zelf Esc? Zet dan op de <script>-tag: data-esc="nee"
(function () {
  const script = document.currentScript;
  const escAan = !script || script.dataset.esc !== "nee";
  const basis = script ? new URL("../", script.src).href : "../../";

  // alleen de stijl van de knop, zodat het spel zelf ongemoeid blijft
  const css = document.createElement("style");
  css.textContent = `
    @font-face { font-family: "K0T0R Pixel"; src: url("${basis}assets/pixel-font/press-start-2p.woff2") format("woff2"); }
    .k0t0r-terug { position: fixed; top: 12px; left: 12px; z-index: 99999;
      font-family: "K0T0R Pixel", monospace; font-size: 12px; padding: 10px 12px;
      background: #1b1f3a; color: #ffd84a; border: 4px solid #fff;
      box-shadow: 4px 4px 0 #12152b; text-decoration: none; cursor: pointer; }
    .k0t0r-terug:hover { border-color: #ffd84a; }`;
  document.head.appendChild(css);

  function plaats() {
    const knop = document.createElement("a");
    knop.className = "k0t0r-terug";
    knop.href = basis;
    knop.textContent = "◄ Terug";
    knop.tabIndex = -1; // pijltjes/spatie blijven bij het spel
    document.body.appendChild(knop);
  }
  if (document.body) plaats(); else document.addEventListener("DOMContentLoaded", plaats);

  if (escAan) {
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") location.href = basis;
    });
  }
})();
