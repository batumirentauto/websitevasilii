import React from 'react'
import { getServerSideURL } from '@/utilities/getURL'
import { DEFAULT_LOCALE, Locale } from '@/i18n/config'
import { getCoreSeo } from '@/i18n/metadata'

export const JsonLd: React.FC<{ locale?: Locale }> = ({ locale = DEFAULT_LOCALE }) => {
  const siteUrl = getServerSideURL().replace(/\/$/, '')
  const seo = getCoreSeo('home', locale)
  const isRuLike = locale === 'ru' || locale === 'uk'

  const autoRentalSchema = {
    '@type': 'AutoRental',
    '@id': `${siteUrl}/#organization`,
    name: isRuLike ? 'VASILII RENT — Прокат автомобилей в Грузии' : 'VASILII RENT — Car Rental in Georgia',
    alternateName: [
      'VSL Car Rental Georgia',
      'VASILII RENT Batumi',
      'VASILII RENT Tbilisi',
      'VASILII RENT Kutaisi',
    ],
    url: `${siteUrl}/${locale}`,
    logo: `${siteUrl}/apple-icon.png`,
    image: `${siteUrl}/images/og-image.jpg`,
    description: seo.description,
    telephone: '+995591050752',
    priceRange: '₾₾',
    currenciesAccepted: 'GEL, USD, EUR',
    paymentAccepted: 'Cash, Credit Card, Bank Transfer',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    areaServed: {
      '@type': 'Country',
      name: 'Georgia',
    },
    department: [
      {
        '@type': 'AutoRental',
        name: isRuLike ? 'VASILII RENT — Батуми (Главный офис)' : 'VASILII RENT — Batumi (Main Office)',
        telephone: '+995591050752',
        address: {
          '@type': 'PostalAddress',
          streetAddress: isRuLike ? 'ул. Мамия Варшанидзе 154' : '154 Mamiya Varshanidze St',
          addressLocality: isRuLike ? 'Батуми' : 'Batumi',
          addressRegion: isRuLike ? 'Аджария' : 'Adjara',
          addressCountry: 'GE',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 41.6239948640617,
          longitude: 41.63840215223446,
        },
        hasMap: 'https://maps.app.goo.gl/paKrzJftPzEZDA1G7',
      },
      {
        '@type': 'AutoRental',
        name: isRuLike ? 'VASILII RENT — Тбилиси' : 'VASILII RENT — Tbilisi',
        telephone: '+995591050752',
        address: {
          '@type': 'PostalAddress',
          streetAddress: isRuLike
            ? '3-й микрорайон Нуцубидзе, 4-й квартал'
            : 'Nutsubidze 3rd Microdistrict, 4th Quarter',
          addressLocality: isRuLike ? 'Тбилиси' : 'Tbilisi',
          addressCountry: 'GE',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 41.730792,
          longitude: 44.735812,
        },
        hasMap: 'https://maps.google.com/?q=41.730792,44.735812',
      },
      {
        '@type': 'AutoRental',
        name: isRuLike
          ? 'VASILII RENT — Международный аэропорт Кутаиси (KUT)'
          : 'VASILII RENT — Kutaisi International Airport (KUT)',
        telephone: '+995591050752',
        address: {
          '@type': 'PostalAddress',
          streetAddress: isRuLike
            ? 'Международный аэропорт Кутаиси им. Давида Агмашенебели'
            : 'David the Builder Kutaisi International Airport (KUT)',
          addressLocality: isRuLike ? 'Кутаиси' : 'Kutaisi',
          addressRegion: isRuLike ? 'Имеретия' : 'Imereti',
          addressCountry: 'GE',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 42.1820426721349,
          longitude: 42.465328413138685,
        },
        hasMap: 'https://maps.google.com/?q=42.1820426721349,42.465328413138685',
      },
    ],
  }

  const websiteSchema = {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: `${siteUrl}/${locale}`,
    name: 'VASILII RENT',
    inLanguage: locale,
    publisher: {
      '@id': `${siteUrl}/#organization`,
    },
  }

  const rootSchema = {
    '@context': 'https://schema.org',
    '@graph': [autoRentalSchema, websiteSchema],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(rootSchema) }}
    />
  )
}
