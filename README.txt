KODIMETRAA - VERSION 2
======================

HOW TO CHANGE LINKS LATER
- Open links.js. Change only the url (and title/subtitle if you want). Save.
- external: true = opens in new tab, false = same tab.

Files
- index.html : home page (mobile-first, also good on tablet/desktop)
- links.js   : ALL service links live here
- app.js     : builds the cards from links.js
- styles.css : design
- book.html  : Kukatioshastram PDF page
- assets/    : logo + PDF (keep this folder)

Run locally: python -m http.server 8000  then open http://localhost:8000
Deploy: upload the whole folder to Netlify / Cloudflare Pages / GitHub Pages.
