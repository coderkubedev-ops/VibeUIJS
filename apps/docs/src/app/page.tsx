import type { Metadata } from 'next'
import LandingPage from './landing/page'

export const metadata: Metadata = {
  title: 'VibeUIJS - React & Tailwind CSS Component Library',
  description:
    'VibeUIJS offers 110+ accessible React & Next.js components, CLI presets, Motion animations, WebGL shaders, and application blocks built on Tailwind CSS v4.',
  alternates: {
    canonical: 'https://vibeuijs.com',
  },
  openGraph: {
    title: 'VibeUIJS - React & Tailwind CSS Component Library',
    description:
      'VibeUIJS offers 110+ accessible React & Next.js components, CLI presets, Motion animations, WebGL shaders, and application blocks built on Tailwind CSS v4.',
    url: 'https://vibeuijs.com',
    siteName: 'VibeUIJS',
    type: 'website',
    images: [
      {
        url: 'https://vibeuijs.com/api/og?title=VibeUIJS&category=Component%20Library&desc=110%2B%20Accessible%20React%20Components%2C%20Motion%20Animations%20%26%20WebGL%20Shaders',
        width: 1200,
        height: 630,
        alt: 'VibeUIJS - React & Tailwind CSS Component Library',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VibeUIJS - React & Tailwind CSS Component Library',
    description:
      'VibeUIJS offers 110+ accessible React & Next.js components, CLI presets, Motion animations, WebGL shaders, and application blocks built on Tailwind CSS v4.',
    images: [
      'https://vibeuijs.com/api/og?title=VibeUIJS&category=Component%20Library&desc=110%2B%20Accessible%20React%20Components%2C%20Motion%20Animations%20%26%20WebGL%20Shaders',
    ],
  },
}

export default function Page() {
  return <LandingPage />
}
