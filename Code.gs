
/**
 * Last Christmas Line — Google Docs Code Checker
 *
 * Format isi Google Docs:
 * AG384 | PASS | Welcome to the line!
 * AS939 | FAIL | Sorry, not this time.
 *
 * Separator yang didukung: | = : ,
 */

var DOC_ID = "1r8-z2woif9lAQCZ6k-QlSbTAAjn6ux3wAVlQRL-iFs0";

var PASS_WORDS = [
  "pass",
  "passed",
  "yes",
  "ok",
  "lolos",
  "true",
  "approved"
];

function doGet(e) {
  var out = {
    found: false,
    pass: false,
    message: ""
  };

  try {
    var code = String(
      (e && e.parameter && e.parameter.code) || ""
    ).trim().toUpperCase();

    if (!code) {
      out.error = "No code received";
      return json_(out);
    }

    var doc = DocumentApp.openById(DOC_ID);
    var body = doc.getBody().getText();
    var lines = body.split(/\r?\n/);

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();

      if (!line || line.charAt(0) === "#") {
        continue;
      }

      var match = line.match(
        /^\s*([A-Za-z0-9_-]+)\s*[|=:,]\s*([A-Za-z]+)\s*(?:[|=:,]\s*(.*))?$/
      );

      if (!match) {
        continue;
      }

      var savedCode = match[1].trim().toUpperCase();
      var status = match[2].trim().toLowerCase();
      var message = (match[3] || "").trim();

      if (savedCode === code) {
        out.found = true;
        out.pass = PASS_WORDS.indexOf(status) !== -1;
        out.message = message;
        break;
      }
    }

  } catch (err) {
    out.error = String(err);
  }

  return json_(out);
}

function json_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Test function.
 * Run this manually in Apps Script to check document access.
 */
function testDocument() {
  var doc = DocumentApp.openById(DOC_ID);
  Logger.log("Document: " + doc.getName());
  Logger.log("Content:\n" + doc.getBody().getText());
}

/**
 * Test a sample code.
 * Replace AG384 with a code that exists in your Google Doc.
 */
function testCode() {
  var result = doGet({
    parameter: {
      code: "AG384"
    }
  });

  Logger.log(result.getContent());
}
