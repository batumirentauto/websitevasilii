import type { Metadata } from 'next'
import React from 'react'
import { notFound } from 'next/navigation'
import PageClient from '../../page.client'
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
  return buildCorePageMetadata('kutaisi', locale)
}

export default async function LocalizedKutaisiPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const seo = getCoreSeo('kutaisi', locale)

  return (
    <>
      <BreadcrumbJsonLd locale={locale} items={[{ name: seo.breadcrumb, url: '/kutaisi' }]} />
      <PageClient initialCity="kutaisi" />
    </>
  )
}
