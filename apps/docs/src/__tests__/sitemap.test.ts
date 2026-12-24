import { describe, it, expect } from 'vitest'
import sitemap from '../app/sitemap'
import { VALID_BLOCK_SLUGS } from '../app/blocks/[blockName]/blocks-data'

describe('Sitemap Configuration', () => {
  it('generates valid unique URLs for vibeuijs.com with no redirected routes', async () => {
    const entries = await sitemap()
    expect(entries.length).toBeGreaterThan(100)

    const urls = entries.map((e) => e.url)
    expect(new Set(urls).size).toBe(urls.length)

    for (const url of urls) {
      expect(url.startsWith('https://vibeuijs.com')).toBe(true)
    }

    expect(urls).toContain('https://vibeuijs.com')
    expect(urls).toContain('https://vibeuijs.com/create')
    expect(urls).toContain('https://vibeuijs.com/blocks')
    expect(urls).toContain('https://vibeuijs.com/charts')
    expect(urls).toContain('https://vibeuijs.com/studio')
    expect(urls).toContain('https://vibeuijs.com/contact')
    expect(urls).toContain('https://vibeuijs.com/docs/introduction')
    expect(urls).toContain('https://vibeuijs.com/docs/components/accordion')

    // Redirected or duplicate alias routes must not appear in sitemap.xml
    expect(urls).not.toContain('https://vibeuijs.com/docs/components')
    expect(urls).not.toContain('https://vibeuijs.com/docs')
    expect(urls).not.toContain('https://vibeuijs.com/landing')

    for (const slug of VALID_BLOCK_SLUGS) {
      expect(urls).toContain(`https://vibeuijs.com/blocks/${slug}`)
    }
  })
})
