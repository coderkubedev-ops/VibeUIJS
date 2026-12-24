import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Application Blocks & Dashboard Templates',
  description:
    'Explore 8+ production-ready application blocks including agile Kanban sprint boards, modern SaaS pricing tables, analytics dashboards, e-commerce storefronts, and AI chat workspaces for React & Next.js.',
  keywords: [
    'VibeUIJS blocks',
    'kanban board react',
    'agile sprint board nextjs',
    'saas pricing table block',
    'react dashboard template',
    'nextjs admin dashboard',
    'ecommerce react block',
    'chat workspace react',
    'web3 crypto dashboard',
    'tailwind dashboard blocks',
    'copy paste dashboard',
  ],
  alternates: {
    canonical: 'https://vibeuijs.com/blocks',
  },
  openGraph: {
    title: 'Application Blocks & Dashboard Templates | VibeUIJS',
    description:
      '8+ production-ready application blocks including agile Kanban sprint boards, modern SaaS pricing tables, enterprise analytics dashboards, and AI chat workspaces.',
    url: 'https://vibeuijs.com/blocks',
    siteName: 'VibeUIJS',
    type: 'website',
    images: [
      {
        url: 'https://vibeuijs.com/api/og?title=Application%20Blocks&category=Templates&desc=Agile%20Kanban%20Boards%2C%20SaaS%20Pricing%20Tables%2C%20Dashboards%20%26%20Workspaces',
        width: 1200,
        height: 630,
        alt: 'VibeUIJS Application Blocks',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Application Blocks & Dashboard Templates | VibeUIJS',
    description:
      '8+ production-ready application blocks including agile Kanban sprint boards, modern SaaS pricing tables, enterprise analytics dashboards, and AI chat workspaces.',
    creator: '@vibeuijs',
    images: [
      'https://vibeuijs.com/api/og?title=Application%20Blocks&category=Templates&desc=Agile%20Kanban%20Boards%2C%20SaaS%20Pricing%20Tables%2C%20Dashboards%20%26%20Workspaces',
    ],
  },
}

export default function BlocksLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
