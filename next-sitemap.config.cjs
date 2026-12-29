const fs = require('fs')
const path = require('path')

const SITE_URL = (
  process.env.NEXT_PUBLIC_SERVER_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  'https://vslrentcar.com'
).replace(/\/$/, '')

const LOCALES = ['en', 'ru', 'uk', 'pl', 'de', 'fr', 'it', 'tr', 'ar', 'fa']

const CORE_ROUTES = [
  { path: '', priority: 1.0, changefreq: 'daily' },
  { path: '/batumi', priority: 0.9, changefreq: 'daily' },
  { path: '/tbilisi', priority: 0.9, changefreq: 'daily' },
  { path: '/kutaisi', priority: 0.9, changefreq: 'daily' },
  { path: '/terms', priority: 0.8, changefreq: 'weekly' },
  { path: '/faq', priority: 0.8, changefreq: 'weekly' },
  { path: '/guide', priority: 0.8, changefreq: 'weekly' },
  { path: '/contacts', priority: 0.8, changefreq: 'weekly' },
  { path: '/reviews', priority: 0.8, changefreq: 'daily' },
  { path: '/sos', priority: 0.7, changefreq: 'monthly' },
]

const LANDING_ROUTES = [
  '/kutaisi-airport-car-rental',
  '/tbilisi-airport-car-rental',
  '/batumi-airport-car-rental',
  '/no-deposit-car-rental-georgia',
  '/one-way-car-rental-georgia',
  '/long-term-car-rental-georgia',
  '/4x4-suv-rental-georgia',
  '/minivan-rental-georgia',
  '/cabrio-rental-georgia',
  '/economy-hybrid-rental-georgia',
].map((p) => ({ path: p, priority: 0.9, changefreq: 'weekly' }))

const GUIDE_ROUTES = [
  { path: '/guides', priority: 0.85, changefreq: 'weekly' },
  { path: '/guides/7-day-georgia-road-trip-kutaisi', priority: 0.85, changefreq: 'weekly' },
  { path: '/guides/rent-car-georgia-without-credit-card', priority: 0.85, changefreq: 'weekly' },
  { path: '/guides/best-natural-qvevri-wineries-georgia', priority: 0.85, changefreq: 'weekly' },
  { path: '/guides/things-to-do-batumi-winter', priority: 0.85, changefreq: 'weekly' },
  { path: '/guides/georgia-driving-rules-tolls-parking-fines', priority: 0.85, changefreq: 'weekly' },
]

function loadCarRoutes() {
  try {
    const carsPath = path.join(__dirname, 'src/data/cars.json')
    const cars = JSON.parse(fs.readFileSync(carsPath, 'utf8'))
    return cars
      .filter((c) => c && c.slug)
      .map((c) => ({ path: `/cars/${c.slug}`, priority: 0.75, changefreq: 'weekly' }))
  } catch {
    return []
  }
}

function buildAlternateRefs(basePath) {
  const refs = LOCALES.map((loc) => ({
    href: `${SITE_URL}/${loc}${basePath}`,
    hreflang: loc,
    hrefIsAbsolute: true,
  }))
  refs.push({
    href: `${SITE_URL}/en${basePath}`,
    hreflang: 'x-default',
    hrefIsAbsolute: true,
  })
  return refs
}

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: SITE_URL,
  generateRobotsTxt: true,
  sitemapSize: 5000,
  exclude: [
    '/',
    '/batumi',
    '/tbilisi',
    '/kutaisi',
    '/terms',
    '/faq',
    '/guide',
    '/contacts',
    '/reviews',
    '/sos',
    '/posts',
    '/posts/*',
    '/search',
    '/admin/*',
    '/next/*',
    '/api/*',
    '/*.png',
    '/*.ico',
    '/*.svg',
    '/posts-sitemap.xml',
    '/pages-sitemap.xml',
  ],
  additionalPaths: async () => {
    const allBaseRoutes = [...CORE_ROUTES, ...LANDING_ROUTES, ...GUIDE_ROUTES, ...loadCarRoutes()]
    const now = new Date().toISOString()
    const entries = []

    for (const route of allBaseRoutes) {
      const alternateRefs = buildAlternateRefs(route.path)
      for (const locale of LOCALES) {
        entries.push({
          loc: `/${locale}${route.path}`,
          changefreq: route.changefreq,
          priority: route.priority,
          lastmod: now,
          alternateRefs,
        })
      }
    }

    return entries
  },
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/*', '/next/*', '/api/*'],
      },
    ],
  },
}
