# Semarang Smart City Master Plan 2026–2035

> *"Semarang Tangguh, Terhubung, Melayani"* — Resilient · Connected · Serving

An interactive, single-page microsite presenting a ten-year smart-city master plan for
Kota Semarang, Central Java. It covers governance, public transport, traffic, waste,
flood &amp; subsidence resilience, public services, and asset management — phased across
four stages with three hard go/no-go gates.

**Live site:** https://semarangsmartcity.vercel.app/

---

## About

Semarang is not a greenfield. It already runs BRT, ATCS traffic control, flood sensors,
and a decade of digital services — fragmented across dozens of agency apps while the
north coast subsides. This plan is built on three theses:

1. **Resilience first** — land subsidence and tidal flooding are existential, so
   environmental sensing and water management are Tier-1 priorities.
2. **Integrate before innovate** — consolidate existing systems onto one data platform
   and one citizen identity before buying new point solutions.
3. **Operations over launches** — every capital project carries a funded 5-year O&amp;M plan,
   city-owned data and source code, and an exit clause.

## Features

- **Single-file site** — the entire app is one `index.html`; charts are embedded as
  base64 PNGs, so there are no external asset dependencies and nothing to break.
- **Hash-based routing** — four views (Overview · Roadmap · Domains · Delivery) switch
  client-side with working browser back/forward and shareable deep links
  (e.g. `/#domains`).
- **Interactive components** — a clickable phase explorer, a six-domain tabbed explorer,
  and scroll/animation-driven financing bars and KPI dumbbells.
- **Dark instrument-panel design** — built to read like a control console; responsive
  down to ~380px, keyboard-accessible, and respects `prefers-reduced-motion`.

## Project structure

```
.
├── index.html                 # the deployed single-page app (self-contained)
├── vercel.json                # SPA rewrite + clean URLs for Vercel
├── README.md
├── LICENSE
└── docs/
    ├── master-plan.pdf         # full written master plan (7 pages, A4)
    ├── master-plan.md          # same content in Markdown
    └── infographics/           # standalone chart exports (light theme)
        ├── 1-roadmap-timeline.png
        ├── 2-financing-strategy.png
        ├── 3-kpi-targets.png
        └── 4-program-map.png
```

## Run locally

No build step. Either open `index.html` directly, or serve the folder so the routing
behaves exactly as in production:

```bash
# Python
python3 -m http.server 8000
# then visit http://localhost:8000

# or Node
npx serve .
```

## Deploy to Vercel

This repo is deploy-ready. `vercel.json` rewrites every path back to `index.html`, so deep
links and refreshes never 404.

- **Git integration (recommended):** import the repository in the Vercel dashboard; every
  push to `main` redeploys automatically. Leave the build and install commands blank — it
  is a static site.
- **CLI:** `npm i -g vercel` then `vercel --prod` from the project root.

## Data disclaimer

The figures in this site and documents — the ~Rp 3.1 T budget split, baseline KPI values,
and spend-by-phase numbers — are **indicative estimates for illustration**, not sourced
from APBD, Dishub, or other official Pemkot Semarang data. Replace them with costed,
sourced figures before any official, planning, or procurement use.

## License

Released under the [MIT License](LICENSE). The master-plan content is illustrative and
provided as-is.

## Author

Built by **Felix Setiono** — AI &amp; Vision Engineer.
Website: https://felixsetiono.vercel.app · GitHub: https://github.com/felixyustian
