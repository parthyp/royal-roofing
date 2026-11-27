# Royal Roofing website

A one-page static site for Royal Roofing (Prescott, AZ), built from the "Roofing Company Website" design canvas.

- `index.html`: page markup
- `styles.css`: styles (the colors are CSS variables at the top)
- `script.js`: mobile menu, FAQ accordion and the estimate form

There is no build step. Open `index.html` in a browser, or host the folder on any static host (GitHub Pages, Netlify, Cloudflare Pages).

## Logo

`images/` holds the logo, redrawn as clean vector art from the yard sign:

- `logo.svg`: full stacked logo (crown, rooftops, ROYAL, ROOFING)
- `logo-horizontal.svg`: header and footer version
- `logo-mark.svg`: crown and rooftops only
- `favicon.svg`: browser tab icon

The lettering is converted to shapes, so the files look the same everywhere and need no fonts. They are designed for dark backgrounds.

## Still to do

1. **Estimate form.** Set `data-endpoint` on `<form id="estimate-form">` to a form service URL (Formspree, Basin, Netlify Forms and so on). Until then, the form tells visitors to call or text 928-310-4849.
2. **Optional extras** once the client sends them: email, office address, hours, real Google reviews and job photos.

## Deploying

Every push to `main` publishes the site to GitHub Pages through `.github/workflows/pages.yml`. You can also run the workflow by hand from the Actions tab.

One-time setup: in the repository on GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**. The site will be at `https://<owner>.github.io/royal-roofing/`. To use the client's own domain, add it under **Settings → Pages → Custom domain**.
