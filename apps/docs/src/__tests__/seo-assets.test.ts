import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import manifest from '../app/manifest'
import { BLOCKS_METADATA, VALID_BLOCK_SLUGS } from '../app/blocks/[blockName]/blocks-data'

describe('SEO Assets & Metadata Hygiene', () => {
  it('provides all required raster/vector icons referenced by manifest and metadata', () => {
    const publicDir = path.join(process.cwd(), 'public')
    const requiredIcons = [
      'favicon.ico',
      'icon.svg',
      'icon-48x48.png',
      'icon-96x96.png',
      'icon-192x192.png',
      'icon-512x512.png',
      'apple-icon.png',
    ]

    for (const file of requiredIcons) {
      const fullPath = path.join(publicDir, file)
      expect(fs.existsSync(fullPath)).toBe(true)
      expect(fs.statSync(fullPath).size).toBeGreaterThan(0)
    }

    const mf = manifest()
    expect(mf.icons?.length).toBeGreaterThanOrEqual(5)
    for (const icon of mf.icons ?? []) {
      const rel = icon.src.replace(/^\//, '')
      expect(fs.existsSync(path.join(publicDir, rel))).toBe(true)
    }
  })

  it('keeps all block meta descriptions within 160 characters', () => {
    for (const slug of VALID_BLOCK_SLUGS) {
      const block = BLOCKS_METADATA[slug]
      expect(block.description.length).toBeLessThanOrEqual(160)
      expect(block.description.length).toBeGreaterThanOrEqual(60)
    }
  })
})
