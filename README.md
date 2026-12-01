# Portfolio

My personal portfolio site, built with Next.js (App Router) in JavaScript and exported as a static site.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Languages

The site is in English (`/`), Arabic (`/ar/`, right to left) and Japanese (`/ja/`).
A switcher in the header opens the same page in another language.

## Change the content

Everything the site says is in one file per language: `src/content/en.js`, `ar.js` and `ja.js`.
They all have the same shape, so a change in one usually needs the same change in the other two.
The email address and profile links are shared, in `src/content/index.js`.

## Structure

- `src/app/(en)/`: the English pages, at the root of the site
- `src/app/[lang]/`: the same pages for Arabic and Japanese
- `src/app/global-not-found.jsx`: the 404 page, in all three languages
- `src/views/HomePage.jsx`: home page (intro, projects, experience, skills, contact)
- `src/views/EgyIShopPage.jsx`: the EgyIShop case study, in EgyIShop's own colours
- `src/components/SiteShell.jsx`: header, language switcher and footer around every page
- `src/components/RobotFloor.jsx`: the animated warehouse drawing on the home page
- `src/components/OrderRoute.jsx`: the order-flow diagram on the case study (mirrored in Arabic)
- `src/app/globals.css`: colours, fonts and shared styles
- `src/fonts.js`: Space Grotesk and Inter, plus IBM Plex Sans Arabic and Noto Sans JP

## Build and deploy

```bash
npm run build
```

This writes the whole site as static files to `out/`, so any static host can serve it.
To serve it from a sub-folder (for example `/Portfolio`), set `PAGES_BASE_PATH=/Portfolio`
before building.
