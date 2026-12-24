import type { Metadata } from 'next'
import LandingPage from './landing/page'

export const metadata: Metadata = {
  title:
    'VibeUIJS - The Modern React & Tailwind CSS Component Library (110+ Components)',
  description:
    'Build stunning interfaces with 110+ accessible React and Next.js components, copy-paste CLI, Motion animations, WebGL background shaders, and full application blocks.',
  alternates: {
    canonical: 'https://vibeuijs.com',
  },
  openGraph: {
    title:
      'VibeUIJS - The Modern React & Tailwind CSS Component Library (110+ Components)',
    description:
      'Build stunning interfaces with 110+ accessible React and Next.js components, copy-paste CLI, Motion animations, WebGL background shaders, and full application blocks.',
    url: 'https://vibeuijs.com',
    siteName: 'VibeUIJS',
    type: 'website',
    images: [
      {
        url: 'https://vibeuijs.com/api/og?title=VibeUIJS&category=Component%20Library&desc=110%2B%20Accessible%20React%20Components%2C%20Motion%20Animations%20%26%20WebGL%20Shaders',
        width: 1200,
        height: 630,
        alt: 'VibeUIJS - The Modern React & Tailwind CSS Component Library',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'VibeUIJS - The Modern React & Tailwind CSS Component Library (110+ Components)',
    description:
      'Build stunning interfaces with 110+ accessible React and Next.js components, copy-paste CLI, Motion animations, WebGL background shaders, and full application blocks.',
    images: [
      'https://vibeuijs.com/api/og?title=VibeUIJS&category=Component%20Library&desc=110%2B%20Accessible%20React%20Components%2C%20Motion%20Animations%20%26%20WebGL%20Shaders',
    ],
  },
}

export default function Page() {
  return <LandingPage />
}
