# Toolz Studio

A trusted directory of AI tools that are **actually accessible for free** — every listing carries a data-driven access classification (Free / Freemium / Open Source), honest free-tier limitations, and a verification record pointing at the official source used to check it.

Built with Next.js 15 (App Router, SSG), Tailwind CSS v4, and Framer Motion.

## What makes this directory different

- **No template text.** Every tool description, feature list, and use-case set is hand-authored per tool.
- **No fake "Verified" badges.** A tool shows "Verified" only when its record contains a verification entry with a date and an official source URL.
- **Counts are always derived.** Tool counts on cards, categories, metadata, and stats are computed from the dataset at build time. There is no hand-written "317+" anywhere.
- **Dead tools get removed.** Discontinued products, dead domains, and duplicate products are deliberately excluded (see `scripts/removals.mjs` for the audit trail).

## Data pipeline

```
scripts/verified-data/*.ts   Hand-verified per-tool records (the source of truth for content)
scripts/removals.mjs         Removal decisions + reasons (audit trail)
scripts/legacy-tools-data.json  Frozen snapshot of the original scrape (logo/badge source)
        │
        ▼
npm run migrate:data         → src/data/tools-data.json (final dataset, new schema)
        │
        ▼
npm run validate:data        → integrity checks (run in CI and netlify build)
npm run check:links          → reachability report for every official URL
```

### Verification rules

1. Product must exist and be reachable at the recorded official domain.
2. Free access must be classifiable as one of:
   - `free` — genuine permanent $0 access (not a trial)
   - `freemium` — permanent free tier with meaningful paid restrictions
   - `open_source` — usable locally/self-hosted without paying the vendor
3. Trial-only and paid-only products are excluded from the directory.
4. Every record stores `lastVerified` (YYYY-MM-DD) and `sourceUrl` (the official page used).

## Development

```bash
npm install
npm run dev            # http://localhost:3000
npm run build          # production build (332+ static pages)
npm run lint
npx tsc --noEmit
npm run validate:data  # dataset integrity — must pass before deploy
npm run check:links    # optional: verify all tool URLs
```

## Adding a tool

Add a record to the relevant category file in `scripts/verified-data/`, following the `ToolRecordInput` shape (real description, real features, verified access type + limitations, platforms). Then:

```bash
npm run migrate:data && npm run validate:data
```

If you cannot verify a tool's free access from its official site, do not add it.

## Deployment

Configured for Netlify (`netlify.toml`): the build runs `validate:data` first and fails on any dataset violation. Security headers (CSP, HSTS, XFO, XCTO, Referrer-Policy) are set in both `next.config.ts` and `netlify.toml`.
