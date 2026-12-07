// Ozwell check-in cards: saves each response as a new row in this Sheet.
// Paste this into Extensions > Apps Script in the "Ozwell Check-In Responses" Sheet.

function doPost(e) {
  var p = (e && e.parameter) || {};

  // Spam trap: real members never fill in this hidden field.
  if (p.website) return ContentService.createTextOutput("ok");

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    sheet.appendRow([
      new Date(),
      p.card === "60day" ? "60-day" : "2-week",
      clean(p.name),
      clean(p.email),
      clean(p.feel),
      clean(p.blocks),
      clean(p.amb),
      clean(p.goal),
      clean(p.rating),
      clean(p.help),
      clean(p.note),
      "",      // Mariana Tek match (Grok bot)
      "",      // Membership type (Grok bot)
      "New",   // Follow-up status
      "",      // Followed up by
      ""       // Follow-up notes
    ]);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput("ok");
}

// Keeps answers as plain text so nothing a member types can run as a formula.
function clean(value) {
  var s = String(value || "").slice(0, 1000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
