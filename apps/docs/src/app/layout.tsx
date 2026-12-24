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
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
  title: {
    default:
      'VibeUIJS - Modern React & Tailwind CSS Component Library (110+ Components)',
    template: '%s | VibeUIJS',
  },
  description:
    'VibeUIJS is a premium, production-ready React & Next.js component library featuring 110+ accessible UI primitives, text animations, WebGL background shaders, and full application blocks with Glassmorphism, Neon Glow, Retro, and Cyberpunk themes.',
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
    { name: 'Jenish Sabhadiya', url: 'https://github.com/coderkubedev-ops' },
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
      'Build stunning web applications with 110+ accessible React and Next.js components, copy-paste CLI, Motion animations, WebGL background shaders, and full application blocks.',
    url: SITE_URL,
    siteName: 'VibeUIJS',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/api/og?title=VibeUIJS&category=Component%20Library&desc=110%2B%20Accessible%20React%20Components%2C%20Motion%20Animations%20%26%20WebGL%20Shaders`,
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
      '110+ production-ready themed React components, Motion animations, and WebGL backgrounds built on Radix UI and Tailwind CSS v4.',
    creator: '@vibeuijs',
    images: [
      `${SITE_URL}/api/og?title=VibeUIJS&category=Component%20Library&desc=110%2B%20Accessible%20React%20Components%2C%20Motion%20Animations%20%26%20WebGL%20Shaders`,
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
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      'fp6o82sGO1t1dyt13kAfQVNrfZr05iMoJ-6yABHI_B8',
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
        'A premium, production-ready React component library with 110+ themed components, animations, WebGL shaders, and full application blocks.',
      publisher: { '@id': `${SITE_URL}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${SITE_URL}/docs/{search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@id': `${SITE_URL}/#organization`,
      '@type': 'Organization',
      name: 'VibeUIJS',
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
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
      softwareVersion: '0.2.0',
      license: 'https://opensource.org/licenses/MIT',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      description:
        'Premium React & Next.js component library with 110+ themed, accessible components, Motion animations, and WebGL shaders for modern web applications.',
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
