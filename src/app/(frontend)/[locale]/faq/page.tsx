import type { Metadata } from 'next'
import React from 'react'
import { notFound } from 'next/navigation'
import FaqClient from '../../faq/page.client'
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
  return buildCorePageMetadata('faq', locale)
}

export default async function LocalizedFaqPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const seo = getCoreSeo('faq', locale)
  const isRu = locale === 'ru' || locale === 'uk'

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: isRu
      ? [
          {
            '@type': 'Question',
            name: 'Нужен ли залог (депозит) при аренде автомобиля в Грузии?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'На большинство автомобилей нашего автопарка залог не требуется (0 ₾). Мы не блокируем средства на вашей банковской карте.',
            },
          },
          {
            '@type': 'Question',
            name: 'Нужно ли вносить предоплату при бронировании?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Бронирование полностью бесплатное без предоплаты. Оплата производится в момент получения автомобиля после осмотра и подписания договора.',
            },
          },
          {
            '@type': 'Question',
            name: 'Можно ли взять машину в Кутаиси или Батуми, а вернуть в Тбилиси?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Да, возврат автомобиля в другом городе (Батуми, Тбилиси или Международный аэропорт Кутаиси) доступен без доплаты (0 ₾) по предварительному согласованию.',
            },
          },
          {
            '@type': 'Question',
            name: 'Включена ли страховка и есть ли лимит пробега?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'В цену включена полная страховка КАСКО + ОСАГО и неограниченный пробег по всей Грузии.',
            },
          },
        ]
      : [
          {
            '@type': 'Question',
            name: 'Is a security deposit or credit card required to rent a car in Georgia?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No deposit (0 GEL) is required for most vehicles in our fleet, and we do not block funds on your credit card. You can pay by cash, card, or bank transfer upon pickup.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do I need to pay in advance to reserve a car?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No prepayment is required. Reservation is completely free with 0 GEL cancellation fee — you pay only when you pick up and inspect the vehicle.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I pick up a car at Kutaisi Airport and return it in Tbilisi or Batumi?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes! One-way car rental between Kutaisi International Airport (KUT), Tbilisi, and Batumi is available for 0 GEL extra fee when arranged in advance.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is full insurance and unlimited mileage included?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, full CDW + TPL insurance and unlimited mileage across Georgia are included in the rental rate. Drivers with 2+ years of experience have 0 deductible.',
            },
          },
        ],
  }

  return (
    <>
      <BreadcrumbJsonLd locale={locale} items={[{ name: seo.breadcrumb, url: '/faq' }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <FaqClient />
    </>
  )
}
