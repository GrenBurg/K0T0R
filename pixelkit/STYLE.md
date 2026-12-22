# Pixelkit-stijl

Regels voor alle game-art in K0T0R. Ze gelden voor elk spel; per spel verschillen alleen
het palet en eventueel de pixelgrootte. De regels komen uit wat in Jura al goed werkte.

## Tekenen

1. **Alles via de pixelkit.** Dieren en voorwerpen maak je met `Pixelkit.Sprite(W,H)`:
   vormen als lagen (`layer(...).poly(...)` of `.ell(...)`), daarna `render()`.
   Teken geen sprites met losse canvas-aanroepen.
2. **Alleen harde pixels.** Gebruik geen `arc`, `ellipse`, `bezierCurveTo`, `quadraticCurveTo`
   of gradients voor art, en zet `imageSmoothingEnabled` altijd op `false`.
   Een ronde vorm teken je met `.ell()` in een Sprite.
3. **Eén lichtrichting:** van rechtsboven en iets naar de kijker toe
   (`Pixelkit.STIJL.licht = [0.3, -0.78, 0.55]`). Geen sprite of decoratie krijgt een eigen
   lichtvector. Een gespiegelde sprite (dier zwemt naar links) mag gespiegeld licht hebben.
4. **Schaduw met dithering.** Overgangen tussen tinten gaan via het 4×4 Bayer-raster (`BAY`),
   niet via mengkleuren.
5. **Automatische rand (sel-out).** Elke sprite krijgt een rand in een donkere versie van de
   buurkleur: onder ×0,5, elders ×0,32. Een voorste laag over een achterste krijgt een
   scheidingsrand (×0,72, `sep:1`). Je tekent zelf nooit een zwarte rand.
6. **Countershading.** Dieren zijn donker op de rug en licht op de buik: aparte kleurreeksen
   (`back`, `flank`, `belly`, `fin`) met overgangen via `cuts`.

## Kleuren

7. **Kleuren alleen uit kleurreeksen.** Een kleurreeks (`ramp([...], n)`) loopt van donker naar
   licht. Elk dier heeft eigen reeksen per lichaamsdeel. Decoratie gebruikt de gedeelde
   reeksen van het spel (zand, steen, plant, hout). Gebruik geen losse hex-kleuren in art.
   Kleine losse kleuren (oog, bek, lijntjes, voer) krijgen een naam in een palet:
   `palet({iris:'#c8d4c8', pupil:'#060a0c'})`. In Jura staan die per dier in `DET`
   (zij- en vooraanzicht delen ze) en voor kleine wereld-dingen in `KL_KLEIN`.
8. **Uitzonderingen** zijn alleen glans in het oog, de interface (HUD, menu's, tekst) en
   effecten waar dat bewust zo is. Zet op zo'n regel het commentaar `pixelkit:ok`.
   Is een hele functie interface (HUD, menu, kaartjes), zet dan `pixelkit:ui` op de regel
   met `function`.

## Animatie

9. **Frames uit dezelfde vorm.** Een animatie is dezelfde tekenfunctie met een andere fase
   (`draw(L, stadium, fase)`, 8 fases per cyclus). Kleuren, licht en rand blijven per frame gelijk.
10. **Stadia** (jong, tiener, volwassen) zijn dezelfde functie met een andere `j`
    (1 / 0,5 / 0). Jonge dieren krijgen een grotere kop en ogen, maar dezelfde kleuren.

## Controleren

- `node pixelkit/controle.mjs spellen/<spel>/index.html` toont alles wat buiten deze regels valt.
- `pixelkit/preview.html?spel=<spel>` toont alle sprites, stadia en de zwemanimatie naast
  elkaar. Open de pagina via GitHub Pages of een webserver. Een spel levert zijn sprites via
  `window.__sprites = {SPEC, STJ}`.
- Na een verandering aan de kit moeten bestaande sprites pixel voor pixel gelijk blijven,
  tenzij de verandering juist bedoeld is om ze te veranderen. Laat dan voor/na-plaatjes zien.

## Stand per spel

| Spel | Gebruikt pixelkit | Nog af te werken |
|---|---|---|
| Jura | alles: dieren, stammen, bodemleven, decoratie, lichtvlekken, kleuren in reeksen en paletten | — (controle vindt niets) |
| Offroad | alles: auto, decor, kaart, medailles, achtergronden (interface is `pixelkit:ui`) | — (controle vindt niets) |
