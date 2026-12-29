# Jamali Foundation website

A one-page static website for Jamali Foundation (Karachi, Pakistan), rebuilt from the
foundation's current site at jamalifoundation.netlify.app. Plain HTML, CSS and a little
JavaScript. No build step, no framework, no server.

- Live (after setup): https://jamalifoundation.org
- GitHub Pages address: https://anasahmed2121.github.io/jamali-foundation-website/

## Files

```
index.html            the whole page (all text lives here)
css/style.css         colours, fonts, layout, mobile styles
js/main.js            front-page photo slider, mobile menu, active menu link, fade-in on scroll, footer year
assets/logo.png       logo (header)
assets/logo-light.png logo for the dark footer
assets/favicon.png    browser tab icon
assets/apple-touch-icon.png  phone home-screen icon
assets/share.jpg      picture shown when the link is shared on WhatsApp/Facebook
assets/images/        photos (ambulance, community, care, fields)
.nojekyll             tells GitHub Pages to serve the files as they are
```

## How to change things

| What | Where |
|---|---|
| Any heading or paragraph | `index.html`, search for the text and edit it |
| Address, email, phone, WhatsApp | `index.html`: the top bar, the "CONTACT" section and the footer (search for the old value and replace every match) |
| Map location | `index.html`, the `iframe` `src` (change `q=...`), and the "Get Directions" link (`destination=...`) |
| Colours | `css/style.css`, the `:root` block at the top (`--green`, `--accent`, `--cream`, ...) |
| Fonts | `index.html` Google Fonts link + `--serif` / `--sans` in `css/style.css` |
| Banner (first slide) | Replace `assets/images/banner.jpg` (wide JPG, about 1075x424 or larger). It is the `<div class="slide slide-plain">` block, the first slide in `.slides`: it shows whole, with no text over it. Delete that block to remove it, and take `is-plain` off the `<section class="hero ...">` tag |
| Front-page slider photos | `index.html`, the `<img class="slide">` tags inside `.slides` (first one shows first; add or remove tags freely) |
| A photo | Replace the file in `assets/images/` with one of the same name (landscape, about 1600 px wide, JPG), or change the `src` in `index.html` |
| Logo | Replace `assets/logo.png` (square PNG with transparent corners, 512x512) and `assets/logo-light.png` (white version for the dark footer) |

Keep the `alt="..."` text on images up to date: screen readers and Google use it.

## Run it on your computer

Open `index.html` in a browser, or run a tiny server in this folder:

```
python -m http.server 8000
```

then open http://localhost:8000

## Deploy on GitHub Pages

1. The repository must be **public** for free GitHub Pages (private repos need a paid plan).
2. GitHub > repository > Settings > Pages > Build and deployment:
   Source = "Deploy from a branch", Branch = `main`, folder = `/ (root)`, Save.
3. After about a minute the site is at `https://anasahmed2121.github.io/jamali-foundation-website/`.
4. Every push to `main` updates the live site within a minute or two.

## Connect jamalifoundation.org (Squarespace Domains)

The domain is registered at Squarespace and its email runs on Google Workspace
(info@jamalifoundation.org). **Do not delete the Google MX records**, or email stops.

1. Squarespace > Domains > jamalifoundation.org > DNS > DNS Settings.
2. Remove any old A/AAAA records for `@` and any old `www` record that points elsewhere
   (for example Squarespace defaults or Netlify). Leave MX, and the Google TXT/CNAME records, as they are.
3. Add these records:

| Host | Type | Data |
|---|---|---|
| @ | A | 185.199.108.153 |
| @ | A | 185.199.109.153 |
| @ | A | 185.199.110.153 |
| @ | A | 185.199.111.153 |
| @ | AAAA | 2606:50c0:8000::153 |
| @ | AAAA | 2606:50c0:8001::153 |
| @ | AAAA | 2606:50c0:8002::153 |
| @ | AAAA | 2606:50c0:8003::153 |
| www | CNAME | anasahmed2121.github.io |

4. GitHub > repository > Settings > Pages > Custom domain: enter `jamalifoundation.org`, Save.
   This adds a `CNAME` file to the repository (keep it).
5. When the DNS check passes (minutes to a few hours), tick **Enforce HTTPS**.
   The free HTTPS certificate can take up to 24 hours.
6. Optional but recommended: GitHub > your profile Settings > Pages > "Add a domain" to verify
   jamalifoundation.org, so nobody else can claim it on GitHub Pages.

Check DNS from a computer: `nslookup jamalifoundation.org` should show the 185.199.x.153 addresses.

## Notes

- The images were taken from the current Netlify site for now. Swap in better or newer photos any time.
- The contact form, donations and gallery do not exist on the current site, so they are not here either.
- The map shows Nishter Road (as on the current site), not the exact plot.
