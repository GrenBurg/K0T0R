# K0T0R

Kinderspelletjes in de browser (GitHub Pages). Elk spel is één losse HTML in `spellen/<map>/`;
er is geen build-stap. Zie README.md voor het toevoegen van een spel.

## Game-art: altijd pixelkit

- Teken alle sprites en decoratie met `pixelkit/pixelkit.js` en volg `pixelkit/STYLE.md`.
  Lees STYLE.md voordat je art maakt of verandert.
- Draai na elke art-wijziging `node pixelkit/controle.mjs spellen/<spel>/index.html` en
  los nieuwe afwijkingen op.
- Verander je iets aan de kit, controleer dan dat bestaande sprites pixel voor pixel gelijk
  blijven (behalve als dat juist de bedoeling is), en laat voor/na-plaatjes zien.
- Bespreek stijlkeuzes eerst met de gebruiker. Verzin geen nieuwe stijl, en houd je aan wat
  in STYLE.md staat.

## Werkwijze

- De gebruiker spreekt Nederlands. Leg dingen eenvoudig uit, zonder vaktaal.
- Bespreek elke stap voordat je iets bouwt of verandert.
