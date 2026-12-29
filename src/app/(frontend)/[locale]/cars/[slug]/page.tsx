import type { Metadata } from 'next'
import React from 'react'
import { notFound } from 'next/navigation'
import carsData from '@/data/cars.json'
import type { CarItem } from '@/components/CarCard'
import { CarDetailView } from '@/components/CarDetailView'
import { BreadcrumbJsonLd } from '@/components/BreadcrumbJsonLd'
import { isValidLocale, Locale } from '@/i18n/config'
import { buildPageMetadata } from '@/i18n/metadata'
import { getServerSideURL } from '@/utilities/getURL'

const allCars = carsData as CarItem[]

function getCarBySlug(slug: string): CarItem | undefined {
  let decoded = slug
  try {
    decoded = decodeURIComponent(slug)
  } catch {}
  return allCars.find((c) => c.slug === slug || c.slug === decoded)
}

function buildCarSeoCopy(car: CarItem, locale: Locale) {
  const minPrice = car.prices?.['30+'] || Math.round(car.priceGel * 0.6)
  const weekPrice = car.prices?.['6-13'] || Math.round(car.priceGel * 0.8)

  if (locale === 'ru') {
    return {
      title: `Аренда ${car.name} в Грузии без залога — от ${minPrice} ₾/сутки`,
      description: `Прокат ${car.name} (${car.year}, ${car.drive}, ${car.seats} мест) в Батуми, Тбилиси и аэропорту Кутаиси. Залог 0 ₾, от ${weekPrice} ₾/день при аренде на неделю, КАСКО + ОСАГО, безлимитный пробег.`,
    }
  }
  if (locale === 'uk') {
    return {
      title: `Оренда ${car.name} у Грузії без застави — від ${minPrice} ₾/добу`,
      description: `Прокат ${car.name} (${car.year}, ${car.drive}) у Батумі, Тбілісі та аеропорту Кутаїсі. 0 ₾ застави, повне КАСКО, безлімітний пробіг.`,
    }
  }
  if (locale === 'pl') {
    return {
      title: `Wynajem ${car.name} w Gruzji bez kaucji — od ${minPrice} ₾/dzień`,
      description: `Wypożycz ${car.name} (${car.year}, ${car.drive}, ${car.seats} miejsc) na lotnisku Kutaisi, w Tbilisi lub Batumi. 0 ₾ kaucji, pełne ubezpieczenie, bez limitu km.`,
    }
  }
  if (locale === 'de') {
    return {
      title: `${car.name} mieten in Georgien ohne Kaution — ab ${minPrice} ₾/Tag`,
      description: `${car.name} (${car.year}, ${car.drive}, ${car.seats} Sitze) in Kutaissi, Tiflis oder Batumi mieten. 0 ₾ Kaution, Vollkasko, unbegrenzte Kilometer.`,
    }
  }
  if (locale === 'fr') {
    return {
      title: `Louer ${car.name} en Géorgie sans caution — dès ${minPrice} ₾/jour`,
      description: `Réservez ${car.name} (${car.year}, ${car.drive}, ${car.seats} places) à l’aéroport de Koutaïssi, Tbilissi et Batumi. 0 ₾ caution, ${weekPrice} ₾/jour dès 6 jours, assurance complète.`,
    }
  }
  if (locale === 'it') {
    return {
      title: `Noleggio ${car.name} in Georgia senza deposito — da ${minPrice} ₾/giorno`,
      description: `Prenota ${car.name} (${car.year}, ${car.drive}, ${car.seats} posti) a Kutaisi, Tbilisi e Batumi. 0 ₾ cauzione, ${weekPrice} ₾/giorno da 6 giorni, assicurazione completa.`,
    }
  }
  if (locale === 'tr') {
    return {
      title: `Gürcistan’da Depozitosuz ${car.name} Kiralama — ${minPrice} ₾/gün’den`,
      description: `Kutaisi Havalimanı, Tiflis ve Batum’da ${car.name} (${car.year}, ${car.drive}, ${car.seats} koltuk) kiralayın. 0 ₾ depozito, tam kasko, sınırsız kilometre.`,
    }
  }
  if (locale === 'ar') {
    return {
      title: `تأجير ${car.name} في جورجيا بدون تأمين — من ${minPrice} لاري/يوم`,
      description: `استأجر ${car.name} (${car.year}) في تبليسي وباتومي ومطار كوتايسي بدون وديعة (0 لاري) ومع تأمين شامل وكيلومترات غير محدودة.`,
    }
  }
  if (locale === 'fa') {
    return {
      title: `اجاره ${car.name} در گرجستان بدون دیپوزیت — از ${minPrice} لاری/روز`,
      description: `رزرو ${car.name} (${car.year}) در فرودگاه کوتائیسی، تفلیس و باتومی با دیپوزیت صفر، بیمه کامل و کیلومتر نامحدود.`,
    }
  }
  return {
    title: `Rent ${car.name} in Georgia — Zero Deposit, from ${minPrice} ₾/day`,
    description: `Book ${car.name} (${car.year}, ${car.drive}, ${car.seats} seats, ${car.transmission}) in Kutaisi Airport, Tbilisi & Batumi. 0 deposit, ${weekPrice} ₾/day weekly rate, full CDW + TPL insurance, unlimited mileage.`,
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isValidLocale(locale)) return {}
  const car = getCarBySlug(slug)
  if (!car) return {}

  const seo = buildCarSeoCopy(car, locale)
  return buildPageMetadata({
    locale,
    path: `/cars/${car.slug}`,
    title: seo.title,
    description: seo.description,
    image: car.images[0],
  })
}

export default async function LocalizedCarPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  if (!isValidLocale(locale)) notFound()

  const car = getCarBySlug(slug)
  if (!car) notFound()

  const siteUrl = getServerSideURL().replace(/\/$/, '')
  const minDailyPrice = car.prices?.['30+'] || Math.round(car.priceGel * 0.6)

  const similarCars = allCars
    .filter((c) => c.slug !== car.slug && c.category === car.category)
    .slice(0, 3)

  const carJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Car',
    name: car.name,
    url: `${siteUrl}/${locale}/cars/${car.slug}`,
    image: car.images.map((img) => `${siteUrl}${img}`),
    modelDate: car.year.toString(),
    vehicleTransmission: car.transmission === 'Automatic' ? 'Automatic' : 'Manual',
    numberOfDoors: car.category === 'cabrio' ? 2 : 4,
    seatingCapacity: car.seats || 5,
    fuelType: car.fuelType,
    driveWheelConfiguration:
      car.drive.includes('4x4') || car.drive.includes('AWD')
        ? 'https://schema.org/AllWheelDriveConfiguration'
        : 'https://schema.org/FrontWheelDriveConfiguration',
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: minDailyPrice,
      highPrice: car.priceGel,
      priceCurrency: 'GEL',
      availability: 'https://schema.org/InStock',
      url: `${siteUrl}/${locale}/cars/${car.slug}`,
    },
  }

  return (
    <>
      <BreadcrumbJsonLd
        locale={locale}
        items={[{ name: car.name, url: `/cars/${car.slug}` }]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(carJsonLd) }}
      />
      <CarDetailView car={car} similarCars={similarCars} locale={locale} />
    </>
  )
}
