# VWO Experiment Governance Mirror

[![CI](https://github.com/mizcausevic-dev/vwo-experiment-governance-mirror/actions/workflows/ci.yml/badge.svg)](https://github.com/mizcausevic-dev/vwo-experiment-governance-mirror/actions/workflows/ci.yml)
[![Deploy](https://github.com/mizcausevic-dev/vwo-experiment-governance-mirror/actions/workflows/pages.yml/badge.svg)](https://github.com/mizcausevic-dev/vwo-experiment-governance-mirror/actions/workflows/pages.yml)
[![Release](https://img.shields.io/github/v/release/mizcausevic-dev/vwo-experiment-governance-mirror?display_name=tag)](https://github.com/mizcausevic-dev/vwo-experiment-governance-mirror/releases/tag/v0.1-shipped)

TypeScript control plane for VWO-flavored experiment targeting evidence, holdout integrity, release readiness, and measurement-safe rollout sequencing.

Live surface:

- [experiments.kineticgain.com](https://experiments.kineticgain.com/)

## Why this exists

- Growth teams often split targeting logic, holdout proof, QA approvals, and measurement readiness across experimentation, RevOps, analytics, and engineering.
- B2B operators still need one review-safe picture before a high-volume homepage test, pricing experiment, or lifecycle branch goes live.
- This surface turns synthetic VWO-flavored experiment, packet, and exception exports into lane, gap, and release posture evidence without pretending to be a live tenant control plane.

## Why this matters

This repo demonstrates the experiment-governance primitive for enterprise buyers: targeting evidence tied to missing exclusions, stale holdout packets, release blockers, and measurement-safe escalation paths. A buyer would care because experiment programs often need operator-readable evidence without exposing live customer records or write-heavy production tenants. Kinetic Gain Embedded extends this into security-first in-product analytics for experiment-aware and release-aware workflows, see [kineticgain.com/embedded](https://kineticgain.com/embedded).

## Monetization ladder

- Tier 1 now: public repo, dashboard, analyzer, and docs surface
- Tier 2 planned: paid experiment review templates, holdout evidence packs, and release-readiness checklists
- Tier 3 contingent: hosted preview when product rail and billing are ready
- Tier 4 by engagement: embedded Growth Ops governance and evidence-routing delivery

## Surface map

- `/`
- `/experiment-lane`
- `/guardrail-gaps`
- `/release-posture`
- `/verification`
- `/docs`

Structured APIs:

- `/api/dashboard/summary`
- `/api/experiment-lane`
- `/api/guardrail-gaps`
- `/api/release-posture`
- `/api/verification`
- `/api/sample`

## Screenshots

![Overview](./screenshots/01-overview-proof.png)
![Experiment lane](./screenshots/02-experiment-lane-proof.png)
![Release posture](./screenshots/03-release-posture-proof.png)

## Local usage

```powershell
git clone https://github.com/mizcausevic-dev/vwo-experiment-governance-mirror.git
cd vwo-experiment-governance-mirror
npm install
npm run verify
npm run prerender
npm run render:assets
```

Start the local server:

```powershell
npm run dev
```

Useful routes:

- [http://127.0.0.1:5524/](http://127.0.0.1:5524/)
- [http://127.0.0.1:5524/experiment-lane](http://127.0.0.1:5524/experiment-lane)
- [http://127.0.0.1:5524/guardrail-gaps](http://127.0.0.1:5524/guardrail-gaps)

CLI example:

```powershell
npx vwo-experiment-audit fixtures/vwo-experiment-governance-clean.json --format summary
```

## Release discipline

| Guardrail | Posture |
| --- | --- |
| Data handling | Synthetic, non-customer-identifying experiment and packet snapshots only. No live tenant, list, or event-stream credentials. |
| Deploy | Static prerender -> **https://experiments.kineticgain.com/** (GitHub Pages, [pages workflow](./.github/workflows/pages.yml)) |
| SEO | `robots.txt`, `sitemap.xml`, canonical routes, and crawlable docs included |
| Theme | Dark Kinetic Gain operator shell aligned to the current public dashboard standard |
| Tests | `npm run verify` covers lint, typecheck, vitest coverage, build, demo, and smoke |

## Platform note

This is an independent operator-surface demonstration for teams working with VWO, experimentation, rollout governance, and growth-ops workflows. It is not an official vendor site, SDK, or tenant integration.
