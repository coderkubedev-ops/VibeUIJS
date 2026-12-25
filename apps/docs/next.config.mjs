import fs from 'node:fs'
import path from 'node:path'

// Load monorepo-root .env files when running from apps/docs without duplicating .env.local
function loadWorkspaceRootEnv() {
  const rootDir = path.resolve(process.cwd(), '../..')
  for (const filename of ['.env', '.env.local']) {
    const filePath = path.join(rootDir, filename)
    if (!fs.existsSync(filePath)) continue
    for (const rawLine of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
      const line = rawLine.trim()
      if (!line || line.startsWith('#')) continue
      const eqIdx = line.indexOf('=')
      if (eqIdx <= 0) continue
      const key = line.slice(0, eqIdx).trim()
      const val = line.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '')
      if (key && !(key in process.env)) {
        process.env[key] = val
      }
    }
  }
}

loadWorkspaceRootEnv()

/** @type {import('next').NextConfig} */
const nextConfig = {
  htmlLimitedBots: /.*/,
  eslint: {
    ignoreDuringBuilds: true,
  },
  transpilePackages: ['@vibeuijs/ui', 'lucide-react'],
  async rewrites() {
    return [
      {
        source: '/docs/components/:name.md',
        destination: '/api/components/:name',
      },
      {
        source: '/docs/animations/:name.md',
        destination: '/api/components/:name',
      },
      {
        source: '/docs/backgrounds/:name.md',
        destination: '/api/components/:name',
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/docs/components',
        destination: '/docs/components/accordion',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
