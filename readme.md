# Universal Translator (English → Every Language)

A simple static website where **each language has its own page**, all connected from a home index.
Shared UI + translation logic lives in `/public/js`. Language pages live in `/public/languages`.

## Run locally
Open the `public/` folder with a local web server (recommended):
- VS Code: install the "Live Server" extension → right-click `public/index.html` → "Open with Live Server".
- Or Python: `cd public && python -m http.server 5500` then open http://localhost:5500

> Opening files directly from the filesystem may block some features in some browsers. Use a local server.

## Add a new language page
1. Copy `public/languages/template.html` → rename to `xx.html` (use the language code, like `ru.html`).
2. Inside the file, change:
   ```html
   <script>
     window.TARGET_LANG = "ru";
     window.LANG_LABEL  = "Russian";
   </script>
