const HOST = 'vslrentcar.com'
const SITE_URL = `https://${HOST}`
const INDEXNOW_KEY = 'da43a477897f6174663bab2f31c3b592'
const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`
const SITEMAP_URL = `${SITE_URL}/sitemap-0.xml`

const ENDPOINTS = [
  { name: 'IndexNow Hub (Bing / Yandex / Seznam / Naver / ChatGPT)', url: 'https://api.indexnow.org/indexnow' },
  { name: 'Yandex IndexNow', url: 'https://yandex.com/indexnow' },
  { name: 'Bing IndexNow (Bing / DuckDuckGo / Yahoo / ChatGPT Search)', url: 'https://www.bing.com/indexnow' },
]

async function main() {
  // 1. Verify key file is live
  const keyRes = await fetch(KEY_LOCATION)
  const keyText = (await keyRes.text()).trim()
  if (!keyRes.ok || keyText !== INDEXNOW_KEY) {
    console.error(`❌ Key verification failed at ${KEY_LOCATION} (HTTP ${keyRes.status})`)
    process.exit(1)
  }
  console.log(`✅ Key file verified live at ${KEY_LOCATION}`)

  // 2. Fetch live sitemap-0.xml and extract all <loc> URLs
  const sitemapRes = await fetch(SITEMAP_URL)
  if (!sitemapRes.ok) {
    console.error(`❌ Failed to fetch ${SITEMAP_URL} (HTTP ${sitemapRes.status})`)
    process.exit(1)
  }
  const xml = await sitemapRes.text()
  const urls = [...xml.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/g)].map((m) => m[1])
  const uniqueUrls = [...new Set(urls)]

  if (uniqueUrls.length === 0) {
    console.error('❌ No URLs found in sitemap!')
    process.exit(1)
  }
  console.log(`📦 Loaded ${uniqueUrls.length} URLs from ${SITEMAP_URL}`)

  // 3. Submit to IndexNow endpoints
  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: uniqueUrls,
  }

  for (const ep of ENDPOINTS) {
    try {
      const res = await fetch(ep.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
      })
      const body = await res.text()
      const ok = res.status === 200 || res.status === 202
      console.log(
        `${ok ? '✅' : '⚠️'} ${ep.name}: HTTP ${res.status}${body ? ` — ${body.slice(0, 200)}` : ''}`,
      )
    } catch (err) {
      console.error(`❌ ${ep.name}: ${err.message}`)
    }
  }
}

main()
