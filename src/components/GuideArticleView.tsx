'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import carsData from '@/data/cars.json'
import type { CarItem } from '@/components/CarCard'
import { formatDrive, formatSeats } from '@/components/CarCard'
import { useApp, calculateDailyPrice, PHONE_NUMBER } from '@/context/AppContext'
import { Locale } from '@/i18n/config'
import { GUIDE_ARTICLES, GuideSlug, getGuideCopy } from '@/data/guides'
import { SEO_LANDINGS, SeoLandingSlug, getLandingCopy } from '@/data/seoLandings'

const allCars = carsData as CarItem[]

export const GuideArticleView: React.FC<{
  slug: GuideSlug
  locale: Locale
}> = ({ slug, locale }) => {
  const { formatPrice, getBookingLink, lang, lp, t } = useApp()
  const article = GUIDE_ARTICLES[slug]
  const copy = getGuideCopy(slug, locale)
  const isRu = locale === 'ru' || locale === 'uk'

  const recommendedCars = article.recommendedCarSlugs
    .map((s) => allCars.find((c) => c.slug === s))
    .filter((c): c is CarItem => Boolean(c))

  return (
    <article className="bg-[#FFFFFF] pb-16">
      {/* Hero Header */}
      <section className="pt-10 pb-10 md:pt-14 md:pb-12 bg-gradient-to-b from-[#FBFBFD] to-[#FFFFFF] border-b border-black/[0.05]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-[#86868B] mb-5 flex-wrap">
            <Link href={lp('/')} className="hover:text-[#1D1D1F] transition-colors">
              {isRu ? 'Главная' : 'Home'}
            </Link>
            <span>/</span>
            <Link href={lp('/guides')} className="hover:text-[#1D1D1F] transition-colors">
              {isRu ? 'Гид по Грузии' : 'Georgia Travel Guides'}
            </Link>
            <span>/</span>
            <span className="text-[#1D1D1F] font-semibold">{copy.breadcrumb}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-black/[0.05] text-[#1D1D1F] text-xs font-bold">
              {copy.badge}
            </span>
            <span className="text-xs text-[#86868B] font-medium">⏱ {copy.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1D1D1F] tracking-tight leading-[1.12] mb-4">
            {copy.h1}
          </h1>
          <p className="text-base sm:text-lg text-[#6E6E73] leading-relaxed mb-6">
            {copy.subtitle}
          </p>

          {/* Quick Jump Pills */}
          <div className="flex flex-wrap gap-2">
            {copy.variants &&
              copy.variants.map((v, idx) => (
                <a
                  key={v.id}
                  href={`#route-${v.id}`}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-black/[0.09] hover:border-black/25 text-xs font-semibold text-[#1D1D1F] transition-colors"
                >
                  {idx + 1}. {v.name.split(',')[0]}
                </a>
              ))}
            {copy.sections &&
              copy.sections.map((s, idx) => (
                <a
                  key={s.id}
                  href={`#section-${s.id}`}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-black/[0.09] hover:border-black/25 text-xs font-semibold text-[#1D1D1F] transition-colors"
                >
                  {idx + 1}. {s.badge || s.heading}
                </a>
              ))}
            <a
              href="#recommended-cars"
              className="px-3.5 py-1.5 rounded-full bg-[#1D1D1F] text-white text-xs font-bold hover:bg-black transition-colors"
            >
              🚗 {isRu ? 'Авто на 7 дней (-20%)' : '7-Day Cars (-20%)'}
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-10">
        {/* Intro */}
        <p className="text-sm sm:text-base text-[#1D1D1F]/85 leading-relaxed mb-10 bg-[#F5F5F7] rounded-3xl p-6 border border-black/[0.04]">
          {copy.intro}
        </p>

        {/* Quick Comparison Table (for itinerary variants) */}
        {copy.variants && copy.variants.length > 0 && copy.comparisonHeading && (
          <section className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] tracking-tight mb-5">
              {copy.comparisonHeading}
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-black/[0.07]">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#F5F5F7] text-[#1D1D1F]">
                    <th className="p-3.5 font-bold">{isRu ? 'Маршрут' : 'Route'}</th>
                    <th className="p-3.5 font-bold">{isRu ? 'Кому подходит' : 'Best for'}</th>
                    <th className="p-3.5 font-bold">{isRu ? 'Пробег' : 'Distance'}</th>
                    <th className="p-3.5 font-bold">{isRu ? 'Рекомендуемое авто' : 'Recommended car'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.06] bg-white">
                  {copy.variants.map((v, i) => (
                    <tr key={v.id} className="hover:bg-[#FBFBFD]">
                      <td className="p-3.5 font-bold text-[#1D1D1F]">
                        <a href={`#route-${v.id}`} className="hover:text-[#0071E3] underline decoration-black/20">
                          #{i + 1}: {v.name}
                        </a>
                      </td>
                      <td className="p-3.5 text-[#6E6E73]">{v.bestFor}</td>
                      <td className="p-3.5 font-semibold whitespace-nowrap">{v.approxKm}</td>
                      <td className="p-3.5 font-semibold text-[#1D1D1F]">{v.recommendedCar}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Generic Comparison Table (for how-to / comparison guides) */}
        {copy.comparisonTable && copy.comparisonHeading && (
          <section className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] tracking-tight mb-5">
              {copy.comparisonHeading}
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-black/[0.07]">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#F5F5F7] text-[#1D1D1F]">
                    <th className="p-3.5 font-bold">{copy.comparisonTable.headers[0]}</th>
                    <th className="p-3.5 font-bold">{copy.comparisonTable.headers[1]}</th>
                    <th className="p-3.5 font-bold text-[#248A3D]">{copy.comparisonTable.headers[2]}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.06] bg-white">
                  {copy.comparisonTable.rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#FBFBFD]">
                      <td className="p-3.5 font-bold text-[#1D1D1F]">{row[0]}</td>
                      <td className="p-3.5 text-[#6E6E73]">{row[1]}</td>
                      <td className="p-3.5 font-semibold text-[#1D1D1F] bg-[#E8FAF0]/40">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Structured Guide Sections (for how-to articles) */}
        {copy.sections && copy.sections.length > 0 && (
          <section className="mb-14 space-y-6">
            {copy.sections.map((sec) => (
              <div
                key={sec.id}
                id={`section-${sec.id}`}
                className="scroll-mt-24 bg-white rounded-3xl border border-black/[0.08] shadow-[0_8px_28px_-10px_rgba(0,0,0,0.06)] p-6 sm:p-8"
              >
                {sec.badge && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1D1D1F] text-white text-[11px] font-bold mb-3">
                    {sec.badge}
                  </span>
                )}
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#1D1D1F] tracking-tight mb-3">
                  {sec.heading}
                </h2>
                {sec.paragraphs &&
                  sec.paragraphs.map((p, i) => (
                    <p key={i} className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed mb-3">
                      {p}
                    </p>
                  ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="space-y-2.5 mt-3">
                    {sec.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1D1D1F] bg-[#FBFBFD] p-3 rounded-xl border border-black/[0.04]"
                      >
                        <span className="text-[#248A3D] font-extrabold shrink-0">✓</span>
                        <span className="leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.callout && (
                  <div className="mt-4 p-4 rounded-2xl bg-[#FFF9E6] border border-[#F59E0B]/30 text-xs sm:text-sm text-[#78350F] leading-relaxed">
                    💡 {sec.callout}
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Detailed Route Cards (for itinerary guides) */}
        {copy.variants && copy.variants.length > 0 && (
          <section className="mb-14">
            {copy.variantsHeading && (
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] tracking-tight mb-6">
                {copy.variantsHeading}
              </h2>
            )}

            <div className="space-y-8">
              {copy.variants.map((variant) => (
                <div
                  key={variant.id}
                  id={`route-${variant.id}`}
                  className="scroll-mt-24 bg-white rounded-3xl border border-black/[0.08] shadow-[0_8px_28px_-10px_rgba(0,0,0,0.06)] p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1D1D1F] text-white text-[11px] font-bold">
                      {variant.badge}
                    </span>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6E73] font-semibold">
                      <span className="bg-[#F5F5F7] px-2.5 py-1 rounded-full">🛣 {variant.approxKm}</span>
                      <span className="bg-[#F5F5F7] px-2.5 py-1 rounded-full">🚗 {variant.recommendedCar}</span>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#1D1D1F] tracking-tight mb-2">
                    {variant.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E6E73] mb-5">{variant.bestFor}</p>

                  {variant.seasonNote && (
                    <div className="mb-5 p-3.5 rounded-2xl bg-[#FFF9E6] border border-[#F59E0B]/30 text-xs text-[#78350F] leading-relaxed">
                      ⚠️ {variant.seasonNote}
                    </div>
                  )}

                  <div className="space-y-4">
                    {variant.days.map((d, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 p-4 rounded-2xl bg-[#FBFBFD] border border-black/[0.04]"
                      >
                        <span className="inline-flex shrink-0 px-3 py-1 rounded-full bg-white border border-black/[0.08] text-xs font-extrabold text-[#1D1D1F] w-fit">
                          {d.days}
                        </span>
                        <div>
                          <h4 className="text-sm sm:text-base font-bold text-[#1D1D1F] mb-1">
                            {d.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                            {d.details}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Recommended Cars from Live Fleet */}
        {recommendedCars.length > 0 && (
          <section
            id="recommended-cars"
            className="scroll-mt-24 mb-14 bg-[#F5F5F7] rounded-3xl p-6 sm:p-8 border border-black/[0.05]"
          >
            <div className="mb-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] tracking-tight mb-2">
                {copy.carsHeading}
              </h2>
              <p className="text-xs sm:text-sm text-[#6E6E73]">{copy.carsSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {recommendedCars.map((car) => {
                const weekPrice = calculateDailyPrice(car.priceGel, '6-13', car.prices)
                return (
                  <div
                    key={car.slug}
                    className="bg-white rounded-2xl border border-black/[0.07] p-4 flex flex-col justify-between"
                  >
                    <div>
                      <Link
                        href={lp(`/cars/${car.slug}`)}
                        className="block relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#F5F5F7] mb-3"
                      >
                        <Image
                          src={car.images[0] || '/favicon.ico'}
                          alt={car.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 25vw"
                          className="object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </Link>
                      <h3 className="font-bold text-sm text-[#1D1D1F]">
                        <Link href={lp(`/cars/${car.slug}`)} className="hover:text-[#0071E3]">
                          {car.name}
                        </Link>
                      </h3>
                      <p className="text-[11px] text-[#86868B] mt-0.5 mb-3">
                        {formatDrive(car.drive, lang)} • {formatSeats(car.seats, lang, t.seatsCount)}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-baseline gap-1.5 mb-3">
                        <span className="text-lg font-black text-[#1D1D1F]">
                          {formatPrice(weekPrice)}
                        </span>
                        <span className="text-[11px] text-[#86868B]">
                          {t.perDay} ({isRu ? 'от 6 дн' : '6–13d'})
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        <Link
                          href={lp(`/cars/${car.slug}`)}
                          className="h-9 rounded-xl bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] text-[11px] font-bold flex items-center justify-center transition-colors"
                        >
                          {isRu ? 'Подробнее' : 'Details'}
                        </Link>
                        <a
                          href={getBookingLink(car.name, car.priceGel, 'whatsapp', '6-13', car.prices, '7 days Kutaisi Airport')}
                          target="_blank"
                          rel="noreferrer"
                          className="h-9 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-[11px] font-bold flex items-center justify-center transition-colors"
                        >
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={lp('/kutaisi-airport-car-rental')}
                className="h-11 px-6 rounded-full bg-[#1D1D1F] hover:bg-black text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center transition-colors"
              >
                {isRu ? 'Смотреть весь автопарк в аэропорту Кутаиси →' : 'View Full Fleet at Kutaisi Airport →'}
              </Link>
              <a
                href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
                className="h-11 px-5 rounded-full bg-white border border-black/[0.08] text-[#1D1D1F] text-xs sm:text-sm font-bold inline-flex items-center justify-center"
              >
                📞 {PHONE_NUMBER}
              </a>
            </div>
          </section>
        )}

        {/* Practical Tips */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] tracking-tight mb-5">
            {copy.tipsHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {copy.tips.map((tip, idx) => (
              <div
                key={idx}
                className="bg-[#FBFBFD] rounded-2xl p-5 border border-black/[0.06]"
              >
                <div className="text-2xl mb-2">{tip.icon}</div>
                <h3 className="text-sm sm:text-base font-bold text-[#1D1D1F] mb-1.5">
                  {tip.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">{tip.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        {copy.faqs.length > 0 && (
          <section className="mb-14 pt-8 border-t border-black/[0.06]">
            <h2 className="text-2xl font-extrabold text-[#1D1D1F] tracking-tight mb-5">
              {isRu ? 'Частые вопросы' : 'Frequently Asked Questions'}
            </h2>
            <div className="space-y-3">
              {copy.faqs.map((faq, idx) => (
                <div key={idx} className="bg-[#F5F5F7] rounded-2xl p-5 border border-black/[0.04]">
                  <h3 className="text-sm sm:text-base font-bold text-[#1D1D1F] mb-1.5">{faq.q}</h3>
                  <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Internal Links to Commercial Landings */}
        <section className="pt-8 border-t border-black/[0.06]">
          <h2 className="text-lg font-bold text-[#1D1D1F] mb-4">
            {isRu ? 'Полезные разделы для бронирования' : 'Useful Pages for Planning Your Rental'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {article.relatedLandingSlugs.map((rel) => {
              const landingSlug = rel as SeoLandingSlug
              if (!SEO_LANDINGS[landingSlug]) return null
              const relCopy = getLandingCopy(landingSlug, locale)
              return (
                <Link
                  key={rel}
                  href={lp(`/${rel}`)}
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
    </article>
  )
}
