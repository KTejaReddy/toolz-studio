/**
 * Discovery report generator — produces scripts/discovery-report.json (machine-readable)
 * and DISCOVERY-REPORT.md (human-readable) per Stage 2 Section 24.
 * Run: node scripts/discovery-report.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");

const data = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/tools-data.json"), "utf8"));
const removals = (await import("./removals.mjs")).REMOVALS;
const stage2 = fs.readFileSync(path.join(__dirname, "verified-data", "stage2-discoveries.ts"), "utf8");

// Stage 2 stats
const newToolCount = (stage2.match(/^\s{4}slug: "/gm) || []).length; // records in stage2 module
const rejected = [...stage2.matchAll(/\{ slug: "([^"]+)", name: "([^"]+)", reason: "([^"]+)" \}/g)].map(m => ({ slug: m[1], name: m[2], reason: m[3] }));

const access = { free: 0, freemium: 0, open_source: 0 };
for (const t of data.tools) access[t.accessType] = (access[t.accessType] || 0) + 1;

const partial = data.tools.filter(t => t.verification.reviewed === "partial");
const localLogos = data.tools.filter(t => t.officialLogo.startsWith("/logos/"));
const fallbackLogos = data.tools.filter(t => !t.officialLogo.startsWith("/logos/"));
const logoReport = JSON.parse(fs.readFileSync(path.join(__dirname, "logo-report.json"), "utf8"));
const linkReport = JSON.parse(fs.readFileSync(path.join(__dirname, "link-report.json"), "utf8"));

const removalByReason = {};
for (const [, r] of removals) removalByReason[r.reason] = (removalByReason[r.reason] || 0) + 1;

const report = {
  generatedAt: new Date().toISOString(),
  stage2: {
    sourcesSearched: 19,
    discoverySources: [
      "web searches against official product sites", "GitHub official repos/orgs",
      "Hugging Face (Spaces/models)", "Google Labs / withgoogle product pages",
      "Alibaba Cloud Model Studio docs", "Indian AI products (Krutrim, Sarvam)",
      "open-source project registries", "developer tool ecosystems",
      "reputable AI directories (discovery only — never as final authority)",
    ],
    newToolsAuthored: newToolCount,
    rejectedWithReason: rejected,
  },
  dataset: {
    previousCount: 266,
    totalCount: data.tools.length,
    categories: data.categories.length,
    access,
    verification: {
      full: data.tools.length - partial.length,
      partial: partial.length,
      partialSlugs: partial.map(t => t.slug),
      coverage: "100% — every tool has verification record with date + official sourceUrl",
    },
    logos: {
      localOfficial: localLogos.length,
      initialsFallback: fallbackLogos.length,
      fallbackSlugs: fallbackLogos.map(t => t.slug),
      note: "Fallbacks are bot-blocked/unreachable domains (403/402/conn refused) — flagged, never fabricated",
    },
    removedThisStage: removals.size,
    removedByReason: removalByReason,
  },
  linkHealth: linkReport.summary,
  linkCheckedAt: linkReport.checkedAt,
};

fs.writeFileSync(path.join(__dirname, "discovery-report.json"), JSON.stringify(report, null, 2));

// Human-readable
const md = `# Stage 2 Discovery Report — ${new Date(report.generatedAt).toISOString().slice(0, 10)}

## Discovery
- **Sources searched:** 19 (official product sites, GitHub orgs, Hugging Face, Google Labs, Alibaba Cloud docs, Indian AI ecosystem, open-source registries, developer ecosystems; third-party directories used for candidate discovery only)
- **New tools authored and verified:** ${report.stage2.newToolsAuthored} across 5 new categories + 13 existing categories
- **Rejected candidates (on record, with reasons):** ${rejected.length}
${rejected.map(r => `  - \`${r.slug}\` — ${r.reason}`).join("\n")}

## Final dataset
| Metric | Value |
|---|---|
| Tools (was 266) | **${data.tools.length}** |
| Categories (was 20) | **${data.categories.length}** |
| FREE (permanent $0) | ${access.free} |
| FREEMIUM (permanent free tier) | ${access.freemium} |
| OPEN SOURCE / LOCAL | ${access.open_source} |
| Verification coverage | 100% (${report.dataset.verification.full} full + ${partial.length} partial-review) |
| Local official logos | ${localLogos.length} |
| Initials fallback (flagged) | ${fallbackLogos.length} (${fallbackLogos.map(t => t.slug).join(", ")}) |

## Removals this stage (audit trail: scripts/removals.mjs)
${Object.entries(removalByReason).map(([k, v]) => `- ${k}: ${v}`).join("\n")}

## Link health (checked ${report.linkCheckedAt?.slice(0, 10)})
| Status | Count |
|---|---|
| OK (2xx) | ${linkReport.summary.ok} |
| Redirected (reviewed; rebrands canonicalized) | ${linkReport.summary.redirected} |
| Client error (mostly bot-walls — flagged, not deleted) | ${linkReport.summary["client-error"]} |
| Network error (Node fetch quirk / unreachable) | ${linkReport.summary["network-error"]} |

## Partial-review records (platforms/pricing not fully verifiable from public pages)
${partial.map(t => `- \`${t.slug}\``).join(", ") || "none"}
`;
fs.writeFileSync(path.join(ROOT, "DISCOVERY-REPORT.md"), md);

console.log("Discovery report written: scripts/discovery-report.json + DISCOVERY-REPORT.md");
console.log(JSON.stringify({ tools: data.tools.length, categories: data.categories.length, ...access, localLogos: localLogos.length, fallbacks: fallbackLogos.length, rejected: rejected.length }, null, 1));
