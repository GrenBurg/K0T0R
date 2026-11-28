# K0/T0R

Kinderspelletjes in de browser — https://grenburg.github.io/K0T0R/

## Spellen

| Map | Spel |
|---|---|
| `spellen/eenhoorn/` | Eenhoorn springen |
| `spellen/plesio/` | Plesio's Avontuur |
| `spellen/racen/` | Racen |
| `spellen/pegasus/` | Pegasus vluchtsimulator |

## Een spel toevoegen

1. Zet het spel als `spellen/<map>/index.html`.
2. Voeg vlak voor `</body>` de spelhulp toe (terugknop + aanraakknoppen op mobiel):
   `<script src="../../assets/spel.js" data-knoppen="pijlen,spatie"></script>`
   - `data-knoppen`: `pijlen`, `links-rechts`, `boven-onder`, `spatie`, `enter`
   - `data-actie="Bijt"`: tekst op de actieknop
   - `data-extra="KeyB:Straal,KeyP:Pauze"`: extra kleine knoppen voor andere toetsen
   - `data-laag="4"`: z-index van de knoppen, zodat menu's van het spel erboven liggen
   - `data-esc="nee"`: als het spel Esc zelf gebruikt
   - testen op de pc: `?aanraak=1` achter de URL
3. Zet in `index.html` bij dat spel `klaar: true`.

Lettertype: Press Start 2P (SIL Open Font License, zie `assets/pixel-font/OFL.txt`).

`assets/terug.js` (alleen terugknop, geen aanraakknoppen) blijft bestaan voor spellen
die zelf al aanraakbediening hebben.
