/**
 * Dataset validation — fails (exit 1) on any integrity violation.
 * Run: npm run validate:data
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(fs.readFileSync(path.join(__dirname, "../src/data/tools-data.json"), "utf8"));
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

const ACCESS_TYPES = new Set(["free", "freemium", "open_source", "free_api", "free_demo"]);
const VERIFIED_STATUSES = new Set(["verified", "needs_review"]);
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const REQUIRED_STRING_FIELDS = ["id", "slug", "name", "category", "categorySlug", "officialWebsite", "officialLogo", "description", "badgeInitials", "badgeBg"];
const REQUIRED_ARRAY_FIELDS = ["features", "bestFor", "useCases", "platforms", "limitations"];

// --- per-tool checks ---
const ids = new Map();
const slugs = new Map();
const productKeys = new Map();
const byCategory = new Map();

for (const t of data.tools) {
  const where = `tool "${t.slug ?? t.id ?? "?"}"`;

  for (const f of REQUIRED_STRING_FIELDS) {
    if (typeof t[f] !== "string" || !t[f].trim()) err(`${where}: missing/empty required string field "${f}"`);
  }
  for (const f of REQUIRED_ARRAY_FIELDS) {
    if (!Array.isArray(t[f]) || t[f].length === 0) err(`${where}: missing/empty required array field "${f}"`);
  }

  if (t.id !== t.slug) err(`${where}: id "${t.id}" != slug "${t.slug}"`);

  if (ids.has(t.id)) err(`${where}: duplicate id (also used by "${ids.get(t.id)}")`);
  else ids.set(t.id, t.slug);
  if (slugs.has(t.slug)) err(`${where}: duplicate slug (also used by "${slugs.get(t.slug)}")`);
  else slugs.set(t.slug, t.id);

  // canonical product key: hostname + FULL normalized path — identical to the
  // migration's dedupeKey. Distinct products sharing a domain (labs.google/fx/tools/*,
  // azure.microsoft.com/products/*) stay separate; same-URL records are duplicates.
  try {
    const u = new URL(t.officialWebsite);
    if (!/^https:$/.test(u.protocol)) err(`${where}: officialWebsite is not https`);
    if (/\s/.test(t.officialWebsite)) err(`${where}: officialWebsite contains whitespace`);
    const host = u.hostname.replace(/^www\./, "").toLowerCase();
    const normPath = u.pathname.replace(/\/+$/, "").replace(/\/+/, "/");
    const key = host + (normPath === "" ? "" : normPath);
    if (productKeys.has(key)) err(`${where}: duplicate product surface ${key} (also "${productKeys.get(key)}")`);
    else productKeys.set(key, t.slug);
  } catch {
    err(`${where}: officialWebsite is not a valid URL: ${t.officialWebsite}`);
  }

  // Logo: either a local asset under public/logos/ (must exist on disk) or an https URL.
  const logo = t.officialLogo;
  if (logo.startsWith("/logos/")) {
    if (!/^\/logos\/[a-z0-9-]+\.png$/.test(logo)) err(`${where}: local logo path has unexpected format: ${logo}`);
    else if (!fs.existsSync(path.join(__dirname, "..", "public", logo))) err(`${where}: local logo file missing on disk: ${logo}`);
  } else {
    try {
      const l = new URL(logo);
      if (!/^https?:$/.test(l.protocol)) err(`${where}: officialLogo is not http(s)`);
    } catch {
      err(`${where}: officialLogo is not a valid URL: ${logo}`);
    }
  }

  if (!ACCESS_TYPES.has(t.accessType)) err(`${where}: unsupported accessType "${t.accessType}"`);

  // pricing consistency
  if (!t.pricing || typeof t.pricing !== "object") err(`${where}: missing pricing object`);
  else {
    if (t.accessType === "free" && t.pricing.trialOnly) err(`${where}: impossible combo accessType=free + pricing.trialOnly=true`);
    if (t.accessType === "free" && t.pricing.free === false) err(`${where}: impossible combo accessType=free + pricing.free=false`);
    if (t.accessType === "open_source" && t.pricing.free === false) err(`${where}: open_source should be free`);
  }

  // verification
  const v = t.verification;
  if (!v || typeof v !== "object") err(`${where}: missing verification object`);
  else {
    if (!VERIFIED_STATUSES.has(v.status)) err(`${where}: unsupported verification.status "${v.status}"`);
    if (!DATE_RE.test(v.lastVerified ?? "")) err(`${where}: verification.lastVerified must be YYYY-MM-DD (got "${v.lastVerified}")`);
    else if (new Date(v.lastVerified) > new Date()) err(`${where}: verification.lastVerified is in the future`);
    else if (new Date(v.lastVerified) < new Date("2026-01-01")) warn(`${where}: verification older than 2026 — refresh recommended`);
    if (typeof v.sourceUrl !== "string" || !v.sourceUrl.startsWith("http")) err(`${where}: verification.sourceUrl invalid`);
  }

  if (!["active", "discontinued", "rebranded", "duplicate"].includes(t.status)) err(`${where}: unsupported status "${t.status}"`);
  if (t.status === "active" && v?.status === "needs_review" && !t.verification.reviewNote) {
    warn(`${where}: active but needs_review without explanation`);
  }

  byCategory.set(t.categorySlug, (byCategory.get(t.categorySlug) ?? 0) + 1);
}

// --- category checks ---
const catSlugs = new Map();
for (const c of data.categories) {
  if (!c.id || !c.name || !c.slug) err(`category: missing id/name/slug on "${c.slug ?? c.id}"`);
  if (c.id !== c.slug) err(`category "${c.slug}": id != slug`);
  if (catSlugs.has(c.slug)) err(`category "${c.slug}": duplicate slug`);
  catSlugs.set(c.slug, c.name);

  if (c.toolsCount !== undefined) {
    err(`category "${c.slug}": hand-written toolsCount=${c.toolsCount} present — counts must be derived (remove this field)`);
  }
  const actual = byCategory.get(c.slug) ?? 0;
  if (actual === 0) warn(`category "${c.slug}" has 0 tools`);
}

for (const [cat, n] of byCategory) {
  if (!catSlugs.has(cat)) err(`tools reference unknown categorySlug "${cat}" (${n} tools)`);
}

// --- top-level shape ---
if (!data.generatedAt) err("missing top-level generatedAt");
if (!Array.isArray(data.tools)) err("tools must be an array");
if (!Array.isArray(data.categories)) err("categories must be an array");

// --- report ---
console.log(`Dataset: ${data.tools.length} tools, ${data.categories.length} categories, generated ${data.generatedAt}`);
for (const w of warnings) console.warn(`WARN: ${w}`);
if (errors.length) {
  console.error(`\nFAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  ✗ ${e}`);
  process.exit(1);
}
console.log("validate:data ✓ all checks passed");
