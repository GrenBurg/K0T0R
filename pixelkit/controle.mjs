#!/usr/bin/env node
/* Stijlcontrole voor pixelkit.
   Gebruik:  node pixelkit/controle.mjs spellen/jura/index.html
   Zoekt in de code van een spel naar dingen die buiten de stijlregels vallen (STYLE.md):
     - zacht (anti-aliased) tekenwerk: arc, ellipse, bezier, gradients
     - losse hex-kleuren buiten ramp([...]) of een palet
     - een eigen lichtrichting naast Pixelkit.STIJL.licht
     - imageSmoothingEnabled = true
   Een regel die bewust afwijkt krijgt het commentaar  pixelkit:ok  en wordt overgeslagen.
   Een hele functie die interface is (HUD, menu, kaartjes) krijgt  pixelkit:ui  op de regel met 'function'. */
import { readFileSync } from 'node:fs';

const file = process.argv[2];
if (!file) { console.error('gebruik: node pixelkit/controle.mjs <spel.html>'); process.exit(2); }
const lines = readFileSync(file, 'utf8').split('\n');

const CHECKS = [
  { id: 'zacht', naam: 'zacht tekenwerk (geen pixels)', re: /\.(arc|ellipse|bezierCurveTo|quadraticCurveTo|create(Radial|Linear)Gradient)\(/g },
  { id: 'licht', naam: 'eigen lichtrichting', re: /\b(L[xyz]|Lv)\s*=\s*\[?-?\d/g },
  { id: 'smooth', naam: 'beeldverzachting aan', re: /imageSmoothingEnabled\s*=\s*true/g },
  { id: 'kleur', naam: 'losse kleur buiten een kleurreeks', re: /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b(?![0-9a-fA-F])/g },
];

// Delen van een regel die wél mogen: kleuren binnen ramp([...]), kleuren([...]) en palet({...}),
// en de tekstkleur van meldingen (say/txt): dat is interface.
const stripAllowed = s => s.replace(/(ramp|kleuren)\(\[[^\]]*\]/g, '$1([])')
  .replace(/palet\(\{[^}]*\}/g, 'palet({}')
  .replace(/\b(say|txt)\(([^()]|\([^()]*\))*?'#[0-9a-fA-F]{3,6}'/g, '$1(');

let fn = '(bovenaan)', inStyle = false, ui = false;
const found = {};
lines.forEach((raw, i) => {
  if (/<style>/.test(raw)) inStyle = true;
  if (/<\/style>/.test(raw)) { inStyle = false; return; }
  if (inStyle) return;                       // CSS van de pagina telt niet mee
  const m = raw.match(/function\s+([A-Za-z0-9_$]+)\s*\(/g);
  if (m) { fn = m[m.length - 1].replace(/function\s+|\s*\(/g, ''); ui = /pixelkit:ui/.test(raw); }
  if (ui || /pixelkit:ok/.test(raw)) return;   // pixelkit:ui op de functieregel = hele functie is interface
  const line = stripAllowed(raw);
  for (const c of CHECKS) {
    const hits = line.match(c.re);
    if (!hits) continue;
    const key = c.id + '|' + fn;
    (found[key] ??= { c, fn, regels: new Set(), n: 0 });
    found[key].regels.add(i + 1); found[key].n += hits.length;
  }
});

const groups = Object.values(found);
if (!groups.length) { console.log('✓ geen afwijkingen gevonden in ' + file); process.exit(0); }
console.log('Stijlcontrole ' + file + '\n');
for (const c of CHECKS) {
  const g = groups.filter(x => x.c === c).sort((a, b) => b.n - a.n);
  if (!g.length) continue;
  console.log(`${c.naam}: ${g.reduce((s, x) => s + x.n, 0)}x in ${g.length} functies`);
  for (const x of g) {
    const r = [...x.regels];
    console.log(`  ${x.fn.padEnd(16)} ${String(x.n).padStart(4)}x  regel ${r.slice(0, 6).join(', ')}${r.length > 6 ? ' …' : ''}`);
  }
  console.log('');
}
process.exit(1);
