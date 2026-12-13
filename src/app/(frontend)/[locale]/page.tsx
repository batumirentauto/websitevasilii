import type { Metadata } from 'next'
import React from 'react'
import { notFound } from 'next/navigation'
import PageClient from '../page.client'
import { isValidLocale } from '@/i18n/config'
import { buildCorePageMetadata } from '@/i18n/metadata'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isValidLocale(locale)) return {}
  return buildCorePageMetadata('home', locale)
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  return <PageClient />
}
