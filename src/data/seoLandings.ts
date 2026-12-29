import type { City, RentalDuration } from '@/context/AppContext'
import type { Locale } from '@/i18n/config'
import landingsDe from '@/data/locales/landings/de.json'
import landingsPl from '@/data/locales/landings/pl.json'
import landingsUk from '@/data/locales/landings/uk.json'
import landingsFr from '@/data/locales/landings/fr.json'
import landingsIt from '@/data/locales/landings/it.json'
import landingsTr from '@/data/locales/landings/tr.json'
import landingsAr from '@/data/locales/landings/ar.json'
import landingsFa from '@/data/locales/landings/fa.json'

export const SEO_LANDING_SLUGS = [
  'kutaisi-airport-car-rental',
  'tbilisi-airport-car-rental',
  'batumi-airport-car-rental',
  'no-deposit-car-rental-georgia',
  'one-way-car-rental-georgia',
  'long-term-car-rental-georgia',
  '4x4-suv-rental-georgia',
  'minivan-rental-georgia',
  'cabrio-rental-georgia',
  'economy-hybrid-rental-georgia',
] as const

export type SeoLandingSlug = (typeof SEO_LANDING_SLUGS)[number]

export interface SeoLandingCopy {
  title: string
  description: string
  h1: string
  badge: string
  subtitle: string
  highlights: { icon: string; title: string; text: string }[]
  faqs: { q: string; a: string }[]
  breadcrumb: string
}

export interface SeoLandingConfig {
  slug: SeoLandingSlug
  initialCity?: City
  initialCategory?: 'all' | 'suv' | 'sedan' | 'cabrio' | 'minivan'
  initial7Seats?: boolean
  initialHybrid?: boolean
  initialAwd?: boolean
  initialNoDeposit?: boolean
  initialDuration?: RentalDuration
  relatedSlugs: SeoLandingSlug[]
  copy: {
    en: SeoLandingCopy
    ru: SeoLandingCopy
    pl?: Partial<SeoLandingCopy>
    de?: Partial<SeoLandingCopy>
    ar?: Partial<SeoLandingCopy>
    uk?: Partial<SeoLandingCopy>
    tr?: Partial<SeoLandingCopy>
    fr?: Partial<SeoLandingCopy>
    it?: Partial<SeoLandingCopy>
    fa?: Partial<SeoLandingCopy>
  }
}

export const SEO_LANDINGS: Record<SeoLandingSlug, SeoLandingConfig> = {
  'kutaisi-airport-car-rental': {
    slug: 'kutaisi-airport-car-rental',
    initialCity: 'kutaisi',
    initialDuration: '6-13',
    relatedSlugs: [
      'one-way-car-rental-georgia',
      'no-deposit-car-rental-georgia',
      '4x4-suv-rental-georgia',
      'tbilisi-airport-car-rental',
    ],
    copy: {
      en: {
        title: 'Kutaisi Airport (KUT) Car Rental 24/7 — Zero Deposit & Wizz Air Meet & Greet',
        description:
          'Rent a car directly at Kutaisi International Airport (KUT) 24/7 with 0 deposit and no credit card. Ideal for Wizz Air & international flights. Free one-way drop-off in Tbilisi or Batumi.',
        badge: '✈️ Kutaisi International Airport (KUT) • 24/7 Meet & Greet',
        h1: 'Kutaisi Airport (KUT) Car Rental — Zero Deposit, 24/7 Handover',
        subtitle:
          'Land in Kutaisi and drive off within 10 minutes. We meet every day and night flight (including Wizz Air arrivals) right outside the terminal with zero deposit, full CDW + TPL insurance, and free one-way return to Tbilisi or Batumi.',
        breadcrumb: 'Kutaisi Airport Car Rental',
        highlights: [
          {
            icon: '🛬',
            title: '24/7 Flight Tracking',
            text: 'Our manager tracks your flight number and meets you outside KUT Arrivals even at 3:00 AM or if your flight is delayed.',
          },
          {
            icon: '💳',
            title: '0 ₾ Deposit & No Prepayment',
            text: 'Book in advance for your entire Georgia trip with zero prepayment and no credit card hold. Pay on pickup in GEL, USD, or EUR.',
          },
          {
            icon: '⇄',
            title: 'Free Return in Tbilisi or Batumi',
            text: 'Fly into Kutaisi and fly out of Tbilisi or Batumi? Return the car in another city for 0 ₾ when agreed during booking.',
          },
          {
            icon: '🛣️',
            title: 'Unlimited Mileage Across Georgia',
            text: 'Explore Svaneti, Kazbegi, Kakheti, and the Black Sea coast with zero kilometer limits and full CDW + TPL insurance.',
          },
        ],
        faqs: [
          {
            q: 'Where do I pick up my rental car at Kutaisi Airport (KUT)?',
            a: 'Our manager meets you directly outside the Kutaisi International Airport arrivals terminal (24/7) with your prepared car. Inspection and contract take about 10 minutes.',
          },
          {
            q: 'What if my Wizz Air or international flight arrives late at night or is delayed?',
            a: 'We operate 24/7 at Kutaisi Airport and monitor your flight status in real time. Just send us your flight number when booking — we will wait for you at no extra stress.',
          },
          {
            q: 'Can I pick up at Kutaisi Airport and drop off in Tbilisi or Batumi?',
            a: 'Yes! One-way drop-off between Kutaisi Airport (KUT), Tbilisi, and Batumi is 0 ₾ when arranged in advance.',
          },
        ],
      },
      ru: {
        title: 'Аренда авто в аэропорту Кутаиси (KUT) 24/7 — Без залога и предоплаты',
        description:
          'Прямая выдача автомобиля в Международном аэропорту Кутаиси (KUT) круглосуточно без залога (0 ₾) и предоплаты. Встречаем любой рейс, бесплатный возврат в Тбилиси или Батуми.',
        badge: '✈️ Аэропорт Кутаиси (KUT) • Выдача 24/7 к рейсу',
        h1: 'Аренда авто в аэропорту Кутаиси (KUT) 24/7 без залога',
        subtitle:
          'Прилетаете в Кутаиси? Встречаем прямо у терминала прилёта в любое время суток (включая ночные рейсы Wizz Air). 0 ₾ залог, полная страховка КАСКО + ОСАГО, безлимитный пробег и бесплатный возврат в Тбилиси или Батуми.',
        breadcrumb: 'Аэропорт Кутаиси (KUT)',
        highlights: [
          {
            icon: '🛬',
            title: 'Встреча 24/7 у терминала',
            text: 'Отслеживаем ваш рейс и подаём машину прямо ко входу в терминал прилёта даже ночью или при задержке.',
          },
          {
            icon: '💳',
            title: 'Залог 0 ₾ и без предоплаты',
            text: 'Бронируйте заранее на всю поездку без предоплаты и блокировок на карте. Оплата при получении машины.',
          },
          {
            icon: '⇄',
            title: 'Возврат в Тбилиси или Батуми — 0 ₾',
            text: 'Удобно, если вы прилетаете в Кутаиси, а улетаете из Тбилиси или Батуми — без доплаты за перегон.',
          },
          {
            icon: '🛣️',
            title: 'Безлимитный пробег по всей Грузии',
            text: 'Сванетия, Казбеги, Кахетия, Батуми — никаких ограничений по километражу и полная страховка КАСКО + ОСАГО.',
          },
        ],
        faqs: [
          {
            q: 'Как проходит получение машины в аэропорту Кутаиси (KUT)?',
            a: 'Наш менеджер встречает вас прямо на парковке у выхода из терминала прилёта. Осмотр авто и оформление договора занимают около 10 минут.',
          },
          {
            q: 'Работаете ли вы с ночными рейсами Wizz Air?',
            a: 'Да, выдача в аэропорту Кутаиси работает 24/7. Просто укажите номер рейса при бронировании — мы встретим вас к фактическому времени посадки.',
          },
          {
            q: 'Можно ли сдать машину в Тбилиси или Батуми?',
            a: 'Да, возврат в другом городе (Тбилиси или Батуми) доступен бесплатно (0 ₾) по предварительному согласованию.',
          },
        ],
      },
      pl: {
        title: 'Wynajem aut lotnisko Kutaisi (KUT) 24/7 — Bez kaucji i karty kredytowej',
        description:
          'Odbierz samochód bezpośrednio na lotnisku w Kutaisi (KUT) 24/7 po przylocie Wizz Air. 0 kaucji, brak przedpłaty, pełne ubezpieczenie i darmowy zwrot w Tbilisi lub Batumi.',
        badge: '✈️ Lotnisko Kutaisi (KUT) • Odbiór 24/7 po przylocie Wizz Air',
        h1: 'Wynajem samochodów na lotnisku Kutaisi (KUT) bez kaucji',
        subtitle:
          'Przylatujesz do Kutaisi z Polski? Czekamy przed terminalem 24/7 (także na nocne loty Wizz Air). 0 ₾ depozytu, brak karty kredytowej, pełne ubezpieczenie i darmowy zwrot w Tbilisi lub Batumi.',
        breadcrumb: 'Lotnisko Kutaisi (KUT)',
      },
      de: {
        title: 'Mietwagen Flughafen Kutaissi (KUT) 24/7 — Ohne Kaution & Kreditkarte',
        description:
          'Auto direkt am Flughafen Kutaissi (KUT) rund um die Uhr übernehmen. 0 Kaution, keine Vorauszahlung, Vollkasko und kostenlose Einwegmiete nach Tiflis oder Batumi.',
        badge: '✈️ Flughafen Kutaissi (KUT) • 24/7 Übergabe am Terminal',
        h1: 'Mietwagen am Flughafen Kutaissi (KUT) ohne Kaution',
        subtitle:
          'Direkte Übergabe am Terminal rund um die Uhr für alle Flüge (inkl. Wizz Air). 0 ₾ Kaution, keine Kreditkarte nötig, Vollkasko und unbegrenzte Kilometer.',
        breadcrumb: 'Flughafen Kutaissi (KUT)',
      },
      ar: {
        title: 'تأجير سيارات مطار كوتايسي (KUT) 24/7 — بدون تأمين وبدون بطاقة ائتمان',
        description:
          'استلم سيارتك مباشرة في مطار كوتايسي الدولي (KUT) على مدار الساعة بدون وديعة وبدون دفع مسبق. تأمين شامل وإمكانية التسليم في تبليسي أو باتومي مجاناً.',
        badge: '✈️ مطار كوتايسي الدولي (KUT) • تسليم 24/7',
        h1: 'تأجير سيارات في مطار كوتايسي (KUT) بدون وديعة',
        subtitle:
          'نستقبلك خارج صالة الوصول على مدار الساعة. بدون وديعة (0 لاري)، تأمين شامل وكيلومترات غير محدودة مع إمكانية التسليم في تبليسي أو باتومي.',
        breadcrumb: 'مطار كوتايسي (KUT)',
      },
    },
  },

  'tbilisi-airport-car-rental': {
    slug: 'tbilisi-airport-car-rental',
    initialCity: 'tbilisi',
    initialDuration: '6-13',
    relatedSlugs: [
      '4x4-suv-rental-georgia',
      'one-way-car-rental-georgia',
      'no-deposit-car-rental-georgia',
      'kutaisi-airport-car-rental',
    ],
    copy: {
      en: {
        title: 'Tbilisi Airport (TBS) Car Rental — Zero Deposit, 24/7 Delivery to Terminal',
        description:
          'Book your car rental for Tbilisi International Airport (TBS) in advance with 0 deposit and no prepayment. 24/7 terminal delivery, full insurance, ideal for Kazbegi & Kakheti road trips.',
        badge: '✈️ Tbilisi International Airport (TBS) • 24/7 Delivery',
        h1: 'Tbilisi Airport (TBS) Car Rental — Zero Deposit & No Prepayment',
        subtitle:
          'Start your Georgia road trip straight from Tbilisi International Airport (TBS) or your Tbilisi hotel. Free pickup at our Nutsubidze base, fast 24/7 airport delivery (30 ₾ day / 50 ₾ night), 0 deposit, and full insurance.',
        breadcrumb: 'Tbilisi Airport Car Rental',
        highlights: [
          {
            icon: '✈️',
            title: '24/7 TBS Airport Delivery',
            text: 'Direct handover right at Tbilisi Airport arrivals (30 ₾ daytime / 50 ₾ nighttime) or free pickup at our Tbilisi base.',
          },
          {
            icon: '🏔️',
            title: 'Ready for Kazbegi, Kakheti & Gudauri',
            text: 'Well-maintained sedans, hybrids, 4x4 SUVs, and 7-seat minivans ready for the Georgian Military Highway and wine country.',
          },
          {
            icon: '💳',
            title: 'Zero Deposit & Free Cancellation',
            text: 'Reserve weeks in advance without a credit card hold. Pay upon vehicle inspection in cash, card, or bank transfer.',
          },
          {
            icon: '⇄',
            title: 'Free One-Way to Batumi or Kutaisi',
            text: 'Drive across Georgia and drop off your car in Batumi or Kutaisi Airport for 0 ₾ when arranged in advance.',
          },
        ],
        faqs: [
          {
            q: 'How much is car delivery to Tbilisi International Airport (TBS)?',
            a: 'Pickup at our Tbilisi base (Nutsubidze) is free. Delivery directly to Tbilisi Airport (TBS) or your hotel is 30 ₾ during the day and 50 ₾ at night.',
          },
          {
            q: 'Can I book a car for Tbilisi Airport weeks before my trip?',
            a: 'Yes! Early booking is completely free with 0 prepayment and free cancellation. We reserve the vehicle for your arrival dates and flight number.',
          },
          {
            q: 'Is my rental car allowed on the road to Kazbegi (Stepantsminda) and Kakheti?',
            a: 'Yes, all paved roads and popular mountain routes including Kazbegi, Gudauri, Sighnaghi, Telavi, Borjomi, and Vardzia are fully allowed with unlimited mileage.',
          },
        ],
      },
      ru: {
        title: 'Аренда авто в аэропорту Тбилиси (TBS) 24/7 — Без залога и предоплаты',
        description:
          'Прокат автомобилей с подачей в аэропорт Тбилиси (TBS) и к отелям 24/7 без залога (0 ₾) и предоплаты. КАСКО + ОСАГО, безлимитный пробег, возврат в Батуми или Кутаиси 0 ₾.',
        badge: '✈️ Аэропорт Тбилиси (TBS) • Подача 24/7',
        h1: 'Аренда авто в аэропорту Тбилиси (TBS) без залога',
        subtitle:
          'Забронируйте автомобиль заранее к прилёту в Тбилиси (TBS) или к отелю. Бесплатная выдача на базе на Нуцубидзе, подача в аэропорт 24/7 (30 ₾ днём / 50 ₾ ночью), залог 0 ₾ и полная страховка КАСКО + ОСАГО.',
        breadcrumb: 'Аэропорт Тбилиси (TBS)',
        highlights: [
          {
            icon: '✈️',
            title: 'Подача в аэропорт TBS 24/7',
            text: 'Встречаем в аэропорту Тбилиси или у вашего отеля (30 ₾ днём / 50 ₾ ночью). Выдача с базы на Нуцубидзе — бесплатно.',
          },
          {
            icon: '🏔️',
            title: 'Идеально для Казбеги и Кахетии',
            text: 'Большой выбор 4x4 кроссоверов, экономичных гибридов и 7-местных минивэнов для Военно-Грузинской дороги и гор.',
          },
          {
            icon: '💳',
            title: 'Залог 0 ₾ и без предоплаты',
            text: 'Раннее бронирование полностью бесплатно. Оплата только при получении и осмотре автомобиля.',
          },
          {
            icon: '⇄',
            title: 'Возврат в Батуми или Кутаиси — 0 ₾',
            text: 'Возьмите машину в Тбилиси и завершите путешествие у моря в Батуми или в аэропорту Кутаиси без доплаты.',
          },
        ],
        faqs: [
          {
            q: 'Сколько стоит подача автомобиля в аэропорт Тбилиси (TBS)?',
            a: 'Выдача на нашей базе в Тбилиси (Нуцубидзе) бесплатная. Подача в аэропорт Тбилиси (TBS) или к отелю стоит 30 ₾ днём и 50 ₾ ночью.',
          },
          {
            q: 'Можно ли забронировать машину в Тбилиси заранее за 1–2 месяца?',
            a: 'Да, раннее бронирование бесплатно, без предоплаты и с бесплатной отменой. Просто укажите даты и номер рейса.',
          },
          {
            q: 'Можно ли на арендованной машине поехать в Казбеги, Гудаури и Кахетию?',
            a: 'Да, поездки по всем дорогам общего пользования Грузии (Казбеги, Гудаури, Кахетия, Боржоми, Сванетия) разрешены без ограничения пробега.',
          },
        ],
      },
      pl: {
        title: 'Wynajem aut lotnisko Tbilisi (TBS) 24/7 — Bez kaucji',
        description:
          'Wypożyczalnia samochodów z odbiorem na lotnisku Tbilisi (TBS) bez kaucji i przedpłaty. Pełne ubezpieczenie, idealne na trasę do Kazbegi i Kachetii.',
        badge: '✈️ Lotnisko Tbilisi (TBS) • Dostawa 24/7',
        h1: 'Wynajem samochodów na lotnisku Tbilisi (TBS) bez kaucji',
        subtitle:
          'Odbiór auta bezpośrednio na lotnisku w Tbilisi (TBS) lub w hotelu 24/7. 0 ₾ depozytu, bez karty kredytowej, pełne ubezpieczenie i bez limitu km.',
        breadcrumb: 'Lotnisko Tbilisi (TBS)',
      },
      de: {
        title: 'Mietwagen Flughafen Tiflis (TBS) 24/7 — Ohne Kaution',
        description:
          'Mietwagen am Flughafen Tiflis (TBS) ohne Kaution und Vorauszahlung buchen. 24/7 Lieferung, Vollkasko, unbegrenzte Kilometer für Kasbegi & Kachetien.',
        badge: '✈️ Flughafen Tiflis (TBS) • 24/7 Lieferung',
        h1: 'Mietwagen am Flughafen Tiflis (TBS) ohne Kaution',
        subtitle:
          'Starten Sie Ihren Georgien-Roadtrip direkt ab Flughafen Tiflis (TBS) oder Hotel. 0 ₾ Kaution, Vollkasko, unbegrenzte Kilometer.',
        breadcrumb: 'Flughafen Tiflis (TBS)',
      },
      ar: {
        title: 'تأجير سيارات مطار تبليسي (TBS) 24/7 — بدون تأمين',
        description:
          'احجز سيارتك مسبقاً في مطار تبليسي الدولي (TBS) بدون وديعة وبدون بطاقة ائتمان. توصيل على مدار الساعة، تأمين شامل ومثالي لرحلات كازبيجي وكاخيتي.',
        badge: '✈️ مطار تبليسي الدولي (TBS) • توصيل 24/7',
        h1: 'تأجير سيارات في مطار تبليسي (TBS) بدون وديعة',
        subtitle:
          'استلم سيارتك مباشرة في مطار تبليسي الدولي أو الفندق على مدار الساعة بدون وديعة (0 لاري) وبأسعار شفافة تشمل التأمين الشامل.',
        breadcrumb: 'مطار تبليسي (TBS)',
      },
    },
  },

  'batumi-airport-car-rental': {
    slug: 'batumi-airport-car-rental',
    initialCity: 'batumi',
    initialDuration: '6-13',
    relatedSlugs: [
      'cabrio-rental-georgia',
      'one-way-car-rental-georgia',
      'no-deposit-car-rental-georgia',
      'kutaisi-airport-car-rental',
    ],
    copy: {
      en: {
        title: 'Batumi Airport (BUS) Car Rental — Zero Deposit & Free City Delivery',
        description:
          'Rent a car at Batumi International Airport (BUS) or our Batumi main office with 0 deposit and no prepayment. Full insurance, unlimited mileage, free return in Tbilisi or Kutaisi.',
        badge: '✈️ Batumi International Airport (BUS) • Main Fleet Base',
        h1: 'Batumi Airport (BUS) Car Rental — Zero Deposit & Full Insurance',
        subtitle:
          'Our main fleet base is in Batumi, just minutes from Batumi International Airport (BUS). Free airport or hotel delivery on request, zero deposit, and the largest choice of SUVs, hybrids, minivans, and cabrios.',
        breadcrumb: 'Batumi Airport Car Rental',
        highlights: [
          {
            icon: '🏖️',
            title: 'Main Fleet Hub in Batumi',
            text: 'Largest selection of cars right on site — from economical hybrids to convertibles and 4x4 SUVs for Adjara mountains.',
          },
          {
            icon: '✈️',
            title: 'Free Batumi Airport (BUS) Delivery',
            text: 'Free pickup at our base (154 Varshanidze St) or free delivery to Batumi Airport / hotel on request.',
          },
          {
            icon: '💳',
            title: 'Zero Deposit & 0 Prepayment',
            text: 'No credit card hold, no advance payment. Pay comfortably upon pickup in GEL, USD, or EUR.',
          },
          {
            icon: '⇄',
            title: 'Free Drop-Off in Kutaisi or Tbilisi',
            text: 'Drive from the Black Sea coast to Tbilisi or Kutaisi Airport and drop off the car for 0 ₾.',
          },
        ],
        faqs: [
          {
            q: 'Is Batumi Airport (BUS) delivery free?',
            a: 'Yes, pickup at our Batumi base is free and delivery to Batumi International Airport (BUS) or your hotel in Batumi is available free on request.',
          },
          {
            q: 'Can I drive from Batumi to Borjomi, Bakuriani, or Mestia (Svaneti)?',
            a: 'Yes! Borjomi, Bakuriani, Kutaisi, and Tbilisi are comfortable in any car, while for Svaneti (Mestia) we recommend choosing one of our AWD / 4x4 SUVs. Unlimited mileage is included.',
          },
        ],
      },
      ru: {
        title: 'Аренда авто в аэропорту Батуми (BUS) — Без залога и с бесплатной подачей',
        description:
          'Прокат авто в аэропорту Батуми (BUS) и с главной базы на Варшанидзе 154. Залог 0 ₾, без предоплаты, КАСКО + ОСАГО, бесплатная подача по запросу.',
        badge: '✈️ Аэропорт Батуми (BUS) • Главная база автопарка',
        h1: 'Аренда авто в аэропорту Батуми (BUS) без залога',
        subtitle:
          'Главная база нашего автопарка находится в Батуми в нескольких минутах от аэропорта (BUS). Бесплатная подача в аэропорт по запросу, залог 0 ₾, полная страховка и максимальный выбор авто.',
        breadcrumb: 'Аэропорт Батуми (BUS)',
        highlights: [
          {
            icon: '🏖️',
            title: 'Главная база автопарка',
            text: 'Максимальный выбор авто в наличии: гибриды, 4x4 кроссоверы, минивэны и кабриолеты для побережья.',
          },
          {
            icon: '✈️',
            title: 'Бесплатная подача в аэропорт BUS',
            text: 'Выдача с базы на ул. Варшанидзе 154 бесплатно, а подача в аэропорт Батуми — бесплатно по запросу.',
          },
          {
            icon: '💳',
            title: '0 ₾ залог и без предоплаты',
            text: 'Бронируйте заранее без оплаты — расчёт только при получении и осмотре автомобиля.',
          },
          {
            icon: '⇄',
            title: 'Возврат в Тбилиси или Кутаиси — 0 ₾',
            text: 'Возьмите авто в Батуми и сдайте перед вылетом в аэропорту Кутаиси или в Тбилиси без доплат.',
          },
        ],
        faqs: [
          {
            q: 'Сколько стоит подача машины в аэропорт Батуми (BUS)?',
            a: 'Выдача на нашей базе в Батуми бесплатная, и бесплатная подача в аэропорт Батуми доступна по предварительному запросу.',
          },
          {
            q: 'Можно ли вернуть машину из Батуми в аэропорту Кутаиси или в Тбилиси?',
            a: 'Да, межгородской возврат в Кутаиси (KUT) или Тбилиси доступен бесплатно (0 ₾) по предварительной договорённости.',
          },
        ],
      },
      pl: {
        title: 'Wynajem aut lotnisko Batumi (BUS) — Bez kaucji',
        description:
          'Wypożyczalnia samochodów na lotnisku w Batumi (BUS) bez depozytu i przedpłaty. Darmowa dostawa na lotnisko, pełne ubezpieczenie.',
        badge: '✈️ Lotnisko Batumi (BUS) • Główna baza floty',
        h1: 'Wynajem samochodów na lotnisku Batumi (BUS) bez kaucji',
        subtitle:
          'Główna baza naszej floty znajduje się w Batumi. 0 ₾ kaucji, brak przedpłaty, pełne ubezpieczenie i bezpłatny zwrot w Kutaisi lub Tbilisi.',
        breadcrumb: 'Lotnisko Batumi (BUS)',
      },
      de: {
        title: 'Mietwagen Flughafen Batumi (BUS) — Ohne Kaution',
        description:
          'Mietwagen am Flughafen Batumi (BUS) ohne Kaution und Vorauszahlung. Kostenlose Lieferung auf Anfrage, Vollkasko, unbegrenzte Kilometer.',
        badge: '✈️ Flughafen Batumi (BUS) • Hauptstation',
        h1: 'Mietwagen am Flughafen Batumi (BUS) ohne Kaution',
        subtitle:
          'Unsere Hauptflotte steht in Batumi bereit. 0 ₾ Kaution, keine Kreditkarte nötig, kostenlose Einwegmiete nach Kutaissi oder Tiflis.',
        breadcrumb: 'Flughafen Batumi (BUS)',
      },
      ar: {
        title: 'تأجير سيارات مطار باتومي (BUS) — بدون تأمين وتوصيل مجاني',
        description:
          'استأجر سيارة في مطار باتومي الدولي (BUS) بدون وديعة وبدون دفع مسبق. أكبر أسطول في باتومي مع تأمين شامل.',
        badge: '✈️ مطار باتومي الدولي (BUS) • المقر الرئيسي',
        h1: 'تأجير سيارات في مطار باتومي (BUS) بدون وديعة',
        subtitle:
          'استلم سيارتك من مطار باتومي أو الفندق بدون وديعة (0 لاري) ومع تأمين شامل وكيلومترات غير محدودة.',
        breadcrumb: 'مطار باتومي (BUS)',
      },
    },
  },

  'no-deposit-car-rental-georgia': {
    slug: 'no-deposit-car-rental-georgia',
    initialNoDeposit: true,
    initialDuration: '6-13',
    relatedSlugs: [
      'kutaisi-airport-car-rental',
      'tbilisi-airport-car-rental',
      'one-way-car-rental-georgia',
      'long-term-car-rental-georgia',
    ],
    copy: {
      en: {
        title: 'No Deposit & No Credit Card Car Rental in Georgia (0 ₾ Hold)',
        description:
          'Rent a car in Georgia without a credit card or security deposit (0 ₾). No blocked funds, no prepayment, pay in cash or debit card on pickup in Tbilisi, Kutaisi & Batumi.',
        badge: '🛡️ 0 ₾ Deposit • No Credit Card Required',
        h1: 'Car Rental in Georgia Without Deposit or Credit Card',
        subtitle:
          'Tired of international rental chains blocking €500–€1,500 on your credit card? With VASILII RENT, you get 0 ₾ security deposit, zero prepayment, and full CDW + TPL insurance across Tbilisi, Kutaisi Airport, and Batumi.',
        breadcrumb: 'No Deposit Car Rental',
        highlights: [
          {
            icon: '🚫',
            title: 'Zero Credit Card Hold (0 ₾)',
            text: 'We never freeze funds on your bank card. Pay only the agreed rental amount when you receive the keys.',
          },
          {
            icon: '💵',
            title: 'Cash, Debit Card or Transfer',
            text: 'Pay on pickup in GEL, USD, or EUR — by cash, debit card, credit card, or bank transfer.',
          },
          {
            icon: '✅',
            title: 'Free Cancellation (0 ₾)',
            text: 'Book your car months ahead for your Georgia trip with zero prepayment and no cancellation penalty.',
          },
          {
            icon: '🛡️',
            title: 'Full CDW + TPL Insurance Included',
            text: 'Comprehensive coverage with 0 deductible for drivers with 2+ years of driving experience.',
          },
        ],
        faqs: [
          {
            q: 'Can I really rent a car in Georgia without a credit card?',
            a: 'Yes! Most cars in our fleet require 0 ₾ deposit and no credit card. You can pay upon pickup with cash (GEL, USD, EUR), debit card, or bank transfer.',
          },
          {
            q: 'Are there any hidden fees instead of a deposit?',
            a: 'No hidden fees. The price shown on our website already includes full CDW + TPL insurance, unlimited mileage, and a free second driver.',
          },
        ],
      },
      ru: {
        title: 'Аренда авто в Грузии без залога и без кредитной карты (0 ₾)',
        description:
          'Прокат автомобилей в Грузии без депозита (0 ₾) и без заморозки средств на карте. Оплата наличными, картой или переводом при получении в Тбилиси, Кутаиси и Батуми.',
        badge: '🛡️ Залог 0 ₾ • Без кредитной карты и предоплаты',
        h1: 'Аренда авто в Грузии без залога и кредитной карты',
        subtitle:
          'Никаких блокировок €500–€1,500 на карте. У нас честный прокат с залогом 0 ₾, бесплатным ранним бронированием без предоплаты и полной страховкой КАСКО + ОСАГО.',
        breadcrumb: 'Аренда без залога',
        highlights: [
          {
            icon: '🚫',
            title: 'Ноль блокировок на карте (0 ₾)',
            text: 'Мы не замораживаем деньги на вашей карте и не требуем кредитку для получения автомобиля.',
          },
          {
            icon: '💵',
            title: 'Удобная оплата при получении',
            text: 'Наличные (GEL, USD, EUR), дебетовая карта или перевод — только после осмотра авто.',
          },
          {
            icon: '✅',
            title: 'Бесплатное бронирование и отмена',
            text: 'Планируйте поездку заранее: предоплата 0 ₾, отмена бронирования бесплатно.',
          },
          {
            icon: '🛡️',
            title: 'Полное КАСКО + ОСАГО включено',
            text: 'Для водителей со стажем от 2 лет действует страховка без франшизы (0 ₾).',
          },
        ],
        faqs: [
          {
            q: 'Действительно ли не нужен залог и кредитная карта?',
            a: 'Да! На большинство автомобилей нашего автопарка залог составляет 0 ₾. Кредитная карта не требуется — оплатить аренду можно наличными или дебетовой картой при получении.',
          },
          {
            q: 'Есть ли скрытые доплаты вместо депозита?',
            a: 'Нет. В цену уже включены страховка КАСКО + ОСАГО, безлимитный пробег и второй водитель в договоре.',
          },
        ],
      },
      pl: {
        title: 'Wynajem auta w Gruzji bez kaucji i karty kredytowej (0 ₾)',
        description:
          'Wypożycz samochód w Gruzji bez depozytu (0 ₾) i bez blokady na karcie kredytowej. Płatność przy odbiorze w Kutaisi, Tbilisi i Batumi.',
        badge: '🛡️ 0 ₾ Kaucji • Bez karty kredytowej',
        h1: 'Wynajem samochodów w Gruzji bez kaucji i karty kredytowej',
        subtitle:
          'Żadnych blokad 500–1500 € na karcie. 0 ₾ depozytu, brak przedpłaty, pełne ubezpieczenie i płatność dopiero przy odbiorze auta.',
        breadcrumb: 'Bez kaucji',
      },
      de: {
        title: 'Mietwagen Georgien ohne Kaution & ohne Kreditkarte (0 ₾)',
        description:
          'Auto mieten in Georgien ohne Kaution und ohne Kreditkarte. Keine Sperrung auf der Karte, Bar- oder Kartenzahlung bei Übergabe in Kutaissi, Tiflis & Batumi.',
        badge: '🛡️ 0 ₾ Kaution • Keine Kreditkarte nötig',
        h1: 'Mietwagen in Georgien ohne Kaution & ohne Kreditkarte',
        subtitle:
          'Keine Kautionssperre auf Ihrer Kreditkarte. 0 ₾ Kaution, keine Vorauszahlung, Vollkasko inklusive und Zahlung erst bei Fahrzeugübergabe.',
        breadcrumb: 'Ohne Kaution',
      },
      ar: {
        title: 'تأجير سيارات في جورجيا بدون تأمين وبدون بطاقة ائتمان (0 لاري)',
        description:
          'استأجر سيارة في جورجيا بدون وديعة وبدون حجز مبلغ على بطاقتك الائتمانية. ادفع عند الاستلام في تبليسي وباتومي وكوتايسي.',
        badge: '🛡️ بدون تأمين (0 لاري) • بدون بطاقة ائتمان',
        h1: 'تأجير سيارات في جورجيا بدون وديعة أو بطاقة ائتمان',
        subtitle:
          'لا مزيد من حجز المبالغ على البطاقة. وديعة 0 لاري، حجز مجاني بدون دفع مسبق، وتأمين شامل.',
        breadcrumb: 'بدون تأمين',
      },
    },
  },

  'one-way-car-rental-georgia': {
    slug: 'one-way-car-rental-georgia',
    initialDuration: '6-13',
    relatedSlugs: [
      'kutaisi-airport-car-rental',
      'tbilisi-airport-car-rental',
      'batumi-airport-car-rental',
      'long-term-car-rental-georgia',
    ],
    copy: {
      en: {
        title: 'One-Way Car Rental in Georgia (0 ₾ Fee) — Kutaisi, Tbilisi, Batumi',
        description:
          'Pick up your car in Kutaisi Airport and return it in Tbilisi or Batumi (or vice versa) for 0 ₾ one-way fee. Perfect for multi-city Georgia road trips.',
        badge: '⇄ Free One-Way Return (0 ₾) • Kutaisi ↔ Tbilisi ↔ Batumi',
        h1: 'One-Way Car Rental in Georgia — Pick Up & Drop Off in Different Cities',
        subtitle:
          'Flying into Kutaisi (KUT) and departing from Tbilisi (TBS) or Batumi (BUS)? Don’t waste a whole vacation day driving back — return your car in another city for 0 ₾ when arranged in advance.',
        breadcrumb: 'One-Way Car Rental',
        highlights: [
          {
            icon: '⇄',
            title: '0 ₾ Intercity Drop-Off Fee',
            text: 'No $100–$150 one-way surcharge. Pick up and drop off between Kutaisi, Tbilisi, and Batumi for free by prior agreement.',
          },
          {
            icon: '🗺️',
            title: 'Ideal for Full-Country Itineraries',
            text: 'Start in Tbilisi → Kazbegi → Kutaisi → Svaneti → finish on the Black Sea in Batumi (or in reverse).',
          },
          {
            icon: '✈️',
            title: 'All 3 International Airports Covered',
            text: 'Seamless handover at Tbilisi (TBS), Kutaisi (KUT), and Batumi (BUS) airports 24/7.',
          },
          {
            icon: '💰',
            title: 'Up to 30% Off for 6–14+ Days',
            text: 'Combine free one-way rental with automatic multi-day discounts for your entire Georgia trip.',
          },
        ],
        faqs: [
          {
            q: 'Is one-way car rental between Kutaisi, Tbilisi, and Batumi really free?',
            a: 'Yes! Intercity return between Batumi, Tbilisi, and Kutaisi International Airport is 0 ₾ when you notify us of your pick-up and drop-off cities during booking.',
          },
          {
            q: 'What is the most popular one-way route in Georgia?',
            a: 'The most popular routes are Kutaisi Airport → Tbilisi (or Tbilisi → Batumi) for 7 to 14-day trips, allowing travelers to see mountains, wine regions, and the sea without backtracking.',
          },
        ],
      },
      ru: {
        title: 'Аренда авто в одну сторону по Грузии (0 ₾) — Кутаиси, Тбилиси, Батуми',
        description:
          'Возьмите авто в Кутаиси или Тбилиси и верните в Батуми (или наоборот) без доплаты за перегон (0 ₾). Идеально для маршрутов по всей Грузии.',
        badge: '⇄ Возврат в другом городе 0 ₾ • Кутаиси ↔ Тбилиси ↔ Батуми',
        h1: 'Аренда авто в Грузии с возвратом в другом городе (0 ₾)',
        subtitle:
          'Прилетаете в один город, а улетаете из другого? Не тратьте целый день отпуска на обратную дорогу — сдайте машину в Тбилиси, Батуми или аэропорту Кутаиси бесплатно (0 ₾) по предварительному согласованию.',
        breadcrumb: 'Возврат в другом городе',
        highlights: [
          {
            icon: '⇄',
            title: 'Без доплаты за перегон (0 ₾)',
            text: 'В отличие от других прокатов, мы не берём $100–$150 за возврат авто между Тбилиси, Батуми и Кутаиси.',
          },
          {
            icon: '🗺️',
            title: 'Максимум впечатлений за отпуск',
            text: 'Проложите линейный маршрут: Тбилиси → Казбеги → Кутаиси → Сванетия → Батуми без лишних возвратов.',
          },
          {
            icon: '✈️',
            title: 'Все 3 аэропорта Грузии',
            text: 'Удобная выдача и приёмка в аэропортах Тбилиси (TBS), Кутаиси (KUT) и Батуми (BUS).',
          },
          {
            icon: '💰',
            title: 'Скидки до 30% от 6 дней',
            text: 'Чем дольше маршрут, тем ниже цена за сутки — скидка рассчитывается автоматически.',
          },
        ],
        faqs: [
          {
            q: 'Сколько стоит вернуть автомобиль в другом городе Грузии?',
            a: 'Возврат между Батуми, Тбилиси и аэропортом Кутаиси стоит 0 ₾ при предварительном согласовании во время бронирования.',
          },
        ],
      },
      pl: {
        title: 'Wynajem auta w jedną stronę w Gruzji (0 ₾) — Kutaisi, Tbilisi, Batumi',
        description:
          'Odbierz samochód na lotnisku Kutaisi i oddaj w Tbilisi lub Batumi za 0 ₾. Idealne rozwiązanie na objazdówkę po Gruzji.',
        badge: '⇄ Zwrot w innym mieście 0 ₾ • Kutaisi ↔ Tbilisi ↔ Batumi',
        h1: 'Wynajem samochodu w jedną stronę w Gruzji (0 ₾)',
        subtitle:
          'Przylatujesz do Kutaisi, a wylatujesz z Tbilisi lub Batumi? Oddaj auto w innym mieście bez dopłaty (0 ₾).',
        breadcrumb: 'Wynajem w jedną stronę',
      },
      de: {
        title: 'Einwegmiete Georgien (0 ₾) — Kutaissi, Tiflis, Batumi',
        description:
          'Mietwagen am Flughafen Kutaissi abholen und kostenlos (0 ₾) in Tiflis oder Batumi zurückgeben. Perfekt für Ihre Georgien-Rundreise.',
        badge: '⇄ Kostenlose Einwegmiete (0 ₾) • Kutaissi ↔ Tiflis ↔ Batumi',
        h1: 'Einwegmiete in Georgien — Abholung & Rückgabe in verschiedenen Städten',
        subtitle:
          'Starten Sie in Kutaissi und geben Sie das Auto ohne Aufpreis (0 ₾) in Tiflis oder Batumi zurück.',
        breadcrumb: 'Einwegmiete Georgien',
      },
      ar: {
        title: 'استئجار سيارة باتجاه واحد في جورجيا (مجاناً 0 لاري) — تبليسي، باتومي، كوتايسي',
        description:
          'استلم السيارة في تبليسي وسلمها في باتومي أو مطار كوتايسي بدون رسوم إضافية (0 لاري). مثالي للرحلات السياحية.',
        badge: '⇄ تسليم في مدينة أخرى مجاناً (0 لاري)',
        h1: 'تأجير سيارات باتجاه واحد في جورجيا مجاناً',
        subtitle:
          'ابدأ رحلتك في تبليسي وسلم السيارة في باتومي أو مطار كوتايسي (أو العكس) بدون أي رسوم إضافية عند الحجز المسبق.',
        breadcrumb: 'اتجاه واحد مجاناً',
      },
    },
  },

  'long-term-car-rental-georgia': {
    slug: 'long-term-car-rental-georgia',
    initialDuration: '14-29',
    relatedSlugs: [
      'no-deposit-car-rental-georgia',
      'economy-hybrid-rental-georgia',
      '4x4-suv-rental-georgia',
      'one-way-car-rental-georgia',
    ],
    copy: {
      en: {
        title: 'Weekly & Long-Term Car Rental in Georgia — Save 20% to 40%',
        description:
          'Planning a 7-day, 14-day, or monthly trip to Georgia? Get automatic 20%–40% discounts, 0 deposit, unlimited mileage, and full insurance across Tbilisi, Batumi & Kutaisi.',
        badge: '📅 Full-Trip & Monthly Discounts • Save up to -40%',
        h1: 'Weekly & Long-Term Car Rental in Georgia (Save up to 40%)',
        subtitle:
          'Book one reliable car for your entire Georgia vacation or remote-work stay. Automatic tiered discounts: -20% for 6–13 days, -30% for 14–29 days, and -40% for 30+ days — with 0 deposit and unlimited mileage.',
        breadcrumb: 'Long-Term Car Rental',
        highlights: [
          {
            icon: '📉',
            title: 'Up to 40% Automatic Discount',
            text: '6–13 days: -20% • 14–29 days: -30% • 30+ days: -40%. Transparent daily rates shown directly on every car.',
          },
          {
            icon: '🔧',
            title: 'Replacement Car Guarantee',
            text: 'If anything happens during a multi-week trip, we provide a replacement vehicle so your itinerary never stops.',
          },
          {
            icon: '👥',
            title: 'Free 2nd Driver Included',
            text: 'Share the driving across Georgia at zero extra charge — both drivers are included in the contract and insurance.',
          },
          {
            icon: '⏱️',
            title: 'Free +1 Hour Return Grace',
            text: 'Running slightly late for your flight? Get +1 hour free, and affordable hourly rates if your flight is in the evening.',
          },
        ],
        faqs: [
          {
            q: 'How much cheaper is it to rent a car for 7–14 days in Georgia?',
            a: 'Renting for 6–13 days gives you roughly 20% off the daily rate, 14–29 days gives 30% off, and 30+ days gives up to 40% off — all with unlimited mileage and full insurance.',
          },
          {
            q: 'Can I extend my rental while already traveling in Georgia?',
            a: 'Yes, simply message us on WhatsApp or Telegram in advance to extend your dates at the discounted multi-day rate.',
          },
        ],
      },
      ru: {
        title: 'Аренда авто в Грузии на неделю, 14 дней и месяц — Скидки до 40%',
        description:
          'Выгодная аренда авто на всю поездку по Грузии (от 6 до 30+ дней): скидки 20%–40%, залог 0 ₾, безлимитный пробег, КАСКО + ОСАГО и бесплатный второй водитель.',
        badge: '📅 Скидки на всю поездку и долгий срок • До -40%',
        h1: 'Аренда авто в Грузии на 7–30+ дней со скидкой до 40%',
        subtitle:
          'Планируете отпуск на 1–2 недели или зимовку/релокацию в Грузии? Забронируйте авто на весь период поездки: -20% от 6 дней, -30% от 14 дней и -40% от 30 дней. Залог 0 ₾, безлимитный пробег.',
        breadcrumb: 'Долгосрочная аренда',
        highlights: [
          {
            icon: '📉',
            title: 'Автоматические скидки до -40%',
            text: '6–13 дней: -20% • 14–29 дней: -30% • 30+ дней: -40%. Честная цена видна сразу в каталоге.',
          },
          {
            icon: '🔧',
            title: 'Гарантия подмены автомобиля',
            text: 'В длинной поездке вы защищены — при любой технической ситуации оперативно заменим авто.',
          },
          {
            icon: '👥',
            title: 'Второй водитель — 0 ₾',
            text: 'Делите руль в долгой дороге без доплат — второй водитель вписывается в договор и страховку бесплатно.',
          },
          {
            icon: '⏱️',
            title: '+1 час продления в подарок',
            text: 'Задерживаетесь перед вылетом? Первый час бесплатно, далее — удобная почасовая оплата без переплаты за сутки.',
          },
        ],
        faqs: [
          {
            q: 'Какая скидка действует при аренде авто на 7–14 дней?',
            a: 'На срок 6–13 дней действует скидка около 20%, на 14–29 дней — 30%, а от 30 дней — до 40% от базового тарифа.',
          },
        ],
      },
      pl: {
        title: 'Wynajem długoterminowy i tygodniowy auta w Gruzji — Zniżki do 40%',
        description:
          'Planujesz 7, 14 lub 30 dni w Gruzji? Automatyczne zniżki 20%–40%, 0 kaucji, brak limitu kilometrów i pełne ubezpieczenie.',
        badge: '📅 Zniżki na cały wyjazd • Do -40%',
        h1: 'Wynajem auta na cały wyjazd w Gruzji (Zniżki do 40%)',
        subtitle:
          '6–13 dni: -20%, 14–29 dni: -30%, 30+ dni: -40%. 0 ₾ kaucji, drugi kierowca gratis i nieograniczone kilometry.',
        breadcrumb: 'Wynajem długoterminowy',
      },
      de: {
        title: 'Langzeitmiete & Wochenmiete Georgien — Bis zu 40% Rabatt',
        description:
          'Auto für 7, 14 oder 30+ Tage in Georgien mieten: 20%–40% Rabatt, 0 Kaution, unbegrenzte Kilometer und Vollkasko.',
        badge: '📅 Urlaubs- & Langzeitrabatt • Bis zu -40%',
        h1: 'Wochen- & Langzeitmiete in Georgien (bis zu 40% sparen)',
        subtitle:
          'Buchen Sie Ihr Auto für die gesamte Reise: -20% ab 6 Tagen, -30% ab 14 Tagen, -40% ab 30 Tagen. 0 ₾ Kaution.',
        breadcrumb: 'Langzeitmiete',
      },
      ar: {
        title: 'تأجير سيارات أسبوعي وشهري في جورجيا — خصم يصل إلى 40%',
        description:
          'خصومات تلقائية من 20% إلى 40% للرحلات الطويلة (7، 14، 30 يوماً) في جورجيا بدون وديعة ومع تأمين شامل.',
        badge: '📅 خصومات الرحلات الطويلة • حتى -40%',
        h1: 'تأجير سيارات أسبوعي وشهري في جورجيا (وفر حتى 40%)',
        subtitle:
          'احجز سيارة لكامل رحلتك في جورجيا بخصم 20% من 6 أيام، 30% من 14 يوماً، و40% من 30 يوماً بدون وديعة.',
        breadcrumb: 'تأجير طويل الأمد',
      },
    },
  },

  '4x4-suv-rental-georgia': {
    slug: '4x4-suv-rental-georgia',
    initialCategory: 'suv',
    initialAwd: true,
    initialDuration: '6-13',
    relatedSlugs: [
      'kutaisi-airport-car-rental',
      'tbilisi-airport-car-rental',
      'minivan-rental-georgia',
      'no-deposit-car-rental-georgia',
    ],
    copy: {
      en: {
        title: '4x4 & AWD SUV Rental in Georgia — For Svaneti (Mestia), Kazbegi & Gudauri',
        description:
          'Rent a reliable 4x4 / AWD SUV in Georgia (Subaru Forester, Toyota RAV4, Hyundai Palisade, Ford Escape) with 0 deposit and full insurance. Ideal for mountain roads & winter trips.',
        badge: '🏔️ AWD / 4x4 Fleet • Mountain & Winter Ready',
        h1: '4x4 & AWD SUV Rental in Georgia for Mountains & Road Trips',
        subtitle:
          'Heading to Mestia (Svaneti), Kazbegi, Gudauri, Borjomi, or Bakuriani? Choose an automatic AWD / 4x4 SUV with high ground clearance, winter tires in season, 0 deposit, and unlimited mileage.',
        breadcrumb: '4x4 & SUV Rental',
        highlights: [
          {
            icon: '🏔️',
            title: 'Built for Georgian Mountain Passes',
            text: 'High clearance and AWD confidence for Svaneti (Mestia), Cross Pass (Kazbegi/Gudauri), and Adjara highlands.',
          },
          {
            icon: '❄️',
            title: 'Winter Tires for Ski Season',
            text: 'Prepared for Gudauri and Bakuriani winter trips with reliable AWD traction and climate control.',
          },
          {
            icon: '🧳',
            title: 'Spacious Trunk for Luggage',
            text: 'Comfortable 5-seat and 7-seat SUVs with room for suitcases, hiking gear, or ski equipment.',
          },
          {
            icon: '💳',
            title: '0 ₾ Deposit & Full Insurance',
            text: 'No credit card hold, full CDW + TPL coverage, and 24/7 roadside support across Georgia.',
          },
        ],
        faqs: [
          {
            q: 'Do I need a 4x4 SUV to drive to Kazbegi or Mestia (Svaneti)?',
            a: 'While the main roads to Kazbegi and Mestia are paved, an AWD / 4x4 SUV gives much better comfort, visibility, and safety on mountain switchbacks, uneven patches, rain, or snow — especially outside summer.',
          },
          {
            q: 'Are there any off-road restrictions?',
            a: 'All public roads, mountain passes, and scenic viewpoints in Georgia are permitted. Extreme off-roading without roads and the dangerous Tusheti dirt road (Omalo) are restricted for safety.',
          },
        ],
      },
      ru: {
        title: 'Аренда внедорожника и 4x4 кроссовера в Грузии — Сванетия, Казбеги, Гудаури',
        description:
          'Прокат полноприводных авто 4x4 / AWD в Грузии без залога (0 ₾): Subaru Forester, Hyundai Palisade, Ford Escape, Mazda CX-5. Идеально для Сванетии, Казбеги и горных перевалов.',
        badge: '🏔️ Полный привод 4x4 / AWD • Горы и зима',
        h1: 'Аренда 4x4 и внедорожников в Грузии без залога',
        subtitle:
          'Едете в Сванетию (Местиа), Казбеги, Гудаури, Бакуриани или на перевал Годердзи? Выбирайте надёжный полноприводный кроссовер или внедорожник с высоким клиренсом, залогом 0 ₾ и безлимитным пробегом.',
        breadcrumb: 'Аренда 4x4 и SUV',
        highlights: [
          {
            icon: '🏔️',
            title: 'Уверенность на горных перевалах',
            text: 'Полный привод AWD/4x4 и высокий клиренс для Местии, Крестового перевала, Гудаури и горной Аджарии.',
          },
          {
            icon: '❄️',
            title: 'Готовность к зимнему сезону',
            text: 'Отличный выбор для поездок на горнолыжные курорты Гудаури и Бакуриани.',
          },
          {
            icon: '🧳',
            title: 'Просторный багажник',
            text: 'Легко помещаются чемоданы всей компании, коляски, треккинговое или горнолыжное снаряжение.',
          },
          {
            icon: '💳',
            title: 'Залог 0 ₾ и полная страховка',
            text: 'КАСКО + ОСАГО включены, без предоплаты, выдача в Батуми, Тбилиси и аэропорту Кутаиси.',
          },
        ],
        faqs: [
          {
            q: 'Нужен ли полный привод 4x4 для поездки в Сванетию или Казбеги?',
            a: 'Хотя основные трассы в Местию и Казбеги заасфальтированы, кроссовер 4x4 даёт гораздо больше комфорта, клиренса и безопасности на серпантинах, в дождь, туман и особенно зимой.',
          },
        ],
      },
      pl: {
        title: 'Wynajem SUV 4x4 w Gruzji — Swanetia (Mestia), Kazbegi, Gudauri',
        description:
          'Wypożycz SUV 4x4 / AWD w Gruzji bez kaucji (0 ₾). Idealne auta w góry Kaukazu — odbiór w Kutaisi, Tbilisi i Batumi.',
        badge: '🏔️ Napęd 4x4 / AWD • Idealne w góry',
        h1: 'Wynajem SUV i aut 4x4 w Gruzji bez kaucji',
        subtitle:
          'Planujesz wyjazd do Mestii, Kazbegi lub Gudauri? Wybierz przestronny SUV 4x4 z 0 ₾ kaucji i pełnym ubezpieczeniem.',
        breadcrumb: 'Wynajem 4x4 / SUV',
      },
      de: {
        title: '4x4 & SUV Mietwagen in Georgien — Swanetien (Mestia), Kasbegi & Gudauri',
        description:
          'Allrad-SUV (4x4 / AWD) in Georgien ohne Kaution mieten. Ideal für Bergpässe, Mestia, Kasbegi und Winterreisen.',
        badge: '🏔️ Allrad 4x4 / AWD • Berg- & Wintertauglich',
        h1: '4x4 & SUV Mietwagen in Georgien ohne Kaution',
        subtitle:
          'Sicher unterwegs nach Mestia, Kasbegi oder Gudauri: zuverlässige Allrad-SUVs mit 0 ₾ Kaution und Vollkasko.',
        breadcrumb: '4x4 & SUV Miete',
      },
      ar: {
        title: 'تأجير سيارات دفع رباعي 4x4 في جورجيا — كازبيجي، غودوري، مستيا',
        description:
          'استأجر سيارة دفع رباعي SUV في جورجيا بدون وديعة (0 لاري) ومع تأمين شامل. مثالية للطرق الجبلية والعائلات.',
        badge: '🏔️ سيارات دفع رباعي 4x4 • مثالية للجبال',
        h1: 'تأجير سيارات الدفع الرباعي 4x4 في جورجيا بدون تأمين',
        subtitle:
          'سيارات SUV حديثة ومريحة لرحلات كازبيجي وغودوري وباكورياني بدون وديعة وبكيلومترات غير محدودة.',
        breadcrumb: 'دفع رباعي 4x4',
      },
    },
  },

  'minivan-rental-georgia': {
    slug: 'minivan-rental-georgia',
    initial7Seats: true,
    initialDuration: '6-13',
    relatedSlugs: [
      '4x4-suv-rental-georgia',
      'tbilisi-airport-car-rental',
      'kutaisi-airport-car-rental',
      'long-term-car-rental-georgia',
    ],
    copy: {
      en: {
        title: '7-Seater & Minivan Rental in Georgia — Family & Group Trips (0 Deposit)',
        description:
          'Rent a spacious 7-seat minivan or 3-row family SUV in Georgia (Honda Odyssey, Toyota Sienna, Hyundai Palisade, Mazda CX-9) with 0 deposit and unlimited mileage.',
        badge: '👨‍👩‍👧‍👦 7+ Seats • Family & Group Road Trips',
        h1: '7-Seater & Minivan Rental in Georgia Without Deposit',
        subtitle:
          'Traveling to Georgia with family or friends? Save money compared to renting two cars — choose a comfortable 7–8 seat minivan or 3-row SUV with A/C, generous luggage space, 0 deposit, and free 2nd driver.',
        breadcrumb: '7-Seater & Minivan Rental',
        highlights: [
          {
            icon: '👨‍👩‍👧‍👦',
            title: 'True 7–8 Passenger Comfort',
            text: 'Three full rows of seats with rear climate control so everyone enjoys long Georgian mountain and wine-country drives.',
          },
          {
            icon: '🧳',
            title: 'Space for Large Suitcases',
            text: 'Room for family luggage, strollers, and shopping without cramping the cabin.',
          },
          {
            icon: '👥',
            title: 'Free Second Driver (0 ₾)',
            text: 'Add a second driver to the rental agreement at no cost — ideal for group road trips.',
          },
          {
            icon: '✈️',
            title: 'Airport Pickup in KUT, TBS & BUS',
            text: 'Start together straight from the arrivals terminal with 0 deposit and no prepayment.',
          },
        ],
        faqs: [
          {
            q: 'Which 7-seater vehicles are available in Georgia?',
            a: 'Our fleet includes 7- and 8-seater minivans and 3-row SUVs such as Honda Odyssey, Toyota Sienna, Hyundai Palisade, Mazda CX-9, and Kia Sorento. All are automatic with A/C.',
          },
        ],
      },
      ru: {
        title: 'Аренда минивэна и 7-местного авто в Грузии без залога (0 ₾)',
        description:
          'Прокат 7- и 8-местных минивэнов и больших семейных кроссоверов в Грузии без залога: Honda Odyssey, Toyota Sienna, Hyundai Palisade, Mazda CX-9. Тбилиси, Батуми, Кутаиси.',
        badge: '👨‍👩‍👧‍👦 7–8 мест • Для семей и компаний',
        h1: 'Аренда минивэна и 7-местного авто в Грузии без залога',
        subtitle:
          'Путешествуете по Грузии семьёй или дружной компанией? Один просторный минивэн или 7-местный SUV выгоднее и удобнее двух машин. Залог 0 ₾, второй водитель бесплатно, безлимитный пробег.',
        breadcrumb: 'Минивэны 7 мест',
        highlights: [
          {
            icon: '👨‍👩‍👧‍👦',
            title: 'Комфорт на 7–8 человек',
            text: 'Полноценные 3 ряда сидений, кондиционер для задних пассажиров и мягкая подвеска для дальних переездов.',
          },
          {
            icon: '🧳',
            title: 'Вместительный багажник',
            text: 'Удобно размещаются большие чемоданы и детские коляски.',
          },
          {
            icon: '👥',
            title: 'Второй водитель бесплатно',
            text: 'Впишем второго водителя в договор за 0 ₾ — удобно сменять друг друга в пути.',
          },
          {
            icon: '✈️',
            title: 'Подача в любой аэропорт',
            text: 'Встретим всю вашу компанию в Кутаиси (KUT), Тбилиси (TBS) или Батуми (BUS).',
          },
        ],
        faqs: [
          {
            q: 'Какие 7-местные автомобили есть в вашем автопарке?',
            a: 'В наличии семейные минивэны и 3-рядные SUV: Honda Odyssey, Toyota Sienna, Hyundai Palisade, Mazda CX-9, Kia Sorento — все на автомате и с кондиционером.',
          },
        ],
      },
      pl: {
        title: 'Wynajem minivana 7-osobowego w Gruzji — Bez kaucji',
        description:
          'Przestronne minivany 7- i 8-osobowe w Gruzji bez kaucji (0 ₾). Idealne dla rodzin i grup znajomych — odbiór w Kutaisi, Tbilisi i Batumi.',
        badge: '👨‍👩‍👧‍👦 7+ miejsc • Dla rodzin i grup',
        h1: 'Wynajem minivana i auta 7-osobowego w Gruzji',
        subtitle:
          'Podróżujesz z rodziną lub przyjaciółmi? Wybierz wygodnego minivana lub SUV-a 7-osobowego bez kaucji i z darmowym drugim kierowcą.',
        breadcrumb: 'Minivany 7-osobowe',
      },
      de: {
        title: '7-Sitzer & Minivan mieten in Georgien — Ohne Kaution',
        description:
          'Geräumige 7- und 8-Sitzer Minivans & Familien-SUVs in Georgien ohne Kaution mieten. Perfekt für Familien und Gruppen.',
        badge: '👨‍👩‍👧‍👦 7+ Sitze • Familien & Gruppen',
        h1: '7-Sitzer & Minivan in Georgien ohne Kaution mieten',
        subtitle:
          'Viel Platz für Familie, Freunde und Gepäck — 0 ₾ Kaution, kostenloser Zweitfahrer und unbegrenzte Kilometer.',
        breadcrumb: '7-Sitzer & Minivan',
      },
      ar: {
        title: 'تأجير سيارات عائلية 7 ركاب وميني فان في جورجيا بدون تأمين',
        description:
          'استأجر سيارة عائلية 7 أو 8 مقاعد في جورجيا (ميني فان أو SUV عائلي) بدون وديعة في تبليسي وباتومي ومطار كوتايسي.',
        badge: '👨‍👩‍👧‍👦 7–8 مقاعد • للعائلات والمجموعات',
        h1: 'تأجير سيارات عائلية 7 ركاب وميني فان في جورجيا',
        subtitle:
          'مساحة واسعة للعائلة والأمتعة مع تكييف كامل وبدون وديعة (0 لاري) وسائق إضافي مجاناً.',
        breadcrumb: 'سيارات عائلية 7 ركاب',
      },
    },
  },

  'cabrio-rental-georgia': {
    slug: 'cabrio-rental-georgia',
    initialCategory: 'cabrio',
    initialCity: 'batumi',
    relatedSlugs: [
      'batumi-airport-car-rental',
      'tbilisi-airport-car-rental',
      'no-deposit-car-rental-georgia',
      'one-way-car-rental-georgia',
    ],
    copy: {
      en: {
        title: 'Convertible (Cabrio) Rental in Batumi & Georgia — Ford Mustang & More',
        description:
          'Rent a convertible cabrio in Batumi, Tbilisi or Kutaisi Airport with transparent terms and full insurance. Perfect for Black Sea coast drives and unforgettable photos.',
        badge: '☀️ Open-Top Driving • Batumi & Georgia',
        h1: 'Convertible & Cabrio Rental in Batumi and Georgia',
        subtitle:
          'Enjoy the Black Sea breeze and sunny Georgian wine valleys with the top down. Automatic convertibles with full CDW + TPL insurance, unlimited mileage, and delivery to Batumi, Tbilisi, or Kutaisi Airport.',
        breadcrumb: 'Cabrio Rental',
        highlights: [
          {
            icon: '☀️',
            title: 'Iconic Open-Top Cars',
            text: 'Well-maintained convertibles with fast folding roofs, automatic transmission, and great sound systems.',
          },
          {
            icon: '📸',
            title: 'Unforgettable Coastal & Wine Drives',
            text: 'Ideal for Batumi Boulevard, Adjara coast, Kakheti vineyards, and romantic getaways.',
          },
          {
            icon: '🛡️',
            title: 'Full Insurance Included',
            text: 'CDW + TPL coverage and unlimited mileage across Georgia.',
          },
          {
            icon: '📉',
            title: 'Multi-Day Discounts',
            text: 'Save up to 20–30% when booking for your entire holiday.',
          },
        ],
        faqs: [
          {
            q: 'Can I book a convertible in Batumi or Tbilisi in advance?',
            a: 'Yes! Convertibles are very popular from April to October, so we recommend reserving in advance (0 prepayment, free cancellation).',
          },
        ],
      },
      ru: {
        title: 'Аренда кабриолета в Батуми и Грузии — Ford Mustang и другие авто',
        description:
          'Прокат кабриолетов в Батуми, Тбилиси и Кутаиси с полной страховкой КАСКО + ОСАГО и безлимитным пробегом. Бесплатное бронирование заранее.',
        badge: '☀️ Кабриолеты • Батуми, Тбилиси, Кутаиси',
        h1: 'Аренда кабриолета в Батуми и Грузии',
        subtitle:
          'Почувствуйте ветер Чёрного моря и красоту Грузии с открытой крышей. Яркие кабриолеты на автомате, полная страховка КАСКО + ОСАГО и безлимитный пробег.',
        breadcrumb: 'Аренда кабриолета',
        highlights: [
          {
            icon: '☀️',
            title: 'Яркие кабриолеты на автомате',
            text: 'Ухоженные открытые автомобили с электроприводом крыши и отличной комплектацией.',
          },
          {
            icon: '📸',
            title: 'Идеально для побережья и фото',
            text: 'Батуми, набережная, винодельни Кахетии и живописные дороги Грузии.',
          },
          {
            icon: '🛡️',
            title: 'КАСКО + ОСАГО включены',
            text: 'Полное страхование и безлимитный пробег по всей стране.',
          },
          {
            icon: '📉',
            title: 'Скидки при аренде от 3–6 дней',
            text: 'Бронируйте на весь отпуск и экономьте до 30%.',
          },
        ],
        faqs: [
          {
            q: 'Нужно ли бронировать кабриолет заранее?',
            a: 'Да, с апреля по октябрь кабриолеты разбирают очень быстро. Забронировать можно бесплатно и без предоплаты.',
          },
        ],
      },
      pl: {
        title: 'Wynajem kabrioletu w Batumi i Gruzji — Bez przedpłaty',
        description:
          'Wypożycz kabriolet w Batumi lub Tbilisi z pełnym ubezpieczeniem i bez limitu kilometrów. Idealny nad Morze Czarne.',
        badge: '☀️ Kabriolety • Batumi i Gruzja',
        h1: 'Wynajem kabrioletu w Batumi i Gruzji',
        subtitle:
          'Poczuj klimat Gruzji z otwartym dachem. Pełne ubezpieczenie, brak przedpłaty i odbiór w Batumi, Tbilisi lub Kutaisi.',
        breadcrumb: 'Kabriolety',
      },
      de: {
        title: 'Cabrio mieten in Batumi & Georgien — Vollkasko inklusive',
        description:
          'Cabrio in Batumi oder Tiflis ohne Vorauszahlung mieten. Unbegrenzte Kilometer und Vollkasko.',
        badge: '☀️ Cabrio-Vermietung • Batumi & Georgien',
        h1: 'Cabrio mieten in Batumi und Georgien',
        subtitle:
          'Genießen Sie die Schwarzmeerküste und Kachetien offen — mit Vollkasko und unbegrenzten Kilometern.',
        breadcrumb: 'Cabrio mieten',
      },
      ar: {
        title: 'تأجير سيارات مكشوفة (كابريو) في باتومي وجورجيا',
        description:
          'استأجر سيارة مكشوفة في باتومي أو تبليسي مع تأمين شامل وكيلومترات غير محدودة.',
        badge: '☀️ سيارات مكشوفة • باتومي وجورجيا',
        h1: 'تأجير سيارات مكشوفة في باتومي وجورجيا',
        subtitle:
          'استمتع بأجواء البحر الأسود في باتومي مع سيارات مكشوفة حديثة وتأمين شامل.',
        breadcrumb: 'سيارات مكشوفة',
      },
    },
  },

  'economy-hybrid-rental-georgia': {
    slug: 'economy-hybrid-rental-georgia',
    initialHybrid: true,
    initialDuration: '6-13',
    relatedSlugs: [
      'long-term-car-rental-georgia',
      'no-deposit-car-rental-georgia',
      'kutaisi-airport-car-rental',
      'one-way-car-rental-georgia',
    ],
    copy: {
      en: {
        title: 'Economy & Hybrid Car Rental in Georgia — Save on Fuel (0 Deposit)',
        description:
          'Rent a fuel-efficient Toyota Prius, Ford Fusion Hybrid or compact hybrid in Georgia (4.5–6L/100km) with 0 deposit and unlimited mileage. Best value for long road trips.',
        badge: '⛽ 4.5–6L / 100km • Hybrid & Economy Fleet',
        h1: 'Economy & Hybrid Car Rental in Georgia — Low Fuel Cost, Zero Deposit',
        subtitle:
          'Driving 1,000–2,000 km across Georgia? Our automatic hybrid cars use nearly half the fuel of regular petrol vehicles — combined with 0 deposit, unlimited mileage, and up to 40% multi-day discounts.',
        breadcrumb: 'Economy & Hybrid Rental',
        highlights: [
          {
            icon: '⛽',
            title: 'Ultra-Low Fuel Consumption',
            text: 'Save $50–$120+ on fuel during a 7–14 day Georgia road trip with reliable Toyota, Honda, and Ford hybrids.',
          },
          {
            icon: '⚙️',
            title: 'Smooth Automatic Transmission',
            text: 'Easy, quiet driving through Tbilisi traffic, highways, and scenic countryside.',
          },
          {
            icon: '💳',
            title: '0 ₾ Deposit & Lowest Daily Rates',
            text: 'Our most budget-friendly rates with zero credit card hold and full CDW + TPL insurance.',
          },
          {
            icon: '🛣️',
            title: 'Unlimited Mileage',
            text: 'Explore Kakheti, Kutaisi, Batumi, Borjomi, and Vardzia without counting kilometers.',
          },
        ],
        faqs: [
          {
            q: 'Are hybrid cars good for a road trip across Georgia?',
            a: 'Yes! Hybrids like Toyota Prius, Toyota Camry Hybrid, and Ford Escape Hybrid are the most popular choice in Georgia thanks to 4.5–6.5L/100km fuel economy, automatic transmission, and great reliability.',
          },
        ],
      },
      ru: {
        title: 'Аренда гибрида и экономичного авто в Грузии без залога (0 ₾)',
        description:
          'Прокат экономичных гибридных авто в Грузии (Toyota Prius, Camry Hybrid, Ford Fusion Hybrid) с расходом 4.5–6 л/100 км, залогом 0 ₾ и безлимитным пробегом.',
        badge: '⛽ Расход 4.5–6 л/100 км • Гибриды и эконом',
        h1: 'Аренда гибридов и экономичных авто в Грузии без залога',
        subtitle:
          'Планируете проехать 1 000–2 000 км по Грузии? Гибридный автомобиль сэкономит вам до половины бюджета на бензин. Залог 0 ₾, автомат, кондиционер, КАСКО + ОСАГО и скидки до 40% на длительный срок.',
        breadcrumb: 'Гибриды и эконом',
        highlights: [
          {
            icon: '⛽',
            title: 'Минимальный расход топлива',
            text: '4.5–6.5 л на 100 км — ощутимая экономия на длинных маршрутах по всей стране.',
          },
          {
            icon: '⚙️',
            title: 'Плавный автомат и тишина',
            text: 'Максимальный комфорт в пробках Тбилиси и на трассах между городами.',
          },
          {
            icon: '💳',
            title: 'Лучшая цена и залог 0 ₾',
            text: 'Самые доступные тарифы в парке без блокировки средств на карте.',
          },
          {
            icon: '🛣️',
            title: 'Безлимитный пробег',
            text: 'Ездите по всей Грузии без доплат за километраж.',
          },
        ],
        faqs: [
          {
            q: 'Подходит ли гибрид для путешествия по всей Грузии?',
            a: 'Да! Гибриды (Toyota Prius, Camry Hybrid, Ford Escape Hybrid) — самый популярный выбор туристов благодаря расходу 4.5–6.5 л/100 км, надёжности и комфорту.',
          },
        ],
      },
      pl: {
        title: 'Tani wynajem aut hybrydowych w Gruzji — Bez kaucji (4.5–6L/100km)',
        description:
          'Ekonomiczne samochody hybrydowe w Gruzji bez kaucji (0 ₾) i z nielimitowanymi kilometrami. Oszczędzaj na paliwie podczas wyjazdu.',
        badge: '⛽ 4.5–6L / 100km • Hybrydy i klasa ekonomiczna',
        h1: 'Wynajem aut hybrydowych i ekonomicznych w Gruzji',
        subtitle:
          'Niskie spalanie, automatyczna skrzynia biegów, 0 ₾ kaucji i pełne ubezpieczenie na całą trasę po Gruzji.',
        breadcrumb: 'Hybrydy i Ekonomiczne',
      },
      de: {
        title: 'Günstige Hybrid-Mietwagen in Georgien — Ohne Kaution',
        description:
          'Sparsame Hybrid-Mietwagen in Georgien (4,5–6 l/100 km) ohne Kaution und mit unbegrenzten Kilometern.',
        badge: '⛽ 4,5–6 l/100 km • Hybrid & Economy',
        h1: 'Sparsame Hybrid- & Economy-Mietwagen in Georgien',
        subtitle:
          'Sparen Sie Kraftstoff auf langen Strecken durch Georgien — Automatik, 0 ₾ Kaution und Vollkasko.',
        breadcrumb: 'Hybrid & Economy',
      },
      ar: {
        title: 'تأجير سيارات اقتصادية وهجينة (هايبرد) في جورجيا بدون تأمين',
        description:
          'وفر في استهلاك الوقود مع سيارات هايبرد اقتصادية في جورجيا بدون وديعة (0 لاري) وبكيلومترات غير محدودة.',
        badge: '⛽ توفير الوقود • سيارات هايبرد واقتصادية',
        h1: 'تأجير سيارات اقتصادية وهايبرد في جورجيا بدون وديعة',
        subtitle:
          'استهلاك منخفض للوقود، ناقل حركة أوتوماتيكي، وديعة 0 لاري وتأمين شامل.',
        breadcrumb: 'سيارات هايبرد واقتصادية',
      },
    },
  },
}

export function isValidLandingSlug(slug: string): slug is SeoLandingSlug {
  return (SEO_LANDING_SLUGS as readonly string[]).includes(slug)
}

const LOCALIZED_LANDINGS: Partial<Record<Locale, Record<string, SeoLandingCopy>>> = {
  de: landingsDe as Record<string, SeoLandingCopy>,
  pl: landingsPl as Record<string, SeoLandingCopy>,
  uk: landingsUk as Record<string, SeoLandingCopy>,
  fr: landingsFr as Record<string, SeoLandingCopy>,
  it: landingsIt as Record<string, SeoLandingCopy>,
  tr: landingsTr as Record<string, SeoLandingCopy>,
  ar: landingsAr as Record<string, SeoLandingCopy>,
  fa: landingsFa as Record<string, SeoLandingCopy>,
}

export function getLandingCopy(slug: SeoLandingSlug, locale: Locale): SeoLandingCopy {
  const cfg = SEO_LANDINGS[slug]
  if (locale === 'en') return cfg.copy.en
  if (locale === 'ru') return cfg.copy.ru
  const localized = LOCALIZED_LANDINGS[locale]?.[slug]
  if (localized) return localized
  return cfg.copy.en
}
