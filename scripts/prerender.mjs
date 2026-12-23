// Optional post-build prerender for crawlers (Cloudflare Pages: en/foo/index.html).
// Run: npm run build:prerender
import { spawn } from 'child_process'
import { mkdir, writeFile } from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import puppeteer from 'puppeteer'
import { projectRoot } from './lib/loadEnv.mjs'
import { getAllLocalizedPaths } from './lib/routes.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.join(projectRoot, 'dist')
const PREVIEW_PORT = 4173
const PREVIEW_URL = `http://127.0.0.1:${PREVIEW_PORT}`

function startPreview() {
  return new Promise((resolve, reject) => {
    const child = spawn('npm', ['run', 'preview', '--', '--port', String(PREVIEW_PORT), '--host', '127.0.0.1'], {
      cwd: projectRoot,
      shell: true,
      stdio: 'ignore',
    })
    child.on('error', reject)
    setTimeout(() => resolve(child), 2500)
  })
}

function routeToFile(routePath) {
  const clean = routePath.replace(/^\//, '')
  if (!clean) return path.join(distDir, 'index.html')
  return path.join(distDir, clean, 'index.html')
}

async function prerender() {
  const routes = getAllLocalizedPaths()
  const preview = await startPreview()
  const browser = await puppeteer.launch({ headless: true })
  let ok = 0
  let fail = 0

  try {
    const page = await browser.newPage()
    page.setDefaultNavigationTimeout(60_000)

    for (const route of routes) {
      const url = `${PREVIEW_URL}${route}`
      try {
        await page.goto(url, { waitUntil: 'networkidle2' })
        await page.waitForSelector('h1', { timeout: 20_000 })
        const html = await page.content()
        const out = routeToFile(route)
        await mkdir(path.dirname(out), { recursive: true })
        await writeFile(out, html, 'utf8')
        ok += 1
        if (ok % 25 === 0) console.log(`[prerender] ${ok}/${routes.length}…`)
      } catch (err) {
        fail += 1
        console.warn(`[prerender] Failed ${route}:`, err.message)
      }
    }
  } finally {
    await browser.close()
    preview.kill('SIGTERM')
  }

  console.log(`[prerender] Done — ${ok} saved, ${fail} failed (${routes.length} routes)`)
  if (fail > 0) process.exit(1)
}

prerender().catch((err) => {
  console.error(err)
  process.exit(1)
})