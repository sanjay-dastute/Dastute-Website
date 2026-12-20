import { execFileSync } from "child_process";
import { existsSync } from "fs";
import { mkdir, writeFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath, pathToFileURL } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const ROUTES = [
  "/",
  "/about",
  "/blog",
  "/capabilities",
  "/careers",
  "/careers-apply",
  "/contact",
  "/cookie-policy",
  "/marketing",
  "/privacy-policy",
  "/process",
  "/products",
  "/project-estimator",
  "/request-audit",
  "/insights",
  "/team",
  "/technology",
  "/terms",
  "/services/blockchain",
  "/services/cloud",
  "/services/consulting",
  "/services/custom-software",
  "/services/cyber-security",
  "/services/erp",
  "/services/managed-it",
  "/services/marketing",
  "/services/mobile",
  "/services/network",
  "/services/web-development",
  "/services/it-staffing",
  "/pricing",
  "/industries/healthcare",
  "/industries/fintech",
  "/industries/manufacturing",
  "/case-studies",
  "/resources",
  "/resources/in-house-it-vs-managed-services",
  "/resources/cyber-essentials-guide",
  "/resources/what-is-vcio",
  "/resources/erp-vs-sap",
  "/resources/cloud-migration-cost-guide",
  "/resources/iso-27001-checklist",
  "/resources/ai-agents-enterprise-guide",
  "/resources/penetration-testing-explained",
  "/resources/blockchain-supply-chain",
  "/resources/it-staffing-vs-in-house",
  "/resources/glossary",
  "/resources/zero-trust-architecture",
  "/resources/ransomware-recovery",
  "/resources/soc-explained",
  "/resources/bcdr-guide",
  "/resources/generative-ai-enterprise",
];

const ORIGIN = "https://dastute.co.uk";
const OUT_DIR = join(__dirname, "..", "dist", "client");

async function prerender() {
  console.log("⏳ Loading SSR server...");
  const serverPath = join(__dirname, "..", "dist", "server", "index.js");
  const serverUrl = pathToFileURL(serverPath).href;
  const server = await import(serverUrl);
  const handler = server.default;

  let success = 0;
  let failed = 0;

  for (const route of ROUTES) {
    const url = `${ORIGIN}${route}`;
    const request = new Request(url, { method: "GET" });

    try {
      const response = await handler.fetch(request, {}, {});
      const html = await response.text();

      if (response.status >= 400) {
        console.error(`  ✗ ${route} - HTTP ${response.status}`);
        failed++;
        continue;
      }

      if (/[\u2013\u2014]|&(?:ndash|mdash|#8211|#8212);/.test(html)) {
        throw new Error("Unsupported dash in page content");
      }
      const outPath =
        route === "/"
          ? join(OUT_DIR, "index.html")
          : join(OUT_DIR, ...route.slice(1).split("/")) + ".html";

      await mkdir(dirname(outPath), { recursive: true });
      await writeFile(outPath, html, "utf-8");
      console.log(`  ✓ ${route}`);
      success++;
    } catch (err) {
      console.error(`  ✗ ${route}: ${err.message}`);
      failed++;
    }
  }

  // Generate sitemap.xml separately, with <lastmod> from each route file's last commit
  try {
    const sitemapReq = new Request(`${ORIGIN}/sitemap.xml`, { method: "GET" });
    const sitemapRes = await handler.fetch(sitemapReq, {}, {});
    const xml = addLastmod(await sitemapRes.text());
    for (const [, url] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      if (!ROUTES.includes(new URL(url).pathname)) throw new Error("Missing prerender route " + url);
    }
    await writeFile(join(OUT_DIR, "sitemap.xml"), xml, "utf-8");
    console.log(`  ✓ /sitemap.xml`);
    success++;
  } catch (err) {
    failed++;
    console.error(`  ✗ /sitemap.xml: ${err.message}`);
  }

  if (failed) process.exitCode = 1;
  console.log(`\n✅ Prerendered ${success} pages (${failed} failed)`);
}

prerender().catch((err) => {
  console.error("Fatal prerender error:", err);
  process.exit(1);
});

/** Adds <lastmod> to each sitemap entry from the last git commit of its route file. */
function addLastmod(xml) {
  const routes = join(__dirname, "..", "src", "routes");
  return xml.replace(/<loc>https:\/\/[^/<]+(\/[^<]*)<\/loc>/g, (match, path) => {
    const base = join(routes, path === "/" ? "index" : path);
    const file = [`${base}.tsx`, join(base, "index.tsx")].find((f) => existsSync(f));
    if (!file) return match;
    try {
      const date = execFileSync("git", ["log", "-1", "--format=%cs", "--", file], { encoding: "utf-8" }).trim();
      return date ? `${match}<lastmod>${date}</lastmod>` : match;
    } catch {
      return match;
    }
  });
}
