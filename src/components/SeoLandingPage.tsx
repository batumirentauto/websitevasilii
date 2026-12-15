'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import { CatalogSection } from '@/components/CatalogSection'
import { useApp, PHONE_NUMBER } from '@/context/AppContext'
import { Locale } from '@/i18n/config'
import {
  SEO_LANDINGS,
  SeoLandingSlug,
  getLandingCopy,
} from '@/data/seoLandings'

export const SeoLandingPage: React.FC<{
  slug: SeoLandingSlug
  locale: Locale
}> = ({ slug, locale }) => {
  const { setCity, lp, t } = useApp()
  const config = SEO_LANDINGS[slug]
  const copy = getLandingCopy(slug, locale)
  const isRu = locale === 'ru' || locale === 'uk'

  useEffect(() => {
    if (config.initialCity) {
      setCity(config.initialCity)
    }
  }, [config.initialCity])

  return (
    <div className="bg-[#FFFFFF]">
      {/* Hero Section */}
      <section className="pt-10 pb-10 md:pt-14 md:pb-14 bg-gradient-to-b from-[#FBFBFD] to-[#FFFFFF] border-b border-black/[0.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-[#86868B] mb-5 flex-wrap">
            <Link href={lp('/')} className="hover:text-[#1D1D1F] transition-colors">
              {isRu ? 'Главная' : 'Home'}
            </Link>
            <span>/</span>
            <span className="text-[#1D1D1F] font-semibold">{copy.breadcrumb}</span>
          </nav>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/[0.04] text-[#1D1D1F] text-xs font-bold tracking-wide mb-4">
              {copy.badge}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1D1D1F] tracking-tight leading-[1.12] mb-4">
              {copy.h1}
            </h1>
            <p className="text-base sm:text-lg text-[#6E6E73] leading-relaxed mb-7">
              {copy.subtitle}
            </p>

            {/* Quick CTA buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#catalog"
                className="h-11 px-6 rounded-full bg-[#1D1D1F] hover:bg-black text-white text-sm font-bold inline-flex items-center justify-center transition-colors shadow-sm"
              >
                {isRu ? 'Смотреть доступные авто ↓' : 'Browse Available Cars ↓'}
              </a>
              <a
                href={`https://wa.me/995591050752?text=${encodeURIComponent(
                  isRu
                    ? `Здравствуйте! Интересует ${copy.breadcrumb}. Подскажите доступные авто на мои даты.`
                    : `Hello! I'm interested in ${copy.breadcrumb}. Could you share available cars for my trip dates?`
                )}`}
                target="_blank"
                rel="noreferrer"
                data-ym-source={`seo_landing:${slug}`}
                className="h-11 px-6 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-bold inline-flex items-center justify-center transition-colors shadow-sm"
              >
                WhatsApp 24/7
              </a>
              <a
                href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
                data-ym-source={`seo_landing:${slug}`}
                className="h-11 px-5 rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] text-sm font-bold inline-flex items-center justify-center transition-colors"
              >
                📞 {PHONE_NUMBER}
              </a>
            </div>
          </div>

          {/* 4 Key Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {copy.highlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-black/[0.06] shadow-[0_4px_16px_-6px_rgba(0,0,0,0.05)]"
              >
                <div className="text-2xl mb-2">{item.icon}</div>
                <h2 className="text-sm font-bold text-[#1D1D1F] mb-1.5">{item.title}</h2>
                <p className="text-xs text-[#6E6E73] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Filtered Live Car Catalog */}
      <CatalogSection
        initialCategory={config.initialCategory || 'all'}
        initialAwd={config.initialAwd || false}
        initial7Seats={config.initial7Seats || false}
        initialHybrid={config.initialHybrid || false}
        initialNoDeposit={config.initialNoDeposit || false}
        initialDuration={config.initialDuration}
      />

      {/* FAQ Section */}
      {copy.faqs.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 border-t border-black/[0.06]">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] tracking-tight mb-6">
            {isRu ? 'Частые вопросы' : 'Frequently Asked Questions'}
          </h2>
          <div className="space-y-4">
            {copy.faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-[#F5F5F7] rounded-2xl p-5 border border-black/[0.04]"
              >
                <h3 className="text-sm sm:text-base font-bold text-[#1D1D1F] mb-2">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related SEO Landings (Internal Linking Hub) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 border-t border-black/[0.06]">
        <h2 className="text-lg font-bold text-[#1D1D1F] mb-4">
          {isRu ? 'Смотрите также' : 'Explore More Car Rental Options in Georgia'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {config.relatedSlugs.map((relSlug) => {
            const relCopy = getLandingCopy(relSlug, locale)
            return (
              <Link
                key={relSlug}
                href={lp(`/${relSlug}`)}
                className="p-4 rounded-2xl bg-[#FBFBFD] border border-black/[0.07] hover:border-black/20 hover:bg-white transition-all group"
              >
                <span className="text-xs font-bold text-[#1D1D1F] group-hover:text-[#0071E3] block mb-1">
                  {relCopy.breadcrumb} →
                </span>
                <span className="text-[11px] text-[#6E6E73] line-clamp-2">
                  {relCopy.description}
                </span>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
