# GreenGrid Astana

Which parts of Astana would rank highest for greening under a transparent scoring rule?

## Data and approach

A seeded generator supplies synthetic grid cells and the app defaults to mock data. The [priority score](src/entities/cell/lib/priority.ts) weights pollution at 40%, green-space deficit at 25%, road length at 20% and building density at 15%. The [scenario calculator](src/entities/scenario/lib/effect.ts) combines planting area, cost and a saturating response curve.

## What the app returns

The dashboard shows cell rankings, pollutant charts and estimated planting costs. Compare scenarios by changing area and planting type. The reduction estimates are illustrative and have no field validation here.

[Application architecture](docs/architecture.png)

## Run locally

Use Node.js 22 and npm from the repository root, matching the CI workflow.

```bash
npm ci
npm run typecheck
npm run lint
npm run build
npm run dev
```

Open the local URL printed by Vite. Leave `VITE_DATA_SOURCE` unset to use Mock Service Worker. The React interface uses Redux Toolkit for state and Recharts for plots.
