# Sheri Effres website

One-page static site. There is no build step: any static host can serve this folder as it is.

- `index.html`: all page content
- `styles.css`, `main.js`: design and behavior
- `img/`, `fonts/`: photos, thumbnails and self-hosted fonts
- `sheri-effres-resume.pdf`: linked from every Resume button. Replace it under the same name to update it.

To preview, run `python3 -m http.server` here and open http://localhost:8000. Videos need a web address, so they may not play if you open the file directly.

## Put it online with GitHub Pages

Settings > Pages > Deploy from a branch > `main` / `(root)`.

## Automatic upload to FTP

`.github/workflows/deploy-ftp.yml` uploads the site by encrypted FTP on every change to `main`. It needs three repository secrets (Settings > Secrets and variables > Actions): `FTP_SERVER`, `FTP_USERNAME` and `FTP_PASSWORD`. `FTP_FOLDER` is optional. It stops if the folder already holds a different site. Files removed here stay on the server until you delete them there. A new top-level file must be added to the `cp` line in the workflow.

## Still to do

- [ ] Contact form: put a form service address in `FORM_ENDPOINT` at the top of `main.js`. Until then, visitors see an Instagram message card.
- [ ] Outdoor Dining Only: add the video link and a proper still (`img/outdoor.jpg` is cropped from the poster).
- [ ] "Age Gap Couple: The Proposal" opens on YouTube because embedding is off for it. Turn on "Allow embedding" in YouTube Studio, then add `data-video="youtube:762bcnE5yxs" data-tall` to its link in `index.html`.
- [ ] Third award-winning film: name, laurels and a row in the "Her own films" list.
- [ ] Full-size headshots (current files are 500 x 750) and a Kevin still that shows Sheri.
- [ ] Confirm whether weight and Financial Core stay on the resume PDF.
- [ ] Once the domain is bought: add the canonical link, `og:url`, `og:image`, the JSON-LD `url` and `image`, and a sitemap.
