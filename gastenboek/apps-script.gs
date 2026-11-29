// K0/T0R gastenboek — Google Apps Script (web-app)
// Publiceren: Implementeren > Nieuwe implementatie > Web-app
//   Uitvoeren als: Ik   ·   Wie heeft toegang: Iedereen
// De URL van de web-app komt in gastenboek/index.html (SCRIPT_URL).
//
// In de sheet:
//   kolom D "Reactie"   = jouw reactie, verschijnt onder het bericht
//   kolom E "Verbergen" = zet hier een x om een bericht van de site te halen

const SHEET_ID = '1axgAvXd4rc3KFKLZv7zBAGXsgBKwMUq7aaATfbu-T_Q';
const MAX_NAAM = 40;
const MAX_BERICHT = 500;
const MAX_PER_MINUUT = 10; // voor de hele site, tegen spamgolven

function blad_() {
  return SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// Tekst die met = + - @ begint niet als formule laten uitvoeren
function veilig_(s) {
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function doGet() {
  const rijen = blad_().getDataRange().getValues().slice(1);
  const berichten = rijen
    .filter(r => r[1] !== '' && r[2] !== '' && String(r[4]).trim() === '')
    .map(r => ({
      datum: r[0] instanceof Date ? r[0].toISOString() : String(r[0]),
      naam: String(r[1]),
      bericht: String(r[2]),
      reactie: String(r[3] || ''),
    }))
    .reverse(); // nieuwste eerst
  return json_({ berichten });
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (_) { return json_({ ok: false, fout: 'ongeldig' }); }

  if (d.website) return json_({ ok: true }); // onzichtbaar veld ingevuld = robot

  const naam = String(d.naam || '').trim().slice(0, MAX_NAAM);
  const bericht = String(d.bericht || '').trim().slice(0, MAX_BERICHT);
  if (!naam || !bericht) return json_({ ok: false, fout: 'leeg' });

  const cache = CacheService.getScriptCache();
  const teller = Number(cache.get('teller') || 0);
  if (teller >= MAX_PER_MINUUT) return json_({ ok: false, fout: 'druk' });
  cache.put('teller', String(teller + 1), 60);

  const slot = LockService.getScriptLock();
  slot.waitLock(5000);
  try {
    blad_().appendRow([new Date(), veilig_(naam), veilig_(bericht), '', '']);
  } finally {
    slot.releaseLock();
  }

  try {
    MailApp.sendEmail(
      Session.getEffectiveUser().getEmail(),
      'Nieuw bericht in het K0/T0R gastenboek',
      naam + ' schreef:\n\n' + bericht +
      '\n\nReageren of verbergen: https://docs.google.com/spreadsheets/d/' + SHEET_ID + '/edit'
    );
  } catch (_) { /* mail mislukt: bericht staat er toch */ }

  return json_({ ok: true });
}
