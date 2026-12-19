# Nuovo sito (bozza)

Pagine: `index.html`, `chi-sono.html`, `portfolio.html`.

- `scss/style.scss` e' il sorgente degli stili. Per compilare: `sass scss/style.scss css/style.css --style=compressed`
- `js/main.js` gestisce menu, schede "Come lavoro", loghi dei software, caroselli. `js/form.js` invia il form con EmailJS (stesso servizio del sito attuale).
- Le immagini sono in `img/` (gia' ridimensionate), i loghi dei software in `img/logos/`.
- Per pubblicare: sposta il contenuto di questa cartella nella radice del repository (sostituisce `index.html`) e tieni `CNAME`.
