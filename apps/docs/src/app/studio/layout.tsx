import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'VibeUIJS Studio - Interactive Theme & CSS Builder',
  description:
    'Customize, preview, and export VibeUIJS theme tokens, radius, and color palettes live in your browser for Tailwind CSS v3 and v4.',
  keywords: [
    'VibeUIJS studio',
    'theme builder react',
    'tailwind theme generator',
    'css variables exporter',
    'color palette builder',
    'ui customizer',
  ],
  alternates: {
    canonical: 'https://vibeuijs.com/studio',
  },
  openGraph: {
    title: 'VibeUIJS Studio - Interactive Theme & CSS Builder | VibeUIJS',
    description:
      'Customize, preview, and export VibeUIJS theme tokens, radius, and color palettes live in your browser.',
    url: 'https://vibeuijs.com/studio',
    siteName: 'VibeUIJS',
    type: 'website',
    images: [
      {
        url: 'https://vibeuijs.com/api/og?title=VibeUIJS%20Studio&category=Theme%20Builder&desc=Interactive%20Theme%20Tokens%2C%20Border%20Radius%20%26%20Color%20Palette%20Generator',
        width: 1200,
        height: 630,
        alt: 'VibeUIJS Studio Theme Builder',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VibeUIJS Studio - Interactive Theme & CSS Builder | VibeUIJS',
    description:
      'Customize, preview, and export VibeUIJS theme tokens, radius, and color palettes live in your browser.',
    creator: '@vibeuijs',
    images: [
      'https://vibeuijs.com/api/og?title=VibeUIJS%20Studio&category=Theme%20Builder&desc=Interactive%20Theme%20Tokens%2C%20Border%20Radius%20%26%20Color%20Palette%20Generator',
    ],
  },
}

const studioBreadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://vibeuijs.com',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Studio',
      item: 'https://vibeuijs.com/studio',
    },
  ],
}

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(studioBreadcrumbJsonLd),
        }}
      />
      {children}
    </>
  )
}
