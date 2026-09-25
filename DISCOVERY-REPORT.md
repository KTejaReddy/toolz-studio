# Stage 2 Discovery Report — 2026-09-25

## Discovery
- **Sources searched:** 19 (official product sites, GitHub orgs, Hugging Face, Google Labs, Alibaba Cloud docs, Indian AI ecosystem, open-source registries, developer ecosystems; third-party directories used for candidate discovery only)
- **New tools authored and verified:** 42 across 5 new categories + 13 existing categories
- **Rejected candidates (on record, with reasons):** 6
  - `google-imagefx` — Consolidated into Google Flow (flow.google.com) in Feb 2026 — labs.google/fx/tools/image-fx now redirects there; covered by the google-flow record
  - `google-whisk` — Consolidated into Google Flow (flow.google.com) in Feb 2026 — labs.google/fx/tools/whisk now redirects there; covered by the google-flow record
  - `qwen-mt` — Free access not verifiable: Qwen-MT is a pay-per-use translation API model on Alibaba Cloud Model Studio (free tokens are a trial, not a tier). Free Qwen translation is already covered by the qwen-chat record
  - `krutrim-cloud` — Infrastructure/cloud product with usage billing — not a free-access end-user AI tool; the free Assistant is listed instead
  - `devRev-ai` — Enterprise platform; trial-only access
  - `jasper` — Already excluded in Stage 1 as trial-only; official free tier not verifiable

## Final dataset
| Metric | Value |
|---|---|
| Tools (was 266) | **310** |
| Categories (was 20) | **25** |
| FREE (permanent $0) | 21 |
| FREEMIUM (permanent free tier) | 244 |
| OPEN SOURCE / LOCAL | 45 |
| Verification coverage | 100% (300 full + 10 partial-review) |
| Local official logos | 306 |
| Initials fallback (flagged) | 4 (krutrim, phind, lovo-ai, openai-agents-sdk) |

## Removals this stage (audit trail: scripts/removals.mjs)
- dead_domain: 5
- acquired: 2
- discontinued: 1
- wrong_domain: 1
- dead_product: 2
- duplicate_product: 7
- not_ai: 1
- paid_only: 5
- unverifiable_domain: 1
- not_a_product: 1
- misleading_entry: 1

## Link health (checked 2026-09-25)
| Status | Count |
|---|---|
| OK (2xx) | 268 |
| Redirected (reviewed; rebrands canonicalized) | 8 |
| Client error (mostly bot-walls — flagged, not deleted) | 31 |
| Network error (Node fetch quirk / unreachable) | 5 |

## Partial-review records (platforms/pricing not fully verifiable from public pages)
- `google-ai-studio`, - `together-ai`, - `github-models`, - `scribe-mistral`, - `luma-genie`, - `rodin`, - `krutrim`, - `google-musicfx`, - `notebooklm-notebook`, - `google-opal`
