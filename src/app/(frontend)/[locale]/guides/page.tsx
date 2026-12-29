import type { Metadata } from 'next'
import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isValidLocale, SUPPORTED_LOCALES } from '@/i18n/config'
import { getSeoUi } from '@/i18n/seoUi'
import { buildPageMetadata } from '@/i18n/metadata'
import { GUIDE_SLUGS, getGuideCopy } from '@/data/guides'
import { BreadcrumbJsonLd } from '@/components/BreadcrumbJsonLd'

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isValidLocale(locale)) return {}
  const ui = getSeoUi(locale)
  return buildPageMetadata({
    locale,
    path: '/guides',
    title: ui.guidesIndexTitle,
    description: ui.guidesIndexDesc,
  })
}

export default async function LocalizedGuidesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const ui = getSeoUi(locale)

  return (
    <div className="bg-[#FFFFFF] pb-16">
      <BreadcrumbJsonLd locale={locale} items={[{ name: ui.guidesHub, url: '/guides' }]} />

      <section className="pt-10 pb-10 md:pt-14 md:pb-12 bg-gradient-to-b from-[#FBFBFD] to-[#FFFFFF] border-b border-black/[0.05]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1D1D1F] tracking-tight mb-3">
            {ui.guidesIndexH1}
          </h1>
          <p className="text-base sm:text-lg text-[#6E6E73] max-w-3xl leading-relaxed">
            {ui.guidesIndexSubtitle}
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
                <span className="text-xs font-bold text-[#0071E3]">{ui.guidesIndexReadMore}</span>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
