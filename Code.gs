/**
 * Last Christmas Line — code checker backed by a Google Doc.
 *
 * Your Google Doc: one code per line, format
 *     CODE | PASS | optional message
 *     CODE | FAIL | optional message
 * (separators "|", "=", ":" or "," all work). Example:
 *     AG384 | PASS | Welcome to the line!
 *     AS939 | FAIL | Sorry, not this time.
 *
 * SETUP
 * 1. Open your Google Doc, copy the ID from its URL:
 *    docs.google.com/document/d/THIS_PART_IS_THE_ID/edit
 * 2. Go to script.google.com > New project, paste this file, set DOC_ID below.
 * 3. Deploy > New deployment > type "Web app"
 *      Execute as: Me
 *      Who has access: Anyone
 *    Authorize when asked, then copy the Web app URL (ends with /exec).
 * 4. Paste that URL into APPS_SCRIPT_URL in js/config.js.
 * After editing the script later: Deploy > Manage deployments > edit > New version.
 * Edits to the Doc itself are picked up instantly.
 */
var DOC_ID = "PASTE_YOUR_GOOGLE_DOC_ID_HERE";
var PASS_WORDS = ["pass", "passed", "yes", "ok", "lolos", "true", "approved"];

function doGet(e) {
  var out = { found: false };
  try {
    var code = String((e && e.parameter && e.parameter.code) || "").trim().toUpperCase();
    if (!code) { out.error = "No code"; return json_(out); }
    var lines = DocumentApp.openById(DOC_ID).getBody().getText().split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
      var m = lines[i].match(/^\s*([A-Za-z0-9_\-]+)\s*[|=:,]\s*([A-Za-z]+)\s*(?:[|=:,]\s*(.*))?$/);
      if (m && m[1].toUpperCase() === code) {
        out.found = true;
        out.pass = PASS_WORDS.indexOf(m[2].toLowerCase()) > -1;
        out.message = (m[3] || "").trim();
        break;
      }
    }
  } catch (err) {
    out.error = String(err);
  }
  return json_(out);
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o))
    .setMimeType(ContentService.MimeType.JSON);
}
