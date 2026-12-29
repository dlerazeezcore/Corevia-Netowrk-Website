# Corevia Network Website

Marketing site for **Corevia Network**. The live page is the claude.ai artifact **COR-WEB-01 Website**
(https://claude.ai/artifact/QL1PKGw3MzxnpoeAewqimD); this repo is its source, and the artifact is published from
`dist/` after `npm run build`.

## How the site is organized

```
src/
  main.jsx                  entry
  data/
    clients.json            GENERATED from the Corevia core (clients/registry.json); never edit by hand
    clients.js              helpers: shown clients, case numbers, Trusted by, nav, footer client sites, facts
  design/                   Button, Badge, Eyebrow, IconTile, icons, site.css (tokens + all styles)
  site/
    Site.jsx                page order
    layout.js, motion.jsx, visuals.jsx, content.js
    sections/               Header, Hero, Sale, Work (the client panels), Company (capabilities, approach), Contact, Footer
    case/
      CaseStudy.jsx         THE layout every client case uses (taken from the Laveen case)
      CaseHead.jsx, parts.jsx
    clients/
      index.jsx             client id -> case component; renders them in registry order
      laveen/               the reference case: index.jsx (copy) + LaveenCase.jsx (screens, stack, cards)
      peak-travel/          Peak Travel, with Tulip Booking as its product (TulipTour.jsx, PeakBrand.jsx)
      bnari-kodo/           Bnari Kodo (BnariPanel.jsx)
public/                     logos, screenshots (shots/, work/<client>/), embedded client UI kits (vendor/, ui_kits/)
```

Every client case is the same four parts: **intro** (number, name, tag, headline, lead, and the facts block
Client / Sector / Runs on / We set up) → **panel** (the client's own showcase) → **cards** (optional) →
**results** (optional). The number, name, tag, facts, order, the "Trusted by" strip, the nav entry and the
footer's client sites all come from `src/data/clients.json`.

## Adding or changing a client

1. Change the registry in the Corevia core (`clients/registry.json`) and run
   `python tools/build.py --site <path to this repo>`; it writes `src/data/clients.json`.
2. For a new client shown on the site: add `src/site/clients/<id>/index.jsx` that renders `<CaseStudy>`
   (copy `laveen/index.jsx`), put its screenshots in `public/work/<id>/`, and add it to `src/site/clients/index.jsx`.
   Give it a home panel in `src/site/sections/Work.jsx`. Its case opens as its own page at `#<anchor>`.
3. `npm run build` checks that every shown client has its case (`scripts/check-clients.mjs`), then builds.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # client data check
npm run build    # check + production build to dist/
```

## History

The source of the current design (V4, with the Laveen case) only existed as a built page in the artifact. On
2026-12-05 it was recovered from that page into the modules above; a screenshot of the rebuild matched the live
page except the animated network in the hero. The V3 sources it replaces are in the git history.
