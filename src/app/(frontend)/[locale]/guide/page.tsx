import type { Metadata } from 'next'
import React from 'react'
import { notFound } from 'next/navigation'
import GuideClient from '../../guide/page.client'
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
  return buildCorePageMetadata('guide', locale)
}

export default async function LocalizedGuidePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const seo = getCoreSeo('guide', locale)

  return (
    <>
      <BreadcrumbJsonLd locale={locale} items={[{ name: seo.breadcrumb, url: '/guide' }]} />
      <GuideClient />
    </>
  )
}
