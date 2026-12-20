'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  CarItem,
  formatFuel,
  formatTransmission,
  formatDrive,
  formatSeats,
  formatConsumption,
  getExtensionHourlyRate,
} from '@/components/CarCard'
import {
  useApp,
  DURATION_TIERS,
  calculateDailyPrice,
  RentalDuration,
  getTierLabel,
  City,
  getCityName,
} from '@/context/AppContext'
import { Locale } from '@/i18n/config'
import {
  trackCarBooking,
  trackCarView,
  trackCitySelect,
  trackDurationSelect,
} from '@/utilities/metrika'

function getCategoryLandingSlug(car: CarItem): string {
  if (car.category === 'cabrio') return '/cabrio-rental-georgia'
  if (car.seats >= 7 || car.category === 'minivan') return '/minivan-rental-georgia'
  if (car.drive.toUpperCase().includes('AWD') || car.drive.toUpperCase().includes('4X4')) {
    return '/4x4-suv-rental-georgia'
  }
  if (car.fuelType.toLowerCase().includes('hybrid')) return '/economy-hybrid-rental-georgia'
  return '/no-deposit-car-rental-georgia'
}

export const CarDetailView: React.FC<{
  car: CarItem
  similarCars: CarItem[]
  locale: Locale
}> = ({ car, similarCars, locale }) => {
  const { formatPrice, getBookingLink, lang, city, setCity, lp, t } = useApp()
  const [activeImg, setActiveImg] = useState(0)
  const [duration, setDuration] = useState<RentalDuration>('6-13')
  const [datesInput, setDatesInput] = useState('')

  const isRu = locale === 'ru' || locale === 'uk'
  const effectivePriceGel = calculateDailyPrice(car.priceGel, duration, car.prices)

  useEffect(() => {
    trackCarView({
      carName: car.name,
      carCategory: car.category,
      priceGel: car.priceGel,
      viewType: 'detail_page',
    })
  }, [car.name, car.category, car.priceGel])
  const hasDiscount = effectivePriceGel < car.priceGel
  const activeTier = DURATION_TIERS.find((tier) => tier.id === duration)
  const isAwd =
    car.drive.toUpperCase().includes('AWD') ||
    car.drive.toUpperCase().includes('4X4') ||
    car.drive.toUpperCase().includes('4WD')
  const isSuvAwd = car.category === 'suv' && isAwd

  const categoryLanding = getCategoryLandingSlug(car)

  const recommendedRoutes = isSuvAwd
    ? isRu
      ? [
          'Тбилиси → Гудаури → Казбеги (Военно-Грузинская дорога)',
          'Кутаиси → Местиа (Сванетия) → Батуми',
          'Батуми → Боржоми → Бакуриани → Тбилиси',
        ]
      : [
          'Tbilisi → Gudauri → Kazbegi (Georgian Military Highway)',
          'Kutaisi Airport → Mestia (Svaneti) → Batumi',
          'Batumi → Borjomi → Bakuriani → Tbilisi',
        ]
    : car.category === 'cabrio'
    ? isRu
      ? [
          'Батуми → набережная → Квариати → Сарпи',
          'Тбилиси → Сигнахи → винодельни Кахетии',
          'Батуми → Кутаиси → Боржоми',
        ]
      : [
          'Batumi → Black Sea Coast → Kvariati → Sarpi',
          'Tbilisi → Sighnaghi → Kakheti Wine Valley',
          'Batumi → Kutaisi → Borjomi',
        ]
    : isRu
    ? [
        'Тбилиси → Кахетия (Сигнахи, Телави, винодельни)',
        'Тбилиси → Мцхета → Боржоми → Бакуриани',
        'Тбилиси → Гудаури → Казбеги (Военно-Грузинская дорога)',
        'Батуми → Кутаиси → Тбилиси',
      ]
    : [
        'Tbilisi → Kakheti Wine Region (Sighnaghi, Telavi, wineries)',
        'Tbilisi → Mtskheta → Borjomi → Bakuriani',
        'Tbilisi → Gudauri → Kazbegi (Georgian Military Highway)',
        'Batumi → Kutaisi → Tbilisi',
      ]

  return (
    <div className="bg-[#FFFFFF] pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-[#86868B] mb-6 flex-wrap">
          <Link href={lp('/')} className="hover:text-[#1D1D1F] transition-colors">
            {isRu ? 'Главная' : 'Home'}
          </Link>
          <span>/</span>
          <Link href={lp(categoryLanding)} className="hover:text-[#1D1D1F] transition-colors">
            {car.category.toUpperCase()}
          </Link>
          <span>/</span>
          <span className="text-[#1D1D1F] font-semibold">{car.name}</span>
        </nav>

        {/* Main 2-column layout (mobile: Gallery -> Booking/Price/CTAs -> Specs & Routes; desktop: Gallery + Specs left, sticky Booking right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-start gap-6 lg:gap-10">
          {/* 1. Gallery */}
          <div className="lg:col-span-7">
            <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden bg-[#F5F5F7] border border-black/[0.06]">
              <Image
                src={car.images[activeImg] || '/favicon.ico'}
                alt={`${car.name} — ${isRu ? 'Аренда авто в Грузии' : 'Car Rental in Georgia'}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
              {car.depositGel === 0 && (
                <span className="absolute top-4 left-4 text-xs font-bold text-white bg-[#248A3D]/90 backdrop-blur-md px-3 py-1 rounded-full">
                  ✓ {t.noDeposit}
                </span>
              )}
            </div>

            {car.images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pt-3 pb-1">
                {car.images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImg(i)}
                    className={`relative w-20 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                      i === activeImg
                        ? 'border-[#1D1D1F] shadow-sm'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${car.name} photo ${i + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 2. Booking & Pricing Card (Right column on desktop, immediately below photo on mobile) */}
          <div className="lg:col-span-5 lg:row-span-2 lg:sticky lg:top-20">
            <div className="bg-white rounded-3xl border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.08)] p-5 sm:p-6">
              <div className="mb-4">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] tracking-tight">
                  {car.name}
                </h1>
                <p className="text-xs text-[#86868B] mt-1">
                  {car.year} • {car.engineEn || car.engine || formatFuel(car.fuelType, lang)} •{' '}
                  {formatTransmission(car.transmission, lang)} • {t.orSimilarCar}
                </p>
              </div>

              {/* Pick-up city selector */}
              <div className="mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#86868B] block mb-2">
                  {t.citySelectLabel}
                </span>
                <div className="grid grid-cols-3 gap-1.5 bg-[#F5F5F7] p-1 rounded-2xl">
                  {(['kutaisi', 'tbilisi', 'batumi'] as City[]).map((cKey) => (
                    <button
                      key={cKey}
                      type="button"
                      onClick={() => {
                        setCity(cKey)
                        trackCitySelect(cKey, 'car_detail')
                      }}
                      className={`py-2 rounded-xl text-xs font-bold transition-all ${
                        city === cKey
                          ? 'bg-white text-[#1D1D1F] shadow-xs'
                          : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                      }`}
                    >
                      {getCityName(cKey, lang)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration pricing tiers */}
              <div className="mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#86868B] block mb-2">
                  {t.rentalPeriodLabel}
                </span>
                <div className="grid grid-cols-5 gap-1.5">
                  {DURATION_TIERS.map((tier) => {
                    const p = calculateDailyPrice(car.priceGel, tier.id, car.prices)
                    const isSelected = duration === tier.id
                    const disc =
                      car.priceGel > 0 && p < car.priceGel
                        ? Math.round(((car.priceGel - p) / car.priceGel) * 100)
                        : tier.discountPercent

                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => {
                          setDuration(tier.id)
                          trackDurationSelect({ duration: tier.id, source: 'car_detail', carName: car.name })
                        }}
                        className={`p-2 rounded-xl text-center border transition-all ${
                          isSelected
                            ? 'bg-[#1D1D1F] text-white border-[#1D1D1F]'
                            : 'bg-[#F5F5F7] text-[#1D1D1F] border-transparent hover:border-black/15'
                        }`}
                      >
                        <span
                          className={`text-[10px] block font-semibold ${
                            isSelected ? 'text-white/80' : 'text-[#6E6E73]'
                          }`}
                        >
                          {getTierLabel(tier, lang, true)}
                        </span>
                        <span className="text-xs font-extrabold block mt-0.5 whitespace-nowrap">
                          {formatPrice(p)}
                        </span>
                        <span
                          className={`text-[9px] font-bold block ${
                            disc > 0
                              ? 'text-[#34C759]'
                              : isSelected
                              ? 'text-white/50'
                              : 'text-[#86868B]'
                          }`}
                        >
                          {disc > 0 ? `-${disc}%` : t.baseRateLabel}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Active price display */}
              <div className="bg-[#F5F5F7] rounded-2xl p-4 mb-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <span className="text-[11px] text-[#86868B] block">
                    {t.specCostForPeriod} ({activeTier ? getTierLabel(activeTier, lang) : ''})
                  </span>
                  <div className="flex items-baseline gap-2 mt-0.5 flex-wrap">
                    <span className="text-3xl font-black text-[#1D1D1F] whitespace-nowrap">
                      {formatPrice(effectivePriceGel)}
                    </span>
                    {hasDiscount && (
                      <span className="text-sm text-[#86868B] line-through whitespace-nowrap">
                        {formatPrice(car.priceGel)}
                      </span>
                    )}
                    <span className="text-xs text-[#6E6E73] whitespace-nowrap">{t.perDay}</span>
                  </div>
                </div>
                <span className="self-start sm:self-auto text-[11px] font-bold text-[#248A3D] bg-[#E8FAF0] px-3 py-1 rounded-full leading-snug shrink-0">
                  {t.badgeNoPrepaymentZeroCancel || '0 ₾ Prepayment'}
                </span>
              </div>

              {/* Dates input */}
              <div className="mb-4">
                <label className="text-xs font-bold text-[#1D1D1F] block mb-1.5">
                  📅 {isRu ? 'Ваши даты поездки (прилёт — вылет):' : 'Your trip dates (arrival – departure):'}
                </label>
                <input
                  type="text"
                  value={datesInput}
                  onChange={(e) => setDatesInput(e.target.value)}
                  placeholder={
                    isRu ? 'Например: 12–22 мая, 10 дней...' : 'e.g. 12–22 May, 10 days...'
                  }
                  className="w-full bg-[#F5F5F7] px-3.5 py-2.5 rounded-xl border border-black/[0.08] text-xs font-semibold text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0088CC]"
                />
              </div>

              {/* Action buttons */}
              <div className="space-y-2.5">
                <a
                  href={getBookingLink(car.name, car.priceGel, 'whatsapp', duration, car.prices, datesInput)}
                  target="_blank"
                  rel="noreferrer"
                  data-ym-tracked="true"
                  onClick={() =>
                    trackCarBooking({
                      messenger: 'whatsapp',
                      carName: car.name,
                      carCategory: car.category,
                      priceGel: effectivePriceGel,
                      duration,
                      city,
                      hasDates: datesInput.trim().length > 0,
                      source: 'car_detail_whatsapp',
                    })
                  }
                  className="w-full min-h-12 px-4 py-3 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-bold flex items-center justify-center gap-2 text-center leading-snug shadow-sm transition-transform active:scale-[0.99]"
                >
                  <span>WhatsApp — {isRu ? 'Узнать доступность' : 'Check availability'}</span>
                </a>
                <a
                  href={getBookingLink(car.name, car.priceGel, 'telegram', duration, car.prices, datesInput)}
                  target="_blank"
                  rel="noreferrer"
                  data-ym-tracked="true"
                  onClick={() =>
                    trackCarBooking({
                      messenger: 'telegram',
                      carName: car.name,
                      carCategory: car.category,
                      priceGel: effectivePriceGel,
                      duration,
                      city,
                      hasDates: datesInput.trim().length > 0,
                      source: 'car_detail_telegram',
                    })
                  }
                  className="w-full min-h-12 px-4 py-3 rounded-2xl bg-[#0088CC] hover:bg-[#0077b5] text-white text-sm font-bold flex items-center justify-center gap-2 text-center leading-snug shadow-sm transition-transform active:scale-[0.99]"
                >
                  <span>Telegram — {isRu ? 'Узнать доступность' : 'Check availability'}</span>
                </a>
              </div>

              <p className="text-[11px] text-[#86868B] text-center mt-3">
                ✓ {isRu ? 'Возврат в другом городе (Тбилиси / Батуми / Кутаиси) — 0 ₾' : 'Free one-way return between Kutaisi, Tbilisi & Batumi (0 ₾)'}
              </p>
            </div>
          </div>

          {/* 3. Specifications & Recommended Routes (Below Booking on mobile, below Gallery on desktop) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Specifications */}
            <div className="bg-[#F5F5F7] rounded-3xl p-6 border border-black/[0.05]">
              <h2 className="text-base font-bold text-[#1D1D1F] mb-4">
                {isRu ? 'Характеристики и условия' : 'Specifications & Included Benefits'}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="text-[#86868B] block">{t.specTransmission}</span>
                  <span className="font-semibold text-[#1D1D1F]">
                    {formatTransmission(car.transmission, lang)}
                  </span>
                </div>
                <div>
                  <span className="text-[#86868B] block">{t.specDrive}</span>
                  <span className="font-semibold text-[#1D1D1F]">{formatDrive(car.drive, lang)}</span>
                </div>
                <div>
                  <span className="text-[#86868B] block">{t.specSeats}</span>
                  <span className="font-semibold text-[#1D1D1F]">
                    {formatSeats(car.seats, lang, t.seatsCount)}
                  </span>
                </div>
                <div>
                  <span className="text-[#86868B] block">{t.specFuel}</span>
                  <span className="font-semibold text-[#1D1D1F]">{formatFuel(car.fuelType, lang)}</span>
                </div>
                <div>
                  <span className="text-[#86868B] block">
                    {t.specConsumptionMixed || 'Fuel consumption'}
                  </span>
                  <span className="font-semibold text-[#1D1D1F]">
                    {car.consumptionMixed
                      ? `${car.consumptionMixed} / 100 km`
                      : formatConsumption(car.fuelConsumption, lang)}
                  </span>
                </div>
                <div>
                  <span className="text-[#86868B] block">{t.specCarPlay}</span>
                  <span className="font-semibold text-[#1D1D1F]">
                    {car.carplay ? t.specCarPlayYes : t.specCarPlayBluetooth}
                  </span>
                </div>
                <div>
                  <span className="text-[#86868B] block">{t.specMileage}</span>
                  <span className="font-semibold text-[#248A3D]">{t.specMileageUnlimited}</span>
                </div>
                <div>
                  <span className="text-[#86868B] block">{t.specInsurance}</span>
                  <span className="font-semibold text-[#1D1D1F]">{t.specInsuranceIncluded}</span>
                </div>
                <div>
                  <span className="text-[#86868B] block">{t.specDeposit}</span>
                  <span className="font-semibold text-[#248A3D]">
                    {car.depositGel === 0 ? t.specDepositZero : formatPrice(car.depositGel)}
                  </span>
                </div>
                <div>
                  <span className="text-[#86868B] block">{t.specSecondDriver}</span>
                  <span className="font-semibold text-[#1D1D1F]">
                    {t.specSecondDriverValue || 'Free (0 ₾)'}
                  </span>
                </div>
                <div className="col-span-2">
                  <span className="text-[#86868B] block">{t.specExtension}</span>
                  <span className="font-semibold text-[#1D1D1F]">
                    {t.specExtFreeHour} • {formatPrice(getExtensionHourlyRate(car.priceGel))}
                    {t.specPerHour}
                  </span>
                </div>
              </div>
            </div>

            {/* Recommended Routes */}
            <div className="bg-[#FBFBFD] rounded-3xl p-6 border border-black/[0.06]">
              <h2 className="text-base font-bold text-[#1D1D1F] mb-3">
                🗺️{' '}
                {isRu
                  ? `Подходящие маршруты по Грузии на ${car.name}`
                  : `Best Georgia Road Trip Routes for ${car.name}`}
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-[#6E6E73]">
                {recommendedRoutes.map((route, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#248A3D] font-bold">✓</span>
                    <span>{route}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Similar Cars */}
        {similarCars.length > 0 && (
          <section className="mt-14 pt-10 border-t border-black/[0.06]">
            <h2 className="text-xl font-extrabold text-[#1D1D1F] mb-5">
              {isRu ? 'Похожие автомобили в автопарке' : 'Similar Cars Available in Georgia'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {similarCars.map((sim) => (
                <Link
                  key={sim.slug}
                  href={lp(`/cars/${sim.slug}`)}
                  className="group bg-white rounded-3xl border border-black/[0.07] hover:border-black/20 p-4 transition-all"
                >
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#F5F5F7] mb-3">
                    <Image
                      src={sim.images[0] || '/favicon.ico'}
                      alt={sim.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="font-bold text-sm text-[#1D1D1F] group-hover:text-[#0071E3]">
                    {sim.name}
                  </h3>
                  <p className="text-xs text-[#86868B] mt-0.5">
                    {sim.year} • {formatDrive(sim.drive, lang)} •{' '}
                    <span className="font-bold text-[#1D1D1F]">
                      {formatPrice(calculateDailyPrice(sim.priceGel, '6-13', sim.prices))}
                    </span>
                    {t.perDay}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
