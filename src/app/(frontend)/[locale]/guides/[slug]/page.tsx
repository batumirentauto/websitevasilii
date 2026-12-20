import type { Metadata } from 'next'
import React from 'react'
import { notFound } from 'next/navigation'
import { isValidLocale, SUPPORTED_LOCALES } from '@/i18n/config'
import { buildPageMetadata } from '@/i18n/metadata'
import { GUIDE_ARTICLES, GUIDE_SLUGS, isValidGuideSlug, getGuideCopy } from '@/data/guides'
import { BreadcrumbJsonLd } from '@/components/BreadcrumbJsonLd'
import { GuideArticleView } from '@/components/GuideArticleView'
import { getServerSideURL } from '@/utilities/getURL'

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = []
  for (const locale of SUPPORTED_LOCALES) {
    for (const slug of GUIDE_SLUGS) {
      params.push({ locale, slug })
    }
  }
  return params
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isValidLocale(locale) || !isValidGuideSlug(slug)) return {}
  const copy = getGuideCopy(slug, locale)
  const article = GUIDE_ARTICLES[slug]
  return buildPageMetadata({
    locale,
    path: `/guides/${slug}`,
    title: copy.title,
    description: copy.description,
    image: article.heroImage,
  })
}

export default async function LocalizedGuideArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  if (!isValidLocale(locale) || !isValidGuideSlug(slug)) {
    notFound()
  }

  const article = GUIDE_ARTICLES[slug]
  const copy = getGuideCopy(slug, locale)
  const siteUrl = getServerSideURL().replace(/\/$/, '')
  const isRu = locale === 'ru' || locale === 'uk'

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: copy.h1,
    description: copy.description,
    image: `${siteUrl}${article.heroImage}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: locale,
    author: {
      '@type': 'Organization',
      name: 'VASILII RENT',
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: 'VASILII RENT',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/apple-icon.png`,
      },
    },
    mainEntityOfPage: `${siteUrl}/${locale}/guides/${slug}`,
  }

  const faqJsonLd =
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
        items={[
          { name: isRu ? 'Гид по Грузии' : 'Georgia Travel Guides', url: '/guides' },
          { name: copy.breadcrumb, url: `/guides/${slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <GuideArticleView slug={slug} locale={locale} />
    </>
  )
}
