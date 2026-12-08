/**
 * Tells IndexNow search engines (Bing, which ChatGPT search and Copilot use, plus Yandex, Seznam, Naver)
 * that the site's pages changed. Runs after `npm run deploy`; Google does not use IndexNow and reads the sitemap.
 * The key file public/<KEY>.txt must stay published, or the submission is refused.
 */
const fs = require("fs");
const path = require("path");

const HOST = "justonclick.in";
const KEY = "cb986bc253189ce5a13d123d61827968";

// GitHub Pages takes a minute or two to publish a push; wait until the new build (and the key file) is live.
async function waitForLiveSite() {
  const builtSitemap = fs.readFileSync(path.resolve(__dirname, "..", "build", "sitemap.xml"), "utf8");
  for (let i = 0; i < 30; i++) {
    try {
      const [key, live] = await Promise.all([
        fetch(`https://${HOST}/${KEY}.txt`, { cache: "no-store" }).then((r) => (r.ok ? r.text() : "")),
        fetch(`https://${HOST}/sitemap.xml?t=${Date.now()}`, { cache: "no-store" }).then((r) => r.text()),
      ]);
      if (key.trim() === KEY && live === builtSitemap) return true;
    } catch {
      // Not reachable yet; try again.
    }
    await new Promise((r) => setTimeout(r, 10000));
  }
  return false;
}

async function main() {
  if (!(await waitForLiveSite())) {
    console.warn("IndexNow skipped: the new build was not live after 5 minutes. Run `npm run indexnow` later.");
    return;
  }
  const sitemap = fs.readFileSync(path.resolve(__dirname, "..", "build", "sitemap.xml"), "utf8");
  const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  urlList.push(`https://${HOST}/llms.txt`);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  });
  // 200 and 202 both mean accepted. A failure here does not undo the deploy.
  console.log(`IndexNow: ${res.status} for ${urlList.length} URLs`);
}

main().catch((err) => console.warn(`IndexNow skipped: ${err.message}`));
