import type { Metadata } from 'next'
import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isValidLocale, SUPPORTED_LOCALES, Locale } from '@/i18n/config'
import { buildPageMetadata } from '@/i18n/metadata'
import { GUIDE_SLUGS, getGuideCopy } from '@/data/guides'
import { BreadcrumbJsonLd } from '@/components/BreadcrumbJsonLd'

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }))
}

function getGuidesIndexSeo(locale: Locale) {
  if (locale === 'ru' || locale === 'uk') {
    return {
      title: 'Гид путешественника по Грузии на машине: маршруты, советы и лайфхаки',
      description:
        'Проверенные автомаршруты по Грузии из Кутаиси, Тбилиси и Батуми, советы по дорогам, горам, винодельням и подготовке к поездке от автопроката VASILII RENT.',
      h1: 'Гид по автопутешествиям в Грузии',
      subtitle:
        'Реальные маршруты по дням, советы по выбору авто для гор и каньонов, правила дорог и лайфхаки от локальной команды VASILII RENT.',
      breadcrumb: 'Гид по Грузии',
      readMore: 'Читать маршрут →',
    }
  }
  if (locale === 'pl') {
    return {
      title: 'Przewodnik po Gruzji samochodem: gotowe trasy i porady',
      description:
        'Sprawdzone trasy samochodowe po Gruzji z lotniska Kutaisi, Tbilisi i Batumi, porady dla kierowców i wskazówki przed wyjazdem.',
      h1: 'Przewodnik po Gruzji samochodem',
      subtitle:
        'Gotowe trasy dzień po dniu z lotniska Kutaisi, Tbilisi i Batumi — bez kaucji i zbędnego stresu.',
      breadcrumb: 'Przewodnik',
      readMore: 'Czytaj trasę →',
    }
  }
  if (locale === 'de') {
    return {
      title: 'Georgien Roadtrip-Guide: fertige Routen & Tipps für Selbstfahrer',
      description:
        'Erprobte Mietwagen-Routen ab Kutaissi, Tiflis und Batumi sowie praktische Tipps für Ihre Rundreise durch Georgien.',
      h1: 'Georgien Roadtrip-Guide',
      subtitle:
        'Fertige Routen Tag für Tag, Fahrzeugempfehlungen für Berge & Weinregionen und lokale Tipps.',
      breadcrumb: 'Reiseführer',
      readMore: 'Route lesen →',
    }
  }
  if (locale === 'ar') {
    return {
      title: 'دليل السفر بالسيارة في جورجيا: برامج سياحية ومسارات جاهزة',
      description:
        'برامج سياحية مجربة لمدة 7 أيام بالسيارة في جورجيا من مطار كوتايسي وتبليسي وباتومي مع نصائح محلية.',
      h1: 'دليل السفر بالسيارة في جورجيا',
      subtitle: 'برامج يومية جاهزة، نصائح اختيار السيارة المناسبة وأجمل الوجهات الجبلية.',
      breadcrumb: 'دليل السفر',
      readMore: 'اقرأ البرنامج ←',
    }
  }
  return {
    title: 'Georgia Road Trip & Travel Guides — Self-Drive Itineraries & Tips',
    description:
      'Local-tested Georgia self-drive itineraries from Kutaisi Airport, Tbilisi & Batumi, plus practical road, mountain, and trip-planning guides by VASILII RENT.',
    h1: 'Georgia Road Trip & Travel Guides',
    subtitle:
      'Day-by-day self-drive itineraries, mountain driving tips, and honest local advice for planning your Georgia trip in advance.',
    breadcrumb: 'Travel Guides',
    readMore: 'Read itinerary →',
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isValidLocale(locale)) return {}
  const seo = getGuidesIndexSeo(locale)
  return buildPageMetadata({
    locale,
    path: '/guides',
    title: seo.title,
    description: seo.description,
  })
}

export default async function LocalizedGuidesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const seo = getGuidesIndexSeo(locale)

  return (
    <div className="bg-[#FFFFFF] pb-16">
      <BreadcrumbJsonLd locale={locale} items={[{ name: seo.breadcrumb, url: '/guides' }]} />

      <section className="pt-10 pb-10 md:pt-14 md:pb-12 bg-gradient-to-b from-[#FBFBFD] to-[#FFFFFF] border-b border-black/[0.05]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1D1D1F] tracking-tight mb-3">
            {seo.h1}
          </h1>
          <p className="text-base sm:text-lg text-[#6E6E73] max-w-3xl leading-relaxed">
            {seo.subtitle}
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GUIDE_SLUGS.map((slug) => {
            const copy = getGuideCopy(slug, locale)
            return (
              <Link
                key={slug}
                href={`/${locale}/guides/${slug}`}
                className="group bg-white rounded-3xl border border-black/[0.08] hover:border-black/25 p-6 transition-all shadow-[0_6px_24px_-10px_rgba(0,0,0,0.06)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F5F5F7] text-[#1D1D1F]">
                      {copy.badge}
                    </span>
                    <span className="text-[11px] text-[#86868B]">⏱ {copy.readTime}</span>
                  </div>
                  <h2 className="text-xl font-extrabold text-[#1D1D1F] group-hover:text-[#0071E3] tracking-tight mb-2 transition-colors">
                    {copy.h1}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed mb-4">
                    {copy.subtitle}
                  </p>
                </div>
                <span className="text-xs font-bold text-[#0071E3]">{seo.readMore}</span>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
