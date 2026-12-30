// Tells Bing, Yandex and other IndexNow search engines about every page in the live sitemap.
// Run after an upload is live:  node scripts/indexnow.mjs
// The key only proves the site is ours (it matches public/<key>.txt). It isn't a password.
const site = "https://evyaparsarthi.in";
const key = "d49c4bd7405a4981655a0b8a0b2a9132";

const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("No pages found in the sitemap");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }),
});
console.log(`${urlList.length} pages sent, answer ${res.status} ${res.statusText}`, await res.text());
if (!res.ok) process.exit(1);
