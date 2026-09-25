/**
 * Logo pipeline — downloads each tool's official-domain favicon/brand icon to
 * public/logos/<slug>.png so the site serves local assets instead of hotlinking
 * Google's favicon service (privacy + reliability + no per-visit third-party calls).
 *
 * Run: node scripts/fetch-logos.mjs            (new only — skips existing)
 *      node scripts/fetch-logos.mjs --force    (re-download all)
 *
 * Source order: Google s2 favicon service (queries the tool's recorded official
 * domain — still an official-domain lookup, cached locally at build time, not at
 * user visit time). Tools whose domain has no favicon get NO file, so the UI's
 * initials fallback renders — we never fabricate a logo.
 *
 * Output: scripts/logo-report.json { downloaded, existing, failed: [{slug, domain, reason}], }
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const OUT_DIR = path.join(ROOT, "public", "logos");
const REPORT = path.join(__dirname, "logo-report.json");
const force = process.argv.includes("--force");

fs.mkdirSync(OUT_DIR, { recursive: true });

const data = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/tools-data.json"), "utf8"));
const tools = data.tools;

// Some slugs' domains have no favicon on Google s2 — use a better official source.
const LOGO_OVERRIDES = {
  // aider's favicon isn't indexed by the favicon service; the official repo's logo works.
  aider: "https://raw.githubusercontent.com/Aider-AI/aider/main/aider/website/assets/logo.svg",
  // These official domains serve /favicon.ico directly but aren't in Google's index.
  "gpt4all": "https://gpt4all.io/favicon.ico",
  "microsoft-copilot": "https://copilot.microsoft.com/favicon.ico",
  "google-opal": "https://opal.withgoogle.com/favicon.ico",
  // Agents SDK docs favicon lives under the package path, not the host root.
  "openai-agents-sdk": "https://www.google.com/s2/favicons?domain=platform.openai.com&sz=128",
  // GitHub org avatars — official project orgs where docs-site favicons 404.
  "webllm": "https://avatars.githubusercontent.com/mlc-ai",
  "goose-ai": "https://avatars.githubusercontent.com/block",
  "reor": "https://avatars.githubusercontent.com/reorproject",
  "docling": "https://avatars.githubusercontent.com/docling-project",
  // Seeing AI is an iOS app with no indexed web favicon; Microsoft's official domain icon is the brand source.
  "seeing-ai": "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
  // krutrim / phind / lovo-ai: official hosts block or 404 favicon fetches (403/402,
  // Sep 2026) — no override; these render the initials fallback rather than a fabricated logo.
};

async function fetchBuffer(url, timeoutMs = 15000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { "User-Agent": "Mozilla/5.0 (compatible; ToolzStudio-logo-fetch/1.0)" },
      redirect: "follow",
    });
    if (!res.ok) return { error: `HTTP ${res.status}` };
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 100) return { error: `too small (${buf.length}B)` };
    return { buf };
  } catch (e) {
    return { error: e?.cause?.code || e?.name || "fetch error" };
  } finally {
    clearTimeout(t);
  }
}

async function main() {
  const report = { downloaded: 0, skipped: 0, failed: [], total: tools.length, sources: "Google s2 favicon service by official domain, else official-domain /favicon.ico, else curated override; initials fallback in UI" };
  let idx = 0;
  // Concurrency 8
  const workers = Array.from({ length: 8 }, async () => {
    while (idx < tools.length) {
      const tool = tools[idx++];
      const dest = path.join(OUT_DIR, `${tool.slug}.png`);
      if (!force && fs.existsSync(dest)) { report.skipped++; continue; }

      let result = null;
      let srcLabel = "";
      if (LOGO_OVERRIDES[tool.slug]) {
        srcLabel = LOGO_OVERRIDES[tool.slug];
        result = await fetchBuffer(srcLabel);
      } else {
        const domain = new URL(tool.officialWebsite).hostname;
        srcLabel = `s2:${domain}`;
        result = await fetchBuffer(`https://www.google.com/s2/favicons?domain=${domain}&sz=128`);
        if (result.error) {
          // Fallback: the domain's own /favicon.ico
          srcLabel = `${domain}/favicon.ico`;
          result = await fetchBuffer(`https://${domain}/favicon.ico`);
        }
      }
      if (result.error) {
        report.failed.push({ slug: tool.slug, source: srcLabel, reason: result.error });
        continue;
      }
      fs.writeFileSync(dest, result.buf);
      report.downloaded++;
    }
  });
  await Promise.all(workers);

  fs.writeFileSync(REPORT, JSON.stringify(report, null, 2));
  console.log(`Logos: ${report.downloaded} downloaded, ${report.skipped} already present, ${report.failed.length} failed of ${report.total}`);
  if (report.failed.length) {
    console.log("Failed (will use initials fallback):");
    for (const f of report.failed) console.log(`  ${f.slug} (${f.domain}): ${f.reason}`);
  }
}

main();
