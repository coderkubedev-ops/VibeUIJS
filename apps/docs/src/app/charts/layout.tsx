import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Interactive Charts & Visualizations',
  description:
    '34 interactive charts for React and Next.js built with Recharts and Tailwind CSS v4. Area, Bar, Line, Pie, Radar, Radial, and Composed charts.',
  keywords: [
    'VibeUIJS charts',
    'react charts',
    'recharts tailwind',
    'tailwind css charts',
    'area chart react',
    'bar chart react',
    'pie chart react',
    'radar chart react',
    'interactive chart components',
  ],
  alternates: {
    canonical: 'https://vibeuijs.com/charts',
  },
  openGraph: {
    title: 'Interactive Charts & Visualizations | VibeUIJS',
    description:
      '34 interactive charts for React and Next.js built with Recharts and Tailwind CSS v4.',
    url: 'https://vibeuijs.com/charts',
    siteName: 'VibeUIJS',
    type: 'website',
    images: [
      {
        url: 'https://vibeuijs.com/api/og?title=Charts%20%26%20Graphs&category=Visualizations&desc=34%20Interactive%20Charts%20built%20with%20Recharts%20and%20Tailwind%20CSS',
        width: 1200,
        height: 630,
        alt: 'VibeUIJS Charts',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Interactive Charts & Visualizations | VibeUIJS',
    description:
      '34 interactive charts for React and Next.js built with Recharts and Tailwind CSS v4.',
    creator: '@vibeuijs',
    images: [
      'https://vibeuijs.com/api/og?title=Charts%20%26%20Graphs&category=Visualizations&desc=34%20Interactive%20Charts%20built%20with%20Recharts%20and%20Tailwind%20CSS',
    ],
  },
}

const chartsBreadcrumbJsonLd = {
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
      name: 'Charts',
      item: 'https://vibeuijs.com/charts',
    },
  ],
}

export default function ChartsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(chartsBreadcrumbJsonLd),
        }}
      />
      {children}
    </>
  )
}
