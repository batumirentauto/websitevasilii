import type { Locale } from '@/i18n/config'
import guidesDe from '@/data/locales/guides/de.json'
import guidesPl from '@/data/locales/guides/pl.json'
import guidesUk from '@/data/locales/guides/uk.json'
import guidesFr from '@/data/locales/guides/fr.json'
import guidesIt from '@/data/locales/guides/it.json'
import guidesTr from '@/data/locales/guides/tr.json'
import guidesAr from '@/data/locales/guides/ar.json'
import guidesFa from '@/data/locales/guides/fa.json'

export const GUIDE_SLUGS = [
  '7-day-georgia-road-trip-kutaisi',
  'rent-car-georgia-without-credit-card',
  'best-natural-qvevri-wineries-georgia',
  'things-to-do-batumi-winter',
  'georgia-driving-rules-tolls-parking-fines',
] as const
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

export interface GuideSection {
  id: string
  badge?: string
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  callout?: string
}

export interface ComparisonTableData {
  headers: [string, string, string]
  rows: [string, string, string][]
}

export interface GuideCopy {
  title: string
  description: string
  h1: string
  badge: string
  subtitle: string
  readTime: string
  intro: string
  variantsHeading?: string
  variants?: RouteVariant[]
  sections?: GuideSection[]
  comparisonHeading?: string
  comparisonTable?: ComparisonTableData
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

  'rent-car-georgia-without-credit-card': {
    slug: 'rent-car-georgia-without-credit-card',
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    heroImage: '/images/hero-georgia.jpg',
    recommendedCarSlugs: [
      'toyota-prius',
      'ford-escape-2010',
      'subaru-forester-2016',
      'toyota-camry',
    ],
    relatedLandingSlugs: [
      'no-deposit-car-rental-georgia',
      'kutaisi-airport-car-rental',
      'tbilisi-airport-car-rental',
      'one-way-car-rental-georgia',
    ],
    copy: {
      en: {
        title: 'How to Rent a Car in Georgia Without a Credit Card or Deposit (2026 Guide)',
        description:
          'Complete guide to renting a car in Georgia with 0 ₾ deposit and no credit card. Pay in cash, debit card, or bank transfer on pickup in Kutaisi Airport, Tbilisi & Batumi.',
        badge: '💳 Zero Deposit Guide • No Credit Card Required',
        h1: 'How to Rent a Car in Georgia Without a Credit Card or Deposit',
        subtitle:
          'Don’t have a credit card — or don’t want €500–€1,500 frozen on your account for weeks? Here is how to safely book a car in Georgia in advance with 0 ₾ deposit, zero prepayment, and full CDW + TPL insurance.',
        readTime: '6 min read',
        breadcrumb: 'Rent Without Credit Card',
        intro:
          'Many travelers arriving in Tbilisi, Kutaisi Airport (KUT), or Batumi are surprised when international rental desks reject their debit cards or try to freeze €800–€1,500 as a security deposit. The good news: in Georgia, you do not need a credit card to rent a reliable, fully insured car. Trusted local fleets like VASILII RENT offer 0 ₾ deposit, free advance reservation with 0 prepayment, and flexible payment in cash (GEL, USD, EUR), debit card, or bank transfer when you pick up the keys.',
        comparisonHeading: 'International Chains vs. Local Zero-Deposit Rental in Georgia',
        comparisonTable: {
          headers: ['Rental Condition', 'International Chains (Airports)', 'VASILII RENT (Local Georgia Fleet)'],
          rows: [
            ['Security deposit', '€500–€1,500 blocked on credit card', '0 ₾ on most cars (no card hold)'],
            ['Credit card required?', 'Mandatory (debit cards often refused)', 'No — pay by cash, debit card, or transfer'],
            ['Prepayment & cancellation', 'Upfront payment or cancellation fees', '0 ₾ prepayment • Free cancellation'],
            ['Insurance (CDW + TPL)', 'Basic with high excess; +€25–40/day upsell', 'Full CDW + TPL included (0 ₾ deductible for 2+ yrs exp.)'],
            ['Second driver', '€5–€10 per day extra', 'Free in contract (0 ₾)'],
            ['One-way return (KUT / TBS / BUS)', '$80–$150 surcharge', 'Free (0 ₾) when arranged in advance'],
          ],
        },
        sections: [
          {
            id: 'why-chains-require-credit-card',
            badge: 'Step 1 • Know the Catch',
            heading: 'Why Airport Chains Demand a Credit Card (and Reject Debit Cards)',
            paragraphs: [
              'Global franchises (Hertz, Sixt, Avis, Enterprise, Europcar) rely on automated credit-card pre-authorizations to freeze €500–€1,500 for potential scratches, traffic fines, or fuel differences. Even if your debit card has plenty of money, many counters refuse it on arrival — leaving travelers stuck at 3:00 AM after a Wizz Air flight.',
              'Worse, after you return the car in perfect condition, banks often take 14 to 30 days to release the blocked deposit.',
            ],
            callout:
              'If you book through a global aggregator, always read the fine print under "Payment & Deposit": a cheap headline rate of €18/day often hides a €1,000 credit-card hold or mandatory €30/day counter insurance.',
          },
          {
            id: 'how-to-book-step-by-step',
            badge: 'Step 2 • 4 Easy Steps',
            heading: 'How to Book a Zero-Deposit Car in Georgia Before Your Trip',
            paragraphs: [
              'Booking directly with a transparent local rental takes 2 minutes and requires zero upfront payment:',
            ],
            bullets: [
              '1. Choose your car class & trip length: pick an economy hybrid for Tbilisi/Kakheti, a 4x4 SUV for Svaneti/Kazbegi, or a 7-seater minivan for families. Rentals of 6–13 days automatically save ~20%, and 14–29 days save ~30%.',
              '2. Reserve for free via WhatsApp or Telegram: send your arrival/departure dates, pickup location (Kutaisi Airport KUT, Tbilisi TBS, or Batumi BUS), and flight number. No credit card details or prepayment are needed.',
              '3. Meet & inspect on arrival (24/7 at Kutaisi Airport): inspect the car together with our manager, verify the full CDW + TPL insurance, and sign a clear contract.',
              '4. Pay on pickup in your preferred way: cash (GEL, USD, or EUR), debit card, credit card, or bank transfer — with 0 ₾ deposit.',
            ],
          },
          {
            id: 'documents-and-requirements',
            badge: 'Step 3 • Documents',
            heading: 'What Documents Do You Need Instead of a Credit Card?',
            paragraphs: [
              'Without a credit card hold, the paperwork is simple and fast (about 10 minutes at handover):',
            ],
            bullets: [
              'Original physical driver’s license (mandatory in Georgia for foreign drivers — digital/phone copies or photos are not accepted by Georgian police).',
              'Valid passport.',
              'Minimum driver age: 21 years old. Driving experience from 0 years (drivers with 2+ years of experience get 0 ₾ insurance deductible; under 2 years have a transparent 3–5% deductible).',
            ],
            callout:
              'Licenses written in Latin script (EU, UK, US, Canada, Australia, UAE, Israel, CIS with Latin transliteration) are valid in Georgia without an International Driving Permit. If your license has no Latin characters, bring an IDP alongside the original.',
          },
          {
            id: 'red-flags',
            badge: 'Step 4 • Stay Safe',
            heading: '4 Things to Check Before Booking Any "No Deposit" Car in Georgia',
            bullets: [
              'Is full CDW + TPL insurance actually included? Some private owners offer "no deposit" but have zero comprehensive insurance — meaning you pay out of pocket for any damage.',
              'Is mileage truly unlimited? A 7-day Georgia road trip easily covers 1,000–1,300 km.',
              'Is there a 24/7 replacement guarantee? If a technical issue happens in Kazbegi or Batumi, a real fleet provides a replacement car so your trip continues.',
              'Are airport handover fees transparent? At Kutaisi Airport (KUT), handover is directly at the terminal 24/7; in Tbilisi, base pickup is free and TBS airport delivery is a fixed 30 ₾ day / 50 ₾ night.',
            ],
          },
        ],
        tipsHeading: 'Why Foreign Travelers Book Directly With VASILII RENT',
        tips: [
          {
            icon: '🚫',
            title: '0 ₾ Deposit & 0 ₾ Prepayment',
            text: 'Lock in your car 1–3 months before your trip without entering a credit card. Free cancellation if your flight changes.',
          },
          {
            icon: '🛡️',
            title: 'Full CDW + TPL Insurance Included',
            text: 'Transparent coverage with 0 ₾ deductible for drivers with 2+ years of experience — no aggressive counter upsells.',
          },
          {
            icon: '⇄',
            title: 'Free One-Way Between Cities (0 ₾)',
            text: 'Pick up at Kutaisi Airport (KUT) and return in Tbilisi or Batumi (or vice versa) with zero intercity surcharge when pre-arranged.',
          },
          {
            icon: '⏱️',
            title: 'Free +1 Hour Extension & 2nd Driver',
            text: 'First extra hour is free if you notify your manager, and adding a second driver to the contract costs 0 ₾.',
          },
        ],
        carsHeading: 'Popular Zero-Deposit Cars Available for Advance Booking',
        carsSubtitle:
          'Shown with the 6–13 day trip rate (-20%). 0 ₾ deposit, no credit card required, pay only on pickup.',
        faqs: [
          {
            q: 'Can I rent a car in Georgia with a debit card or cash only?',
            a: 'Yes! With VASILII RENT you do not need a credit card. You can pay on pickup with cash (GEL, USD, or EUR), a debit card, or a bank transfer.',
          },
          {
            q: 'How can a car rental in Georgia offer 0 ₾ deposit without hidden fees?',
            a: 'All our vehicles carry comprehensive CDW + TPL insurance and we inspect every car transparently with you at pickup and drop-off. Because we operate our own local fleet in Batumi, Tbilisi, and Kutaisi Airport without middleman commissions, we don’t need to freeze €1,000 on your card.',
          },
          {
            q: 'Do I have to pay anything online to reserve my car in advance?',
            a: 'No — advance booking is 100% free with 0 ₾ prepayment and 0 ₾ cancellation fee. You pay only when you meet our manager and inspect the vehicle.',
          },
          {
            q: 'Can I pick up a no-deposit car at Kutaisi or Tbilisi Airport at night?',
            a: 'Yes, we operate 24/7 for all flights, including late-night Wizz Air arrivals at Kutaisi International Airport (KUT) and Tbilisi International Airport (TBS).',
          },
        ],
      },

      ru: {
        title: 'Как арендовать авто в Грузии без кредитной карты и без залога (0 ₾)',
        description:
          'Пошаговая инструкция, как забронировать машину в Грузии заранее без депозита (0 ₾) и без кредитной карты. Оплата наличными, дебетовой картой или переводом в Кутаиси, Тбилиси и Батуми.',
        badge: '💳 Гид: Залог 0 ₾ • Без кредитной карты и предоплаты',
        h1: 'Как арендовать машину в Грузии без залога и кредитной карты',
        subtitle:
          'Не хотите замораживать €500–€1 500 на карте или путешествуете без кредитки? Рассказываем, как заранее забронировать проверенный автомобиль в Тбилиси, Батуми или аэропорту Кутаиси с залогом 0 ₾, без предоплаты и с полной страховкой КАСКО + ОСАГО.',
        readTime: '6 мин чтения',
        breadcrumb: 'Без кредитной карты и залога',
        intro:
          'Многие туристы в аэропортах Тбилиси, Кутаиси (KUT) и Батуми сталкиваются с неприятным сюрпризом у международных прокатов: дебетовую карту не принимают, а на кредитной требуют заблокировать €800–€1 500 залога (который потом возвращается банком 2–4 недели). В Грузии этого легко избежать: в локальном автопарке VASILII RENT большинство машин выдаются с залогом 0 ₾, бесплатной бронью без предоплаты и оплатой наличными (GEL, USD, EUR), дебетовой картой или переводом при получении.',
        comparisonHeading: 'Международные сети vs локальный прокат без залога (VASILII RENT)',
        comparisonTable: {
          headers: ['Условие аренды', 'Международные сети в аэропорту', 'VASILII RENT (свой автопарк в Грузии)'],
          rows: [
            ['Залог (депозит)', '€500–€1 500 блокировка на кредитке', '0 ₾ на большинство авто (без блокировок)'],
            ['Нужна ли кредитная карта?', 'Обязательна (дебетовые часто не берут)', 'Нет — наличные, дебетовая карта или перевод'],
            ['Предоплата и отмена', 'Часто нужна предоплата / штрафы', 'Предоплата 0 ₾ • Отмена бесплатно'],
            ['Страховка КАСКО + ОСАГО', 'Базовая с высокой франшизой (+€25–40/день)', 'Полное КАСКО + ОСАГО включено (франшиза 0 ₾ от 2 лет стажа)'],
            ['Второй водитель', '€5–€10 в сутки доплата', 'Бесплатно в договоре (0 ₾)'],
            ['Возврат в другом городе', '$80–$150 за перегон', 'Бесплатно (0 ₾) между KUT, TBS и BUS'],
          ],
        },
        sections: [
          {
            id: 'why-chains-require-credit-card',
            badge: 'Шаг 1 • В чём подвох',
            heading: 'Почему крупные сети требуют кредитку и отказывают по дебетовым картам',
            paragraphs: [
              'Международные франшизы (Hertz, Sixt, Avis, Europcar) используют преавторизацию на кредитной карте, чтобы заморозить €500–€1 500 на случай царапин или штрафов. Даже если на вашей дебетовой карте достаточно денег, на стойке в выдаче часто отказывают — особенно неприятно получить такой отказ в 3 ночи после прилёта в Кутаиси.',
              'Кроме того, даже после идеального возврата авто банки часто размораживают депозит от 14 до 30 дней.',
            ],
            callout:
              'Если смотрите низкую цену на агрегаторе (€18–20/сутки), обязательно откройте раздел «Условия и депозит»: почти всегда там спрятана блокировка €1 000 на кредитке или навязанная страховка за €30/день на месте.',
          },
          {
            id: 'how-to-book-step-by-step',
            badge: 'Шаг 2 • 4 простых шага',
            heading: 'Как заранее забронировать авто без залога и кредитной карты',
            paragraphs: ['Прямое бронирование занимает 2 минуты и не требует ввода данных банковской карты:'],
            bullets: [
              '1. Выберите класс авто и срок поездки: экономичный гибрид для Тбилиси/Кахетии, 4x4 кроссовер для Сванетии и Казбеги или 7-местный минивэн для семьи. При аренде на 6–13 дней автоматически действует скидка -20%, на 14–29 дней — -30%.',
              '2. Забронируйте бесплатно в WhatsApp или Telegram: укажите даты, город/аэропорт (Кутаиси KUT, Тбилиси TBS или Батуми BUS) и номер рейса. Предоплата 0 ₾.',
              '3. Осмотрите машину при встрече (в аэропорту Кутаиси — 24/7): вместе с менеджером проверяете состояние авто, страховку КАСКО + ОСАГО и подписываете понятный договор.',
              '4. Оплатите при получении удобным способом: наличными (GEL, USD, EUR), дебетовой/кредитной картой или банковским переводом — залог 0 ₾.',
            ],
          },
          {
            id: 'documents-and-requirements',
            badge: 'Шаг 3 • Документы',
            heading: 'Какие документы нужны вместо кредитной карты',
            paragraphs: ['Оформление при получении автомобиля занимает около 10 минут:'],
            bullets: [
              'Оригинал водительского удостоверения (строго пластик/бумага — электронные права в приложении для иностранцев в Грузии полиция не принимает).',
              'Действующий загранпаспорт.',
              'Возраст водителя от 21 года, стаж — от 0 лет (при стаже от 2 лет КАСКО действует с франшизой 0 ₾; до 2 лет — прозрачная франшиза 3–5%).',
            ],
            callout:
              'Национальные права с дублированием имени латиницей (РФ, Украина, Беларусь, Казахстан, ЕС, США, Израиль, ОАЭ) действуют в Грузии без международного удостоверения (МВУ).',
          },
          {
            id: 'red-flags',
            badge: 'Шаг 4 • На что смотреть',
            heading: '4 пункта, которые важно проверить у любого проката «без залога»',
            bullets: [
              'Включено ли реальное КАСКО + ОСАГО? Некоторые частники обещают «0 залога», но у машины нет страховки от ущерба — при любом ДТП всё ложится на туриста.',
              'Действительно ли безлимитный пробег? За 7 дней по Грузии легко набегает 1 000–1 300 км.',
              'Есть ли гарантия подмены авто 24/7? Собственный автопарк при любой технической ситуации оперативно выдаёт подменный автомобиль.',
              'Понятные условия подачи в аэропорт: в Кутаиси (KUT) встречаем прямо у терминала 24/7, в Тбилиси выдача с базы бесплатная (подача в аэропорт TBS — 30 ₾ днём / 50 ₾ ночью), в Батуми — бесплатная подача по запросу.',
            ],
          },
        ],
        tipsHeading: 'Почему туристы бронируют заранее в VASILII RENT',
        tips: [
          {
            icon: '🚫',
            title: 'Залог 0 ₾ и предоплата 0 ₾',
            text: 'Фиксируете машину за 1–3 месяца до вылета без предоплаты и без привязки карты. Бесплатная отмена, если поменяются планы.',
          },
          {
            icon: '🛡️',
            title: 'Полное КАСКО + ОСАГО в цене',
            text: 'Никаких скрытых страховок на месте — при стаже от 2 лет франшиза составляет 0 ₾.',
          },
          {
            icon: '⇄',
            title: 'Бесплатный возврат в другом городе (0 ₾)',
            text: 'Возьмите авто в Кутаиси и сдайте в Тбилиси или Батуми (или наоборот) без доплаты за перегон.',
          },
          {
            icon: '⏱️',
            title: '+1 час продления и 2-й водитель — 0 ₾',
            text: 'Первый час задержки бесплатно (по уведомлению), а второго водителя вписываем в договор без доплат.',
          },
        ],
        carsHeading: 'Популярные авто без залога (0 ₾) для раннего бронирования',
        carsSubtitle:
          'Цены указаны с учётом скидки на 6–13 дней (-20%). Залог 0 ₾, кредитная карта не нужна, оплата при получении.',
        faqs: [
          {
            q: 'Можно ли оплатить аренду в Грузии только наличными или дебетовой картой?',
            a: 'Да! В VASILII RENT кредитная карта не требуется. Вы можете оплатить аренду при получении наличными (GEL, USD, EUR), дебетовой картой или переводом.',
          },
          {
            q: 'Почему у вас залог 0 ₾ — нет ли скрытых доплат вместо депозита?',
            a: 'Скрытых доплат нет. Все машины застрахованы по КАСКО + ОСАГО, мы работаем на собственном автопарке без комиссий агрегаторов и проводим честный совместный осмотр при выдаче.',
          },
          {
            q: 'Нужно ли что-то платить онлайн, чтобы забронировать авто за 1–2 месяца?',
            a: 'Нет, раннее бронирование полностью бесплатно (0 ₾ предоплаты и 0 ₾ за отмену). Оплата происходит только в момент получения автомобиля.',
          },
          {
            q: 'Можно ли забрать машину без залога в аэропорту Кутаиси или Тбилиси ночью?',
            a: 'Да, мы выдаём авто 24/7 к любому рейсу, включая ночные прилёты Wizz Air в аэропорт Кутаиси (KUT) и аэропорт Тбилиси (TBS).',
          },
        ],
      },

      pl: {
        title: 'Wynajem samochodu w Gruzji bez karty kredytowej i kaucji (Poradnik 2026)',
        description:
          'Jak wynająć auto w Gruzji bez karty kredytowej i bez depozytu (0 ₾)? Płatność gotówką lub kartą debetową przy odbiorze na lotnisku Kutaisi (KUT), w Tbilisi i Batumi.',
        badge: '💳 Poradnik • 0 ₾ Kaucji i bez karty kredytowej',
        h1: 'Jak wynająć samochód w Gruzji bez karty kredytowej i bez kaucji',
        subtitle:
          'Nie masz karty kredytowej lub nie chcesz blokady 500–1500 € na koncie? Sprawdź, jak bezpiecznie zarezerwować auto w Gruzji z wyprzedzeniem: 0 ₾ kaucji, brak przedpłaty i pełne ubezpieczenie.',
        readTime: '6 min czytania',
        breadcrumb: 'Bez karty kredytowej i kaucji',
      },

      de: {
        title: 'Mietwagen in Georgien ohne Kreditkarte & ohne Kaution (Guide 2026)',
        description:
          'So mieten Sie ein Auto in Georgien ohne Kreditkarte und mit 0 ₾ Kaution. Zahlung per Bargeld, Debitkarte oder Überweisung bei Übergabe in Kutaissi, Tiflis & Batumi.',
        badge: '💳 Ratgeber • 0 ₾ Kaution & ohne Kreditkarte',
        h1: 'Mietwagen in Georgien ohne Kreditkarte und ohne Kaution buchen',
        subtitle:
          'Keine Kreditkarte oder keine Lust auf 500–1.500 € Kautionssperre? So buchen Sie Ihren Mietwagen in Georgien stressfrei im Voraus — 0 ₾ Kaution, keine Vorauszahlung und Vollkasko inklusive.',
        readTime: '6 Min. Lesezeit',
        breadcrumb: 'Ohne Kreditkarte & Kaution',
      },

      ar: {
        title: 'كيف تستأجر سيارة في جورجيا بدون بطاقة ائتمان وبدون تأمين (دليل 2026)',
        description:
          'دليل شامل لاستئجار سيارة في جورجيا بدون وديعة (0 لاري) وبدون بطاقة ائتمان. ادفع نقداً أو ببطاقة الخصم عند الاستلام في مطار كوتايسي وتبليسي وباتومي.',
        badge: '💳 دليل الإيجار • بدون تأمين (0 لاري) وبدون بطاقة ائتمان',
        h1: 'كيف تستأجر سيارة في جورجيا بدون بطاقة ائتمان أو وديعة',
        subtitle:
          'لا تريد حجز 500–1500 يورو على بطاقتك؟ إليك كيفية حجز سيارة مسبقاً في جورجيا بدون وديعة (0 لاري)، بدون دفع مسبق، ومع تأمين شامل.',
        readTime: '6 دقائق قراءة',
        breadcrumb: 'بدون بطاقة ائتمان وتأمين',
      },
    },
  },

  'best-natural-qvevri-wineries-georgia': {
    slug: 'best-natural-qvevri-wineries-georgia',
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    heroImage: '/images/hero-georgia.jpg',
    recommendedCarSlugs: [
      'toyota-prius',
      'toyota-camry',
      'ford-escape-2010',
      'subaru-forester-2016',
    ],
    relatedLandingSlugs: [
      'tbilisi-airport-car-rental',
      'kutaisi-airport-car-rental',
      'batumi-airport-car-rental',
      'one-way-car-rental-georgia',
    ],
    copy: {
      ru: {
        title: 'Натуральные квеври-винодельни и винные бары Грузии: гид на авто (Кахетия, Имеретия, Тбилиси, Батуми)',
        description:
          'Честный гид по винодельням Грузии с настоящим натуральным вином в квеври без химии (Archil Guniava, Pheasant’s Tears, Okro’s, Nika, Iago’s), видовым шато и лучшим винным барам Батуми и Тбилиси (MIDI, DADI, 8000 Vintages).',
        badge: '🍷 Винный гид • Натуральные квеври-марани + бары Батуми и Тбилиси',
        h1: 'Лучшие натуральные квеври-винодельни и винные бары Грузии: маршрут на авто',
        subtitle:
          'Забудьте о туристических заводах и «домашнем вине в пластиковых канистрах». Собрали проверенный список виноделен, где делают настоящее натуральное вино в квеври без химии, отдельно — красивые видовые шато, а также лучшие винные бары Батуми и Тбилиси.',
        readTime: '8 мин чтения',
        breadcrumb: 'Натуральные винодельни и бары',
        intro:
          'В Грузии слово «домашнее вино» часто путают с настоящим натуральным виноделием. Натуральное квеври-вино (уровня Ассоциации натурального вина Грузии — NWA) — это органический виноградник без пестицидов, ферментация на диких дрожжах в закопанных глиняных квеври, строгое соблюдение технологии и ноль химии. Лучшие такие марани разбросаны по деревням Имеретии, Картли и Кахетии, куда не ходит общественный транспорт — поэтому поездка на арендованной машине (особенно с бесплатным вторым водителем 0 ₾) превращает обычный отпуск в настоящее гастро-путешествие.',
        comparisonHeading: 'Какой формат винного отдыха выбрать?',
        comparisonTable: {
          headers: ['Формат', 'Для кого и какая атмосфера', 'Запись и логистика'],
          rows: [
            [
              'Натуральные квеври-марани',
              'Для ценителей: живые вина без химии, личное общение с виноделом, редкие автохтонные сорта',
              'Нужна запись за 2–3 дня; добираться удобно только на авто',
            ],
            [
              'Видовые шато и поместья',
              'Для красивых фото, парков, ресторанов, SPA и спокойного знакомства с грузинским вином',
              'Многие принимают без строгой записи; отличные дороги по всей Кахетии',
            ],
            [
              'Винные бары (Тбилиси и Батуми)',
              'Когда не хочется ехать за город: дегустация 10–15 редких виноделен за один вечер',
              'В центре города — машину оставляете у отеля и гуляете пешком',
            ],
          ],
        },
        sections: [
          {
            id: 'imereti-kartli-natural',
            badge: 'Регион 1 • По пути из Кутаиси в Тбилиси',
            heading: 'Натуральные квеври-винодельни Имеретии и Картли',
            paragraphs: [
              'Если вы прилетаете в аэропорт Кутаиси (KUT) и едете в сторону Тбилиси, не ждите Кахетии — в Имеретии и Картли находятся культовые винодельни с более лёгким, свежим и минеральным стилем квеври-вин:',
            ],
            bullets: [
              'Archil Guniava Wine Cellar (село Квалити, Зестафони — ~45 мин от аэропорта Кутаиси): легендарный 100-летний семейный марани, член NWA. Чистейшие имеретинские автохтоны (Цицка, Цоликоури, Крахуна, Оцханури Сапере, Мгалоблишвили) без химии и добавок.',
              'Baia’s Wine (село Обча, Багдати — ~40 мин от Кутаиси): знаменитая органическая семейная винодельня сестёр Абуладзе (Forbes 30 Under 30). Яркие, чистые квеври-вина Имеретии и очень гостеприимные дегустации.',
              'Freya’s Marani / Ének Peterson (Персати, Багдати — ~40 мин от Кутаиси): культовая микро-винодельня американки Энек Петерсон (переехала в Грузию из Массачусетса, раньше управляла Vino Underground в Тбилиси). Лимитированные тиражи квеври-вин из имеретинских сортов (Цоликоури, Крахуна, Цицка, Аладастури) — полностью ручной органический уход без серы, без фильтрации и даже в переработанных бутылках.',
              'Nikoladze Winery / Nikoladzeebis Marani — Рамаз Николадзе (Нахширгеле — ~20 мин от Кутаиси): один из отцов-основателей натурального виноделия Грузии, эталонная работа с Цицкой и Цоликоури.',
              'Iago’s Wine / Яго Битаришвили (Чардахи, Картли — 30 мин от Тбилиси): абсолютная легенда №1 грузинского натурального вина и первый сертифицированный органик в стране. Знаменитый янтарный Чинури в квеври.',
            ],
            callout:
              'Все эти винодельни — действующие семейные хозяйства, а не массовые залы. Обязательно напишите или позвоните им за 2–3 дня до визита.',
          },
          {
            id: 'kakheti-natural',
            badge: 'Регион 2 • Сердце виноделия (Кахетия)',
            heading: 'Топ натуральных квеври-виноделен Кахетии',
            paragraphs: [
              'Кахетия славится более насыщенными, глубокими янтарными (оранжевыми) винами с длительной выдержкой на мезге в квеври и мощным Саперави:',
            ],
            bullets: [
              'Pheasant’s Tears («Слёзы фазана», Сигнахи): пионеры возрождения натурального квеври-вина (Джон Вурдеман и Гела Паталишвили). Редчайшие автохтонные сорта на диких дрожжах без добавок + один из лучших ресторанов локальной кухни в Сигнахи.',
              'Okro’s Wines (Сигнахи): биодинамика и бескомпромиссные сухие квеври-вина (отличные Ркацители, Мцване и натуральные петнаты) + видовая терраса над Алазанской долиной.',
              'Nika Winery / Ника Бахия (Напареули): культовый независимый винодел. Минимальное вмешательство, без фильтрации и добавления серы — очень камерная и честная дегустация.',
              'Dakishvili Family Vineyards / Vita Vinea (Шалаури, рядом с Телави): знаменитая династия виноделов Дакишвили. Чистейшие терруарные квеври-вина, которые стоят в винных картах лучших ресторанов Европы.',
              'Shalauri Wine Cellar (Шалаури, Телави): эталонный семейный погреб с классическими кахетинскими янтарными винами в квеври строго без химии.',
              'Alapiani Winery (Кахетия) и TEMI Community Winery (Греми, рядом с Кварели): уважаемые органические хозяйства с чистой квеври-технологией и душевной атмосферой.',
            ],
          },
          {
            id: 'scenic-chateaus',
            badge: 'Альтернатива • Красивые видовые шато',
            heading: 'Более «попсовые», красивые и видовые винодельни Кахетии',
            paragraphs: [
              'Если хочется красивой архитектуры, ухоженных парков, SPA, панорамных ресторанов и понятных дегустаций (часто без предварительной записи за неделю), обратите внимание на эти шато и поместья:',
            ],
            bullets: [
              'Tsinandali Estate (Поместье Цинандали): исторический парк князей Чавчавадзе, старейшая энотека Грузии и дизайнерский отель Radisson Collection прямо на территории.',
              'Shumi Winery (Цинандали): красивая территория, музей лозы с 400+ сортами, ресторан и удобные дегустации для гостей без записи.',
              'Winery Khareba — Тоннель Кварели: знаменитый 7,7-километровый тоннель в скале — крупный производитель, но впечатляющая туристическая точка.',
              'Vazisubani Estate (Вазисубани) и Mosmieri (Кисисхеви): стильные современные винные поместья с сильной кухней и видом на виноградники.',
              'Schuchmann Wines Chateau & SPA (Кисисхеви) и Chateau Mere (Вардисубани): популярный формат «винодельня + красивый отель + винный SPA + вид на Кавказский хребет».',
            ],
          },
          {
            id: 'wine-bars-batumi-tbilisi',
            badge: 'Вечер в городе • Батуми и Тбилиси',
            heading: 'Лучшие винные бары Батуми и Тбилиси: натуралка vs красивый интерьер',
            paragraphs: [
              'Не успеваете объехать все деревни или хотите провести вечер без руля? В Батуми и Тбилиси есть отличные бары с разной философией:',
            ],
            bullets: [
              'MIDI Wine Bar & Shop (Батуми, ул. Константина Гамсахурдиа, 19) — главный адрес в Батуми для тех, кто ищет именно натуральные, ремесленные и квеври-вина от малых грузинских хозяйств, уютную атмосферу и авторские закуски.',
              'DADI Wine Bar & Shop (Тбилиси, ул. Шалва Дадиани, 4, у Площади Свободы) — культовый бар натуральных и биодинамических вин в центре Тбилиси, основанный Александром Новиковым: идеальная подборка малых квеври-виноделен.',
              'Vino Underground (Тбилиси, ул. Галактиона Табидзе, 15) — самый первый натуральный винный бар Грузии (открыт в 2012 году самими виноделами-натуралистами). Настоящая классика без пафоса.',
              'g.Vino (Тбилиси, ул. Ираклия II) — стильный уютный бар натуральных вин в Старом городе с продуманными винными сетами и современной грузинской кухней.',
              '8000 Vintages (Тбилиси и Батуми, ул. Гогебашвили) — лучший выбор, если хочется красиво посидеть в современном интерьере и попробовать популярные, отобранные сомелье грузинские вина (сотни позиций от классики до квеври).',
            ],
            callout:
              'Совет по безопасности: в Грузии строгое отношение к алкоголю за рулём (допустимый порог 0.3 промилле, лишение прав и крупные штрафы). На винный день в Кахетии лучше остаться с ночёвкой в одном из винных отелей или воспользоваться бесплатным вторым водителем (0 ₾ в договоре VASILII RENT).',
          },
        ],
        tipsHeading: 'Как спланировать винный маршрут по Грузии на машине',
        tips: [
          {
            icon: '👥',
            title: 'Второй водитель — бесплатно (0 ₾)',
            text: 'В VASILII RENT второй водитель вписывается в договор и страховку без доплаты — удобно распределять дегустации в поездке.',
          },
          {
            icon: '📅',
            title: 'Пишите натуральным виноделам заранее',
            text: 'В Archil Guniava, Nika, Shalauri, Dakishvili и Iago’s лучше записываться за 2–3 дня через WhatsApp, Instagram или Facebook.',
          },
          {
            icon: '🚗',
            title: 'Асфальт везде — подойдёт гибрид или седан',
            text: 'К большинству виноделен Кахетии, Картли и Имеретии ведут хорошие асфальтированные дороги — экономичный гибрид сэкономит бюджет на бензин.',
          },
          {
            icon: '⇄',
            title: 'Свобода маршрута между городами',
            text: 'Заберите машину в аэропорту Кутаиси, заедьте в Имеретию (Archil Guniava / Baia’s), затем в Тбилиси и Кахетию, и верните авто в Тбилиси за 0 ₾.',
          },
        ],
        carsHeading: 'Комфортные авто для винного маршрута по Грузии',
        carsSubtitle:
          'Цены указаны за сутки при аренде на 6–13 дней (-20%). Залог 0 ₾, второй водитель бесплатно, безлимитный пробег.',
        faqs: [
          {
            q: 'Чем настоящее натуральное вино в квеври отличается от обычного домашнего вина?',
            a: 'Настоящее натуральное вино делается из органического винограда на диких дрожжах в закопанных глиняных квеври без химии, сахара и консервантов, с соблюдением санитарии и температуры. Ищите производителей из Natural Wine Association (NWA).',
          },
          {
            q: 'Нужен ли внедорожник 4x4 для поездки по винодельням Кахетии и Имеретии?',
            a: 'Нет, к основным винодельням Кахетии (Сигнахи, Цинандали, Телави, Кварели, Напареули) и Имеретии (Квалити, Обча) ведут асфальтированные дороги. Подойдёт комфортный седан, гибрид или кроссовер.',
          },
          {
            q: 'Где в Батуми и Тбилиси попробовать натуральные вина, если нет времени ехать на винодельни?',
            a: 'В Батуми — MIDI Wine Bar & Shop (ул. Гамсахурдиа, 19); в Тбилиси — DADI Wine Bar (ул. Дадиани, 4), Vino Underground и g.Vino. А если хочется красивого современного интерьера и широкого выбора более популярных грузинских вин — 8000 Vintages (есть и в Тбилиси, и в Батуми).',
          },
        ],
      },

      en: {
        title: 'Best Natural Qvevri Wineries & Wine Bars in Georgia: Self-Drive Guide (Kakheti, Imereti, Tbilisi & Batumi)',
        description:
          'Curated guide to authentic chemical-free natural qvevri wineries in Georgia (Archil Guniava, Pheasant’s Tears, Okro’s, Nika, Iago’s), scenic chateaus, and the best wine bars in Tbilisi & Batumi (MIDI, DADI, 8000 Vintages).',
        badge: '🍷 Wine Road Trip • Natural Qvevri Cellars + Tbilisi & Batumi Bars',
        h1: 'Best Natural Qvevri Wineries & Wine Bars in Georgia: Self-Drive Guide',
        subtitle:
          'Skip the tourist bus factories and plastic-jug "homemade" wine. Here is our insider list of respected low-intervention qvevri winemakers across Imereti, Kartli & Kakheti, scenic wine chateaus, and the top wine bars in Batumi and Tbilisi.',
        readTime: '8 min read',
        breadcrumb: 'Natural Wineries & Wine Bars',
        intro:
          'Authentic Georgian natural wine is worlds apart from roadside plastic-bottle wine or mass-market factories. Top artisans (many members of Georgia’s Natural Wine Association — NWA) farm organic vineyards, ferment with wild yeasts in buried clay qvevri with zero chemical additives, and craft amber and red wines poured in the world’s best restaurants. Because these family cellars (maranis) sit in rural villages across Imereti, Kartli, and Kakheti, having your own rental car — plus a free 2nd driver (0 ₾) — is the best way to explore them.',
        comparisonHeading: 'Which Georgian Wine Experience Fits Your Trip?',
        comparisonTable: {
          headers: ['Format', 'Vibe & Wine Style', 'Booking & Logistics'],
          rows: [
            [
              'Natural Qvevri Cellars (Maranis)',
              'For wine lovers: zero-chemical, unfiltered qvevri wines, rare indigenous grapes, meeting the winemaker',
              'Book 2–3 days ahead; rural villages require a car',
            ],
            [
              'Scenic Wine Chateaus & Estates',
              'Historic parks, wine SPA, vineyard restaurants, polished tastings & photography',
              'Walk-ins often welcome; smooth paved roads across Kakheti',
            ],
            [
              'Wine Bars (Tbilisi & Batumi)',
              'Taste 10–15 hard-to-find micro-producers in one evening without driving',
              'Central locations — park at your hotel and explore on foot',
            ],
          ],
        },
        sections: [
          {
            id: 'imereti-kartli-natural',
            badge: 'Region 1 • On the Way from Kutaisi Airport to Tbilisi',
            heading: 'Natural Qvevri Wineries in Imereti & Kartli',
            paragraphs: [
              'Landing at Kutaisi International Airport (KUT) and driving toward Tbilisi? Don’t wait for Kakheti — Imereti and Kartli are home to iconic natural winemakers crafting fresher, lighter-bodied qvevri wines:',
            ],
            bullets: [
              'Archil Guniava Wine Cellar (Kvaliti village, Zestaponi — ~45 min from Kutaisi Airport): legendary 100-year-old family cellar and NWA member producing pure Imeretian varieties (Tsitska, Tsolikouri, Krakhuna, Otskhanuri Sapere, Mgaloblishvili) with zero chemicals.',
              'Baia’s Wine (Obcha village, Baghdati — ~40 min from Kutaisi): celebrated organic family winery run by the Abuladze sisters (Forbes 30 Under 30), offering vibrant Imeretian qvevri wines and warm hospitality.',
              'Freya’s Marani / Ének Peterson (Persati, Baghdati — ~40 min from Kutaisi): cult micro-winery founded by American winemaker Ének Peterson (originally from Massachusetts, former manager of Tbilisi’s Vino Underground). Ultra-limited qvevri releases of Tsolikouri, Krakhuna, Tsitska & Aladasturi — zero chemicals, zero sulfites, unfiltered, and bottled in rescued glass.',
              'Nikoladze Winery / Nikoladzeebis Marani — Ramaz Nikoladze (Nakhshirgele — ~20 min from Kutaisi): one of the founding fathers of Georgia’s natural wine revival, celebrated for pure qvevri Tsitska and Tsolikouri.',
              'Iago’s Wine / Iago Bitarishvili (Chardakhi, Kartli — 30 min from Tbilisi): Georgia’s first certified organic winery, famous worldwide for bone-dry qvevri Chinuri.',
            ],
            callout:
              'These are working family cellars, not drop-in tasting halls. Always message or call 2–3 days ahead to reserve a tasting.',
          },
          {
            id: 'kakheti-natural',
            badge: 'Region 2 • Kakheti Wine Country',
            heading: 'Top Natural Qvevri Wineries in Kakheti',
            paragraphs: [
              'Kakheti is the heartland of deep, structured skin-contact amber (orange) wines and bold Saperavi reds aged in underground clay qvevri:',
            ],
            bullets: [
              'Pheasant’s Tears (Sighnaghi): pioneers of Georgia’s natural qvevri renaissance (John Wurdeman & Gela Patalishvili), working with rare indigenous grapes and zero additives, plus a standout farm-to-table restaurant in Sighnaghi.',
              'Okro’s Wines (Sighnaghi): biodynamic, uncompromising dry natural qvevri wines (Rkatsiteli, Mtsvane, natural pet-nats) with a panoramic terrace overlooking the Alazani Valley.',
              'Nika Winery / Nika Bakhia (Napareuli): fiercely independent artisan crafting unfined, unfiltered, zero-sulfite qvevri wines in an intimate village cellar.',
              'Dakishvili Family Vineyards / Vita Vinea (Shalauri, near Telavi): revered winemaking dynasty producing clean, age-worthy qvevri wines prized by European sommeliers.',
              'Shalauri Wine Cellar (Shalauri, Telavi): benchmark small family marani dedicated to pure, additive-free Kakhetian amber wines.',
              'Alapiani Winery (Kakheti) & TEMI Community Winery (Gremi, near Kvareli): respected organic producers delivering honest qvevri craft and memorable visits.',
            ],
          },
          {
            id: 'scenic-chateaus',
            badge: 'Alternative • Scenic Estates & Chateaus',
            heading: 'Popular Scenic Wineries & Chateaus in Kakheti',
            paragraphs: [
              'Looking for grand architecture, manicured gardens, wine SPAs, and easy walk-in tastings alongside great views?',
            ],
            bullets: [
              'Tsinandali Estate: historic 19th-century Chavchavadze palace park, Georgia’s oldest wine library, and the design-forward Radisson Collection hotel on site.',
              'Shumi Winery (Tsinandali): landscaped grounds, a 400+ grape variety museum, restaurant, and effortless walk-in tastings.',
              'Winery Khareba (Kvareli Tunnel): a dramatic 7.7 km tunnel carved into the Caucasus rock — commercial in scale, but an unforgettable stop.',
              'Vazisubani Estate & Mosmieri (Kisiskevi): stylish modern wine estates with panoramic vineyard dining.',
              'Schuchmann Wines Chateau & SPA & Chateau Mere (near Telavi): classic "winery + boutique hotel + wine SPA + Caucasus views" combo.',
            ],
          },
          {
            id: 'wine-bars-batumi-tbilisi',
            badge: 'Evenings in Town • Batumi & Tbilisi',
            heading: 'Best Wine Bars in Batumi & Tbilisi: Pure Natural vs. Stylish Classics',
            paragraphs: [
              'Want to sample rare natural bottles without driving, or spend a stylish evening in town?',
            ],
            bullets: [
              'MIDI Wine Bar & Shop (Batumi, 19 Konstantine Gamsakhurdia St) — Batumi’s go-to spot for authentic Georgian natural, craft, and qvevri wines from small independent producers, paired with cozy bites.',
              'DADI Wine Bar & Shop (Tbilisi, 4 Shalva Dadiani St, near Freedom Square) — iconic Tbilisi natural & biodynamic wine bar founded by Alexander Novikov, featuring a razor-sharp list of small qvevri artisans.',
              'Vino Underground (Tbilisi, 15 Galaktion Tabidze St) — Georgia’s very first dedicated natural wine bar (opened in 2012 by pioneering winemakers).',
              'g.Vino (Tbilisi, Erekle II St) — romantic Old Town natural wine bar with curated amber wine flights and modern Georgian tapas.',
              '8000 Vintages (Tbilisi & Batumi, Gogebashvili St) — ideal if you want a sleek, beautiful interior and a huge sommelier-curated selection of popular and boutique Georgian wines.',
            ],
            callout:
              'Driving tip: Georgia has strict drink-driving laws (0.3‰ limit, heavy fines/license suspension). Stay overnight at a Kakheti wine hotel or take advantage of VASILII RENT’s free 2nd driver (0 ₾ in the contract).',
          },
        ],
        tipsHeading: 'Tips for Planning a Georgia Wine Road Trip',
        tips: [
          {
            icon: '👥',
            title: 'Free Second Driver (0 ₾)',
            text: 'Add a second driver to your VASILII RENT contract for 0 ₾ so you can safely split driving between tastings.',
          },
          {
            icon: '📅',
            title: 'Reserve Family Cellars 2–3 Days Ahead',
            text: 'Archil Guniava, Nika, Shalauri, Dakishvili, and Iago’s welcome visitors by appointment via WhatsApp or social media.',
          },
          {
            icon: '🚗',
            title: 'Paved Roads — Hybrid or Sedan Is Ideal',
            text: 'All major wine hubs in Kakheti, Kartli, and Imereti are connected by paved roads — a fuel-efficient hybrid keeps trip costs low.',
          },
          {
            icon: '⇄',
            title: 'Seamless One-Way Wine Route (0 ₾)',
            text: 'Pick up at Kutaisi Airport, visit Imereti (Archil Guniava / Baia’s), continue to Tbilisi & Kakheti, and drop off in Tbilisi for 0 ₾.',
          },
        ],
        carsHeading: 'Comfortable Cars for a Georgia Wine Road Trip',
        carsSubtitle:
          'Shown with the 6–13 day discount (-20%). 0 ₾ deposit, free 2nd driver, unlimited mileage.',
        faqs: [
          {
            q: 'What makes authentic Georgian natural qvevri wine different from roadside homemade wine?',
            a: 'True natural qvevri wine uses organic grapes, wild yeasts, and strict cellar hygiene inside buried clay qvevri with zero chemical additives or added sugar. Look for producers in the Natural Wine Association (NWA).',
          },
          {
            q: 'Do I need a 4x4 SUV to visit wineries in Kakheti or Imereti?',
            a: 'No — main routes to Sighnaghi, Tsinandali, Telavi, Kvareli, Napareuli, Kvaliti, and Obcha are paved. A comfortable sedan, hybrid, or crossover is ideal.',
          },
          {
            q: 'Where can I drink natural Georgian wine in Batumi and Tbilisi without driving out of town?',
            a: 'In Batumi, head to MIDI Wine Bar & Shop (19 Gamsakhurdia St). In Tbilisi, visit DADI Wine Bar (4 Dadiani St), Vino Underground, or g.Vino. For a sleek interior with a broad selection of popular Georgian wines, visit 8000 Vintages (both Tbilisi and Batumi).',
          },
        ],
      },

      pl: {
        title: 'Najlepsze naturalne winnice qvevri i wine bary w Gruzji: przewodnik autem',
        description:
          'Sprawdzony przewodnik po naturalnych winnicach qvevri bez chemii w Gruzji (Archil Guniava, Pheasant’s Tears, Okro’s, Nika, Iago’s), pięknych chateau oraz wine barach w Batumi i Tbilisi (MIDI, DADI, 8000 Vintages).',
        badge: '🍷 Przewodnik winiarski • Naturalne qvevri + bary Batumi i Tbilisi',
        h1: 'Najlepsze naturalne winnice qvevri i wine bary w Gruzji',
        subtitle:
          'Zapomnij o masowych fabrykach. Oto lista cenionych gruzińskich winiarzy naturalnych (Imeretia, Kartlia, Kachetia), widokowych chateau oraz najlepszych wine barów w Batumi i Tbilisi.',
        readTime: '8 min czytania',
        breadcrumb: 'Naturalne winnice i bary',
      },

      de: {
        title: 'Die besten Naturwein-Qvevri-Weingüter & Weinbars in Georgien (Roadtrip-Guide)',
        description:
          'Insider-Guide zu echten Naturwein-Qvevri-Winzern in Georgien (Archil Guniava, Pheasant’s Tears, Okro’s, Nika, Iago’s), schönen Châteaus und Top-Weinbars in Tiflis & Batumi (MIDI, DADI, 8000 Vintages).',
        badge: '🍷 Wein-Guide • Naturwein-Qvevri + Weinbars in Tiflis & Batumi',
        h1: 'Die besten Naturwein-Qvevri-Weingüter & Weinbars in Georgien',
        subtitle:
          'Echte Naturweine aus dem Qvevri ohne Chemie (Imeretien, Kartlien, Kachetien), malerische Weingüter und die besten Weinbars in Batumi und Tiflis.',
        readTime: '8 Min. Lesezeit',
        breadcrumb: 'Naturwein & Weinbars',
      },

      ar: {
        title: 'أفضل مزارع العنب التقليدية والمطاعم الريفية في جورجيا بالسيارة (كاخيتي وإيميريتي)',
        description:
          'دليل مزارع كاخيتي وإيميريتي وكارتلي بالسيارة مع أجمل المنتجعات الريفية والمطاعم في تبليسي وباتومي.',
        badge: '🍇 دليل كاخيتي وإيميريتي • جولة بالسيارة',
        h1: 'أجمل المزارع والمنتجعات الريفية في كاخيتي وإيميريتي بالسيارة',
        subtitle:
          'اكتشف أجمل المزارع التاريخية والمنتجعات الريفية الفاخرة في وادي ألازاني وإيميريتي بسيارة بدون تأمين مع سائق ثانٍ مجاني.',
        readTime: '8 دقائق قراءة',
        breadcrumb: 'دليل كاخيتي والمزارع',
      },
    },
  },

  'things-to-do-batumi-winter': {
    slug: 'things-to-do-batumi-winter',
    publishedAt: '2026-12-29',
    updatedAt: '2026-12-29',
    heroImage: '/images/hero-georgia.jpg',
    recommendedCarSlugs: [
      'subaru-forester-2016',
      'ford-escape-2010',
      'hyundai-palisade',
      'toyota-prius',
    ],
    relatedLandingSlugs: [
      'batumi-airport-car-rental',
      '4x4-suv-rental-georgia',
      'no-deposit-car-rental-georgia',
      'one-way-car-rental-georgia',
    ],
    copy: {
      ru: {
        title: 'Чем заняться в Батуми зимой: Годердзи, SPA в Paragraph, Мтирала, баня с чаном и винные бары',
        description:
          'Лучшие зимние развлечения в Батуми и Аджарии на машине: горнолыжный курорт Годердзи (2–2.5 часа), Ambassadori Goderdzi, Paragraph Шекветили, парк Мтирала, ботанический сад, баня с чаном с видом на море, Skybar 360, Panorama и бар MIDI.',
        badge: '❄️ Зимний гид • Батуми и горная Аджария на авто',
        h1: 'Чем заняться в Батуми зимой: от горнолыжного Годердзи и бани с чаном до набережной и SPA',
        subtitle:
          'Зимний Батуми — это редкое сочетание мягкого моря (+10…+15°C в солнечные дни) и настоящего глубокого снега всего в 2–2,5 часах езды в горах. Собрали честный гид, куда съездить из Батуми зимой на арендованной машине.',
        readTime: '7 мин чтения',
        breadcrumb: 'Батуми зимой',
        intro:
          'Многие думают, что Батуми — это только летний пляжный курорт. На самом деле зимой здесь можно за один уикенд покататься на лыжах и снегоходах в заснеженном Годердзи, попариться в горячем чане с видом на закат над Чёрным морем, прогуляться по вечнозелёному Ботаническому саду и парку Мтирала, а вечером выпить натурального квеври-вина или подняться в панорамный скайбар. Главное — взять машину, потому что самые крутые зимние точки находятся в 30–150 минутах от центра.',
        comparisonHeading: 'Куда поехать из Батуми зимой: время в пути и формат отдыха',
        comparisonTable: {
          headers: ['Локация / активность', 'Время на авто от Батуми', 'Какое авто подойдёт'],
          rows: [
            ['Курорт Годердзи (лыжи, снег, снегоходы, après-ski)', '2–2.5 часа', 'Кроссовер / SUV 4x4 (AWD) на зимней резине'],
            ['Paragraph Resort & Spa (Шекветили)', '45–50 минут', 'Любой седан, гибрид или кроссовер'],
            ['Нацпарк Мтирала и Ботанический сад', '20–45 минут', 'Любое авто / кроссовер для комфорта'],
            ['Баня с горячим чаном, купелью и барбекю в горах', '20–40 минут', 'Кроссовер / 4x4 (удобно на подъёмах)'],
            ['Эндуро, багги и офф-роуд джиппинг в предгорьях', '25–45 минут до базы', 'Доезд на любом авто, катание на спецтехнике'],
          ],
        },
        sections: [
          {
            id: 'goderdzi-ski-snow',
            badge: 'Горы и снег • 2–2.5 часа от Батуми',
            heading: 'Горнолыжный курорт Годердзи: снег, лыжи, снегоходы и après-ski',
            paragraphs: [
              'Хотите увидеть настоящую снежную зиму без переезда через всю страну в Гудаури? Всего в 2–2,5 часах езды от Батуми находится высокогорный курорт Годердзи (более 2 000 м над уровнем моря) с одним из самых снежных сезонов в Грузии.',
            ],
            bullets: [
              'Катание на лыжах и сноуборде по широким трассам без длинных очередей на подъёмники.',
              'Прогулки по заснеженному хвойному лесу и катание на снегоходах по горным хребтам.',
              'Тёплые après-ski бары прямо у склонов — глинтвейн, горячая грузинская кухня и музыка после катания.',
              'Где остаться на ночь: если хочется максимального комфорта и SPA — стильный Ambassadori Goderdzi Hotel; если нужен более бюджетный вариант — уютные деревянные коттеджи и гостевые дома рядом с курортом.',
            ],
            callout:
              'Для поездки в Годердзи зимой выбирайте полноприводный автомобиль (AWD / 4x4) на зимней резине — в нашем автопарке в Батуми все горные кроссоверы подготовлены к зимним перевалам.',
          },
          {
            id: 'batumi-boulevard-dining-views',
            badge: 'В самом городе • Море, гастрономия и виды',
            heading: 'Солнечный зимний Батуми: набережная, рестораны, скайбары и натуральное вино',
            paragraphs: [
              'В хорошую зимнюю погоду в Батуми тепло, свежо и почти нет летней суеты — идеальное время для неспешных прогулок и гастрономии:',
            ],
            bullets: [
              'Длинная набережная (Батумский бульвар): километры прогулочной зоны вдоль моря, кофе с видом на волны и закаты без толп.',
              'Грузинские рестораны: горячий аджарский хачапури, хинкали, харчо и свежая черноморская барабулька согревают лучше любого пледа.',
              'Вечер на высоте: загляните в панорамный 360 Sky Bar на верхнем этаже отеля Sheraton Batumi или в ресторан Panorama — отличные коктейли, ужин и вид на ночные огни Батуми и море.',
              'Натуральное вино в MIDI Wine Bar & Shop (ул. Константина Гамсахурдиа, 19): камерный бар с отборными натуральными квеври-винами от малых грузинских виноделов и отличными закусками.',
            ],
          },
          {
            id: 'paragraph-banya-spa',
            badge: 'Релакс и SPA • Тёплая вода зимой',
            heading: 'Отель Paragraph в Шекветили и баня с горячим чаном на горе',
            paragraphs: [
              'Зима в Аджарии — лучший сезон для тёплых бассейнов, SPA и банных контрастов:',
            ],
            bullets: [
              'Paragraph Resort & Spa Shekvetili (45–50 минут от Батуми): один из самых впечатляющих отелей на всём побережье — огромный аквариум прямо в лобби, мощный SPA-комплекс и подогреваемый открытый бассейн с морской водой, в котором можно плавать даже в январе с видом на море.',
              'Баня с горячим чаном в горах Аджарии: загородные банные комплексы на склонах гор с горячим чаном на дровах, ледяной купелью, зоной барбекю и потрясающим панорамным видом на Чёрное море и закат.',
            ],
          },
          {
            id: 'mtirala-botanical-nature',
            badge: 'Природа круглый год • 20–45 минут',
            heading: 'Национальный парк Мтирала и Батумский ботанический сад зимой',
            paragraphs: [
              'Благодаря субтропическому климату природа вокруг Батуми остаётся зелёной даже в разгар зимы:',
            ],
            bullets: [
              'Национальный парк Мтирала: маршруты для пеших прогулок через реликтовый колхидский лес, мох, горные реки, водопад и подвесной мост — зимой здесь особенно тихо и мистически красиво.',
              'Батумский ботанический сад: огромная вечнозелёная территория на зелёном мысу прямо над морем, где зимой цветут камелии, цитрусовые и открываются лучшие панорамы побережья.',
            ],
          },
          {
            id: 'enduro-buggy-jeeping',
            badge: 'Адреналин • Активный отдых',
            heading: 'Кроссовые мотоциклы, багги и офф-роуд джиппинг в предгорьях',
            paragraphs: [
              'Если хочется драйва и грязевых маршрутов по горам, в окрестностях Батуми круглый год работают базы активного отдыха:',
            ],
            bullets: [
              'Эндуро (кроссовые мотоциклы) и багги-туры по лесным и горным тропам Аджарии — маршруты подбирают и для новичков, и для опытных райдеров.',
              'Джиппинг / офф-роуд туры на подготовленных внедорожниках к труднодоступным горным смотровым и водопадам.',
            ],
            callout:
              'Напоминаем: на обычном арендованном автомобиле выезд на жёсткое бездорожье запрещён по условиям страховки — удобнее всего доехать на комфортной машине прямо до базы багги/эндуро, а по бездорожью прокатиться на специально подготовленной технике.',
          },
        ],
        tipsHeading: 'Почему зимой в Батуми особенно удобно быть на машине',
        tips: [
          {
            icon: '🏔️',
            title: 'Главная база автопарка — в Батуми',
            text: 'В Батуми у нас максимальный выбор машин, включая полноприводные кроссоверы 4x4 на зимней резине для поездок в Годердзи.',
          },
          {
            icon: '💳',
            title: 'Залог 0 ₾ и скидки -20% от 6 дней',
            text: 'Зимний уикенд или неделя отдыха без блокировки денег на карте и без предоплаты. Полное КАСКО + ОСАГО уже в цене.',
          },
          {
            icon: '✈️',
            title: 'Бесплатная подача в аэропорт Батуми',
            text: 'Выдача с базы бесплатно, подача в аэропорт Батуми (BUS) или к отелю — бесплатно по запросу.',
          },
          {
            icon: '⇄',
            title: 'Возврат в Кутаиси или Тбилиси — 0 ₾',
            text: 'Прилетели в Кутаиси, отдохнули в Батуми и Годердзи, улетаете из Тбилиси? Вернуть авто в другом городе можно за 0 ₾.',
          },
        ],
        carsHeading: 'Лучшие авто для зимнего отдыха в Батуми и поездок в Годердзи',
        carsSubtitle:
          'Цены указаны за сутки при аренде на 6–13 дней (-20%). Залог 0 ₾, КАСКО + ОСАГО и безлимитный пробег включены.',
        faqs: [
          {
            q: 'Сколько ехать из Батуми до горнолыжного курорта Годердзи зимой?',
            a: 'Около 2–2,5 часов по живописной дороге через горную Аджарию. Зимой для комфортного и безопасного подъёма рекомендуем полноприводный кроссовер (4x4 / AWD) на зимней резине.',
          },
          {
            q: 'Стоит ли ехать в Батуми зимой, если не катаешься на лыжах?',
            a: 'Да! В солнечные дни в Батуми +10…+15°C: открыты длинная набережная, Ботанический сад, нацпарк Мтирала, SPA-отель Paragraph в Шекветили, горные бани с горячими чанами, винные бары (MIDI) и панорамные рестораны (360 Sky Bar, Panorama).',
          },
          {
            q: 'Открыт ли отель Paragraph в Шекветили и его подогреваемый бассейн зимой?',
            a: 'Да, Paragraph Resort & Spa Shekvetili работает круглый год, включая огромный крытый аквариум, SPA-зону и подогреваемый открытый бассейн с морской водой.',
          },
        ],
      },

      en: {
        title: 'Things to Do in Batumi in Winter: Goderdzi Ski Resort, Paragraph SPA, Mtirala, Mountain Bath & Wine Bars',
        description:
          'Best winter experiences in Batumi & Adjara by car: skiing & snowmobiles in Goderdzi (2–2.5 hrs), Ambassadori Goderdzi, Paragraph Shekvetili, Mtirala National Park, Botanical Garden, hot-tub banya with sea sunset views, 360 Sky Bar, Panorama & MIDI wine bar.',
        badge: '❄️ Winter Guide • Batumi & Mountainous Adjara by Car',
        h1: 'Things to Do in Batumi in Winter: From Goderdzi Snow & Mountain Baths to Sea Views & SPA',
        subtitle:
          'Winter in Batumi blends mild Black Sea sunshine (+10 to +15°C on clear days) with deep alpine snow just 2–2.5 hours away in the mountains. Here is our local guide to the best winter adventures in and around Batumi by car.',
        readTime: '7 min read',
        breadcrumb: 'Batumi in Winter',
        intro:
          'Most travelers only think of Batumi as a summer beach destination — which means winter is Georgia’s best-kept secret. In a single weekend you can ski and ride snowmobiles in snowy Goderdzi, soak in a wood-fired hot tub overlooking a Black Sea sunset, hike evergreen Mtirala National Park and the Botanical Garden, and unwind with natural qvevri wine or panoramic skyline cocktails. Having a rental car unlocks all of these spots within 20 minutes to 2.5 hours of town.',
        comparisonHeading: 'Best Winter Day Trips & Activities from Batumi',
        comparisonTable: {
          headers: ['Activity / Destination', 'Drive from Batumi', 'Recommended Car'],
          rows: [
            ['Goderdzi Ski Resort (snow, skiing, snowmobiles, après-ski)', '2–2.5 hours', '4x4 / AWD SUV with winter tires'],
            ['Paragraph Resort & Spa (Shekvetili)', '45–50 minutes', 'Any sedan, hybrid, or SUV'],
            ['Mtirala National Park & Batumi Botanical Garden', '20–45 minutes', 'Any car or crossover'],
            ['Mountain Banya with wood-fired hot tub, ice plunge & BBQ', '20–40 minutes', 'Crossover / AWD SUV'],
            ['Dirt bikes (enduro), buggies & off-road jeeping', '25–45 min to base', 'Drive any car to base; ride guided gear'],
          ],
        },
        sections: [
          {
            id: 'goderdzi-ski-snow',
            badge: 'Snow & Skiing • 2–2.5 Hours from Batumi',
            heading: 'Goderdzi Ski Resort: Real Snow, Skiing, Snowmobiles & Après-Ski',
            paragraphs: [
              'Want real alpine snow without crossing the entire country to Gudauri? Just 2–2.5 hours inland from Batumi sits Goderdzi Ski Resort (over 2,000 m elevation), famous for having some of the deepest powder in Georgia.',
            ],
            bullets: [
              'Skiing and snowboarding on wide, uncrowded slopes with minimal lift lines.',
              'Snowmobile rides along panoramic mountain ridges and peaceful walks through snowy pine forests.',
              'Cozy après-ski bars right by the slopes serving mulled wine, hot Georgian comfort food, and music.',
              'Where to stay overnight: splash out on the modern, upscale Ambassadori Goderdzi Hotel (with SPA & comfort), or choose cozy budget-friendly wooden cottages and guesthouses nearby.',
            ],
            callout:
              'For winter drives up to Goderdzi, choose an AWD / 4x4 SUV equipped with winter tires — our main fleet base in Batumi has plenty of mountain-ready 4x4s.',
          },
          {
            id: 'batumi-boulevard-dining-views',
            badge: 'In Batumi • Seafront, Dining & Skyline Views',
            heading: 'Sunny Winter Days in Batumi: Boulevard, Restaurants, Sky Bars & Natural Wine',
            paragraphs: [
              'On crisp, sunny winter days, Batumi is calm, green, and free of summer crowds:',
            ],
            bullets: [
              'Batumi Boulevard: stroll kilometers of palm-lined seafront promenade with coffee and winter sea views.',
              'Georgian dining: warm up with freshly baked Adjarian khachapuri, khinkali, kharcho soup, and local Black Sea fish.',
              'High-floor evening views: head up to 360 Sky Bar at the top of Sheraton Batumi or Panorama Restaurant for sunset cocktails, dinner, and sweeping views over the glowing city and sea.',
              'Natural wine at MIDI Wine Bar & Shop (19 Konstantine Gamsakhurdia St): Batumi’s cozy insider bar focused exclusively on authentic Georgian natural & qvevri wines from small independent winemakers.',
            ],
          },
          {
            id: 'paragraph-banya-spa',
            badge: 'Warmth & Wellness • Winter SPA',
            heading: 'Paragraph Resort in Shekvetili & Mountain Banya with Hot Tub',
            paragraphs: [
              'Winter on the Black Sea coast is peak season for thermal contrasts and luxury SPA escapes:',
            ],
            bullets: [
              'Paragraph Resort & Spa Shekvetili (45–50 min north of Batumi): iconic 5-star coastal resort featuring a massive walk-through aquarium in the lobby, full SPA facilities, and a heated outdoor seawater pool overlooking the Black Sea — open even in winter.',
              'Mountain banya with wood-fired hot tub (chan): hillside bathhouses in Adjara offering steaming outdoor hot tubs, icy cold plunges, BBQ terraces, and dramatic views of the sea sunset from the mountain slopes.',
            ],
          },
          {
            id: 'mtirala-botanical-nature',
            badge: 'Evergreen Nature • 20–45 Minutes',
            heading: 'Mtirala National Park & Batumi Botanical Garden in Winter',
            paragraphs: [
              'Thanks to Adjara’s humid subtropical climate, the hills stay lush green year-round:',
            ],
            bullets: [
              'Mtirala National Park: scenic hiking trails through ancient Colchic rainforest, mossy canyons, mountain streams, and waterfalls — wonderfully quiet in winter.',
              'Batumi Botanical Garden: a massive evergreen cliffside park overlooking the Black Sea, where winter camellias and citrus trees bloom along panoramic walking paths.',
            ],
          },
          {
            id: 'enduro-buggy-jeeping',
            badge: 'Adrenaline • Off-Road Adventures',
            heading: 'Enduro Dirt Bikes, Buggies & Off-Road Jeeping in Adjara',
            paragraphs: [
              'Craving adrenaline? Outdoor adventure operators around Batumi run year-round tours into the rugged foothills:',
            ],
            bullets: [
              'Guided enduro dirt bike rides and buggy tours through forest trails and mountain viewpoints (routes for both beginners and experienced riders).',
              'Off-road jeeping excursions in lifted 4x4s to remote Adjarian waterfalls and highlands.',
            ],
            callout:
              'Good to know: extreme off-roading without paved/public roads is excluded from standard rental car insurance — drive your comfortable rental car straight to the adventure base, then hop on their specialized buggies, dirt bikes, or trail jeeps.',
          },
        ],
        tipsHeading: 'Why Renting a Car in Batumi Makes Winter Travel Effortless',
        tips: [
          {
            icon: '🏔️',
            title: 'Main Fleet Hub Right in Batumi',
            text: 'Our largest selection of cars — including winter-tire 4x4 SUVs for Goderdzi — is based right in Batumi.',
          },
          {
            icon: '💳',
            title: '0 ₾ Deposit & -20% Off for 6–13 Days',
            text: 'Book in advance with zero prepayment, no credit card hold, and full CDW + TPL insurance included.',
          },
          {
            icon: '✈️',
            title: 'Free Batumi Airport (BUS) Delivery',
            text: 'Free pickup at our Batumi base or free delivery to Batumi Airport / hotel on request.',
          },
          {
            icon: '⇄',
            title: 'Free One-Way to Kutaisi or Tbilisi (0 ₾)',
            text: 'Fly into Kutaisi Airport, enjoy winter Batumi & Goderdzi, and return the car in Tbilisi or Kutaisi for 0 ₾.',
          },
        ],
        carsHeading: 'Best Cars for Winter Batumi & Goderdzi Trips',
        carsSubtitle:
          'Rates shown include the 6–13 day discount (-20%). 0 ₾ deposit, full insurance, unlimited mileage.',
        faqs: [
          {
            q: 'How far is Goderdzi Ski Resort from Batumi by car?',
            a: 'Goderdzi is about 2 to 2.5 hours from Batumi via mountainous Adjara. In winter, we strongly recommend an AWD / 4x4 SUV fitted with winter tires.',
          },
          {
            q: 'Is Batumi worth visiting in winter if I don’t ski?',
            a: 'Absolutely! Clear winter days often reach 10–15°C — great for walking Batumi Boulevard, exploring Mtirala National Park and the Botanical Garden, visiting Paragraph Resort & Spa in Shekvetili, soaking in a mountain hot-tub banya, and enjoying MIDI wine bar or 360 Sky Bar.',
          },
          {
            q: 'Is Paragraph Resort & Spa in Shekvetili open in winter?',
            a: 'Yes, Paragraph Resort & Spa operates year-round, including its indoor aquarium, SPA, and heated outdoor seawater pool.',
          },
        ],
      },

      pl: {
        title: 'Co robić w Batumi zimą: narty w Goderdzi, Paragraph SPA, Mtirala, bania z balią i wino',
        description:
          'Zimowy przewodnik po Batumi i Adżarii samochodem: ośrodek narciarski Goderdzi (2–2.5 godz.), Ambassadori Goderdzi, hotel Paragraph w Szekwetili, park Mtirala, Ogród Botaniczny, bania z widokiem na morze, 360 Sky Bar i MIDI Wine Bar.',
        badge: '❄️ Przewodnik zimowy • Batumi i Adżaria samochodem',
        h1: 'Co robić w Batumi zimą: narty w Goderdzi, SPA w Paragraph, góry i wino',
        subtitle:
          'Zimowe Batumi łączy łagodne słońce nad Morzem Czarnym z prawdziwym śniegiem i nartami w Goderdzi zaledwie 2–2,5 godziny drogi autem. Sprawdź nasz lokalny przewodnik.',
        readTime: '7 min czytania',
        breadcrumb: 'Batumi zimą',
      },

      de: {
        title: 'Batumi im Winter: Skifahren in Goderdzi, Paragraph SPA, Mtirala, Berg-Banja & Weinbars',
        description:
          'Die besten Winter-Tipps für Batumi & Adscharien mit dem Mietwagen: Skigebiet Goderdzi (2–2,5 Std.), Ambassadori Goderdzi, Paragraph Shekvetili, Mtirala-Nationalpark, Botanischer Garten, 360 Sky Bar & MIDI Wine Bar.',
        badge: '❄️ Winter-Guide • Batumi & Adscharien mit dem Auto',
        h1: 'Batumi im Winter: Von Skifahren in Goderdzi bis SPA am Meer & Naturwein',
        subtitle:
          'Milde Wintertage am Schwarzen Meer und echter Tiefschnee im Skigebiet Goderdzi nur 2–2,5 Stunden entfernt — der perfekte Winter-Roadtrip ab Batumi ohne Kaution (0 ₾).',
        readTime: '7 Min. Lesezeit',
        breadcrumb: 'Batumi im Winter',
      },

      ar: {
        title: 'أفضل أنشطة الشتاء في باتومي بالسيارة: منتجع غوديردزي الثلجي، باراغراف سبا، متيرالا والمطاعم',
        description:
          'دليل الشتاء في باتومي وأجاريا بالسيارة: التزلج والثلوج في غوديردزي (ساعتين من باتومي)، فندق أمباسادوري غوديردزي، منتجع باراغراف شيكفيتيلي، حديقة متيرالا الوطنية، الحديقة النباتية وإطلالات سكاي بار 360.',
        badge: '❄️ دليل الشتاء • باتومي وجبال أجاريا بالسيارة',
        h1: 'أجمل أنشطة الشتاء في باتومي: من ثلوج غوديردزي إلى منتجع باراغراف والطبيعة',
        subtitle:
          'استمتع بدفء البحر الأسود نهاراً والثلوج الكثيفة والتزلج في منتجع غوديردزي على بُعد ساعتين فقط بالسيارة من باتومي بدون وديعة (0 لاري).',
        readTime: '7 دقائق قراءة',
        breadcrumb: 'باتومي في الشتاء',
      },
    },
  },

  'georgia-driving-rules-tolls-parking-fines': {
    slug: 'georgia-driving-rules-tolls-parking-fines',
    publishedAt: '2026-12-29',
    updatedAt: '2026-12-29',
    heroImage: '/images/hero-georgia.jpg',
    recommendedCarSlugs: [
      'toyota-prius',
      'ford-escape-2010',
      'subaru-forester-2016',
      'toyota-camry',
    ],
    relatedLandingSlugs: [
      'no-deposit-car-rental-georgia',
      'kutaisi-airport-car-rental',
      'tbilisi-airport-car-rental',
      '4x4-suv-rental-georgia',
    ],
    copy: {
      ru: {
        title: 'Есть ли платные дороги в Грузии? + Парковки, АЗС, штрафы за телефон, ДТП и коровы на автобане',
        description:
          'Честная памятка водителю в Грузии: платных дорог нет, почему нельзя «договариваться на месте» при ДТП, штрафы за телефон в руке, оригинал прав, камеры средней скорости (+15 км/ч), парковки, АЗС и животные на трассе.',
        badge: '🚦 Памятка водителю • Дороги, штрафы, ДТП и АЗС в Грузии',
        h1: 'Есть ли платные дороги в Грузии? Парковки, АЗС, штрафы за телефон, ДТП и реальные правила',
        subtitle:
          'Короткий ответ: платных дорог и виньеток в Грузии нет. Но есть 5 жёстких нюансов, на которых туристы реально теряют деньги: от попыток «договориться на месте» при ДТП до штрафов за телефон в руке и коров на разделительной автобана.',
        readTime: '7 мин чтения',
        breadcrumb: 'Платные дороги, ПДД и штрафы',
        intro:
          'Водить машину в Грузии комфортно: главные трассы между Тбилиси, Кутаиси и Батуми бесплатные и с хорошим покрытием, а навигаторы Google Maps и Waze работают отлично. Чтобы поездка прошла без единого штрафа и неприятных сюрпризов, собрали главные практические правила из реального опыта на дорогах Грузии.',
        comparisonHeading: 'Быстрая шпаргалка по дорогам и правилам в Грузии',
        comparisonTable: {
          headers: ['Вопрос', 'Как устроено в Грузии', 'На что обратить внимание'],
          rows: [
            ['Платные дороги / виньетки', 'Отсутствуют (0 ₾)', 'Все трассы и автобан бесплатны для легковых авто'],
            ['Телефон в руке за рулём', 'Строгий штраф от патруля', 'Используйте держатель, Bluetooth или CarPlay'],
            ['Водительские права', 'Только физический оригинал', 'Электронные права в приложении для иностранцев не действуют'],
            ['Превышение скорости', 'Нештрафуемый порог +15 км/ч', 'На трассах стоят секционные камеры средней скорости'],
            ['ДТП с местным водителем', 'Всегда вызывать 112 и оформлять', 'Никогда не «договаривайтесь на месте» — иначе КАСКО не сработает'],
            ['Алкоголь за рулём', 'Порог 0.3 промилле, строгий штраф', 'Лишение прав; для винных поездок берите 2-го водителя (0 ₾)'],
          ],
        },
        sections: [
          {
            id: 'toll-roads-fuel-parking',
            badge: '1. Трассы, АЗС и парковки',
            heading: 'Платные дороги, лучшие АЗС и парковки в Тбилиси и Батуми',
            paragraphs: [
              'В Грузии нет платных автобанов, пунктов оплаты или электронных виньеток для туристических легковых автомобилей — вы свободно ездите по всей стране.',
            ],
            bullets: [
              'Лучшие сетевые АЗС: Wissol, Rompetrol, Gulf и Socar — стабильное качество топлива, оплата картой и наличными (заправщики обычно заливают топливо сами, выходить не обязательно).',
              'Платные парковки в Тбилиси и Батуми: в центральных районах действует зональная почасовая парковка. Оплачивается через мобильное приложение или уличный терминал по номеру авто — инспекторы проверяют машины очень часто.',
              'Проверка штрафов онлайн: любые видеоштрафы с камер можно в любой момент проверить по номеру авто на официальном портале protocols.ge.',
            ],
          },
          {
            id: 'accident-never-settle-informally',
            badge: '2. Главное правило при ДТП',
            heading: 'Почему при ДТП никогда нельзя «договариваться на месте»',
            paragraphs: [
              'Если вас задел местный водитель (даже слегка притёр бампер или зеркало), почти наверняка начнутся эмоциональные уговоры: «Брат, не вызывай полицию, у меня свой мастер, завтра всё оплачу». На это категорически нельзя соглашаться, если машина застрахована по КАСКО.',
            ],
            bullets: [
              'Без протокола полиции (112) страховая компания КАСКО откажет в выплате.',
              'Как только вы разъехались «под честное слово», виновник в чужой стране часто перестаёт брать трубку — и весь ремонт ложится на вас.',
              'При официальном оформлении через 112 (операторы говорят по-русски и по-английски), если виновник — третье лицо, полная страховка КАСКО покрывает ущерб без доплат с вашей стороны.',
              'Алгоритм: не двигайте машины (или сначала снимите подробное видео), сразу позвоните в прокат и в 112, и спокойно настаивайте на официальном протоколе.',
            ],
            callout:
              'В VASILII RENT работает круглосуточная линия помощи при ДТП (+995 591 181 430) — мы сразу подключаемся и ведём вас по шагам.',
          },
          {
            id: 'phone-fines-and-license',
            badge: '3. Полиция и документы',
            heading: 'Штрафы за телефон в руке и строго оригинал водительских прав',
            paragraphs: [
              'Патрульная полиция в Грузии ездит с включёнными мигалками и внимательно следит за двумя вещами:',
            ],
            bullets: [
              'Телефон в руке за рулём: патруль реально останавливает и штрафует даже если вы не разговариваете, а просто держите телефон в руке, чтобы посмотреть поворот на карте. Всегда крепите телефон в держатель и используйте Bluetooth / Apple CarPlay.',
              'Строго оригинал прав (пластик): электронные права в мобильном приложении или фото в телефоне для иностранцев в Грузии не действуют и приравниваются к езде без прав.',
              'Международное ВУ (МВУ): если ваши национальные права продублированы латиницей (РФ, СНГ, ЕС, США, Великобритания, ОАЭ, Израиль), МВУ не требуется.',
            ],
          },
          {
            id: 'speed-cameras-alcohol',
            badge: '4. Камеры и алкоголь',
            heading: 'Секционные камеры средней скорости (+15 км/ч) и строгий лимит алкоголя',
            bullets: [
              'Камеры средней скорости: на магистралях (Тбилиси – Кутаиси – Батуми) притормозить перед одним столбом бесполезно — система считает среднюю скорость на всём участке.',
              'Нештрафуемый лимит: +15 км/ч к знаку (при ограничении 90 км/ч штраф приходит от 106 км/ч).',
              'Алкоголь за рулём: допустимый порог 0.3 промилле, за превышение — сразу лишение прав и крупный штраф. Для винных поездок по Кахетии планируйте ночёвку или бесплатно вписывайте второго водителя (0 ₾).',
            ],
          },
          {
            id: 'cows-pigs-on-highways',
            badge: '5. Животные на дорогах',
            heading: 'Коровы на разделительной полосе автобана и свиньи в западной Грузии',
            paragraphs: [
              'Животные на дорогах в Грузии встречаются не только на горных серпантинах Сванетии и Казбеги — будьте внимательны даже на скоростных магистралях:',
            ],
            bullets: [
              'Коровы на автобанах: спокойно пасутся прямо на зелёной центральной разделительной полосе, а к вечеру, возвращаясь домой, начинают переходить через скоростные ряды.',
              'Свиньи на дорогах западной Грузии (Имеретия, Самегрело, Аджария): они ниже коров, резче меняют направление и их сложнее заметить в сумерках.',
              'Золотое правило: сбрасывайте скорость перед слепыми поворотами и при виде любых животных на обочине или разделительной.',
            ],
          },
        ],
        tipsHeading: 'Как сделать поездку за рулём в Грузии максимально спокойной',
        tips: [
          {
            icon: '🛡️',
            title: 'Полное КАСКО + ОСАГО без франшизы',
            text: 'В VASILII RENT полная страховка уже включена в цену; при стаже от 2 лет франшиза 0 ₾.',
          },
          {
            icon: '🚨',
            title: 'Поддержка на дороге 24/7 (SOS)',
            text: 'Круглосуточная горячая линия и гарантия подмены авто, если в пути возникнет техническая проблема.',
          },
          {
            icon: '👥',
            title: 'Второй водитель — 0 ₾',
            text: 'Делите дорогу в дальних переездах и на винных маршрутах без доплат в договоре.',
          },
          {
            icon: '🛣️',
            title: 'Безлимитный пробег и залог 0 ₾',
            text: 'Ездите по всей Грузии без лимитов километража и без блокировки денег на карте.',
          },
        ],
        carsHeading: 'Надёжные авто с полным КАСКО для поездок по Грузии',
        carsSubtitle:
          'Цены указаны за сутки на 6–13 дней (-20%). Залог 0 ₾, КАСКО + ОСАГО, безлимитный пробег и поддержка 24/7.',
        faqs: [
          {
            q: 'Есть ли платные дороги или виньетки в Грузии?',
            a: 'Нет, в Грузии нет платных дорог и виньеток для легковых автомобилей — все трассы, включая автобан Тбилиси – Кутаиси – Батуми, полностью бесплатны.',
          },
          {
            q: 'Штрафует ли полиция Грузии за телефон в руке за рулём?',
            a: 'Да, патрульная полиция активно следит за этим и выписывает штрафы даже за то, что вы держите телефон в руке для навигации. Используйте держатель или Bluetooth / CarPlay.',
          },
          {
            q: 'Что делать, если в Грузии произошло ДТП и виновник просит не вызывать полицию?',
            a: 'Никогда не соглашайтесь «договориться на месте». Всегда звоните в 112 и в прокат для официального оформления протокола — только так действует страховка КАСКО.',
          },
          {
            q: 'Как проверить штрафы с камер в Грузии?',
            a: 'Штрафы можно проверить онлайн по государственному номеру автомобиля на официальном сайте protocols.ge.',
          },
        ],
      },

      en: {
        title: 'Are There Toll Roads in Georgia? + Parking, Fuel, Phone Fines, Accidents & Highway Livestock',
        description:
          'Honest driving guide for Georgia: zero toll roads, why you must never settle an accident informally, police fines for holding a phone, physical license rule, average-speed cameras (+15 km/h), parking, fuel stations & cows on highways.',
        badge: '🚦 Driving Guide • Tolls, Parking, Police & Road Rules in Georgia',
        h1: 'Are There Toll Roads in Georgia? Parking, Fuel, Phone Fines & Real Local Road Rules',
        subtitle:
          'Short answer: Georgia has zero toll roads or vignettes. Still, there are 5 real-world road rules where tourists lose money — from settling minor accidents informally to phone-in-hand fines and cows grazing on highway medians.',
        readTime: '7 min read',
        breadcrumb: 'Tolls, Rules & Fines',
        intro:
          'Driving across Georgia is straightforward: main highways linking Tbilisi, Kutaisi, and Batumi are free and well-paved, and Google Maps / Waze work reliably. To enjoy your road trip without a single fine or headache, here are the practical local rules every foreign driver should know before turning the key.',
        comparisonHeading: 'Quick Cheat Sheet: Driving Rules in Georgia',
        comparisonTable: {
          headers: ['Topic', 'Rule in Georgia', 'What to Watch Out For'],
          rows: [
            ['Toll roads / vignettes', 'None (0 ₾)', 'All highways & mountain roads are free for passenger cars'],
            ['Phone in hand while driving', 'Actively fined by patrol police', 'Always use a dashboard mount, Bluetooth, or CarPlay'],
            ['Driver’s license', 'Physical original required', 'Digital / mobile app licenses are NOT accepted for foreigners'],
            ['Speed cameras', '+15 km/h tolerance buffer', 'Highways use section average-speed cameras'],
            ['Minor traffic accident', 'Always call 112 & file a report', 'Never settle informally — insurance requires an official report'],
            ['Drink-driving', 'Strict 0.3‰ limit', 'Heavy fines & license suspension; add a free 2nd driver (0 ₾)'],
          ],
        },
        sections: [
          {
            id: 'toll-roads-fuel-parking',
            badge: '1. Tolls, Fuel & Parking',
            heading: 'Zero Toll Roads, Best Gas Stations & City Parking in Tbilisi and Batumi',
            paragraphs: [
              'There are no toll roads, toll booths, or highway vignettes anywhere in Georgia for passenger cars — you can drive freely across the entire country.',
            ],
            bullets: [
              'Best fuel chains: Wissol, Rompetrol, Gulf, and Socar offer reliable fuel quality and accept both cards and cash (attendants normally pump the fuel for you).',
              'Paid city parking in Tbilisi & Batumi: central zones use hourly zonal parking paid via mobile apps or street payboxes by license plate. Parking inspectors patrol frequently.',
              'Check camera fines online: any traffic camera tickets can be checked anytime by plate number at protocols.ge.',
            ],
          },
          {
            id: 'accident-never-settle-informally',
            badge: '2. #1 Rule After Any Accident',
            heading: 'Why You Must Never “Settle on the Spot” After a Fender-Bender',
            paragraphs: [
              'If a local driver bumps your car (even a minor scrape on the bumper or mirror), you will almost certainly hear an emotional plea: “My friend, please don’t call the police — I have my own mechanic, I’ll pay everything tomorrow.” Never agree to this when your rental car is insured.',
            ],
            bullets: [
              'No police report (112) = no CDW insurance payout.',
              'Once you drive away on a verbal promise, the other driver often stops answering the phone — leaving you with the full repair bill in a foreign country.',
              'When patrol police officially document that another driver is at fault, comprehensive CDW insurance covers the damage completely with zero cost to you.',
              'Exact steps: do not move the cars (or film clear video with lane markings first), call your rental company and dial 112 (English-speaking operators 24/7), and politely insist on an official report.',
            ],
            callout:
              'VASILII RENT provides a dedicated 24/7 roadside & accident support line (+995 591 181 430) — we guide you step by step.',
          },
          {
            id: 'phone-fines-and-license',
            badge: '3. Police & License Rules',
            heading: 'Phone-in-Hand Fines & Mandatory Physical Driver’s License',
            paragraphs: [
              'Georgian patrol police cruise constantly with flashing roof lights and strictly enforce two rules:',
            ],
            bullets: [
              'Holding your phone while driving: police actively pull over and fine drivers even if you are only holding the phone to check Google Maps. Always mount your phone and use Bluetooth or Apple CarPlay.',
              'Original physical license only: digital mobile-app licenses or phone photos are NOT accepted for foreign drivers in Georgia and are treated as driving without a license.',
              'International Driving Permit (IDP): if your national license uses Latin script (EU, UK, US, Canada, Australia, UAE, Israel, CIS with Latin letters), no IDP is required.',
            ],
          },
          {
            id: 'speed-cameras-alcohol',
            badge: '4. Speed Cameras & Alcohol',
            heading: 'Average-Speed Camera Zones (+15 km/h) & Strict Alcohol Limit',
            bullets: [
              'Section average-speed cameras: on the Tbilisi–Kutaisi–Batumi highway, braking right before a single camera pole doesn’t help — the system calculates average speed across the entire stretch.',
              'Speed tolerance: +15 km/h above the posted sign (e.g., in a 90 km/h zone, fines start at 106 km/h).',
              'Alcohol limit: strict 0.3‰ threshold with heavy fines and license suspension. For Kakheti wine trips, stay overnight or add a free 2nd driver (0 ₾) to your contract.',
            ],
          },
          {
            id: 'cows-pigs-on-highways',
            badge: '5. Livestock on Roads',
            heading: 'Cows on Highway Medians & Pigs in Western Georgia',
            paragraphs: [
              'Livestock in Georgia isn’t limited to mountain switchbacks in Svaneti or Kazbegi — stay alert even on multi-lane highways:',
            ],
            bullets: [
              'Cows on highways: cows calmly graze right on the grassy central dividing strip of major highways and cross fast lanes at dusk when walking home.',
              'Pigs in western Georgia (Imereti, Samegrelo, Adjara): lower, faster, and harder to spot at twilight.',
              'Golden rule: ease off the gas around blind turns and whenever you spot animals on the shoulder or center median.',
            ],
          },
        ],
        tipsHeading: 'How to Make Driving in Georgia Completely Stress-Free',
        tips: [
          {
            icon: '🛡️',
            title: 'Full CDW + TPL Insurance Included',
            text: 'Comprehensive coverage is built into every VASILII RENT rate, with 0 ₾ deductible for drivers with 2+ years of experience.',
          },
          {
            icon: '🚨',
            title: '24/7 Roadside & Accident Support',
            text: 'Dedicated emergency line plus a replacement car guarantee so your trip never stops.',
          },
          {
            icon: '👥',
            title: 'Free Second Driver (0 ₾)',
            text: 'Share long highway drives and wine-country tastings with zero extra fee.',
          },
          {
            icon: '🛣️',
            title: 'Unlimited Mileage & 0 ₾ Deposit',
            text: 'Explore Georgia freely without kilometer caps or credit card holds.',
          },
        ],
        carsHeading: 'Reliable Fully Insured Cars for Driving Across Georgia',
        carsSubtitle:
          'Rates shown include the 6–13 day discount (-20%). 0 ₾ deposit, full CDW + TPL insurance, unlimited mileage & 24/7 support.',
        faqs: [
          {
            q: 'Are there any toll roads or vignettes in Georgia?',
            a: 'No! Georgia has zero toll roads or vignettes for passenger cars — every highway, including the Tbilisi–Kutaisi–Batumi expressway, is completely free.',
          },
          {
            q: 'Do Georgian police fine tourists for holding a phone while driving?',
            a: 'Yes, patrol police actively fine drivers for holding a phone in their hand, even just to look at navigation. Always use a phone mount or Bluetooth / CarPlay.',
          },
          {
            q: 'What should I do if a local driver asks to settle a minor accident without calling police?',
            a: 'Never agree to settle informally. Always call 112 and your rental company to file an official police report — otherwise comprehensive insurance cannot cover the repair.',
          },
          {
            q: 'How can I check if I received a speed camera fine in Georgia?',
            a: 'You can check camera fines anytime online by license plate at the official portal protocols.ge.',
          },
        ],
      },
    },
  },
}

export function isValidGuideSlug(slug: string): slug is GuideSlug {
  return (GUIDE_SLUGS as readonly string[]).includes(slug)
}

const LOCALIZED_GUIDES: Partial<Record<Locale, Record<string, GuideCopy>>> = {
  de: guidesDe as Record<string, GuideCopy>,
  pl: guidesPl as Record<string, GuideCopy>,
  uk: guidesUk as Record<string, GuideCopy>,
  fr: guidesFr as Record<string, GuideCopy>,
  it: guidesIt as Record<string, GuideCopy>,
  tr: guidesTr as Record<string, GuideCopy>,
  ar: guidesAr as Record<string, GuideCopy>,
  fa: guidesFa as Record<string, GuideCopy>,
}

export function getGuideCopy(slug: GuideSlug, locale: Locale): GuideCopy {
  const article = GUIDE_ARTICLES[slug]
  if (locale === 'en') return article.copy.en
  if (locale === 'ru') return article.copy.ru
  const localized = LOCALIZED_GUIDES[locale]?.[slug]
  if (localized) return localized
  return article.copy.en
}
