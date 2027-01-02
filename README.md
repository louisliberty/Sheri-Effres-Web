# Sheri Effres website

One-page static site. There is no build step: any static host can serve this folder as it is.

- `index.html`: all page content
- `styles.css`, `main.js`: design and behavior
- `img/`, `fonts/`: photos, thumbnails and self-hosted fonts
- `.htaccess`: redirects to https://sherieffres.com, caching and security headers
- `404.html`, `llms.txt`, `sitemap.xml`, `robots.txt`: error page and files for search and AI tools
- `sheri-effres-resume.pdf`: linked from every Resume button. Replace it under the same name to update it.

To preview, run `python3 -m http.server` here and open http://localhost:8000. Videos need a web address, so they may not play if you open the file directly.

## Put it online with GitHub Pages

Settings > Pages > Deploy from a branch > `main` / `(root)`.

## Automatic upload to FTP

`.github/workflows/deploy-ftp.yml` uploads the site by encrypted FTP on every change to `main`. It needs three repository secrets (Settings > Secrets and variables > Actions): `FTP_SERVER`, `FTP_USERNAME` and `FTP_PASSWORD`. `FTP_FOLDER` is optional. It stops if the folder already holds a different site. Files removed here stay on the server until you delete them there. A new top-level file must be added to the `cp` line in the workflow.

## When you change a file

Browsers keep images, styles, scripts and the PDF for 30 days. After changing `styles.css`, `main.js` or the PDF, raise its `?v=` number in `index.html` (and in `llms.txt` for the PDF). Give a replaced photo a new file name. Each photo also has `.webp` versions that need remaking.

## Still to do

- [ ] Contact form: put a form service address in `FORM_ENDPOINT` at the top of `main.js`. Until then, visitors see an Instagram message card.
- [ ] Optional: add more films to the "Her own films" list (one `.film` row each in `#films`).
- [ ] After a month without certificate problems, consider raising `max-age` for Strict-Transport-Security in `.htaccess`.
- [ ] Full-size headshots (current files are 500 x 750).
- [ ] Confirm whether weight and Financial Core stay on the resume PDF.
