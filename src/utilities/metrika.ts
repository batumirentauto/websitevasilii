import { trackGaEvent } from '@/utilities/ga4'

export const YM_COUNTER_ID = Number(process.env.NEXT_PUBLIC_YM_ID) || 115100311

export const YM_GOALS = {
  // Primary lead goals (macros)
  LEAD_ANY: 'lead_any',
  BOOK_CAR_WHATSAPP: 'book_car_whatsapp',
  BOOK_CAR_TELEGRAM: 'book_car_telegram',
  CLICK_WHATSAPP: 'click_whatsapp',
  CLICK_TELEGRAM: 'click_telegram',
  CLICK_PHONE: 'click_phone',

  // Support / non-lead contact
  CLICK_SOS: 'click_sos',

  // Micro-conversions (funnel & engagement)
  CAR_VIEW: 'car_view',
  SELECT_DURATION: 'select_duration',
  USE_FILTER: 'use_filter',
  SELECT_CITY: 'select_city',
  CLICK_MAP: 'click_map',
} as const

export type YmGoalName = (typeof YM_GOALS)[keyof typeof YM_GOALS]

export type YmParams = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    ym?: (
      counterId: number,
      method: string,
      ...args: unknown[]
    ) => void
    dataLayer?: unknown[]
  }
}

export function reachGoal(goal: YmGoalName, params?: YmParams): void {
  if (typeof window === 'undefined') return
  try {
    if (typeof window.ym === 'function') {
      if (params) {
        window.ym(YM_COUNTER_ID, 'reachGoal', goal, params)
      } else {
        window.ym(YM_COUNTER_ID, 'reachGoal', goal)
      }
    }
  } catch {
    // Never break UX if analytics is blocked by adblockers
  }

  // Mirror all goals and micro-conversions to Google Analytics 4
  trackGaEvent(goal, params)

  // Also emit GA4's recommended generate_lead event for primary leads
  if (goal === YM_GOALS.LEAD_ANY) {
    trackGaEvent('generate_lead', {
      ...params,
      currency: 'GEL',
      value: typeof params?.price_gel === 'number' ? params.price_gel : undefined,
    })
  }
}

export function trackPageHit(url: string, referer?: string): void {
  if (typeof window === 'undefined') return
  try {
    if (typeof window.ym === 'function') {
      window.ym(YM_COUNTER_ID, 'hit', url, {
        referer: referer || document.referrer,
        title: document.title,
      })
    }
  } catch {
    // Ignore analytics errors
  }
}

export function trackCarBooking(options: {
  messenger: 'whatsapp' | 'telegram'
  carName: string
  carCategory?: string
  priceGel: number
  duration: string
  city?: string
  hasDates?: boolean
  source: string
}): void {
  const params: YmParams = {
    car: options.carName,
    category: options.carCategory,
    price_gel: options.priceGel,
    duration: options.duration,
    city: options.city,
    has_dates: Boolean(options.hasDates),
    source: options.source,
    messenger: options.messenger,
  }

  const goal =
    options.messenger === 'whatsapp'
      ? YM_GOALS.BOOK_CAR_WHATSAPP
      : YM_GOALS.BOOK_CAR_TELEGRAM

  reachGoal(goal, params)
  reachGoal(YM_GOALS.LEAD_ANY, {
    lead_type: goal,
    ...params,
  })
}

export function trackCarView(options: {
  carName: string
  carCategory: string
  priceGel: number
  viewType: 'modal' | 'detail_page'
}): void {
  reachGoal(YM_GOALS.CAR_VIEW, {
    car: options.carName,
    category: options.carCategory,
    price_gel: options.priceGel,
    view_type: options.viewType,
  })
}

export function trackDurationSelect(options: {
  duration: string
  source: string
  carName?: string
}): void {
  reachGoal(YM_GOALS.SELECT_DURATION, {
    duration: options.duration,
    source: options.source,
    car: options.carName,
  })
}

export function trackFilterUse(filterType: string, value: string | boolean): void {
  reachGoal(YM_GOALS.USE_FILTER, {
    filter_type: filterType,
    filter_value: String(value),
  })
}

export function trackCitySelect(city: string, source: string): void {
  reachGoal(YM_GOALS.SELECT_CITY, {
    city,
    source,
  })
}
