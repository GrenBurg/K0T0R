// Gedeeld door startpagina en gastenboekpagina.
// URL van de Apps Script web-app (zie gastenboek/apps-script.gs)
const GASTENBOEK_URL = "https://script.google.com/macros/s/AKfycbynE12QcSvpVCY1Ly6cwMpt4N3AYoC03Ie5l5zBxD7Nj8kuejrCqGVwlSvql1uYHYTTNg/exec";

async function haalBerichten() {
  const res = await fetch(GASTENBOEK_URL);
  const data = await res.json();
  return data.berichten || [];
}

function gbDatum(iso) {
  const d = new Date(iso);
  return isNaN(d) ? "" : d.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });
}
