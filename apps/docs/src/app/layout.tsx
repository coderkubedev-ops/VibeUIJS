import React from 'react'
import './globals.css'
import { Providers } from './providers'
import { Customizer } from '../components/customizer'
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import Script from 'next/script'

const fontSans = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
})

const fontMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

const SITE_URL = 'https://vibeuijs.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-48x48.png', type: 'image/png', sizes: '48x48' },
      { url: '/icon-96x96.png', type: 'image/png', sizes: '96x96' },
      { url: '/icon-192x192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: ['/favicon.ico'],
  },
  title: {
    default: 'VibeUIJS - React & Tailwind CSS Component Library',
    template: '%s | VibeUIJS',
  },
  description:
    'VibeUIJS offers 130+ accessible React & Next.js components, CLI presets, Motion animations, WebGL shaders, and application blocks built on Tailwind CSS v4.',
  keywords: [
    'vibeuijs',
    'vibeuijs kit',
    'vibeuijs react',
    'vibeuijs tailwind',
    'vibeuijs components',
    'vibeuijs nextjs',
    'vibeui',
    'vibe ui',
    'react component library',
    'nextjs components',
    'tailwind css v4 components',
    'radix ui primitives',
    'glassmorphism react components',
    'neon glow components',
    'brutalist design system',
    'motion react animations',
    'webgl background shaders',
    'application blocks',
    'kanban board react',
    'saas pricing table react',
    'admin dashboard templates',
    'copy paste ui',
    'accessible react components',
    'free react component library',
    'typescript components',
    'dark mode ui components',
  ],
  authors: [
    {
      name: 'Jenish Sabhadiya',
      url: 'https://www.linkedin.com/in/jenish-sabhadiya-b6b9a4222',
    },
  ],
  creator: 'Jenish Sabhadiya',
  publisher: 'VibeUIJS',
  category: 'Technology',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'VibeUIJS - The Modern React & Tailwind CSS Component Library',
    description:
      'Build stunning web applications with 130+ accessible React and Next.js components, copy-paste CLI, Motion animations, WebGL background shaders, and full application blocks.',
    url: SITE_URL,
    siteName: 'VibeUIJS',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/api/og?title=VibeUIJS&category=Component%20Library&desc=130%2B%20Accessible%20React%20Components%2C%20Motion%20Animations%20%26%20WebGL%20Shaders`,
        width: 1200,
        height: 630,
        alt: 'VibeUIJS - The Modern React & Tailwind CSS Component Library',
      },
      {
        url: '/og-image.jpg',
        width: 512,
        height: 512,
        alt: 'VibeUIJS Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VibeUIJS - The Modern React & Tailwind CSS Component Library',
    description:
      '130+ production-ready themed React components, Motion animations, and WebGL backgrounds built on Radix UI and Tailwind CSS v4.',
    creator: '@vibeuijs',
    images: [
      `${SITE_URL}/api/og?title=VibeUIJS&category=Component%20Library&desc=130%2B%20Accessible%20React%20Components%2C%20Motion%20Animations%20%26%20WebGL%20Shaders`,
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: [
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
        'fp6o82sGO1t1dyt13kAfQVNrfZr05iMoJ-6yABHI_B8',
      'U3ENIy089rZITPiMywmzVrzC6QQzCgJE799n8XcuHbk',
    ],
  },
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
  },
}

// JSON-LD structured data for search engines
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@id': `${SITE_URL}/#website`,
      '@type': 'WebSite',
      url: SITE_URL,
      name: 'VibeUIJS',
      alternateName: ['VibeUIJS Kit', 'vibeuijs', 'VibeUIJS React', 'Vibe UI', 'vibeui'],
      description:
        'A premium, production-ready React component library with 130+ themed components, animations, WebGL shaders, and full application blocks.',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@id': `${SITE_URL}/#jenish-sabhadiya`,
      '@type': 'Person',
      name: 'Jenish Sabhadiya',
      jobTitle: 'Creator of VibeUIJS',
      url: 'https://www.linkedin.com/in/jenish-sabhadiya-b6b9a4222',
      sameAs: [
        'https://www.linkedin.com/in/jenish-sabhadiya-b6b9a4222',
        'https://github.com/coderkubedev-ops',
      ],
    },
    {
      '@id': `${SITE_URL}/#organization`,
      '@type': 'Organization',
      name: 'VibeUIJS',
      url: SITE_URL,
      founder: { '@id': `${SITE_URL}/#jenish-sabhadiya` },
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon-192x192.png`,
        width: 192,
        height: 192,
      },
      sameAs: [
        'https://github.com/coderkubedev-ops/VibeUIJS',
        'https://www.npmjs.com/package/vibeuijs',
        'https://www.npmjs.com/package/@vibeuijs/ui',
      ],
    },
    {
      '@type': 'SoftwareApplication',
      name: 'VibeUIJS',
      alternateName: 'VibeUIJS CLI',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      softwareVersion: '0.2.3',
      license: 'https://opensource.org/licenses/MIT',
      author: { '@id': `${SITE_URL}/#jenish-sabhadiya` },
      creator: { '@id': `${SITE_URL}/#jenish-sabhadiya` },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      description:
        'Premium React & Next.js component library with 130+ themed, accessible components, Motion animations, and WebGL shaders for modern web applications.',
    },
  ],
}

const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-7D6P1RZKG1'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NRR3HZBF"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
      </head>
      <body
        className="min-h-screen bg-background font-sans antialiased"
        suppressHydrationWarning
      >
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>{children}</Providers>
        <Customizer />
      </body>
    </html>
  )
}
