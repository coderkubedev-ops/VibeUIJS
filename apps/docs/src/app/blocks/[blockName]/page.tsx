import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BlockDetailView } from './block-detail-view'
import { BLOCKS_METADATA, VALID_BLOCK_SLUGS } from './blocks-data'
import { getRegistryBlockFiles } from '../../../lib/registry-source'

interface PageProps {
  params: Promise<{
    blockName: string
  }>
}

export async function generateStaticParams() {
  return VALID_BLOCK_SLUGS.map((slug) => ({
    blockName: slug,
  }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const resolvedParams = await params
  const { blockName } = resolvedParams
  const block = BLOCKS_METADATA[blockName]

  if (!block) {
    return {
      title: 'Block Not Found | VibeUIJS',
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  const canonicalUrl = `https://vibeuijs.com/blocks/${blockName}`
  const ogImage = `https://vibeuijs.com/api/og?title=${encodeURIComponent(
    block.title,
  )}&category=Blocks&desc=${encodeURIComponent(block.description.slice(0, 120))}`

  return {
    title: `${block.title} - Application Block`,
    description: block.description,
    keywords: [
      'vibeuijs',
      'VibeUIJS blocks',
      block.title.toLowerCase(),
      `${blockName} react`,
      `${blockName} nextjs`,
      `${blockName} tailwind`,
      'application block',
      'react template',
      'nextjs template',
      'copy paste ui block',
      ...block.vibeDeps.split(',').map((d) => `${d.trim()} react component`),
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${block.title} - Application Block | VibeUIJS`,
      description: block.description,
      url: canonicalUrl,
      type: 'website',
      siteName: 'VibeUIJS',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${block.title} - VibeUIJS`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${block.title} - Application Block | VibeUIJS`,
      description: block.description,
      creator: '@vibeuijs',
      images: [ogImage],
    },
  }
}

export default async function BlockDetailPage({ params }: PageProps) {
  const resolvedParams = await params
  const { blockName } = resolvedParams

  if (!VALID_BLOCK_SLUGS.includes(blockName)) {
    notFound()
  }

  const block = BLOCKS_METADATA[blockName]
  const liveBlockCode = getRegistryBlockFiles(blockName)
  const canonicalUrl = `https://vibeuijs.com/blocks/${blockName}`
  const imageUrl = `https://vibeuijs.com/images/blocks/${blockName}.png`

  const breadcrumbJsonLd = {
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
        name: 'Application Blocks',
        item: 'https://vibeuijs.com/blocks',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: block?.title || blockName,
        item: canonicalUrl,
      },
    ],
  }

  const softwareJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: block?.title || blockName,
    description: block?.description || '',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Any',
    url: canonicalUrl,
    image: imageUrl,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Person',
      '@id': 'https://vibeuijs.com/#jenish-sabhadiya',
      name: 'Jenish Sabhadiya',
      url: 'https://www.linkedin.com/in/jenish-sabhadiya-b6b9a4222',
      sameAs: [
        'https://www.linkedin.com/in/jenish-sabhadiya-b6b9a4222',
        'https://github.com/coderkubedev-ops',
      ],
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <BlockDetailView blockName={blockName} code={liveBlockCode} />
    </>
  )
}
