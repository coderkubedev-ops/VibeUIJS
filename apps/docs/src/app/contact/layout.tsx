import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact & Community Support',
  description:
    'Get in touch with the VibeUIJS team for technical support, feature requests, bug reports, and enterprise collaborations.',
  keywords: [
    'VibeUIJS contact',
    'VibeUIJS support',
    'VibeUIJS github',
    'react component library help',
  ],
  alternates: {
    canonical: 'https://vibeuijs.com/contact',
  },
  openGraph: {
    title: 'Contact & Community Support | VibeUIJS',
    description:
      'Get in touch with the VibeUIJS team for technical support, feature requests, bug reports, and enterprise collaborations.',
    url: 'https://vibeuijs.com/contact',
    siteName: 'VibeUIJS',
    type: 'website',
    images: [
      {
        url: 'https://vibeuijs.com/api/og?title=Contact%20%26%20Support&category=Community&desc=Get%20in%20touch%20for%20technical%20support%2C%20feature%20requests%20and%20collaborations',
        width: 1200,
        height: 630,
        alt: 'Contact VibeUIJS',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact & Community Support | VibeUIJS',
    description:
      'Get in touch with the VibeUIJS team for technical support, feature requests, bug reports, and enterprise collaborations.',
    creator: '@vibeuijs',
    images: [
      'https://vibeuijs.com/api/og?title=Contact%20%26%20Support&category=Community&desc=Get%20in%20touch%20for%20technical%20support%2C%20feature%20requests%20and%20collaborations',
    ],
  },
}

const contactBreadcrumbJsonLd = {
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
      name: 'Contact',
      item: 'https://vibeuijs.com/contact',
    },
  ],
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactBreadcrumbJsonLd),
        }}
      />
      {children}
    </>
  )
}
