export const GA4_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-3T20Z02NTV'
export const GA4_STREAM_ID = process.env.NEXT_PUBLIC_GA_STREAM_ID || '16553622707'

export type GaEventParams = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export function trackGaEvent(eventName: string, params?: GaEventParams): void {
  if (typeof window === 'undefined') return
  try {
    if (typeof window.gtag !== 'function') return

    if (!params) {
      window.gtag('event', eventName)
      return
    }

    const cleanParams: Record<string, string | number | boolean> = {}
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        cleanParams[key] = value
      }
    }

    window.gtag('event', eventName, cleanParams)
  } catch {
    // Never break UX if analytics is blocked by adblockers
  }
}
