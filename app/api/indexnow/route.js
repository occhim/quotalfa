import { NextResponse } from 'next/server';
import { site } from '@/lib/site';

// Invia ogni giorno tutti gli URL della sitemap a IndexNow (Bing, Yandex, Seznam, Naver e altri motori aderenti).
// Lo chiama il cron di Vercel definito in vercel.json. La chiave e il file /eea3e7ea64f122a50a24c117a49c2b96.txt in public/.
const KEY = 'eea3e7ea64f122a50a24c117a49c2b96';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  const base = site.url;
  const host = new URL(base).host;
  const xml = await (await fetch(`${base}/sitemap.xml`, { cache: 'no-store' })).text();
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => u.startsWith(base)).slice(0, 10000);
  if (!urlList.length) return NextResponse.json({ error: 'empty_sitemap' }, { status: 500 });
  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key: KEY, keyLocation: `${base}/${KEY}.txt`, urlList }),
  });
  console.log('indexnow', r.status, urlList.length);
  return NextResponse.json({ submitted: urlList.length, status: r.status });
}
