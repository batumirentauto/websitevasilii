import type { Metadata } from 'next'
import React from 'react'
import { notFound } from 'next/navigation'
import ReviewsClient from '../../reviews/page.client'
import { BreadcrumbJsonLd } from '@/components/BreadcrumbJsonLd'
import { isValidLocale } from '@/i18n/config'
import { buildCorePageMetadata, getCoreSeo } from '@/i18n/metadata'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isValidLocale(locale)) return {}
  return buildCorePageMetadata('reviews', locale)
}

export default async function LocalizedReviewsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const seo = getCoreSeo('reviews', locale)

  return (
    <>
      <BreadcrumbJsonLd locale={locale} items={[{ name: seo.breadcrumb, url: '/reviews' }]} />
      <ReviewsClient />
    </>
  )
}
