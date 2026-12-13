import type { Metadata } from 'next'
import type { Lang } from '@/context/AppContext'
import { getServerSideURL } from '@/utilities/getURL'

export const SUPPORTED_LOCALES = [
  'en',
  'ru',
  'uk',
  'pl',
  'de',
  'fr',
  'it',
  'tr',
  'ar',
  'fa',
] as const

export type Locale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'

export function isValidLocale(value: string | undefined | null): value is Locale {
  if (!value) return false
  return (SUPPORTED_LOCALES as readonly string[]).includes(value)
}

/**
 * Maps standard ISO 639-1 URL locale ('uk') to internal AppContext Lang ('ua')
 */
export function localeToAppLang(locale: Locale): Lang {
  if (locale === 'uk') return 'ua'
  return locale as Lang
}

/**
 * Maps internal AppContext Lang ('ua') to standard ISO 639-1 URL locale ('uk')
 */
export function appLangToLocale(lang: Lang | string): Locale {
  if (lang === 'ua' || lang === 'uk') return 'uk'
  if (isValidLocale(lang)) return lang
  return DEFAULT_LOCALE
}

export function isRtlLocale(locale: Locale): boolean {
  return locale === 'ar' || locale === 'fa'
}

export const LOCALE_OG_MAP: Record<Locale, string> = {
  en: 'en_US',
  ru: 'ru_RU',
  uk: 'uk_UA',
  pl: 'pl_PL',
  de: 'de_DE',
  fr: 'fr_FR',
  it: 'it_IT',
  tr: 'tr_TR',
  ar: 'ar_AE',
  fa: 'fa_IR',
}

export const LOCALE_LABELS: Record<Locale, { label: string; flag: string; short: string }> = {
  en: { label: 'English', flag: '🇬🇧', short: 'EN' },
  ru: { label: 'Русский', flag: '🇷🇺', short: 'RU' },
  uk: { label: 'Українська', flag: '🇺🇦', short: 'UK' },
  pl: { label: 'Polski', flag: '🇵🇱', short: 'PL' },
  de: { label: 'Deutsch', flag: '🇩🇪', short: 'DE' },
  fr: { label: 'Français', flag: '🇫🇷', short: 'FR' },
  it: { label: 'Italiano', flag: '🇮🇹', short: 'IT' },
  tr: { label: 'Türkçe', flag: '🇹🇷', short: 'TR' },
  ar: { label: 'العربية', flag: '🇦🇪', short: 'AR' },
  fa: { label: 'فارسی', flag: '🇮🇷', short: 'FA' },
}

/**
 * Builds a localized internal path.
 * Example: localizePath('/tbilisi', 'pl') -> '/pl/tbilisi'
 * Example: localizePath('/', 'en') -> '/en'
 * Example: localizePath('/#catalog', 'de') -> '/de#catalog'
 */
export function localizePath(path: string, locale: Locale | Lang): string {
  const loc = appLangToLocale(locale)
  if (!path || path === '/') return `/${loc}`
  if (path.startsWith('/#')) return `/${loc}${path.slice(1)}`
  if (path.startsWith('#')) return `/${loc}${path}`

  // Strip existing locale prefix if present
  const stripped = stripLocaleFromPath(path)
  if (stripped === '/') return `/${loc}`
  return `/${loc}${stripped.startsWith('/') ? stripped : `/${stripped}`}`
}

/**
 * Strips leading /{locale} from a pathname.
 * Example: '/pl/tbilisi' -> '/tbilisi', '/en' -> '/'
 */
export function stripLocaleFromPath(pathname: string): string {
  const clean = pathname || '/'
  const segments = clean.split('/')
  const first = segments[1]?.toLowerCase()
  if (first && (isValidLocale(first) || first === 'ua')) {
    const rest = '/' + segments.slice(2).join('/')
    return rest === '/' ? '/' : rest.replace(/\/+$/, '') || '/'
  }
  return clean
}

/**
 * Builds Next.js Metadata `alternates` object with canonical URL and full hreflang matrix.
 * `path` should be locale-free, e.g. '', '/tbilisi', '/cars/ford-escape-2010'.
 */
export function buildAlternates(path: string, locale: Locale): NonNullable<Metadata['alternates']> {
  const siteUrl = getServerSideURL().replace(/\/$/, '')
  const normalizedPath = !path || path === '/' ? '' : path.startsWith('/') ? path : `/${path}`

  const languages: Record<string, string> = {}
  for (const loc of SUPPORTED_LOCALES) {
    languages[loc] = `${siteUrl}/${loc}${normalizedPath}`
  }
  languages['x-default'] = `${siteUrl}/${DEFAULT_LOCALE}${normalizedPath}`

  return {
    canonical: `${siteUrl}/${locale}${normalizedPath}`,
    languages,
  }
}
