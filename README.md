# Panduan Umroh Sesuai Sunah

Static web app (HTML/CSS/JS, no build step) deployed on Vercel at https://panduan-umroh.vercel.app

- `index.html` - page markup and module content
- `app.css` - styles (dark/light theme, compact phone and landscape layouts)
- `app.js` - navigation, prayers (doa) data, prohibitions & fidyah, tawaf/sa'i counters with distance table
- `itin.js` - menu layout (prayers and counters merged into each ritual step, menu order) and the Umrah packing checklist
- `export.js` - Export PDF (current page or all menus); also loads `doasai.js`
- `doasai.js` - reference prayers for each sa'i lap and the 7th-lap note
- `logo-512.png`, `icon-192.png`, `apple-touch-icon.png`, `favicon-32.png` - app icons
- `og.jpg` - link preview image; `vercel.json` currently rewrites it to `icon-192.png`
- `manifest.webmanifest`, `sw.js` - installable app + network-first cache

Any commit pushed to `main` is redeployed automatically by Vercel once the repository is connected to the project.

Last update: Desember 2026 (menu baru: doa & penghitung di tiap tahap, Checklist Umroh).
