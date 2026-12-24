import type { Metadata } from 'next'
import { Header } from '../../components/header'

export const metadata: Metadata = {
  title: 'Create Design System - Preset & Theme Builder',
  description:
    'Customize everything in VibeUIJS. Pick your aesthetic style, base color, accent theme, chart palette, fonts, and radius — then export a shareable --preset code or globals.css.',
  keywords: [
    'vibeuijs create',
    'vibeuijs preset builder',
    'tailwind theme generator',
    'react design system builder',
    'oklch theme customizer',
    'tailwind css v4 theme',
  ],
  alternates: {
    canonical: 'https://vibeuijs.com/create',
  },
  openGraph: {
    title: 'Create Design System - Preset & Theme Builder | VibeUIJS',
    description:
      'Customize styles, base colors, chart palettes, fonts, and border radius live, then export a shareable CLI preset or Tailwind CSS v4 tokens.',
    url: 'https://vibeuijs.com/create',
    siteName: 'VibeUIJS',
    type: 'website',
    images: [
      {
        url: 'https://vibeuijs.com/api/og?title=Create%20Preset&category=Design%20System&desc=Customize%20Styles%2C%20Colors%2C%20Fonts%20%26%20Radius%20Live',
        width: 1200,
        height: 630,
        alt: 'VibeUIJS Create Design System Builder',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Create Design System - Preset & Theme Builder | VibeUIJS',
    description:
      'Customize styles, base colors, chart palettes, fonts, and border radius live, then export a shareable CLI preset or Tailwind CSS v4 tokens.',
    creator: '@vibeuijs',
    images: [
      'https://vibeuijs.com/api/og?title=Create%20Preset&category=Design%20System&desc=Customize%20Styles%2C%20Colors%2C%20Fonts%20%26%20Radius%20Live',
    ],
  },
}

const createBreadcrumbJsonLd = {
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
      name: 'Create',
      item: 'https://vibeuijs.com/create',
    },
  ],
}

export default function CreateLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(createBreadcrumbJsonLd),
        }}
      />
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex flex-col">{children}</main>
      </div>
    </>
  )
}
