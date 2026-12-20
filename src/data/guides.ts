import type { Locale } from '@/i18n/config'

export const GUIDE_SLUGS = ['7-day-georgia-road-trip-kutaisi'] as const
export type GuideSlug = (typeof GUIDE_SLUGS)[number]

export interface RouteDayItem {
  days: string
  title: string
  details: string
}

export interface RouteVariant {
  id: string
  badge: string
  name: string
  bestFor: string
  recommendedCar: string
  approxKm: string
  seasonNote?: string
  days: RouteDayItem[]
}

export interface GuideCopy {
  title: string
  description: string
  h1: string
  badge: string
  subtitle: string
  readTime: string
  intro: string
  variantsHeading: string
  variants: RouteVariant[]
  comparisonHeading: string
  tipsHeading: string
  tips: { icon: string; title: string; text: string }[]
  carsHeading: string
  carsSubtitle: string
  faqs: { q: string; a: string }[]
  breadcrumb: string
}

export interface GuideArticle {
  slug: GuideSlug
  publishedAt: string
  updatedAt: string
  heroImage: string
  recommendedCarSlugs: string[]
  relatedLandingSlugs: string[]
  copy: {
    en: GuideCopy
    ru: GuideCopy
    pl?: Partial<GuideCopy>
    de?: Partial<GuideCopy>
    ar?: Partial<GuideCopy>
  }
}

export const GUIDE_ARTICLES: Record<GuideSlug, GuideArticle> = {
  '7-day-georgia-road-trip-kutaisi': {
    slug: '7-day-georgia-road-trip-kutaisi',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    heroImage: '/images/hero-georgia.jpg',
    recommendedCarSlugs: [
      'toyota-prius',
      'ford-escape-2010',
      'subaru-forester-2016',
      'hyundai-palisade',
    ],
    relatedLandingSlugs: [
      'kutaisi-airport-car-rental',
      '4x4-suv-rental-georgia',
      'one-way-car-rental-georgia',
      'no-deposit-car-rental-georgia',
    ],
    copy: {
      ru: {
        title: '7-дневный автотур по Грузии из аэропорта Кутаиси (KUT) — 4 готовых маршрута',
        description:
          '4 проверенных маршрута на 7 дней по Грузии на машине из аэропорта Кутаиси: Тбилиси, Кахетия, Казбеги, Сванетия, Батуми, Годердзи, Вардзиа, Боржоми и каньоны Мартвили и Окаце.',
        badge: '🗺️ Гид по маршрутам • Из аэропорта Кутаиси (KUT)',
        h1: '7 дней по Грузии на машине из аэропорта Кутаиси: 4 готовых маршрута',
        subtitle:
          'Прилетаете в Международный аэропорт Кутаиси (KUT) и хотите увидеть максимум за одну неделю? Мы собрали 4 реальных маршрута по дням — от классики (Тбилиси + винодельни Кахетии + Казбеги) до диких гор Сванетии, моря в Батуми и пещерного города Вардзиа.',
        readTime: '7 мин чтения',
        breadcrumb: '7-дневный тур из Кутаиси',
        intro:
          'Аэропорт Кутаиси (KUT) расположен идеально в центре западной Грузии: отсюда одинаково удобно ехать и к морю в Батуми, и в высокогорную Сванетию, и в сторону Тбилиси, Казбеги и Кахетии. Если забрать автомобиль сразу у терминала прилёта (мы встречаем рейсы 24/7, без залога 0 ₾ и без предоплаты), за 7 дней вы спокойно проедете самые красивые локации страны без привязки к маршруткам и дорогим экскурсиям.',
        variantsHeading: '4 проверенных варианта маршрута на 7 дней из Кутаиси',
        variants: [
          {
            id: 'classic',
            badge: 'Вариант 1 • Хит для первой поездки',
            name: 'Тбилиси, винодельни Кахетии, горы Гудаури/Казбеги и каньоны',
            bestFor: 'Для первого знакомства с Грузией: город, вино, горы и природа в одном туре',
            recommendedCar: 'Гибрид / седан или кроссовер',
            approxKm: '~1 050 км',
            days: [
              {
                days: 'Дни 1–2',
                title: 'Аэропорт Кутаиси (KUT) → Тбилиси (2 дня)',
                details:
                  'Забираете машину в аэропорту и едете по скоростной трассе в Тбилиси (~3–3.5 часа). Два дня на прогулки по Старому городу, серные бани, рестораны, винные бары и вечернюю атмосферу столицы.',
              },
              {
                days: 'День 3',
                title: 'Кахетия — винный край (1 день)',
                details:
                  'Поездка по Алазанской долине: Сигнахи («город любви»), Телави, лучшие винодельни с дегустациями, панорамные виноградники и стильные винные отели. Совет: впишите второго водителя в договор бесплатно (0 ₾).',
              },
              {
                days: 'Дни 4–5',
                title: 'Гудаури и Казбеги / Степанцминда (2 дня)',
                details:
                  'Легендарная Военно-Грузинская дорога: крепость Ананури, Жинвальское водохранилище, Арка Дружбы народов, горнолыжный курорт Гудаури (зимой) и подъём к Троицкой церкви в Гергети с видом на Казбек.',
              },
              {
                days: 'День 6',
                title: 'Каньоны Мартвили, Окаце, пещера Прометея и Цхалтубо (1 день)',
                details:
                  'Возвращение на запад Грузии: бирюзовый каньон Мартвили (катание на лодках), подвесная тропа каньона Окаце, сталактитовая пещера Прометея и атмосферные заброшенные советские санатории Цхалтубо.',
              },
              {
                days: 'День 7',
                title: 'Спокойный возврат авто в аэропорту Кутаиси (KUT)',
                details:
                  'От Цхалтубо и Кутаиси до терминала всего 20–30 минут езды — без спешки и риска опоздать на рейс.',
              },
            ],
          },
          {
            id: 'svaneti',
            badge: 'Вариант 2 • Максимум гор',
            name: 'Сванетия (Местиа), каньоны и Тбилиси',
            bestFor: 'Для любителей высокогорья, треккинга и сванских башен',
            recommendedCar: 'Кроссовер / внедорожник 4x4 (AWD)',
            approxKm: '~1 150 км',
            days: [
              {
                days: 'Дни 1–3',
                title: 'Аэропорт Кутаиси (KUT) → Сванетия / Местиа (3 дня)',
                details:
                  'Живописная дорога мимо Ингурской ГЭС в сердце Верхней Сванетии (~4.5 часа). Три дня на древние сванские башни, канатные дороги Хацвали и Тетнулди, ледник Чалаади и поездку в высокогорное село Ушгули.',
              },
              {
                days: 'День 4',
                title: 'Каньон Мартвили, каньон Окаце и пещера Прометея (1 день)',
                details:
                  'По пути из Сванетии заезжаете в главные природные чудеса Имеретии и Самегрело — все точки расположены компактно рядом друг с другом.',
              },
              {
                days: 'Дни 5–7',
                title: 'Тбилиси (2–3 дня) → вылет из Кутаиси или Тбилиси',
                details:
                  'Финальные 2–3 дня в столице: гастрономия, Мцхета, Старый город. Если ваш обратный рейс из Тбилиси — сдать авто можно прямо там бесплатно (0 ₾ по предварительному согласованию).',
              },
            ],
          },
          {
            id: 'batumi-goderdzi',
            badge: 'Вариант 3 • Море + перевал + столица',
            name: 'Батуми, перевал Годердзи, Ахалцихе и Тбилиси',
            bestFor: 'Для тех, кто хочет совместить Чёрное море, горную Аджарию и Тбилиси',
            recommendedCar: 'Внедорожник / кроссовер 4x4 (AWD)',
            approxKm: '~1 000 км',
            seasonNote:
              'Важно: участок перевала Годердзи в сторону Ахалцихе комфортно проходим на 4x4 с мая по ноябрь; зимой дорога через сам перевал может закрываться из-за глубокого снега (тогда в Годердзи едут со стороны Батуми как на горнолыжный курорт).',
            days: [
              {
                days: 'Дни 1–2',
                title: 'Кутаиси (KUT) → Батуми (2 дня)',
                details:
                  'Всего ~2–2.5 часа до Чёрного моря. Набережная Батуми, Ботанический сад, водопад Махунцети, мост царицы Тамары и аджарские хачапури.',
              },
              {
                days: 'Дни 3–4',
                title: 'Горная Аджария и курорт Годердзи (2 дня)',
                details:
                  'Подъём в альпийскую часть Аджарии: сосновые леса, панорамные виды, Зелёное озеро (летом) или катание на лыжах/сноуборде без толп (зимой).',
              },
              {
                days: 'День 5',
                title: 'Ахалцихе и крепость Рабат (1 день)',
                details:
                  'Спуск с перевала в исторический город Ахалцихе, прогулка по грандиозной средневековой крепости Рабат (при желании — короткий заезд в пещерный город Вардзиа).',
              },
              {
                days: 'Дни 6–7',
                title: 'Тбилиси (1–2 дня) → возврат в аэропорт Кутаиси (KUT)',
                details:
                  'Завершение маршрута в столице и обратный переезд по автобану в аэропорт Кутаиси к вашему вылету.',
              },
            ],
          },
          {
            id: 'grand-ring',
            badge: 'Вариант 4 • Большое кольцо',
            name: 'Казбеги, Гудаури, Тбилиси, Вардзиа, Ахалцихе и Боржоми',
            bestFor: 'Для ценителей истории, крепостей, гор и термальных источников',
            recommendedCar: 'Кроссовер или экономичный гибрид',
            approxKm: '~1 100 км',
            days: [
              {
                days: 'Дни 1–2',
                title: 'Кутаиси (KUT) → Гудаури и Казбеги (2 дня)',
                details:
                  'Сразу в горы Большого Кавказа по Военно-Грузинской дороге: Ананури, перевал, Гудаури и рассвет с видом на вершину Казбек.',
              },
              {
                days: 'Дни 3–4',
                title: 'Тбилиси и Мцхета (2 дня)',
                details:
                  'Древняя столица Мцхета и монастырь Джвари по пути, затем 2 насыщенных дня в Тбилиси.',
              },
              {
                days: 'День 5',
                title: 'Пещерный город Вардзиа и Ахалцихе (1 день)',
                details:
                  'Поездка на юг Грузии вдоль живописного каньона Куры к высеченному в скале монастырю XII века Вардзиа и ночёвка у крепости Рабат в Ахалцихе.',
              },
              {
                days: 'День 6',
                title: 'Боржоми (1 день)',
                details:
                  'Отдых в хвойном курорте Боржоми: Центральный парк, минеральная вода прямо из источника и открытые серные бассейны в лесу.',
              },
              {
                days: 'День 7',
                title: 'Боржоми → аэропорт Кутаиси (KUT)',
                details:
                  'Комфортный переезд (~2.5 часа) прямо к терминалу вылета и быстрая сдача автомобиля.',
              },
            ],
          },
        ],
        comparisonHeading: 'Какой вариант выбрать? Краткое сравнение',
        tipsHeading: 'Полезные советы перед стартом из аэропорта Кутаиси (KUT)',
        tips: [
          {
            icon: '✈️',
            title: 'Ночные рейсы Wizz Air — не проблема',
            text: 'Многие рейсы из Польши, Германии, Италии, Франции и ОАЭ прилетают в Кутаиси ночью. Мы встречаем у терминала 24/7 по номеру рейса — ждать утра не нужно.',
          },
          {
            icon: '💳',
            title: 'Залог 0 ₾ и скидка -20% на 7 дней',
            text: 'На 6–13 дней автоматически действует скидка ~20%. Бронирование заранее бесплатно, без предоплаты и без блокировки средств на карте.',
          },
          {
            icon: '⇄',
            title: 'Улетаете из Тбилиси или Батуми?',
            text: 'Не обязательно возвращаться в Кутаиси — возврат автомобиля в другом городе доступен за 0 ₾ при согласовании во время бронирования.',
          },
          {
            icon: '⛽',
            title: 'Экономия на топливе и второй водитель',
            text: 'Для маршрутов по асфальту (Варианты 1 и 4) гибрид расходует всего 4.5–6 л/100 км. Второй водитель вписывается в договор бесплатно (0 ₾).',
          },
        ],
        carsHeading: 'Рекомендуемые авто на 7 дней из аэропорта Кутаиси',
        carsSubtitle:
          'Цены ниже указаны с учётом скидки на 6–13 дней. Залог 0 ₾, полная страховка КАСКО + ОСАГО и безлимитный пробег включены.',
        faqs: [
          {
            q: 'Сколько часов ехать от аэропорта Кутаиси (KUT) до Тбилиси, Батуми и Сванетии?',
            a: 'До Батуми — около 2–2.5 часов, до Тбилиси — 3–3.5 часа по скоростной трассе, до Местии (Сванетия) — 4.5–5 часов. До каньонов Мартвили/Окаце и пещеры Прометея — всего 30–50 минут.',
          },
          {
            q: 'Нужен ли полный привод 4x4 для 7-дневного маршрута из Кутаиси?',
            a: 'Для Варианта 1 (Тбилиси, Кахетия, Казбеги, каньоны) и Варианта 4 летом подойдёт любой седан или гибрид. Для Сванетии (Вариант 2), перевала Годердзи (Вариант 3) и любых зимних поездок в Гудаури мы рекомендуем кроссовер 4x4 / AWD.',
          },
          {
            q: 'Можно ли забрать машину в аэропорту Кутаиси, а вернуть в Тбилиси или Батуми?',
            a: 'Да! Межгородской возврат между Кутаиси (KUT), Тбилиси и Батуми стоит 0 ₾ при предварительном согласовании.',
          },
        ],
      },

      en: {
        title: '7-Day Georgia Road Trip from Kutaisi Airport (KUT) — 4 Ready Itineraries',
        description:
          '4 local-tested 7-day Georgia road trip itineraries starting at Kutaisi Airport (KUT): Tbilisi, Kakheti wineries, Gudauri & Kazbegi, Svaneti, Batumi, Goderdzi, Vardzia, Borjomi & canyons.',
        badge: '🗺️ Road Trip Guide • Starting from Kutaisi Airport (KUT)',
        h1: '7-Day Georgia Road Trip from Kutaisi Airport (KUT): 4 Proven Itineraries',
        subtitle:
          'Flying into Kutaisi International Airport (KUT) on Wizz Air or another international flight? Here are 4 realistic, day-by-day 7-day self-drive itineraries — from Tbilisi, Kakheti wineries & Kazbegi to wild Svaneti, Black Sea Batumi, and Vardzia cave city.',
        readTime: '7 min read',
        breadcrumb: '7-Day Kutaisi Road Trip',
        intro:
          'Kutaisi International Airport (KUT) sits right in the sweet spot of western Georgia: you can easily reach the Black Sea in Batumi, the high Caucasus peaks of Svaneti, or head east to Tbilisi, Kazbegi, and Kakheti wine country. Picking up a rental car directly outside KUT terminal (we offer 24/7 meet & greet for all day and night flights with 0 ₾ deposit and no credit card hold) lets you cover Georgia’s highlights in 7 days at your own pace.',
        variantsHeading: '4 Best 7-Day Georgia Road Trip Routes from Kutaisi Airport',
        variants: [
          {
            id: 'classic',
            badge: 'Route 1 • Best for First-Timers',
            name: 'Tbilisi, Kakheti Wineries, Gudauri/Kazbegi Mountains & Canyons',
            bestFor: 'First trip to Georgia: city life, wine valley, high mountains & canyons in one week',
            recommendedCar: 'Hybrid / Sedan or SUV',
            approxKm: '~1,050 km',
            days: [
              {
                days: 'Days 1–2',
                title: 'Kutaisi Airport (KUT) → Tbilisi (2 days)',
                details:
                  'Pick up your car outside KUT terminal and drive the highway to Tbilisi (~3–3.5 hrs). Spend two days exploring the Old Town, sulfur baths, Georgian restaurants, wine bars, and nightlife.',
              },
              {
                days: 'Day 3',
                title: 'Kakheti Wine Region (1 day)',
                details:
                  'Drive through the Alazani Valley: Sighnaghi, Telavi, family and boutique wineries, scenic vineyards, and wine resorts. Tip: add a 2nd driver to your rental contract for free (0 ₾).',
              },
              {
                days: 'Days 4–5',
                title: 'Gudauri & Kazbegi / Stepantsminda (2 days)',
                details:
                  'Drive the iconic Georgian Military Highway: Ananuri Fortress, Zhinvali Reservoir, Friendship Monument, Gudauri ski resort (in winter), and Gergeti Trinity Church beneath Mount Kazbek.',
              },
              {
                days: 'Day 6',
                title: 'Martvili Canyon, Okatse Canyon, Prometheus Cave & Tskaltubo (1 day)',
                details:
                  'Head west for turquoise Martvili Canyon (boat ride), the dramatic skywalk at Okatse Canyon, Prometheus Cave, and the famous abandoned Soviet sanatoriums of Tskaltubo.',
              },
              {
                days: 'Day 7',
                title: 'Relaxed Return at Kutaisi Airport (KUT)',
                details:
                  'Only a 20–30 minute drive from Tskaltubo/Kutaisi straight to KUT departures — zero stress before your flight.',
              },
            ],
          },
          {
            id: 'svaneti',
            badge: 'Route 2 • High Caucasus Adventure',
            name: 'Svaneti (Mestia), Canyons & Tbilisi',
            bestFor: 'Mountain lovers, hikers, and photographers seeking dramatic alpine scenery',
            recommendedCar: '4x4 / AWD SUV',
            approxKm: '~1,150 km',
            days: [
              {
                days: 'Days 1–3',
                title: 'Kutaisi Airport (KUT) → Svaneti / Mestia (3 days)',
                details:
                  'Scenic mountain drive past Enguri Dam into Upper Svaneti (~4.5 hrs). Three days for medieval Svan stone towers, Hatsvali & Tetnuldi cable cars, Chalaadi Glacier, and Ushguli.',
              },
              {
                days: 'Day 4',
                title: 'Martvili Canyon, Okatse Canyon & Prometheus Cave (1 day)',
                details:
                  'Descend from the mountains straight into western Georgia’s top canyons and caves — all clustered conveniently along your route.',
              },
              {
                days: 'Days 5–7',
                title: 'Tbilisi (2–3 days) → Fly out of Kutaisi or Tbilisi',
                details:
                  'Wrap up with 2–3 days in Tbilisi (food, Old Town, Mtskheta). Flying home from Tbilisi? Enjoy free one-way drop-off (0 ₾ when arranged in advance).',
              },
            ],
          },
          {
            id: 'batumi-goderdzi',
            badge: 'Route 3 • Sea + Alpine Pass + Capital',
            name: 'Batumi, Goderdzi Pass, Akhaltsikhe & Tbilisi',
            bestFor: 'Travelers who want Black Sea beaches, Adjara mountains, and historic fortresses',
            recommendedCar: '4x4 / AWD SUV',
            approxKm: '~1,000 km',
            seasonNote:
              'Seasonal note: The Goderdzi Pass road toward Akhaltsikhe is best driven in a 4x4 from May to November. In winter, heavy snow can close the pass through-road (though Goderdzi ski resort stays accessible from the Batumi side).',
            days: [
              {
                days: 'Days 1–2',
                title: 'Kutaisi Airport (KUT) → Batumi (2 days)',
                details:
                  'Just 2–2.5 hours to the Black Sea coast. Batumi Boulevard, Botanical Garden, Makhuntseti Waterfall, and authentic Adjarian khachapuri.',
              },
              {
                days: 'Days 3–4',
                title: 'Adjara Mountains & Goderdzi Resort (2 days)',
                details:
                  'Climb into alpine Adjara: pine forests, panoramic ridges, Green Lake (summer), or uncrowded skiing/snowboarding (winter).',
              },
              {
                days: 'Day 5',
                title: 'Akhaltsikhe & Rabati Fortress (1 day)',
                details:
                  'Cross into historic Samtskhe-Javakheti to explore the sprawling medieval Rabati Castle (with an optional side trip to Vardzia cave monastery).',
              },
              {
                days: 'Days 6–7',
                title: 'Tbilisi (1–2 days) → Return to Kutaisi Airport (KUT)',
                details:
                  'Spend your final 1–2 days in Tbilisi before an easy highway drive back to Kutaisi Airport.',
              },
            ],
          },
          {
            id: 'grand-ring',
            badge: 'Route 4 • Grand Cultural Loop',
            name: 'Kazbegi, Gudauri, Tbilisi, Vardzia, Akhaltsikhe & Borjomi',
            bestFor: 'History buffs, scenic valley drives, and thermal springs',
            recommendedCar: 'SUV or Fuel-Efficient Hybrid',
            approxKm: '~1,100 km',
            days: [
              {
                days: 'Days 1–2',
                title: 'Kutaisi Airport (KUT) → Gudauri & Kazbegi (2 days)',
                details:
                  'Head straight for the Greater Caucasus along the Georgian Military Highway: Ananuri Fortress, Cross Pass, Gudauri, and views of Mount Kazbek.',
              },
              {
                days: 'Days 3–4',
                title: 'Tbilisi & Mtskheta (2 days)',
                details:
                  'Stop at UNESCO-listed Jvari Monastery and ancient Mtskheta before two full days in Tbilisi.',
              },
              {
                days: 'Day 5',
                title: 'Vardzia Cave Monastery & Akhaltsikhe (1 day)',
                details:
                  'Drive south along the dramatic Kura River gorge to the 12th-century cave city of Vardzia, staying overnight near Rabati Fortress in Akhaltsikhe.',
              },
              {
                days: 'Day 6',
                title: 'Borjomi Mineral Park (1 day)',
                details:
                  'Unwind in pine-covered Borjomi: taste natural mineral water at the source and soak in the open-air forest sulfur pools.',
              },
              {
                days: 'Day 7',
                title: 'Borjomi → Kutaisi Airport (KUT)',
                details:
                  'A smooth 2.5-hour drive back to Kutaisi Airport terminal for a fast 10-minute car drop-off.',
              },
            ],
          },
        ],
        comparisonHeading: 'Which 7-Day Route Should You Choose?',
        tipsHeading: 'Practical Tips for Starting Your Road Trip at Kutaisi Airport (KUT)',
        tips: [
          {
            icon: '✈️',
            title: 'Night Wizz Air Arrivals Covered 24/7',
            text: 'Many flights from Poland, Germany, Italy, France, Austria, and Abu Dhabi land at KUT at 2–4 AM. We track your flight and hand over the car right outside the terminal 24/7.',
          },
          {
            icon: '💳',
            title: '0 ₾ Deposit & Automatic -20% Weekly Discount',
            text: 'Rentals of 6–13 days automatically get ~20% off. Early booking is free with 0 prepayment and no credit card hold.',
          },
          {
            icon: '⇄',
            title: 'Flying Out of Tbilisi or Batumi?',
            text: 'No need to loop back to Kutaisi — one-way drop-off in Tbilisi or Batumi is 0 ₾ when arranged during booking.',
          },
          {
            icon: '⛽',
            title: 'Save on Fuel + Free 2nd Driver',
            text: 'For paved itineraries (Routes 1 & 4), a hybrid uses just 4.5–6L/100km. Adding a second driver is completely free (0 ₾).',
          },
        ],
        carsHeading: 'Recommended Cars for a 7-Day Trip from Kutaisi Airport',
        carsSubtitle:
          'Rates below already include the 6–13 day discount. 0 ₾ deposit, full CDW + TPL insurance, and unlimited mileage included.',
        faqs: [
          {
            q: 'How long is the drive from Kutaisi Airport (KUT) to Tbilisi, Batumi, and Svaneti?',
            a: 'Batumi is ~2–2.5 hours away, Tbilisi is ~3–3.5 hours via highway, and Mestia (Svaneti) is ~4.5–5 hours. Martvili Canyon, Okatse Canyon, and Prometheus Cave are only 30–50 minutes from Kutaisi Airport.',
          },
          {
            q: 'Do I need a 4x4 SUV for a 7-day Georgia road trip from Kutaisi?',
            a: 'For Route 1 (Tbilisi, Kakheti, Kazbegi, canyons) and Route 4 in summer, a regular sedan or hybrid is great. For Svaneti (Route 2), Goderdzi Pass (Route 3), or winter trips to Gudauri, we recommend an AWD / 4x4 SUV.',
          },
          {
            q: 'Can I pick up at Kutaisi Airport and drop off in Tbilisi or Batumi?',
            a: 'Yes! One-way car rental between Kutaisi Airport (KUT), Tbilisi, and Batumi is 0 ₾ when agreed during booking.',
          },
        ],
      },

      pl: {
        title: '7 dni w Gruzji samochodem z lotniska Kutaisi (KUT) — 4 gotowe trasy',
        description:
          '4 sprawdzone 7-dniowe trasy po Gruzji autem z lotniska Kutaisi (Wizz Air): Tbilisi, winnice Kachetii, Kazbegi, Swanetia, Batumi, Goderdzi, Wardzia i kaniony Martwili oraz Okace.',
        badge: '🗺️ Przewodnik po trasach • Start z lotniska Kutaisi (KUT)',
        h1: '7 dni w Gruzji samochodem z lotniska Kutaisi: 4 gotowe trasy',
        subtitle:
          'Przylatujesz Wizz Air do Kutaisi (KUT) i planujesz tydzień w Gruzji? Przygotowaliśmy 4 konkretne trasy dzień po dniu — od klasycznej (Tbilisi + Kachetia + Kazbegi + kaniony) po dziką Swanetię, Batumi i skalne miasto Wardzia.',
        readTime: '7 min czytania',
        breadcrumb: '7 dni z Kutaisi — trasy',
      },

      de: {
        title: '7 Tage Georgien Roadtrip ab Flughafen Kutaissi (KUT) — 4 Routen',
        description:
          '4 erprobte 7-Tage-Routen mit dem Mietwagen ab Flughafen Kutaissi (KUT): Tiflis, Kachetien Weingüter, Kasbegi, Swanetien, Batumi, Goderdzi, Wardsia und Martwili-Canyon.',
        badge: '🗺️ Routen-Guide • Ab Flughafen Kutaissi (KUT)',
        h1: '7 Tage Georgien Roadtrip ab Flughafen Kutaissi: 4 fertige Routen',
        subtitle:
          'Sie landen am Flughafen Kutaissi (KUT) und möchten in einer Woche das Beste von Georgien erleben? Hier sind 4 realistische 7-Tage-Routen für Selbstfahrer — ohne Kaution (0 ₾) und mit 24/7 Übergabe am Terminal.',
        readTime: '7 Min. Lesezeit',
        breadcrumb: '7 Tage ab Kutaissi',
      },

      ar: {
        title: 'برنامج سياحي 7 أيام في جورجيا بالسيارة من مطار كوتايسي (KUT) — 4 مسارات',
        description:
          '4 مسارات مجربة لمدة 7 أيام بالسيارة في جورجيا من مطار كوتايسي: تبليسي، كاخيتي، غودوري وكازبيجي، سفانيتي، باتومي، غوديردزي، فاردزيا وبورجومي.',
        badge: '🗺️ دليل المسارات • من مطار كوتايسي (KUT)',
        h1: 'رحلة 7 أيام في جورجيا بالسيارة من مطار كوتايسي: 4 مسارات جاهزة',
        subtitle:
          'هل تصل إلى مطار كوتايسي الدولي (KUT)؟ إليك 4 برامج سياحية يومية جاهزة لمدة أسبوع بالسيارة في جورجيا بدون وديعة (0 لاري) ومع استلام 24/7 في المطار.',
        readTime: '7 دقائق قراءة',
        breadcrumb: 'برنامج 7 أيام من كوتايسي',
      },
    },
  },
}

export function isValidGuideSlug(slug: string): slug is GuideSlug {
  return (GUIDE_SLUGS as readonly string[]).includes(slug)
}

export function getGuideCopy(slug: GuideSlug, locale: Locale): GuideCopy {
  const article = GUIDE_ARTICLES[slug]
  const base = locale === 'ru' || locale === 'uk' ? article.copy.ru : article.copy.en
  const override = article.copy[locale as keyof typeof article.copy]
  if (!override) return base
  return {
    ...base,
    ...override,
    variants: override.variants || base.variants,
    tips: override.tips || base.tips,
    faqs: override.faqs || base.faqs,
  }
}
