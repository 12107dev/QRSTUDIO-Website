# QRSTUDIO — Official Website

Static landing page for the QRSTUDIO Windows app. Plain HTML, CSS and vanilla JavaScript — no build step, no backend, no frameworks, no cookies or analytics.

```
index.html   page content and SEO metadata
styles.css   design (dark theme, responsive)
script.js    behavior (mobile menu, lightbox, reveal animations, config injection)
config.js    ← the ONE file to edit: download URL, version, contact email
assets/      logo, favicon, app screenshots (WebP), social image
.nojekyll    tells GitHub Pages to serve files as-is
```

## Change the download URL

Edit `downloadUrl` in `config.js`. Every download button (navigation, hero and download section) reads it from there, so nothing else needs to change.
`version` and `contactEmail` live in the same file (leave `contactEmail` empty to show a "details will be added" note).

> The URL currently in `config.js` is a **placeholder**. The website does not claim a release exists. Until you publish
> `QRSTUDIO.exe` as a GitHub Release asset in that repository, the button will lead to a GitHub 404 page.
> `…/releases/latest/download/QRSTUDIO.exe` works only once a release containing a file named exactly `QRSTUDIO.exe` exists.

## Preview locally

```powershell
python -m http.server 8000
```

Open <http://localhost:8000>. (Opening `index.html` directly also works.)

## Deploy to GitHub Pages

1. Push these files to the root of a GitHub repository.
2. Repository **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. The site appears at `https://<user>.github.io/<repo>/`. All paths are relative, so it works in a sub-folder.

Optional after you know the final address: add `<link rel="canonical" href="…">` and absolute `og:image` / `og:url` tags in `index.html` so social previews work everywhere.

## Notes

- Screenshots are real captures of the QRSTUDIO app. Replace the files in `assets/` (keep the names) to update them.
- Accessibility: skip link, semantic landmarks, keyboard-operable menu/FAQ/lightbox, visible focus, reduced-motion support.
- Without JavaScript the page remains readable, but the download buttons need `config.js` to get their address.

