# Royal Roofing website

A one-page static site for Royal Roofing (Prescott, AZ), built from the "Roofing Company Website" design canvas.

- `index.html`: page markup
- `styles.css`: styles (the colors are CSS variables at the top)
- `script.js`: mobile menu, FAQ accordion and the estimate form

There is no build step. Open `index.html` in a browser, or host the folder on any static host (GitHub Pages, Netlify, Cloudflare Pages).

## Before launch

1. **Placeholders.** Search for `[` in `index.html` and replace each placeholder (`[YOUR PHONE]`, `[YOUR EMAIL]`, `[RATING]`, `[X]`, `[STREET ADDRESS]`, hours, reviews, customer names).
2. **Phone and email links.** Replace `tel:0000000000` with your number (for example `tel:9285550123`) and `mailto:you@example.com` with your email.
3. **Photos.** Swap each `[Photo: …]` placeholder for an `<img>` with descriptive `alt` text. See the comment in `styles.css` next to `.hero__img`.
4. **Estimate form.** Set `data-endpoint` on `<form id="estimate-form">` to a form service URL (Formspree, Basin, Netlify Forms and so on). Until you do, submissions only show the thank-you message and are not sent anywhere.
5. **Reviews link.** Point "Read all reviews →" at your Google Business profile.

## Deploying

Every push to `main` publishes the site to GitHub Pages through `.github/workflows/pages.yml`. You can also run the workflow by hand from the Actions tab.

One-time setup: in the repository on GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**. The site will be at `https://<owner>.github.io/royal-roofing/`. To use the client's own domain, add it under **Settings → Pages → Custom domain**.
