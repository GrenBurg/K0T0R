# K0/T0R

Kinderspelletjes in de browser — https://grenburg.github.io/K0T0R/

## Spellen

| Map | Spel |
|---|---|
| `spellen/eenhoorn/` | Eenhoorn springen |
| `spellen/plesio/` | Plesio's Avontuur |
| `spellen/racen/` | Racen |
| `spellen/pegasus/` | Pegasus vluchtsimulator |
| `spellen/roestbot/` | Roestbot op Mars (in samenwerking met Ysbrand en Hidde, muziek: Ysbrand) |
| `spellen/jura/` | Jura — zeeleven uit het Vroeg-Jura |
| `spellen/offroad/` | Offroad — met de Pajero Sport over de wereldkaart |

## Een spel toevoegen

1. Zet het spel als `spellen/<map>/index.html`.
2. Voeg vlak voor `</body>` de spelhulp toe (terugknop + aanraakknoppen op mobiel):
   `<script src="../../assets/spel.js" data-knoppen="pijlen,spatie"></script>`
   - `data-knoppen`: `pijlen`, `links-rechts`, `boven-onder`, `spatie`, `enter`
   - `data-actie="Bijt"`: tekst op de actieknop
   - `data-extra="KeyB:Straal,KeyP:Pauze"`: extra kleine knoppen voor andere toetsen
   - `data-laag="4"`: z-index van de knoppen, zodat menu's van het spel erboven liggen
   - `data-knoppen="geen"`: geen aanraakknoppen (spel heeft eigen bediening)
   - `data-vol="nee"`: geen knop volledig scherm (als het spel er zelf een heeft)
   - `data-stand="liggend"` of `"staand"`: stand bij volledig scherm (Android)
   - `data-esc="nee"`: als het spel Esc zelf gebruikt
   - testen op de pc: `?aanraak=1` achter de URL
3. Zet in `index.html` bij dat spel `klaar: true`.

Lettertype: Press Start 2P (SIL Open Font License, zie `assets/pixel-font/OFL.txt`).

Op telefoon en tablet staat naast de terugknop een knop "volledig scherm"
(niet op de iPhone, die ondersteunt dat niet voor websites).

## Pixelkit

Gedeelde pixel-renderer en stijlregels voor de game-art: zie `pixelkit/STYLE.md`.
- `pixelkit/pixelkit.js`: de renderer (in een spel: `<script src="../../pixelkit/pixelkit.js"></script>`)
- `pixelkit/preview.html?spel=jura`: alle sprites naast elkaar
- `node pixelkit/controle.mjs spellen/jura/index.html`: stijlcontrole
