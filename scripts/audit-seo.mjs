import { readFileSync, existsSync } from 'fs'
import path from 'path'
import { projectRoot, getSiteUrl } from './lib/loadEnv.mjs'
import { getAllLocalizedPaths, LANGUAGE_CODES } from './lib/routes.mjs'

const errors = []
const warnings = []

const siteUrl = getSiteUrl()
const sitemapPath = path.join(projectRoot, 'public/sitemap.xml')

if (!existsSync(sitemapPath)) {
  errors.push('public/sitemap.xml not found — run npm run prebuild')
  report()
  process.exit(1)
}

const expectedPaths = new Set(getAllLocalizedPaths())
const xml = readFileSync(sitemapPath, 'utf8')

const locMatches = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

const locSet = new Set(locMatches)

for (const p of expectedPaths) {
  const full = `${siteUrl}${p}`
  if (!locSet.has(full)) {
    errors.push(`Missing <loc> in sitemap: ${p}`)
  }
}

for (const full of locMatches) {
  const pathOnly = full.startsWith(siteUrl) ? full.slice(siteUrl.length) : full
  if (!expectedPaths.has(pathOnly)) {
    warnings.push(`Unexpected <loc> in sitemap: ${pathOnly}`)
  }
}

if (locMatches.length !== expectedPaths.size) {
  warnings.push(`Sitemap <loc> count ${locMatches.length} vs expected ${expectedPaths.size}`)
}

const urlBlocks = xml.split('<url>').slice(1)
for (const block of urlBlocks) {
  const hreflangLinks = [...block.matchAll(/hreflang="([^"]+)"/g)].map((m) => m[1])
  const required = [...LANGUAGE_CODES, 'x-default']
  for (const code of required) {
    if (!hreflangLinks.includes(code)) {
      errors.push(`URL block missing hreflang="${code}" (loc in block: ${block.match(/<loc>[^<]+/)?.[0] || '?'})`)
      break
    }
  }
}

if (!siteUrl.startsWith('https://') && process.env.CI) {
  warnings.push('VITE_SITE_URL is not HTTPS — set production URL before deploy')
}

if (siteUrl.includes('localhost') || siteUrl.includes('127.0.0.1')) {
  warnings.push('VITE_SITE_URL points to localhost — sitemap and canonical URLs are not production-ready')
}

function report() {
  if (warnings.length) {
    console.warn('[audit:seo] Warnings:')
    warnings.forEach((w) => console.warn(`  - ${w}`))
  }
  if (errors.length) {
    console.error('[audit:seo] Errors:')
    errors.forEach((e) => console.error(`  - ${e}`))
    process.exit(1)
  }
  console.log(`[audit:seo] OK — ${expectedPaths.size} routes, hreflang clusters validated`)
}

report()