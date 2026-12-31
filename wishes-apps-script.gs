// Google Sheet > Extensions > Apps Script. Paste this, then Deploy > New deployment > Web app
// Execute as: Me. Who has access: Anyone.
// Columns: time | name | message | hide   (type x in "hide" to remove a wish from the site)
const sheet = () => SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
const json = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const safe = (v, n) => String(v || '').slice(0, n).replace(/^[=+\-@]/, "'$&");

function doGet() {
  const rows = sheet().getDataRange().getValues().filter(r => r[0] instanceof Date && !r[3]);
  return json(rows.slice(-40).map(r => ({ name: String(r[1]), text: String(r[2]) })));
}

function doPost(e) {
  const w = JSON.parse(e.postData.contents);
  if (!String(w.text || '').trim()) return json({ ok: false });
  sheet().appendRow([new Date(), safe(w.name, 28), safe(w.text, 220)]);
  return json({ ok: true });
}
