'use client'

import React, { Suspense, useEffect, useRef } from 'react'
import Script from 'next/script'
import { usePathname, useSearchParams } from 'next/navigation'
import {
  YM_COUNTER_ID,
  YM_GOALS,
  reachGoal,
  trackPageHit,
} from '@/utilities/metrika'

const EMERGENCY_PHONE_DIGITS = '591181430'

function YandexMetrikaTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const isFirstRender = useRef(true)
  const prevUrlRef = useRef<string>('')

  // Track client-side SPA route transitions (initial pageview is handled by ym init)
  useEffect(() => {
    const query = searchParams?.toString()
    const currentUrl = query ? `${pathname}?${query}` : pathname || '/'

    if (isFirstRender.current) {
      isFirstRender.current = false
      prevUrlRef.current = window.location.href
      return
    }

    const fullUrl = `${window.location.origin}${currentUrl}`
    trackPageHit(fullUrl, prevUrlRef.current)
    prevUrlRef.current = fullUrl
  }, [pathname, searchParams])

  // Global delegated click tracking for contact links (WhatsApp, Telegram, Phone, SOS, Maps)
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null
      if (!anchor) return

      // Skip links that explicitly fire richer component-level goals (e.g. CarCard, CarDetailView)
      if (anchor.dataset.ymTracked === 'true') return

      const href = anchor.getAttribute('href') || ''
      const source = anchor.dataset.ymSource || pathname || '/'

      // Emergency / SOS phone or WhatsApp (separate from rental leads)
      if (href.includes(EMERGENCY_PHONE_DIGITS)) {
        reachGoal(YM_GOALS.CLICK_SOS, {
          channel: href.startsWith('tel:') ? 'phone' : 'whatsapp',
          source,
        })
        return
      }

      // Main phone call click
      if (href.startsWith('tel:')) {
        const params = { source, phone: href.replace('tel:', '') }
        reachGoal(YM_GOALS.CLICK_PHONE, params)
        reachGoal(YM_GOALS.LEAD_ANY, { lead_type: YM_GOALS.CLICK_PHONE, ...params })
        return
      }

      // General WhatsApp click
      if (href.includes('wa.me') || href.includes('api.whatsapp.com')) {
        const params = { source }
        reachGoal(YM_GOALS.CLICK_WHATSAPP, params)
        reachGoal(YM_GOALS.LEAD_ANY, { lead_type: YM_GOALS.CLICK_WHATSAPP, ...params })
        return
      }

      // General Telegram click
      if (href.includes('t.me/')) {
        const params = { source }
        reachGoal(YM_GOALS.CLICK_TELEGRAM, params)
        reachGoal(YM_GOALS.LEAD_ANY, { lead_type: YM_GOALS.CLICK_TELEGRAM, ...params })
        return
      }

      // Office / pickup location map click
      if (
        href.includes('yandex.ru/maps') ||
        href.includes('yandex.com.ge/maps') ||
        href.includes('maps.google.com') ||
        href.includes('maps.app.goo.gl')
      ) {
        const provider = href.includes('yandex') ? 'yandex_maps' : 'google_maps'
        reachGoal(YM_GOALS.CLICK_MAP, { provider, source })
      }
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [pathname])

  return null
}

export const YandexMetrika: React.FC = () => {
  return (
    <>
      <Script
        id="yandex-metrika"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(m,e,t,r,i,k,a){
              m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();
              for (var j = 0; j < document.scripts.length; j++) {
                if (document.scripts[j].src === r) { return; }
              }
              k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a);
            })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

            ym(${YM_COUNTER_ID}, "init", {
              clickmap: true,
              trackLinks: true,
              accurateTrackBounce: true,
              webvisor: true,
              ecommerce: "dataLayer"
            });
          `,
        }}
      />
      <noscript>
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://mc.yandex.ru/watch/${YM_COUNTER_ID}`}
            style={{ position: 'absolute', left: '-9999px' }}
            alt=""
          />
        </div>
      </noscript>
      <Suspense fallback={null}>
        <YandexMetrikaTracker />
      </Suspense>
    </>
  )
}
