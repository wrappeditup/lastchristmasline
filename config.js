/* ==========================================================
   CONFIG — edit this file only
   ==========================================================

   GOOGLE DOCS: write one code per line in your Doc, like
        AG384 | PASS | Welcome to the line!
        AS939 | FAIL | Sorry, not this time.
   then follow Code.gs and paste the URL into
   APPS_SCRIPT_URL below.
   ========================================================== */

window.LCL_CONFIG = {
  // YouTube video shown after pressing the green call button (Call screen).
  // Official video: Bleachers - Merry Christmas, Please Don't Call
  YOUTUBE_ID: "aBpYk9vuneE",

  // === OPTION A: GOOGLE DOCS (recommended) ===
  // Deploy Code.gs (see README), then paste the
  // Web app URL here, e.g. "https://script.google.com/macros/s/AKfy.../exec"
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbw0fde0a0vaaG_SCiBkqqXuL46YqYy78jRkZXFznSchg6tLpw8Fj2lBFO9TPlPjCn7C/exec",

  // === OPTION B: GOOGLE SHEET (published CSV) ===
  SHEET_CSV_URL: "",

  // Name of the columns in your sheet (case-insensitive)
  COLUMN_CODE: "code",
  COLUMN_STATUS: "status",
  COLUMN_MESSAGE: "message",
  COLUMN_MUSE: "muse",

  // Words in the status column that count as "passed"
  PASS_WORDS: ["pass", "passed", "yes", "ok", "lolos", "true", "approved"],

  // Optional: your own mp3 (put it in /assets and set the name).
  MUSIC_FILE: "christmas.mp3",

  // Used when SHEET_CSV_URL is empty or the sheet cannot be reached
  DEMO_CODES: {
    "AG384": { pass: true,  message: "The line is open. Merry Christmas!", muse: "Ryul" },
    "AS939": { pass: false, message: "Not this time. Please don't call!" }
  }
};
