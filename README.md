# Portfolio

My personal portfolio site, built with Next.js (App Router) in JavaScript and exported as a static site.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Change the content

Nearly everything the site says (name, links, projects, experience, skills, education) is in
`src/data/profile.js`. The EgyIShop case study is `src/app/projects/egyishop/page.jsx`.

## Structure

- `src/app/page.jsx`: home page (intro, projects, experience, skills, contact)
- `src/app/projects/egyishop/`: the EgyIShop case study, in EgyIShop's own colours
- `src/components/RobotFloor.jsx`: the animated warehouse drawing on the home page
- `src/components/OrderRoute.jsx`: the order-flow diagram on the case study
- `src/app/globals.css`: colours, fonts and shared styles

## Build and deploy

```bash
npm run build
```

This writes the whole site as static files to `out/`, so any static host can serve it.
To serve it from a sub-folder (for example `/Portfolio`), set `PAGES_BASE_PATH=/Portfolio`
before building.
