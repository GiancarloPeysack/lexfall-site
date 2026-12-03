// IndexNow (Bing, Yandex, Seznam, Naver): tells search engines which URLs changed, so ChatGPT search /
// Copilot (Bing index) pick up new or edited pages within a day. Usage:
//   node scripts/indexnow.mjs            -> every URL in sitemap.xml (batches of 10,000)
//   node scripts/indexnow.mjs /a /b ...  -> just these paths
// The key file /bf30d31d3352c17764f4cae4100628b9.txt must stay published at the site root.
import { readFileSync } from 'node:fs';
const KEY = 'bf30d31d3352c17764f4cae4100628b9';
const HOST = 'lexfall.app';
const args = process.argv.slice(2);
const urls = args.length
  ? args.map((p) => (p.startsWith('http') ? p : `https://${HOST}${p.startsWith('/') ? '' : '/'}${p}`))
  : [...readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (let i = 0; i < urls.length; i += 10000) {
  const urlList = urls.slice(i, i + 10000);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  });
  console.log(`${urlList.length} urls -> ${res.status} ${res.statusText}`);
}
