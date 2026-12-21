import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const { default: server } = await import("../dist/server/index.js");
const origin = "https://dastute.co.uk";
const request = (path) => server.fetch(new Request(origin + path), {}, {});
const pageText = (html) =>
  html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
    .replace(/<!--[^]*?-->/g, "")
    .replace(/<[^>]+>/g, "");

for (const suffix of ["", "/", "?campaign=pricing", "/?campaign=pricing"]) {
  const response = await request("/services/marketing" + suffix);
  assert.equal(
    response.status,
    301,
    "The duplicate marketing URL must permanently redirect",
  );
  const target = new URL(response.headers.get("location"), origin);
  assert.equal(target.pathname, "/marketing");
  assert.equal(target.search, suffix.includes("?") ? "?campaign=pricing" : "");
}

const checks = {
  "/pricing": [
    "Per user",
    "Per device",
    "Fixed project",
    "Quoted to your requirement and budget",
    "What affects your quote",
    "What every Dastute quote includes",
    "Budget and phased delivery",
    "Request a scoped quote",
  ],
  "/case-studies": [
    "Real problems solved. Client names kept private.",
    "Repeated IT issues",
    "Cyber Essentials readiness",
    "Email and account security",
    "Backup and recovery",
    "New team or office setup",
    "Website enquiry tracking",
    "Client feedback and references",
    "What we do not publish",
  ],
  "/insights": ["Before you request proposals", "Agree the acceptance checks"],
  "/privacy-policy": ["21 December 2026"],
  "/cookie-policy": ["21 December 2026", "dastute_cookie_consent"],
};
for (const [path, expected] of Object.entries(checks)) {
  const response = await request(path);
  assert.equal(response.status, 200, path);
  const html = await response.text();
  const text = pageText(html);
  for (const copy of expected)
    assert.ok(text.includes(copy), `${path}: missing ${copy}`);
  assert.ok(
    html.includes(`rel="canonical" href="${origin}${path}"`),
    `${path}: canonical`,
  );
  if (path === "/insights")
    assert.ok(
      !text.includes("Recent articles"),
      "Insights must not repeat the Blog feed",
    );
  if (path.endsWith("policy"))
    assert.ok(!text.includes("1 January 2026"), `${path}: old policy date`);
}

const marketing = await (await request("/marketing")).text();
const heading = marketing.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1];
assert.ok(heading, "Marketing heading is present");
assert.equal(
  pageText(heading).replace(/\s+/g, " ").trim(),
  "Digital marketing agency in London",
  "Animated heading needs real word spaces",
);

const sitemap = await (await request("/sitemap.xml")).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => match[1],
);
assert.equal(new Set(urls).size, urls.length, "Sitemap URLs must be unique");
assert.ok(
  !urls.includes(origin + "/services/marketing"),
  "Redirect aliases must not be indexed",
);
for (const url of urls) {
  const path = new URL(url).pathname;
  const file = path === "/" ? "index.html" : path.slice(1) + ".html";
  await readFile(
    fileURLToPath(new URL("../dist/client/" + file, import.meta.url)),
  );
}
console.log(
  `Passed: marketing redirects, content, policy dates, heading spaces and ${urls.length} prerendered sitemap pages.`,
);
