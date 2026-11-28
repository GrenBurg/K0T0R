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
2. Voeg vlak voor `</body>` de terugknop toe:
   `<script src="../../assets/terug.js"></script>`
   (gebruikt het spel zelf Esc? dan `data-esc="nee"` op die tag).
3. Zet in `index.html` bij dat spel `klaar: true`.

Lettertype: Press Start 2P (SIL Open Font License, zie `assets/pixel-font/OFL.txt`).
