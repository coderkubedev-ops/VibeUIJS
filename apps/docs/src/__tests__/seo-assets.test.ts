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

  it('ensures every MDX ComponentPreview snippet includes complete imports/exports and declares sibling vibeDeps', () => {
    const docsRoot = path.join(process.cwd(), 'src/content/docs')
    const mdxFiles: string[] = []
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) walk(full)
        else if (entry.name.endsWith('.mdx')) mdxFiles.push(full)
      }
    }
    walk(docsRoot)

    for (const file of mdxFiles) {
      const rel = path.relative(docsRoot, file).replace(/\\/g, '/')
      if (!/^(components|animations|backgrounds|blocks)\//.test(rel)) continue
      const selfName = path.basename(file, '.mdx')
      const content = fs.readFileSync(file, 'utf8')
      const previews = [
        ...content.matchAll(/<ComponentPreview([^>]*)>([\s\S]*?)<\/ComponentPreview>/g),
      ]

      for (const match of previews) {
        const attrs = match[1]
        const body = match[2]
        const codeMatch = body.match(/```(?:tsx|jsx|ts|js)\r?\n([\s\S]*?)```/)
        if (!codeMatch) continue
        const code = codeMatch[1].trim()
        expect(code, `${rel} preview code should include imports`).toMatch(/\bimport\s+/)
        expect(code, `${rel} preview code should include export`).toMatch(/\bexport\s+/)

        const siblingDeps = [
          ...new Set(
            [
              ...code.matchAll(
                /from\s+['"]@\/components\/ui\/([a-z0-9-]+)['"]/g,
              ),
            ]
              .map((m) => m[1])
              .filter((d) => d !== selfName && d !== 'utils'),
          ),
        ]

        if (siblingDeps.length > 0) {
          const declared =
            attrs
              .match(/vibeDeps\s*=\s*["']([^"']*)["']/)?.[1]
              ?.split(',')
              .map((s) => s.trim())
              .filter(Boolean) ?? []
          for (const dep of siblingDeps) {
            expect(
              declared,
              `${rel} should list "${dep}" in <ComponentPreview vibeDeps="...">`,
            ).toContain(dep)
          }
        }
      }
    }
  })
})
