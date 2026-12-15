'use client'

import React from 'react'
import Script from 'next/script'
import { GA4_MEASUREMENT_ID } from '@/utilities/ga4'

export const GoogleAnalytics: React.FC = () => {
  if (!GA4_MEASUREMENT_ID) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script
        id="google-analytics-ga4"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GA4_MEASUREMENT_ID}');
          `,
        }}
      />
    </>
  )
}
