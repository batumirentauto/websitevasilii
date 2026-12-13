import type { Metadata } from 'next'
import React from 'react'
import { notFound } from 'next/navigation'
import { isValidLocale, SUPPORTED_LOCALES } from '@/i18n/config'
import { buildPageMetadata } from '@/i18n/metadata'
import {
  SEO_LANDING_SLUGS,
  isValidLandingSlug,
  getLandingCopy,
} from '@/data/seoLandings'
import { BreadcrumbJsonLd } from '@/components/BreadcrumbJsonLd'
import { SeoLandingPage } from '@/components/SeoLandingPage'

export function generateStaticParams() {
  const params: { locale: string; landing: string }[] = []
  for (const locale of SUPPORTED_LOCALES) {
    for (const landing of SEO_LANDING_SLUGS) {
      params.push({ locale, landing })
    }
  }
  return params
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; landing: string }>
}): Promise<Metadata> {
  const { locale, landing } = await params
  if (!isValidLocale(locale) || !isValidLandingSlug(landing)) return {}

  const copy = getLandingCopy(landing, locale)
  return buildPageMetadata({
    locale,
    path: `/${landing}`,
    title: copy.title,
    description: copy.description,
  })
}

export default async function LocalizedLandingPage({
  params,
}: {
  params: Promise<{ locale: string; landing: string }>
}) {
  const { locale, landing } = await params
  if (!isValidLocale(locale) || !isValidLandingSlug(landing)) {
    notFound()
  }

  const copy = getLandingCopy(landing, locale)
  const faqSchema =
    copy.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: copy.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.a,
            },
          })),
        }
      : null

  return (
    <>
      <BreadcrumbJsonLd
        locale={locale}
        items={[{ name: copy.breadcrumb, url: `/${landing}` }]}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <SeoLandingPage slug={landing} locale={locale} />
    </>
  )
}
