// Removal decisions from the 2026-09-25 audit: dead sites, discontinued products,
// wrong domains, duplicate products, and non-free enterprise-only entries.
// Every removal is intentional and documented — quality over quantity.

export const REMOVALS = new Map(
  [
    // --- Dead domains (DNS failure / SSL dead / timeout, from full 306-link sweep) ---
    ["sweep-ai", { reason: "dead_domain", detail: "sweep.dev DNS dead (product sunset)" }],
    ["playht", null], // placeholder removed below — PlayAI rebrand handled in verified data
    ["dora-ai", { reason: "dead_domain", detail: "dora.run DNS dead" }],
    ["diagram", { reason: "acquired", detail: "Diagram acquired by Figma (2023), product folded into Figma AI" }],
    ["magician-for-figma", { reason: "dead_domain", detail: "magician.design unreachable (acquired by Diagram→Figma)" }],
    ["galileo-ai", { reason: "acquired", detail: "Galileo AI acquired by Google → Stitch (usegalileo.ai redirects there)" }],
    ["socratic", { reason: "discontinued", detail: "Socratic by Google discontinued; socratic.org redirects to lens.google" }],
    ["dreamstudio", { reason: "wrong_domain", detail: "dreamstudio.ai now redirects to brandstudio.com (domain no longer Stability's)" }],
    ["tome", { reason: "dead_product", detail: "tome.app 404; pivoted away from presentations" }],
    ["beeai", { reason: "dead_domain", detail: "beeai.dev 502 at verification time" }],

    // --- Duplicate products (same product, different names/surfaces) ---
    ["codiumai", { reason: "duplicate_product", detail: "CodiumAI renamed to Qodo; single qodo.ai record kept" }],
    ["scispace-copilot", { reason: "duplicate_product", detail: "SciSpace Copilot merged into SciSpace record (typeset.io → scispace.com)" }],
    ["grammarlygo", { reason: "duplicate_product", detail: "GrammarlyGO folded into Grammarly's AI features; single grammarly.com record kept" }],
    ["replit", { reason: "duplicate_product", detail: "replit.com listed twice (website-builders + ai-coding); single replit-ai record kept" }],
    ["amazon-q", { reason: "duplicate_product", detail: "Amazon Q listed twice; amazon-q-developer is the developer-relevant record" }],
    // azure-ai-foundry (model platform) and azure-ai-speech (speech service) are DISTINCT
    // products — both kept. canva-presentations (presentations app) vs canva-ai (AI image
    // feature) and adobe-express-ai vs adobe-firefly are likewise distinct — kept.
    ["descript-overdub", { reason: "duplicate_product", detail: "overdub voice-clone feature folded into Descript; descript.com/overdub now redirects to the main product" }],
    ["canva-magic-design", { reason: "duplicate_product", detail: "feature surface of Canva; canva-ai is the primary record for Canva's AI suite" }],
    ["github-actions", { reason: "not_ai", detail: "CI/CD, not an AI tool; included only as Copilot host surface" }],

    // --- Not genuinely free-accessible (enterprise/trial-only products) ---
    ["tines", { reason: "paid_only", detail: "Tines is enterprise trial-only" }],
    ["uipath", { reason: "paid_only", detail: "UiPath community edition is restricted; enterprise product" }],
    ["automation-anywhere", { reason: "paid_only", detail: "enterprise RPA, no meaningful free tier" }],
    ["workato", { reason: "paid_only", detail: "enterprise iPaaS, trial only" }],
    ["sap-build-apps", { reason: "paid_only", detail: "requires SAP BTP enterprise account" }],
    ["draftbit", { reason: "dead_product", detail: "Draftbit appears defunct (no active service found)" }],
    ["superagi", { reason: "dead_domain", detail: "superagi.com favicon 404 + project stale; uncertain state" }],
    ["playht", { reason: "unverifiable_domain", detail: "PlayAI rebrand: play.ht DNS-dead and play.ai does not resolve; official domain cannot be verified" }],
    ["cody", { reason: "discontinued", detail: "Stage 3 (Sep 2026): Sourcegraph Cody standalone free tier discontinued Jul 2025; sourcegraph.com/cody redirects to docs — enterprise-only now, no free access remains" }],
    ["github-models", { reason: "discontinued", detail: "Stage 3 (Sep 2026): GitHub Models fully retired Jul 30, 2026 per official changelog — playground, catalog, API, and BYOK all unavailable" }],
    ["reor", { reason: "discontinued", detail: "Stage 3 link sweep (Sep 2026): reorproject.org and reor.org DNS-dead; GitHub repo archived May 2025 (8.5k stars) — project abandoned" }],
    ["kubernetes-copilot", { reason: "not_a_product", detail: "no such official product; was a scrape artifact" }],
    ["terraform-ai", { reason: "misleading_entry", detail: "was a HashiCorp Terraform marketing page, not an AI tool entry; replaced by proper Terraform record" }],
  ].filter(([k, v]) => v !== null)
);

// Category actions: rename or fix slugs.
// 'uiux' kept (matches src/lib/colors.ts keys); count fixes are unnecessary since counts are now derived.
export const CATEGORY_ACTIONS = [
  // Example shape: { from: "uiux", to: "ui-ux", name: "UI/UX" }
];
