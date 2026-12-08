// Ozwell check-in cards: saves each response as a new row in this Sheet.
// Paste this into Extensions > Apps Script in the "Ozwell Check-In Responses" Sheet.
// 2-week and 60-day member cards go to the first tab.
// Trial-week cards go to a "Trial Check-Ins" tab, which is created automatically.

var TRIAL_TAB = "Trial Check-Ins";
var TRIAL_HEADERS = [
  "Submitted at", "Name", "Email", "How was the week", "What brought them in",
  "What they tried", "What's next", "Anything giving pause", "Note", "Follow-up status", "Followed up by", "Follow-up notes"
];

function doPost(e) {
  var p = (e && e.parameter) || {};

  // Spam trap: real people never fill in this hidden field.
  if (p.website) return ContentService.createTextOutput("ok");

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var book = SpreadsheetApp.getActiveSpreadsheet();
    if (p.card === "trial") {
      var trial = book.getSheetByName(TRIAL_TAB);
      if (!trial) {
        trial = book.insertSheet(TRIAL_TAB);
        trial.appendRow(TRIAL_HEADERS);
        trial.getRange(1, 1, 1, TRIAL_HEADERS.length).setFontWeight("bold");
        trial.setFrozenRows(1);
      }
      trial.appendRow([
        new Date(),
        clean(p.name),
        clean(p.email),
        clean(p.tfeel),
        clean(p.why),
        clean(p.tried),
        clean(p.next),
        clean(p.pause),
        clean(p.note),
        "New",  // Follow-up status
        "",     // Followed up by
        ""      // Follow-up notes
      ]);
    } else {
      book.getSheets()[0].appendRow([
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
    }
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput("ok");
}

// Keeps answers as plain text so nothing someone types can run as a formula.
function clean(value) {
  var s = String(value || "").slice(0, 1000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
