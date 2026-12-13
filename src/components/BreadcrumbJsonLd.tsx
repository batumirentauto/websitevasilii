import React from 'react'
import { getServerSideURL } from '@/utilities/getURL'
import { DEFAULT_LOCALE, Locale } from '@/i18n/config'
import { getCoreSeo } from '@/i18n/metadata'

export interface BreadcrumbItem {
  name: string
  url: string
}

export const BreadcrumbJsonLd: React.FC<{
  items: BreadcrumbItem[]
  locale?: Locale
}> = ({ items, locale = DEFAULT_LOCALE }) => {
  const siteUrl = getServerSideURL().replace(/\/$/, '')
  const homeLabel = getCoreSeo('home', locale).breadcrumb

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeLabel,
        item: `${siteUrl}/${locale}`,
      },
      ...items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: item.name,
        item: item.url.startsWith('http')
          ? item.url
          : item.url.startsWith(`/${locale}`)
          ? `${siteUrl}${item.url}`
          : `${siteUrl}/${locale}${item.url.startsWith('/') ? item.url : `/${item.url}`}`,
      })),
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
