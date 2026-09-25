/**
 * Migration: merges the legacy scraped dataset with hand-verified per-tool records.
 * Run: node scripts/migrate-data.mjs
 *
 * Sources of truth:
 *  - scripts/verified-data/*.ts  (per-tool verified records, human-authored)
 *  - scripts/removals.mjs        (removal decisions + audit trail)
 *  - src/data/tools-data.json    (legacy: supplies logo URLs and badge visuals)
 *
 * Tools WITHOUT a verified record are EXCLUDED (schema requires real verification).
 * Output: src/data/tools-data.json (new schema) + scripts/migration-report.json (audit trail)
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { REMOVALS, CATEGORY_ACTIONS } from "./removals.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
// FROZEN legacy snapshot (the pre-migration scrape) — never the live output file,
// so the migration is idempotent and re-runnable.
const LEGACY = JSON.parse(fs.readFileSync(path.join(__dirname, "legacy-tools-data.json"), "utf8"));

const lastVerified = process.env.VERIFY_DATE || "2026-09-25";

// 1. Compile verified records from TypeScript sources
const tscOut = path.join(__dirname, ".compiled");
execSync(
  `npx tsc "${path.join(__dirname, "verified-data", "index.ts")}" "${path.join(__dirname, "verified-data", "stage2-discoveries.ts")}" --outDir "${tscOut}" --module nodenext --moduleResolution nodenext --target es2022 --skipLibCheck`,
  { stdio: "inherit" }
);
const { verifiedData } = await import(
  new URL(pathToFileURL(path.join(tscOut, "index.js")).href)
);
const { NEW_TOOLS, CATEGORY_DEFINITIONS, REJECTED } = await import(
  new URL(pathToFileURL(path.join(tscOut, "stage2-discoveries.js")).href)
);
const { stage3, stage4 } = await import(
  new URL(pathToFileURL(path.join(tscOut, "index.js")).href)
);

// Canonical-URL corrections: replace a record's official website before assembly
// (dedupe + favicon fallback + verification.sourceUrl all read it).
const websiteAnnotations = new Map(
  (stage3?.corrections ?? [])
    .filter((c) => c.action === "annotate" && c.field === "website" && c.value)
    .map((c) => [c.slug, c.value])
);

const legacyBySlug = new Map(LEGACY.tools.map((t) => [t.slug, t]));
// Slugs renamed during verification (verified slug -> legacy slug) so legacy
// category/logo lookups still resolve.
const SLUG_ALIASES = new Map([
  ["animaker", "animaker-ai"],
  ["taskade", "taskade-ai"],
]);
const legacyFor = (slug) => legacyBySlug.get(slug) ?? legacyBySlug.get(SLUG_ALIASES.get(slug) ?? "");
const report = { removed: [], kept: 0, byCategory: {}, removedByReason: {} };
const tools = [];
const seenKeys = new Map();
const dupes = [];

// Dedupe key: normalized host + FULL path. Distinct products sharing one domain
// (e.g. perplexity.ai vs /comet, the separate labs.google/fx/* tools, bing.com
// /images/create vs /translator) must stay separate; only records pointing at
// the SAME URL surface are duplicates. Known same-product-different-URL cases
// (rebrands, feature surfaces) are handled explicitly in removals.mjs.
function dedupeKey(website) {
  const u = new URL(website);
  const host = u.hostname.replace(/^www\./, "").toLowerCase();
  const path = u.pathname.replace(/\/+$/, "").replace(/\/+/, "/");
  return host + (path === "" ? "" : path);
}

// 2. Build the final tool list
for (const rec of verifiedData) {
  const legacy = legacyFor(rec.slug);
  if (REMOVALS.has(rec.slug)) {
    const r = REMOVALS.get(rec.slug);
    report.removed.push({ slug: rec.slug, name: rec.name, ...r });
    report.removedByReason[r.reason] = (report.removedByReason[r.reason] || 0) + 1;
    continue;
  }
  const websiteFix = websiteAnnotations.get(rec.slug);
  if (websiteFix) {
    rec.website = websiteFix;
    try { rec.domain = new URL(websiteFix).hostname; } catch { /* keep prior domain */ }
  }
  const key = dedupeKey(rec.website);
  if (seenKeys.has(key)) {
    dupes.push({ slug: rec.slug, key, duplicateOf: seenKeys.get(key) });
    report.removed.push({ slug: rec.slug, name: rec.name, reason: "duplicate_product", detail: `same product surface as ${seenKeys.get(key)}` });
    report.removedByReason.duplicate_product = (report.removedByReason.duplicate_product || 0) + 1;
    continue;
  }
  seenKeys.set(key, rec.slug);

  // Logo: prefer a locally downloaded official-domain asset, then the legacy
  // record's URL, then Google's favicon service; initials fallback is rendered
  // client-side whenever the logo fails to load.
  const localLogo = `/logos/${rec.slug}.png`;
  const logo = fs.existsSync(path.join(ROOT, "public", "logos", `${rec.slug}.png`))
    ? localLogo
    : legacy?.logo || `https://www.google.com/s2/favicons?domain=${rec.domain}&sz=128`;
  const initials = legacy?.badgeInitials || rec.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const bg = legacy?.badgeBg || "#3B82F6";

  // Stage 2/3 discoveries carry their own categorySlug; Stage 1 records resolve
  // their category from the frozen legacy snapshot (preserving renames).
  const stage2Category = rec.categorySlug;
  tools.push({
    id: rec.slug,
    slug: rec.slug,
    name: rec.name,
    category: legacy?.category || null,
    categorySlug: stage2Category ?? null,
    officialWebsite: rec.website,
    officialLogo: logo,
    description: rec.blurb,
    features: rec.features,
    bestFor: rec.bestFor,
    useCases: rec.useCases,
    accessType: rec.accessType,
    pricing: {
      free: rec.accessType !== "trial_only",
      creditCardRequired: false,
      trialOnly: false,
      notes: rec.limitations.join(" "),
    },
    platforms: rec.platforms,
    limitations: rec.limitations,
    verification: {
      status: "verified",
      lastVerified,
      sourceUrl: rec.website,
      method: "official_website",
      reviewed: rec.reviewed || "full",
    },
    status: "active",
    badgeInitials: initials,
    badgeBg: bg,
  });
  report.kept++;
}

// 3. Category actions: renames, slug fixes, additions + Stage 2 new categories
const actions = new Map(CATEGORY_ACTIONS.map((a) => [a.from, a]));
const categories = [];
for (const c of LEGACY.categories) {
  const action = actions.get(c.slug);
  if (action?.action === "drop") {
    continue;
  }
  const slug = action?.to || c.slug;
  const name = action?.name || c.name;
  categories.push({ id: slug, name, slug });
}
const knownCategorySlugs = new Set(categories.map((c) => c.slug));
for (const def of CATEGORY_DEFINITIONS) {
  if (!knownCategorySlugs.has(def.slug)) {
    categories.push({ id: def.slug, name: def.name, slug: def.slug });
    knownCategorySlugs.add(def.slug);
  }
}
// Stage 3 category definitions (same shape as Stage 2's).
for (const def of stage3?.categoryDefs ?? []) {
  if (!knownCategorySlugs.has(def.slug)) {
    categories.push({ id: def.slug, name: def.name, slug: def.slug });
    knownCategorySlugs.add(def.slug);
  }
}

// 3.5 Stage 3 corrections to existing records (annotations). Applied to the
// legacy-derived snapshot fields before the legacy data is attached below, so
// we patch the final tool objects after assembly instead.
const annotations = new Map(
  (stage3?.corrections ?? [])
    .filter((c) => c.action === "annotate" && c.field === "limitations")
    .map((c) => [c.slug, c.value])
);
// 4. Wire tools to categories: Stage 2/3 tools already carry categorySlug; legacy
// tools resolve via the frozen snapshot (preserving renames).
const categorySlugs = new Set(categories.map((c) => c.slug));
const categoryNames = new Map(categories.map((c) => [c.slug, c.name]));
const dropped = [];
for (const t of tools) {
  if (t.categorySlug) {
    // Stage 2 record — category already assigned; fill in display name
    t.category = categoryNames.get(t.categorySlug) || t.category;
    if (!categorySlugs.has(t.categorySlug)) dropped.push(t.slug);
    continue;
  }
  const legacyCat = legacyFor(t.slug)?.categorySlug;
  if (!legacyCat) { dropped.push(t.slug); continue; }
  // Stage 3 category moves: meeting tools now live in the meetings category.
  const STAGE3_CATEGORY_MOVES = new Map([
    ["otter-ai", "meetings"],
    ["fireflies-ai", "meetings"],
    ["read-ai", "meetings"],
    ["granola", "meetings"],
    ["interview-warmup", "meetings"],
    ["pramp", "meetings"],
    ["interviewingio", "meetings"],
  ]);
  const action = actions.get(legacyCat);
  const finalSlug = STAGE3_CATEGORY_MOVES.get(t.slug) || action?.to || legacyCat;
  t.categorySlug = finalSlug;
  t.category = categoryNames.get(finalSlug) || legacyFor(t.slug)?.category;
  if (!categorySlugs.has(finalSlug)) dropped.push(t.slug);
}

// Apply Stage 3 annotations to assembled tools (replaces the limitations array).
for (const t of tools) {
  if (annotations.has(t.slug)) {
    t.limitations = [annotations.get(t.slug)];
    t.pricing.notes = annotations.get(t.slug);
  }
}

// Drop tools whose category no longer exists (should be none; guarded anyway)
const finalTools = tools.filter((t) => categorySlugs.has(t.categorySlug));
finalTools.forEach((t) => (report.byCategory[t.categorySlug] = (report.byCategory[t.categorySlug] || 0) + 1));

const output = { generatedAt: new Date().toISOString(), categories, tools: finalTools };
fs.writeFileSync(path.join(ROOT, "src/data/tools-data.json"), JSON.stringify(output, null, 2) + "\n");
report.duplicateDomains = dupes;
report.droppedToolsMissingCategory = dropped;
report.toolCount = finalTools.length;
fs.writeFileSync(path.join(__dirname, "migration-report.json"), JSON.stringify(report, null, 2));

console.log(`Migration complete: ${finalTools.length} tools across ${categories.length} categories.`);
console.log(`Removed: ${report.removed.length}`, report.removedByReason);
console.log("Per category:", report.byCategory);
if (REJECTED?.length) console.log(`Stage 2 rejected candidates on record: ${REJECTED.length} (see stage2-discoveries.ts)`);
if (stage3?.rejected?.length) console.log(`Stage 3 rejected candidates on record: ${stage3.rejected.length} (see stage3-discoveries.ts)`);
if (stage4?.rejected?.length) console.log(`Stage 4 rejected candidates on record: ${stage4.rejected.length} (see stage4-discoveries.ts)`);
