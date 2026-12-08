# Semarang Smart City Master Plan 2026–2035

> *"Semarang Tangguh, Terhubung, Melayani"* — Resilient · Connected · Serving

An interactive, single-page microsite presenting a ten-year smart-city master plan for
Kota Semarang, Central Java, plus a **Live** view of the city as it is today. It covers governance, public transport, traffic, waste,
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
- **Live city view (`/#live`)** — real-time public data for Semarang, refreshed every 10 minutes:
  - weather for all 16 kecamatan (BMKG official forecast)
  - city weather, hourly rain for the next 24 h and a 3-day outlook (Open-Meteo)
  - modelled sea level / tide for the next 36 h (Open-Meteo Marine)
  - air quality: US AQI, PM2.5, PM10, O₃, NO₂ (CAMS model via Open-Meteo)
  - recent earthquakes with distance from Semarang (BMKG)
  - an **indicative** rain + tide condition banner (not an official warning)
  - a Leaflet map with live weather points plus approximate river stations, pumps and
    flood-prone areas
  - link-out cards for the city's own Pantau Semar services (CCTV map, CCTV dashboard,
    AISSA waste AI), Pantau Banjir, Lapor Semar and 112
  - a table that maps each live signal to its master-plan program

  A live strip on the Overview page shows the headline readings.
- **Bilingual: English and Bahasa Indonesia** — an EN · ID switcher in the top bar
  translates every page, including the generated phase, domain and KPI content and the
  Live view (dates, numbers and BMKG weather text follow the language). The first visit
  follows the browser language (Indonesian browsers get ID); the choice is remembered,
  and `?lang=id` or `?lang=en` in a link forces a language. 中文 (Chinese) is shown as
  *coming soon*. The four infographic plates and the `docs/` files are English only.
- **Hash-based routing** — five views (Overview · Roadmap · Domains · Delivery · Live) switch
  client-side with working browser back/forward and shareable deep links
  (e.g. `/#domains`).
- **Interactive components** — a clickable phase explorer, a six-domain tabbed explorer,
  and scroll/animation-driven financing bars and KPI dumbbells.
- **Dark instrument-panel design** — built to read like a control console; responsive
  down to ~380px, keyboard-accessible, and respects `prefers-reduced-motion`.

## Project structure

```
.
├── index.html                 # the deployed single-page app
├── api/city.js                # Vercel function: aggregated live data, edge-cached 10 min
├── lib/citydata.mjs           # fetch + normalize the public feeds (used by api/ and the browser)
├── package.json               # marks the project as ES modules (no dependencies)
├── vercel.json                # SPA rewrite (except /api, /lib) + clean URLs for Vercel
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

No build step and no dependencies. Serve the folder so routing and the Live view behave as
in production. Opening `index.html` directly from disk works for the plan pages, but the Live
view needs HTTP:

```bash
# Python
python3 -m http.server 8000
# then visit http://localhost:8000

# or Node
npx serve .

# or with the /api/city function, exactly as on Vercel
vercel dev
```

Without the `/api/city` function (plain static server), the page falls back to fetching
the same public feeds straight from the browser through `lib/citydata.mjs`.

## Live data

| Feed | Source | Notes |
|---|---|---|
| Kecamatan forecast | [BMKG prakiraan cuaca](https://api.bmkg.go.id/publik/prakiraan-cuaca) | one reference kelurahan per kecamatan (adm4 `33.74.xx.1001`); 3-hour slots |
| City weather & rain | [Open-Meteo](https://open-meteo.com/) | no API key |
| Air quality | [Open-Meteo Air Quality](https://open-meteo.com/en/docs/air-quality-api) | CAMS model, not a ground monitor |
| Sea level | [Open-Meteo Marine](https://open-meteo.com/en/docs/marine-weather-api) | modelled, not a tide gauge |
| Earthquakes | [BMKG TEWS](https://data.bmkg.go.id/) | `gempaterkini` + `gempadirasakan` |
| Map tiles | [OpenStreetMap](https://www.openstreetmap.org/copyright) | darkened with a CSS filter |

`/api/city` responds with `Cache-Control: s-maxage=600, stale-while-revalidate=3600`, so
the upstream feeds see a few requests an hour whatever the traffic. Each feed is fetched
separately; if one fails, its panel says so and the rest keep working. No numbers are ever
filled in.

Pantau Semar, Pantau Banjir and Lapor Semar (Pemkot Semarang / Diskominfo) publish no
public API, so the site **links to** them rather than copying their CCTV streams,
AISSA data or water levels. Embedding that data would need the city's permission.

## Deploy to Vercel

This repo is deploy-ready. `vercel.json` rewrites every path back to `index.html`, so deep
links and refreshes never 404.

- **Git integration (recommended):** import the repository in the Vercel dashboard; every
  push to `main` redeploys automatically. Leave the build and install commands blank. The
  site is static plus one Node function (`api/city.js`, Node ≥ 18), which Vercel detects
  automatically.
- **CLI:** `npm i -g vercel` then `vercel --prod` from the project root.

## Data disclaimer

The figures in this site and documents — the ~Rp 3.1 T budget split, baseline KPI values,
and spend-by-phase numbers — are **indicative estimates for illustration**, not sourced
from APBD, Dishub, or other official Pemkot Semarang data. Replace them with costed,
sourced figures before any official, planning, or procurement use.

Live readings come from the public sources listed above and are shown as-is. The
condition banner is an indicative composite, **not an official warning**; follow BPBD Kota
Semarang and Pantau Banjir. River-station, pump and flood-area locations on the map are
approximate. This site is independent and not affiliated with Pemkot Semarang.

## License

Released under the [MIT License](LICENSE). The master-plan content is illustrative and
provided as-is.

## Author

Built by **Felix Setiono** — AI &amp; Vision Engineer.
Website: https://felixsetiono.vercel.app · GitHub: https://github.com/felixyustian
