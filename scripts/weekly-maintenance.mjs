#!/usr/bin/env node
/**
 * Weekly maintenance checks:
 *  1. Production health — key routes on Netlify + Vercel must return 200.
 *  2. Dependency audit — npm audit totals (informational).
 *  3. Sitemap sanity — public/sitemap.xml exists and is non-trivial.
 *
 * Exits non-zero when a production route fails so the scheduled run shows red.
 * Summary is appended to $GITHUB_STEP_SUMMARY when running in Actions.
 */

import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const HOSTS = [
  "https://grow-10x-with-sourav-s-suvra-and-ai.netlify.app",
  "https://my-personal-blog-ivory.vercel.app",
];

const ROUTES = [
  "/",
  "/blog",
  "/tools",
  "/builder",
  "/products",
  "/admin",
  "/growth",
  "/seo-tools",
  "/swot",
  "/marketing",
  "/rss.xml",
];

const lines = [];
const fail = (msg) => {
  lines.push(`- ❌ ${msg}`);
  console.error(`FAIL: ${msg}`);
};
const ok = (msg) => {
  lines.push(`- ✅ ${msg}`);
  console.log(`OK: ${msg}`);
};
const info = (msg) => {
  lines.push(`- ℹ️ ${msg}`);
  console.log(`INFO: ${msg}`);
};

async function checkHealth() {
  let failures = 0;
  for (const host of HOSTS) {
    for (const route of ROUTES) {
      const url = `${host}${route}`;
      try {
        const res = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(15000) });
        if (res.status === 200) {
          ok(`${url} → 200`);
        } else {
          fail(`${url} → HTTP ${res.status}`);
          failures++;
        }
      } catch (err) {
        fail(`${url} → ${err instanceof Error ? err.message : "unreachable"}`);
        failures++;
      }
    }
  }
  return failures;
}

function checkAudit() {
  try {
    const out = execFileSync("npm", ["audit", "--json"], {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      timeout: 120000,
    });
    const audit = JSON.parse(out);
    const v = audit?.metadata?.vulnerabilities ?? {};
    const total = Object.values(v).reduce((a, b) => a + (Number(b) || 0), 0);
    const high = (v.high ?? 0) + (v.critical ?? 0);
    info(
      `npm audit: ${total} vulnerabilities total (${v.critical ?? 0} critical, ${v.high ?? 0} high, ${v.moderate ?? 0} moderate, ${v.low ?? 0} low)`,
    );
    if (high > 0) {
      lines.push(`- ⚠️ ${high} high/critical vulnerabilities — run \`npm audit\` for details`);
    }
  } catch (err) {
    // npm audit exits non-zero when vulnerabilities exist; still parse stdout.
    try {
      const out = String(err.stdout ?? "");
      const audit = JSON.parse(out);
      const v = audit?.metadata?.vulnerabilities ?? {};
      info(`npm audit (with findings): ${JSON.stringify(v)}`);
    } catch {
      info("npm audit could not be parsed");
    }
  }
}

function checkSitemap() {
  const p = join(ROOT, "public", "sitemap.xml");
  if (!existsSync(p)) {
    fail("public/sitemap.xml missing");
    return;
  }
  const xml = readFileSync(p, "utf8");
  const urls = (xml.match(/<loc>/g) || []).length;
  if (urls < 5) {
    fail(`sitemap.xml has only ${urls} URLs — likely stale`);
  } else {
    ok(`sitemap.xml has ${urls} URLs`);
  }
}

const healthFailures = await checkHealth();
checkAudit();
checkSitemap();

const summary = [
  "## Weekly maintenance report",
  "",
  `Date: ${new Date().toISOString()}`,
  "",
  ...lines,
  "",
  healthFailures === 0 ? "**All production routes healthy.**" : `**${healthFailures} route check(s) failed.**`,
].join("\n");

console.log("\n" + summary);

const summaryPath = process.env.GITHUB_STEP_SUMMARY;
if (summaryPath) {
  appendFileSync(summaryPath, summary + "\n");
}

process.exit(healthFailures === 0 ? 0 : 1);
