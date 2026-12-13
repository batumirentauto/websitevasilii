import type { Metadata } from 'next'
import { Locale, LOCALE_OG_MAP, buildAlternates } from '@/i18n/config'
import { getServerSideURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'

export type CorePageKey =
  | 'home'
  | 'batumi'
  | 'tbilisi'
  | 'kutaisi'
  | 'terms'
  | 'faq'
  | 'guide'
  | 'contacts'
  | 'reviews'
  | 'sos'

interface PageSeoEntry {
  title: string
  description: string
  breadcrumb: string
}

const CORE_SEO: Record<CorePageKey, Record<Locale, PageSeoEntry>> = {
  home: {
    en: {
      title: 'Car Rental in Georgia — Zero Deposit & No Credit Card | Tbilisi, Kutaisi, Batumi',
      description:
        'Rent a car in Georgia with 0 deposit and no prepayment. 24/7 delivery to Kutaisi, Tbilisi & Batumi airports, full CDW + TPL insurance, unlimited mileage, free one-way return.',
      breadcrumb: 'Home',
    },
    ru: {
      title: 'Аренда авто в Грузии без залога и предоплаты | Тбилиси, Батуми, Кутаиси',
      description:
        'Прокат автомобилей в Грузии от 1 суток без депозита (0 ₾) и предоплаты. Подача в аэропорты Тбилиси, Кутаиси и Батуми, КАСКО + ОСАГО, безлимитный пробег, возврат в другом городе 0 ₾.',
      breadcrumb: 'Главная',
    },
    uk: {
      title: 'Оренда авто в Грузії без застави та передоплати | Тбілісі, Батумі, Кутаїсі',
      description:
        'Прокат автомобілів у Грузії без депозиту (0 ₾) і передоплати. Подача в аеропорти Тбілісі, Кутаїсі та Батумі, повне КАСКО + ОСАГО, безлімітний пробіг.',
      breadcrumb: 'Головна',
    },
    pl: {
      title: 'Wynajem samochodów w Gruzji bez kaucji i karty kredytowej | Kutaisi, Tbilisi, Batumi',
      description:
        'Wypożyczalnia aut w Gruzji bez depozytu (0 ₾) i przedpłaty. Odbiór 24/7 na lotnisku Kutaisi (KUT), Tbilisi i Batumi. Pełne ubezpieczenie, bez limitu kilometrów.',
      breadcrumb: 'Strona główna',
    },
    de: {
      title: 'Mietwagen in Georgien ohne Kaution & Kreditkarte | Tiflis, Kutaissi, Batumi',
      description:
        'Auto mieten in Georgien ohne Kaution (0 ₾) und ohne Vorauszahlung. 24/7 Übergabe an den Flughäfen Kutaissi, Tiflis & Batumi. Vollkasko, unbegrenzte Kilometer.',
      breadcrumb: 'Startseite',
    },
    fr: {
      title: 'Location de voiture en Géorgie sans caution ni carte de crédit | Tbilissi, Koutaïssi, Batumi',
      description:
        'Louez une voiture en Géorgie sans dépôt (0 ₾) et sans prépaiement. Livraison 24/7 aux aéroports de Koutaïssi, Tbilissi et Batumi. Assurance complète, kilométrage illimité.',
      breadcrumb: 'Accueil',
    },
    it: {
      title: 'Noleggio auto in Georgia senza deposito né carta di credito | Tbilisi, Kutaisi, Batumi',
      description:
        'Noleggio auto in Georgia senza cauzione (0 ₾) e senza anticipo. Consegna 24/7 agli aeroporti di Kutaisi, Tbilisi e Batumi. Assicurazione completa, km illimitati.',
      breadcrumb: 'Home',
    },
    tr: {
      title: 'Gürcistan Araç Kiralama — Depozitosuz & Kredi Kartsız | Tiflis, Batum, Kutaisi',
      description:
        'Gürcistan’da 0 depozito ve ön ödemesiz araç kiralama. Batum, Tiflis ve Kutaisi Havalimanı 7/24 teslimat, tam kasko, sınırsız kilometre.',
      breadcrumb: 'Ana Sayfa',
    },
    ar: {
      title: 'تأجير سيارات في جورجيا بدون تأمين وبدون بطاقة ائتمان | تبليسي، باتومي، كوتايسي',
      description:
        'استئجار سيارة في جورجيا بدون وديعة (0 لاري) وبدون دفع مسبق. تسليم 24/7 في مطار تبليسي وباتومي وكوتايسي، تأمين شامل وكيلومترات غير محدودة.',
      breadcrumb: 'الرئيسية',
    },
    fa: {
      title: 'اجاره خودرو در گرجستان بدون دیپوزیت و پیش‌پرداخت | تفلیس، باتومی، کوتائیسی',
      description:
        'اجاره ماشین در گرجستان با دیپوزیت صفر و بدون پیش‌پرداخت. تحویل ۲۴ ساعته در فرودگاه تفلیس، باتومی و کوتائیسی، بیمه کامل و کیلومتر نامحدود.',
      breadcrumb: 'صفحه اصلی',
    },
  },
  batumi: {
    en: {
      title: 'Car Rental in Batumi & Batumi Airport (BUS) — Zero Deposit',
      description:
        'Rent a car in Batumi with 0 deposit and no prepayment. Free pick-up at our Batumi base or Batumi Airport delivery, full insurance, unlimited mileage.',
      breadcrumb: 'Batumi Car Rental',
    },
    ru: {
      title: 'Аренда авто в Батуми и аэропорту Батуми (BUS) без залога',
      description:
        'Прокат автомобилей в Батуми без депозита (0 ₾) и предоплаты. Бесплатная выдача с базы на Варшанидзе 154 или подача в аэропорт Батуми. КАСКО + ОСАГО.',
      breadcrumb: 'Аренда авто в Батуми',
    },
    uk: {
      title: 'Оренда авто в Батумі та аеропорту Батумі без застави',
      description:
        'Прокат авто в Батумі без депозиту (0 ₾) і передоплати. Видача з бази або подача в аеропорт Батумі. Повна страховка КАСКО + ОСАГО.',
      breadcrumb: 'Оренда авто в Батумі',
    },
    pl: {
      title: 'Wynajem aut Batumi i lotnisko Batumi (BUS) bez kaucji',
      description:
        'Wypożyczalnia samochodów w Batumi bez depozytu i przedpłaty. Odbiór w biurze lub dostawa na lotnisko Batumi. Pełne ubezpieczenie i bez limitu km.',
      breadcrumb: 'Wynajem aut Batumi',
    },
    de: {
      title: 'Mietwagen Batumi & Flughafen Batumi (BUS) ohne Kaution',
      description:
        'Auto mieten in Batumi ohne Kaution (0 ₾) und ohne Vorauszahlung. Abholung in Batumi oder am Flughafen Batumi. Vollkasko, unbegrenzte Kilometer.',
      breadcrumb: 'Mietwagen Batumi',
    },
    fr: {
      title: 'Location de voiture Batumi & Aéroport de Batumi (BUS) sans caution',
      description:
        'Louez une voiture à Batumi sans dépôt et sans prépaiement. Livraison à l’aéroport de Batumi, assurance complète, kilométrage illimité.',
      breadcrumb: 'Location voiture Batumi',
    },
    it: {
      title: 'Noleggio auto Batumi e Aeroporto di Batumi (BUS) senza cauzione',
      description:
        'Noleggio auto a Batumi senza deposito (0 ₾) e senza anticipo. Consegna in aeroporto a Batumi, assicurazione completa, chilometri illimitati.',
      breadcrumb: 'Noleggio auto Batumi',
    },
    tr: {
      title: 'Batum Araç Kiralama ve Batum Havalimanı (BUS) — Depozitosuz',
      description:
        'Batum’da depozitosuz ve ön ödemesiz araç kiralama. Batum Havalimanı ve şehir içi teslimat, tam kasko, sınırsız kilometre.',
      breadcrumb: 'Batum Araç Kiralama',
    },
    ar: {
      title: 'تأجير سيارات في باتومي ومطار باتومي (BUS) بدون تأمين',
      description:
        'استئجار سيارة في باتومي بدون وديعة وبدون دفع مسبق. تسليم في مطار باتومي أو الفندق مع تأمين شامل وكيلومترات غير محدودة.',
      breadcrumb: 'تأجير سيارات باتومي',
    },
    fa: {
      title: 'اجاره خودرو در باتومی و فرودگاه باتومی بدون دیپوزیت',
      description:
        'اجاره ماشین در باتومی بدون دیپوزیت و پیش‌پرداخت. تحویل در فرودگاه باتومی، بیمه کامل و کیلومتر نامحدود.',
      breadcrumb: 'اجاره خودرو در باتومی',
    },
  },
  tbilisi: {
    en: {
      title: 'Car Rental in Tbilisi & Tbilisi Airport (TBS) — Zero Deposit',
      description:
        'Rent a car in Tbilisi with 0 deposit and no credit card required. Pick-up at Nutsubidze base or delivery to Tbilisi Airport (TBS) and hotels 24/7.',
      breadcrumb: 'Tbilisi Car Rental',
    },
    ru: {
      title: 'Аренда авто в Тбилиси с подачей в аэропорт Тбилиси (TBS) без залога',
      description:
        'Прокат автомобилей в Тбилиси без депозита (0 ₾) и предоплаты. Выдача с базы на Нуцубидзе, доставка в аэропорт Тбилиси (TBS) и к отелям. КАСКО + ОСАГО.',
      breadcrumb: 'Аренда авто в Тбилиси',
    },
    uk: {
      title: 'Оренда авто в Тбілісі та аеропорту Тбілісі (TBS) без застави',
      description:
        'Прокат авто в Тбілісі без депозиту (0 ₾) і передоплати. Видача на Нуцубідзе або доставка в аеропорт Тбілісі (TBS) і до готелів.',
      breadcrumb: 'Оренда авто в Тбілісі',
    },
    pl: {
      title: 'Wynajem samochodów Tbilisi i lotnisko Tbilisi (TBS) bez kaucji',
      description:
        'Wypożyczalnia aut w Tbilisi bez depozytu i karty kredytowej. Dostawa na lotnisko Tbilisi (TBS) i pod hotel 24/7. Pełne ubezpieczenie.',
      breadcrumb: 'Wynajem aut Tbilisi',
    },
    de: {
      title: 'Mietwagen Tiflis & Flughafen Tiflis (TBS) ohne Kaution',
      description:
        'Auto mieten in Tiflis ohne Kaution (0 ₾) und ohne Kreditkarte. Übergabe am Flughafen Tiflis (TBS) oder Hotel. Vollkasko, unbegrenzte Kilometer.',
      breadcrumb: 'Mietwagen Tiflis',
    },
    fr: {
      title: 'Location de voiture Tbilissi & Aéroport de Tbilissi (TBS) sans caution',
      description:
        'Louez une voiture à Tbilissi sans dépôt ni carte de crédit. Livraison à l’aéroport de Tbilissi (TBS) ou à votre hôtel 24/7.',
      breadcrumb: 'Location voiture Tbilissi',
    },
    it: {
      title: 'Noleggio auto Tbilisi e Aeroporto di Tbilisi (TBS) senza deposito',
      description:
        'Noleggio auto a Tbilisi senza cauzione e senza carta di credito. Consegna in aeroporto Tbilisi (TBS) o hotel 24/7.',
      breadcrumb: 'Noleggio auto Tbilisi',
    },
    tr: {
      title: 'Tiflis Araç Kiralama ve Tiflis Havalimanı (TBS) — Depozitosuz',
      description:
        'Tiflis’te depozitosuz ve kredi kartsız araç kiralama. Tiflis Havalimanı (TBS) ve otele 7/24 teslimat, tam kasko.',
      breadcrumb: 'Tiflis Araç Kiralama',
    },
    ar: {
      title: 'تأجير سيارات في تبليسي ومطار تبليسي (TBS) بدون تأمين',
      description:
        'استئجار سيارة في تبليسي بدون وديعة وبدون بطاقة ائتمان. توصيل إلى مطار تبليسي (TBS) والفنادق على مدار الساعة مع تأمين شامل.',
      breadcrumb: 'تأجير سيارات تبليسي',
    },
    fa: {
      title: 'اجاره خودرو در تفلیس و فرودگاه تفلیس (TBS) بدون دیپوزیت',
      description:
        'اجاره ماشین در تفلیس بدون دیپوزیت و پیش‌پرداخت. تحویل ۲۴ ساعته در فرودگاه تفلیس (TBS) و هتل، بیمه کامل.',
      breadcrumb: 'اجاره خودرو در تفلیس',
    },
  },
  kutaisi: {
    en: {
      title: 'Kutaisi Airport (KUT) Car Rental 24/7 — Zero Deposit & Unlimited Mileage',
      description:
        'Direct 24/7 car handover at Kutaisi International Airport (KUT) for all Wizz Air & international flights. 0 deposit, no prepayment, free one-way return to Tbilisi or Batumi.',
      breadcrumb: 'Kutaisi Airport Car Rental',
    },
    ru: {
      title: 'Аренда авто в аэропорту Кутаиси (KUT) 24/7 без залога и лимита пробега',
      description:
        'Прокат авто прямо в Международном аэропорту Кутаиси (KUT) без депозита (0 ₾) и предоплаты. Круглосуточная встреча у терминала, возврат в Тбилиси или Батуми 0 ₾.',
      breadcrumb: 'Аренда авто в Кутаиси',
    },
    uk: {
      title: 'Оренда авто в аеропорту Кутаїсі (KUT) 24/7 без застави',
      description:
        'Прокат автомобілів в аеропорту Кутаїсі (KUT) без депозиту (0 ₾) і передоплати. Цілодобова зустріч біля терміналу, повернення в Тбілісі або Батумі 0 ₾.',
      breadcrumb: 'Оренда авто в Кутаїсі',
    },
    pl: {
      title: 'Wynajem aut lotnisko Kutaisi (KUT) 24/7 bez kaucji — odbiór po locie Wizz Air',
      description:
        'Wypożyczalnia samochodów na lotnisku Kutaisi (KUT) bez depozytu i karty kredytowej. Odbiór 24/7 przy terminalu, bezpłatny zwrot w Tbilisi lub Batumi.',
      breadcrumb: 'Wynajem aut lotnisko Kutaisi',
    },
    de: {
      title: 'Mietwagen Flughafen Kutaissi (KUT) 24/7 ohne Kaution & Kreditkarte',
      description:
        'Direkte Fahrzeugübergabe am Flughafen Kutaissi (KUT) rund um die Uhr. 0 Kaution, keine Vorauszahlung, kostenlose Einwegmiete nach Tiflis oder Batumi.',
      breadcrumb: 'Mietwagen Flughafen Kutaissi',
    },
    fr: {
      title: 'Location de voiture Aéroport de Koutaïssi (KUT) 24/7 sans caution',
      description:
        'Remise directe 24/7 à l’aéroport de Koutaïssi (KUT). Sans dépôt ni prépaiement, retour gratuit à Tbilissi ou Batumi, kilométrage illimité.',
      breadcrumb: 'Location voiture Koutaïssi',
    },
    it: {
      title: 'Noleggio auto Aeroporto di Kutaisi (KUT) 24/7 senza deposito',
      description:
        'Consegna diretta 24/7 all’aeroporto di Kutaisi (KUT) per tutti i voli. Zero cauzione, nessun anticipo, riconsegna gratuita a Tbilisi o Batumi.',
      breadcrumb: 'Noleggio auto Kutaisi',
    },
    tr: {
      title: 'Kutaisi Havalimanı (KUT) 7/24 Depozitosuz Araç Kiralama',
      description:
        'Kutaisi Uluslararası Havalimanı’nda (KUT) 7/24 terminal teslim araç kiralama. 0 depozito, sınırsız kilometre, Tiflis veya Batum’da ücretsiz teslim.',
      breadcrumb: 'Kutaisi Havalimanı Kiralama',
    },
    ar: {
      title: 'تأجير سيارات مطار كوتايسي (KUT) 24/7 بدون تأمين',
      description:
        'استلام فوري في مطار كوتايسي الدولي (KUT) على مدار الساعة بدون وديعة وبدون دفع مسبق. إمكانية التسليم في تبليسي أو باتومي مجاناً.',
      breadcrumb: 'تأجير سيارات كوتايسي',
    },
    fa: {
      title: 'اجاره خودرو فرودگاه کوتائیسی (KUT) ۲۴ ساعته بدون دیپوزیت',
      description:
        'تحویل مستقیم خودرو در فرودگاه بین‌المللی کوتائیسی (KUT) به صورت ۲۴ ساعته بدون دیپوزیت و پیش‌پرداخت. امکان تحویل در تفلیس یا باتومی رایگان.',
      breadcrumb: 'اجاره خودرو در کوتائیسی',
    },
  },
  terms: {
    en: {
      title: 'Car Rental Terms & Conditions in Georgia — Zero Deposit, Full Insurance',
      description:
        'Transparent car rental terms in Georgia: minimum age 21, 0 deposit, no prepayment, full CDW + TPL insurance, unlimited mileage, free 2nd driver.',
      breadcrumb: 'Rental Terms',
    },
    ru: {
      title: 'Условия аренды авто в Грузии без залога и предоплаты',
      description:
        'Прозрачные условия проката в Грузии: возраст от 21 года, стаж от 0 лет, КАСКО + ОСАГО без франшизы (от 2 лет стажа), бесплатный 1-й час продления.',
      breadcrumb: 'Условия аренды',
    },
    uk: {
      title: 'Умови оренди авто в Грузії без застави',
      description:
        'Прозорі умови прокату в Грузії: вік від 21 року, 0 застави, КАСКО + ОСАГО, безлімітний пробіг, безкоштовна 1-ша година продовження.',
      breadcrumb: 'Умови оренди',
    },
    pl: {
      title: 'Warunki wynajmu samochodu w Gruzji bez kaucji',
      description:
        'Przejrzyste zasady wynajmu aut w Gruzji: wiek od 21 lat, 0 kaucji, brak przedpłaty, pełne ubezpieczenie, drugi kierowca gratis.',
      breadcrumb: 'Warunki wynajmu',
    },
    de: {
      title: 'Mietbedingungen für Mietwagen in Georgien ohne Kaution',
      description:
        'Transparente Mietbedingungen: Mindestalter 21, 0 Kaution, keine Vorauszahlung, Vollkasko, unbegrenzte Kilometer, Zweitfahrer kostenlos.',
      breadcrumb: 'Mietbedingungen',
    },
    fr: {
      title: 'Conditions de location de voiture en Géorgie sans caution',
      description:
        'Conditions transparentes : âge dès 21 ans, 0 caution, sans prépaiement, assurance complète, kilométrage illimité, 2e conducteur gratuit.',
      breadcrumb: 'Conditions',
    },
    it: {
      title: 'Condizioni di noleggio auto in Georgia senza cauzione',
      description:
        'Condizioni chiare: età da 21 anni, zero deposito, nessun anticipo, assicurazione completa, km illimitati, secondo guidatore gratuito.',
      breadcrumb: 'Condizioni',
    },
    tr: {
      title: 'Gürcistan Depozitosuz Araç Kiralama Şartları',
      description:
        'Şeffaf kiralama koşulları: 21+ yaş, 0 depozito, ön ödemesiz rezervasyon, tam kasko, sınırsız kilometre, ücretsiz ikinci sürücü.',
      breadcrumb: 'Kiralama Şartları',
    },
    ar: {
      title: 'شروط تأجير السيارات في جورجيا بدون تأمين',
      description:
        'شروط واضحة لتأجير السيارات في جورجيا: العمر من 21 عاماً، بدون وديعة، تأمين شامل، كيلومترات غير محدودة وسائق إضافي مجاناً.',
      breadcrumb: 'شروط الإيجار',
    },
    fa: {
      title: 'شرایط اجاره خودرو در گرجستان بدون دیپوزیت',
      description:
        'شرایط شفاف اجاره ماشین در گرجستان: حداقل سن ۲۱ سال، دیپوزیت صفر، بیمه کامل، کیلومتر نامحدود و راننده دوم رایگان.',
      breadcrumb: 'شرایط اجاره',
    },
  },
  faq: {
    en: {
      title: 'Georgia Car Rental FAQ — Deposit, Insurance, Licenses & Airport Pickup',
      description:
        'Answers to all questions about renting a car in Georgia: zero deposit, no credit card, driver license rules, mountain roads (Kazbegi, Mestia), one-way return.',
      breadcrumb: 'FAQ',
    },
    ru: {
      title: 'Частые вопросы (FAQ) об аренде авто в Грузии без залога',
      description:
        'Ответы на популярные вопросы о прокате авто в Батуми, Тбилиси и Кутаиси: залог 0 ₾, оплата, оригинал прав, страховка КАСКО, подача в аэропорт и возврат между городами.',
      breadcrumb: 'Частые вопросы',
    },
    uk: {
      title: 'Часті запитання (FAQ) про оренду авто в Грузії',
      description:
        'Відповіді на популярні запитання про прокат авто в Батумі, Тбілісі та Кутаїсі: 0 застави, оплата, права, страховка та подача в аеропорт.',
      breadcrumb: 'FAQ',
    },
    pl: {
      title: 'FAQ — Wynajem samochodu w Gruzji (kaucja, ubezpieczenie, lotnisko)',
      description:
        'Odpowiedzi na najczęstsze pytania o wynajem auta w Gruzji: brak kaucji, brak karty kredytowej, prawo jazdy, trasy górskie, zwrot w innym mieście.',
      breadcrumb: 'FAQ',
    },
    de: {
      title: 'FAQ — Mietwagen in Georgien (Kaution, Versicherung, Führerschein)',
      description:
        'Antworten auf häufige Fragen zur Autovermietung in Georgien: 0 Kaution, keine Kreditkarte, Führerschein, Bergstraßen und Einwegmiete.',
      breadcrumb: 'FAQ',
    },
    fr: {
      title: 'FAQ — Location de voiture en Géorgie (caution, assurance, permis)',
      description:
        'Réponses à toutes vos questions sur la location de voiture en Géorgie : sans caution, permis de conduire, assurance, routes de montagne.',
      breadcrumb: 'FAQ',
    },
    it: {
      title: 'FAQ — Noleggio auto in Georgia (cauzione, assicurazione, patente)',
      description:
        'Risposte alle domande frequenti sul noleggio auto in Georgia: zero deposito, patente, assicurazione completa, ritiro in aeroporto.',
      breadcrumb: 'FAQ',
    },
    tr: {
      title: 'Sıkça Sorulan Sorular (SSS) — Gürcistan Araç Kiralama',
      description:
        'Gürcistan’da araç kiralama hakkında merak edilenler: depozito, ödeme, ehliyet, kasko, havalimanı teslimatı ve şehirler arası iade.',
      breadcrumb: 'SSS',
    },
    ar: {
      title: 'الأسئلة الشائعة حول تأجير السيارات في جورجيا',
      description:
        'إجابات حول استئجار سيارة في جورجيا: بدون وديعة، رخصة القيادة، التأمين الشامل، الاستلام من المطار والتسليم في مدينة أخرى.',
      breadcrumb: 'الأسئلة الشائعة',
    },
    fa: {
      title: 'سوالات متداول اجاره خودرو در گرجستان',
      description:
        'پاسخ به سوالات رایج درباره اجاره ماشین در تفلیس، باتومی و کوتائیسی: دیپوزیت صفر، گواهینامه، بیمه و تحویل در فرودگاه.',
      breadcrumb: 'سوالات متداول',
    },
  },
  guide: {
    en: {
      title: 'Driving in Georgia Guide for Tourists: Rules, Cameras, Fines & Parking',
      description:
        'Essential driving guide for Georgia road trips: original driving license required, +15 km/h speed tolerance, average speed cameras, parking apps, mountain road tips.',
      breadcrumb: 'Driving Guide',
    },
    ru: {
      title: 'Памятка водителю в Грузии: ПДД, камеры, штрафы и парковки',
      description:
        'Полезный гид для автопутешествий по Грузии: оригинал прав, лимит +15 км/ч, секционные камеры средней скорости, проверка на protocols.ge, парковки и топливо.',
      breadcrumb: 'Памятка водителю',
    },
    uk: {
      title: 'Пам’ятка водію в Грузії: ПДР, камери, штрафи та паркування',
      description:
        'Гід для автоподорожей Грузією: оригінал прав, ліміт +15 км/год, камери середньої швидкості, перевірка штрафів і паркування.',
      breadcrumb: 'Пам’ятка водію',
    },
    pl: {
      title: 'Jazda samochodem po Gruzji: przepisy, fotoradary, mandaty i parkingi',
      description:
        'Praktyczny przewodnik dla kierowców w Gruzji: wymagane prawo jazdy, limit +15 km/h, odcinkowy pomiar prędkości, płatne parkingi i drogi górskie.',
      breadcrumb: 'Poradnik kierowcy',
    },
    de: {
      title: 'Autofahren in Georgien: Verkehrsregeln, Blitzer, Bußgelder & Parken',
      description:
        'Wichtige Tipps für Ihren Roadtrip in Georgien: Original-Führerschein, +15 km/h Toleranz, Streckenradar, Parken und Bergstraßen.',
      breadcrumb: 'Fahrer-Guide',
    },
    fr: {
      title: 'Conduire en Géorgie : code de la route, radars, amendes et parkings',
      description:
        'Guide pratique pour conduire en Géorgie : permis original obligatoire, tolérance +15 km/h, radars tronçons, stationnement et conseils.',
      breadcrumb: 'Guide conducteur',
    },
    it: {
      title: 'Guidare in Georgia: regole, autovelox, multe e parcheggi',
      description:
        'Guida pratica per viaggiare in auto in Georgia: patente originale, tolleranza +15 km/h, tutor velocità media, parcheggi e strade di montagna.',
      breadcrumb: 'Guida alla guida',
    },
    tr: {
      title: 'Gürcistan’da Araba Kullanma Rehberi: Kurallar, Radar, Cezalar ve Park',
      description:
        'Gürcistan yol rehberi: orijinal ehliyet şartı, +15 km/s hız toleransı, ortalama hız kameraları, ceza sorgulama ve otopark bilgileri.',
      breadcrumb: 'Sürüş Rehberi',
    },
    ar: {
      title: 'دليل القيادة في جورجيا للسياح: القوانين، الكاميرات، المخالفات والمواقف',
      description:
        'معلومات مهمة للقيادة في جورجيا: رخصة القيادة الأصلية، حد السرعة، كاميرات السرعة المتوسطة، المواقف ونصائح الطرق الجبلية.',
      breadcrumb: 'دليل القيادة',
    },
    fa: {
      title: 'راهنمای رانندگی در گرجستان: قوانین، دوربین‌ها، جریمه‌ها و پارکینگ',
      description:
        'نکات ضروری سفر با خودرو در گرجستان: اصل گواهینامه، محدودیت سرعت، دوربین‌های کنترل سرعت میانگین و قوانین پارکینگ.',
      breadcrumb: 'راهنمای رانندگی',
    },
  },
  contacts: {
    en: {
      title: 'Contacts & Pick-Up Locations in Batumi, Tbilisi & Kutaisi Airport',
      description:
        'Contact VASILII RENT 24/7 via WhatsApp, Telegram or phone. Pick-up offices in Batumi, Tbilisi and 24/7 meet & greet at Kutaisi Airport (KUT).',
      breadcrumb: 'Contacts',
    },
    ru: {
      title: 'Контакты и адреса выдачи авто в Батуми, Тбилиси и аэропорту Кутаиси',
      description:
        'Свяжитесь с VASILII RENT 24/7 по WhatsApp, Telegram или телефону. Офисы в Батуми, Тбилиси и круглосуточная выдача в аэропорту Кутаиси (KUT).',
      breadcrumb: 'Контакты',
    },
    uk: {
      title: 'Контакти та адреси видачі авто в Батумі, Тбілісі та Кутаїсі',
      description:
        'Зв’яжіться з VASILII RENT 24/7 через WhatsApp, Telegram або телефон. Локації в Батумі, Тбілісі та аеропорту Кутаїсі.',
      breadcrumb: 'Контакти',
    },
    pl: {
      title: 'Kontakt i punkty odbioru aut: Batumi, Tbilisi, lotnisko Kutaisi',
      description:
        'Skontaktuj się z VASILII RENT 24/7 przez WhatsApp, Telegram lub telefon. Odbiór w Batumi, Tbilisi i na lotnisku Kutaisi (KUT).',
      breadcrumb: 'Kontakt',
    },
    de: {
      title: 'Kontakt & Abholstationen in Batumi, Tiflis & Flughafen Kutaissi',
      description:
        'Kontaktieren Sie VASILII RENT rund um die Uhr per WhatsApp, Telegram oder Telefon. Stationen in Batumi, Tiflis und Flughafen Kutaissi (KUT).',
      breadcrumb: 'Kontakt',
    },
    fr: {
      title: 'Contacts et agences de retrait à Batumi, Tbilissi et Koutaïssi',
      description:
        'Contactez VASILII RENT 24/7 sur WhatsApp, Telegram ou par téléphone. Retrait à Batumi, Tbilissi et à l’aéroport de Koutaïssi (KUT).',
      breadcrumb: 'Contacts',
    },
    it: {
      title: 'Contatti e sedi di ritiro a Batumi, Tbilisi e Aeroporto di Kutaisi',
      description:
        'Contatta VASILII RENT 24/7 su WhatsApp, Telegram o telefono. Ritiro a Batumi, Tbilisi e aeroporto di Kutaisi (KUT).',
      breadcrumb: 'Contatti',
    },
    tr: {
      title: 'İletişim ve Teslim Noktaları: Batum, Tiflis, Kutaisi Havalimanı',
      description:
        'VASILII RENT ile 7/24 WhatsApp, Telegram veya telefonla iletişime geçin. Batum, Tiflis ve Kutaisi Havalimanı (KUT) teslimat.',
      breadcrumb: 'İletişim',
    },
    ar: {
      title: 'تواصل معنا ومواقع الاستلام في باتومي وتبليسي ومطار كوتايسي',
      description:
        'تواصل مع VASILII RENT على مدار الساعة عبر واتساب أو تيليجرام. مكاتب الاستلام في باتومي وتبليسي ومطار كوتايسي.',
      breadcrumb: 'اتصل بنا',
    },
    fa: {
      title: 'تماس با ما و آدرس تحویل خودرو در باتومی، تفلیس و فرودگاه کوتائیسی',
      description:
        'ارتباط ۲۴ ساعته با VASILII RENT از طریق واتساپ، تلگرام و تلفن. تحویل خودرو در باتومی، تفلیس و فرودگاه کوتائیسی.',
      breadcrumb: 'تماس با ما',
    },
  },
  reviews: {
    en: {
      title: 'Customer Reviews — VASILII RENT Car Rental in Georgia (5.0 Rating)',
      description:
        'Real verified reviews from travelers who rented a car in Georgia with VASILII RENT. 5.0 rating across Batumi, Tbilisi and Kutaisi Airport.',
      breadcrumb: 'Reviews',
    },
    ru: {
      title: 'Отзывы клиентов об аренде авто в Грузии (рейтинг 5.0)',
      description:
        'Реальные отзывы туристов и путешественников об аренде автомобилей в Грузии от VASILII RENT. Честные впечатления о сервисе и автопарке.',
      breadcrumb: 'Отзывы клиентов',
    },
    uk: {
      title: 'Відгуки клієнтів про оренду авто в Грузії (рейтинг 5.0)',
      description:
        'Реальні відгуки мандрівників про прокат авто в Батумі, Тбілісі та Кутаїсі від VASILII RENT.',
      breadcrumb: 'Відгуки',
    },
    pl: {
      title: 'Opinie klientów — Wypożyczalnia aut w Gruzji VASILII RENT (5.0)',
      description:
        'Prawdziwe opinie turystów o wynajmie samochodów w Gruzji z VASILII RENT. Ocena 5.0 w Batumi, Tbilisi i Kutaisi.',
      breadcrumb: 'Opinie',
    },
    de: {
      title: 'Kundenbewertungen — Mietwagen in Georgien VASILII RENT (5.0)',
      description:
        'Echte Bewertungen von Reisenden zur Autovermietung in Georgien mit VASILII RENT. 5.0 Sterne in Batumi, Tiflis und Kutaissi.',
      breadcrumb: 'Bewertungen',
    },
    fr: {
      title: 'Avis clients — Location de voiture en Géorgie VASILII RENT (5.0)',
      description:
        'Avis vérifiés de voyageurs ayant loué une voiture en Géorgie avec VASILII RENT à Batumi, Tbilissi et Koutaïssi.',
      breadcrumb: 'Avis clients',
    },
    it: {
      title: 'Recensioni clienti — Noleggio auto in Georgia VASILII RENT (5.0)',
      description:
        'Recensioni reali dei viaggiatori sul noleggio auto in Georgia con VASILII RENT a Batumi, Tbilisi e Kutaisi.',
      breadcrumb: 'Recensioni',
    },
    tr: {
      title: 'Müşteri Yorumları — Gürcistan Araç Kiralama VASILII RENT (5.0)',
      description:
        'Batum, Tiflis ve Kutaisi’de araç kiralayan müşterilerimizin gerçek yorumları ve deneyimleri.',
      breadcrumb: 'Yorumlar',
    },
    ar: {
      title: 'آراء العملاء — تأجير سيارات في جورجيا VASILII RENT (تقييم 5.0)',
      description:
        'تقييمات حقيقية من المسافرين حول تأجير السيارات في باتومي وتبليسي ومطار كوتايسي مع VASILII RENT.',
      breadcrumb: 'آراء العملاء',
    },
    fa: {
      title: 'نظرات مشتریان — اجاره خودرو در گرجستان VASILII RENT (امتیاز 5.0)',
      description:
        'تجربه واقعی مسافران از اجاره ماشین در باتومی، تفلیس و کوتائیسی با VASILII RENT.',
      breadcrumb: 'نظرات مشتریان',
    },
  },
  sos: {
    en: {
      title: '24/7 Roadside Assistance & Accident Support (SOS) in Georgia',
      description:
        'Step-by-step instructions and 24/7 emergency phone line (+995 591 181 430) in case of a road accident, breakdown, or emergency in Georgia.',
      breadcrumb: 'Roadside SOS',
    },
    ru: {
      title: 'Экстренная помощь на дороге и при ДТП (SOS 24/7) в Грузии',
      description:
        'Пошаговая инструкция и круглосуточная линия поддержки (+995 591 181 430) при ДТП, поломке или экстренной ситуации в Грузии.',
      breadcrumb: 'Помощь при ДТП / SOS',
    },
    uk: {
      title: 'Екстрена допомога на дорозі та при ДТП (SOS 24/7) у Грузії',
      description:
        'Покрокова інструкція та цілодобова лінія підтримки (+995 591 181 430) при ДТП чи поломці в Грузії.',
      breadcrumb: 'Допомога / SOS',
    },
    pl: {
      title: 'Pomoc drogowa 24/7 i postępowanie w razie kolizji (SOS) w Gruzji',
      description:
        'Instrukcja krok po kroku oraz całodobowy numer alarmowy (+995 591 181 430) w razie awarii lub kolizji w Gruzji.',
      breadcrumb: 'Pomoc SOS',
    },
    de: {
      title: '24/7 Pannenhilfe & Unfall-Notruf (SOS) in Georgien',
      description:
        'Schritt-für-Schritt-Anleitung und 24/7 Notfallnummer (+995 591 181 430) bei Unfall oder Panne in Georgien.',
      breadcrumb: 'Notfall / SOS',
    },
    fr: {
      title: 'Assistance routière 24/7 et urgence accident (SOS) en Géorgie',
      description:
        'Instructions étape par étape et ligne d’urgence 24/7 (+995 591 181 430) en cas d’accident ou de panne en Géorgie.',
      breadcrumb: 'Assistance SOS',
    },
    it: {
      title: 'Assistenza stradale 24/7 e supporto incidenti (SOS) in Georgia',
      description:
        'Istruzioni passo passo e numero di emergenza 24/7 (+995 591 181 430) in caso di incidente o guasto in Georgia.',
      breadcrumb: 'Emergenza SOS',
    },
    tr: {
      title: 'Gürcistan 7/24 Yol Yardımı ve Kaza Desteği (SOS)',
      description:
        'Gürcistan’da kaza veya arıza durumunda adım adım yapılacaklar ve 7/24 acil destek hattı (+995 591 181 430).',
      breadcrumb: 'Acil Yardım / SOS',
    },
    ar: {
      title: 'المساعدة على الطريق على مدار الساعة والطوارئ (SOS) في جورجيا',
      description:
        'إرشادات خطوة بخطوة ورقم الطوارئ على مدار الساعة (+995 591 181 430) في حال وقوع حادث أو عطل في جورجيا.',
      breadcrumb: 'طوارئ SOS',
    },
    fa: {
      title: 'امداد جاده‌ای ۲۴ ساعته و پشتیبانی تصادف (SOS) در گرجستان',
      description:
        'راهنمای گام‌به‌گام و خط اضطراری ۲۴ ساعته (+995 591 181 430) در صورت تصادف یا خرابی خودرو در گرجستان.',
      breadcrumb: 'امداد SOS',
    },
  },
}

export function getCoreSeo(page: CorePageKey, locale: Locale): PageSeoEntry {
  return CORE_SEO[page][locale] || CORE_SEO[page].en
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  image,
}: {
  locale: Locale
  path: string
  title: string
  description: string
  image?: string
}): Metadata {
  const siteUrl = getServerSideURL().replace(/\/$/, '')
  const normalizedPath = !path || path === '/' ? '' : path.startsWith('/') ? path : `/${path}`
  const fullUrl = `${siteUrl}/${locale}${normalizedPath}`
  const ogImage = image
    ? image.startsWith('http')
      ? image
      : `${siteUrl}${image}`
    : `${siteUrl}/images/og-image.jpg`

  return {
    title,
    description,
    alternates: buildAlternates(normalizedPath, locale),
    openGraph: mergeOpenGraph({
      title: `${title} — VASILII RENT`,
      description,
      url: fullUrl,
      locale: LOCALE_OG_MAP[locale],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${title} — VASILII RENT`,
        },
      ],
    }),
    twitter: {
      card: 'summary_large_image',
      title: `${title} — VASILII RENT`,
      description,
      images: [ogImage],
    },
  }
}

export function buildCorePageMetadata(page: CorePageKey, locale: Locale): Metadata {
  const seo = getCoreSeo(page, locale)
  const path = page === 'home' ? '' : `/${page}`
  return buildPageMetadata({
    locale,
    path,
    title: seo.title,
    description: seo.description,
  })
}
