/* ==========================================================
   CONFIG — edit this file only
   ==========================================================

   GOOGLE DOCS: write one code per line in your Doc, like
        AG384 | PASS | Welcome to the line!
        AS939 | FAIL | Sorry, not this time.
   then follow Code.gs and paste the URL into
   APPS_SCRIPT_URL below.

   GOOGLE SHEET (alternative):
   1. Make a Google Sheet with this header in row 1:
         code | status | message
      Example rows:
         AG384 | PASS | Welcome to the line!
         AS939 | FAIL | Sorry, not this time.
      (status: PASS or FAIL. "message" is optional.)

   2. In Google Sheets:  File > Share > Publish to web
         - choose the sheet tab, format "Comma-separated values (.csv)"
         - click Publish, copy the link
   3. Paste that link below in SHEET_CSV_URL.

   If your codes come from a Google Form: link the Form to this Sheet
   (Form > Responses > Link to Sheets) and add the "status" column
   next to the responses — the website reads it live.

   If SHEET_CSV_URL is left empty, the website uses DEMO_CODES below,
   so it still works right after you deploy.
   ========================================================== */

window.LCL_CONFIG = {
  // YouTube video shown after pressing the green call button (Call screen).
  // Official video: Bleachers - Merry Christmas, Please Don't Call
  YOUTUBE_ID: "aBpYk9vuneE",

  // === OPTION A: GOOGLE DOCS (recommended) ===
  // Deploy Code.gs (see README), then paste the
  // Web app URL here, e.g. "https://script.google.com/macros/s/AKfy.../exec"
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbyyipKi2iQL-DOBvwJDRHz9mPTMJbh-39z1DfVaHPztjWpy1wkdXyqu_YvmFtDUTJlHdQ/exec",

  // === OPTION B: GOOGLE SHEET (published CSV) ===
  // Paste your published CSV link here, e.g.
  // "https://docs.google.com/spreadsheets/d/e/2PACX-xxxxxxxx/pub?output=csv"
  SHEET_CSV_URL: "",

  // Name of the columns in your sheet (case-insensitive)
  COLUMN_CODE: "code",
  COLUMN_STATUS: "status",
  COLUMN_MESSAGE: "message",
  COLUMN_MUSE: "muse",

  // Words in the status column that count as "passed"
  PASS_WORDS: ["pass", "passed", "yes", "ok", "lolos", "true", "approved"],

  // Optional: your own mp3 (put it in /assets and set the name).
  // If the file is missing, a built-in synthesized Christmas tune plays.
  MUSIC_FILE: "christmas.mp3",

  // Used when SHEET_CSV_URL is empty or the sheet cannot be reached
  DEMO_CODES: {
    "AG384": { pass: true,  message: "The line is open. Merry Christmas!", muse: "Ryul" },
    "AS939": { pass: false, message: "Not this time. Please don't call!" }
  }
};
