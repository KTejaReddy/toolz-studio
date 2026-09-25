/**
 * Link checker — verifies every tool's officialWebsite is reachable.
 * Run: npm run check:links        (full: writes scripts/link-report.json)
 *      node scripts/check-links.mjs --ci   (fails on dns-failure/5xx/timeout; 403s only warn)
 *
 * Classification: ok / redirected / client-error / server-error / dns-failure / timeout
 * A 403 with a healthy page body is treated as likely bot-protection → "client-error (bot-suspect)".
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ci = process.argv.includes("--ci");
const data = JSON.parse(fs.readFileSync(path.join(__dirname, "../src/data/tools-data.json"), "utf8"));
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";

const results = [];
let i = 0;
const CONCURRENCY = 8;
const TIMEOUT_MS = 12000;

async function check(tool) {
  const out = { slug: tool.slug, url: tool.officialWebsite, finalUrl: null, status: null, classification: "ok", note: "" };
  const fetchOnce = async (method) => {
    const ctl = new AbortController();
    const to = setTimeout(() => ctl.abort(), TIMEOUT_MS);
    try {
      const r = await fetch(tool.officialWebsite, { method, redirect: "follow", signal: ctl.signal, headers: { "user-agent": UA, accept: "text/html,*/*" } });
      let bodyLen = 0;
      if (method === "GET") { try { const b = await r.arrayBuffer(); bodyLen = b.byteLength; } catch { /* body read races */ } }
      return { r, bodyLen };
    } finally { clearTimeout(to); }
  };
  try {
    let { r, bodyLen } = await fetchOnce("HEAD");
    if (r.status >= 400 || r.status === 405) {
      ({ r, bodyLen } = await fetchOnce("GET"));
    }
    out.status = r.status;
    out.finalUrl = r.url;
    const sameHost = new URL(r.url).hostname.replace(/^www\./, "") === new URL(tool.officialWebsite).hostname.replace(/^www\./, "");
    if (r.status >= 200 && r.status < 300) {
      out.classification = sameHost ? "ok" : "redirected";
      if (!sameHost) out.note = `redirects to ${r.url}`;
    } else if (r.status >= 300 && r.status < 400) {
      out.classification = "redirected";
    } else if (r.status >= 400 && r.status < 500) {
      // Cloudflare/Vercel human checks usually have big HTML bodies even on 403
      out.classification = bodyLen > 20000 ? "client-error (bot-suspect)" : "client-error";
      out.note = bodyLen > 20000 ? "large HTML body — likely bot protection, probably fine for humans" : "";
    } else {
      out.classification = "server-error";
    }
  } catch (e) {
    const msg = String(e?.cause?.code || e?.name || e?.message || "error");
    if (msg.includes("ABORT") || msg.includes("TimeoutError") || e?.name === "AbortError") { out.classification = "timeout"; out.note = `${TIMEOUT_MS}ms limit`; }
    else if (msg.includes("ENOTFOUND")) { out.classification = "dns-failure"; out.note = "domain does not resolve"; }
    else { out.classification = "network-error"; out.note = msg.slice(0, 80); }
  }
  return out;
}

const workers = Array.from({ length: CONCURRENCY }, async () => {
  while (i < data.tools.length) {
    const tool = data.tools[i++];
    results.push(await check(tool));
  }
});
await Promise.all(workers);

const order = ["dns-failure", "server-error", "timeout", "network-error", "client-error", "redirected", "ok"];
results.sort((a, b) => order.indexOf(a.classification.split(" ")[0]) - order.indexOf(b.classification.split(" ")[0]) || a.slug.localeCompare(b.slug));

const summary = {};
for (const r of results) {
  const k = r.classification.split(" ")[0];
  summary[k] = (summary[k] ?? 0) + 1;
}

console.log(`Checked ${results.length} tool URLs:`);
for (const [k, v] of Object.entries(summary)) console.log(`  ${k}: ${v}`);

const needsReview = results.filter((r) => !r.classification.startsWith("ok"));
for (const r of needsReview) console.log(`  [${r.classification}] ${r.slug} ${r.url} ${r.note}`);

fs.writeFileSync(path.join(__dirname, "link-report.json"), JSON.stringify({ checkedAt: new Date().toISOString(), summary, results }, null, 2));
console.log(`Report written to scripts/link-report.json`);

if (ci) {
  const fatal = results.filter((r) => ["dns-failure", "server-error", "timeout", "network-error"].includes(r.classification));
  if (fatal.length) {
    console.error(`\nCI check FAILED: ${fatal.length} unreachable URL(s) — remove or fix these records.`);
    process.exit(1);
  }
  console.log("CI link check passed (bot-suspect 403s tolerated).");
}
