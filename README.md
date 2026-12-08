# Last Christmas Line — Closed Agency

Static website (HTML/CSS/JS). No build step needed.

## Deploy to GitHub Pages
1. Create a new repository on GitHub (e.g. `last-christmas-line`).
2. Upload ALL files in this folder (all files sit at the top level, no folders).
3. Go to **Settings > Pages**. Source: **Deploy from a branch**, Branch: **main**, Folder: **/ (root)**. Save.
4. Wait ~1 minute. Your site: `https://YOUR-USERNAME.github.io/last-christmas-line/`

## Connect Google Docs (code check) — recommended
1. Make a Google Doc, one code per line: `AG384 | PASS | Welcome!` and `AS939 | FAIL | Sorry!`
2. Open `Code.gs`, follow the steps in its header (paste into script.google.com, set DOC_ID, deploy as Web app, access = Anyone).
3. Paste the Web app URL into `APPS_SCRIPT_URL` in `config.js`.
Edit the Doc anytime — changes are live instantly.

## Connect Google Sheet / Form (alternative)
Edit `config.js` — all steps are written inside.
Sheet columns: `code | status | message` (status = PASS / FAIL).
Example: `AG384 = PASS`, `AS939 = FAIL`.
Until you paste your sheet link, the demo codes AG384 (pass) and AS939 (fail) work.

## Music
Plays `christmas.mp3`. If that file is missing, a built-in synthesized tune plays instead.
Note: make sure you have the rights to publish the song.

## Fonts
All fonts (including Cheesel.ttf) are included in the `fonts` folder.
