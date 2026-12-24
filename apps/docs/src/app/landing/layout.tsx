import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://vibeuijs.com',
  },
  robots: {
    index: false,
    follow: true,
  },
}

export default function LandingRouteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
