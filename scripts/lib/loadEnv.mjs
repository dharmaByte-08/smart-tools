import { readFileSync, existsSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '../..')

/** Load VITE_* vars from .env and .env.production (no dependency on dotenv). */
export function loadEnv() {
  const merged = {}
  for (const name of ['.env', '.env.production', '.env.local']) {
    const file = path.join(root, name)
    if (!existsSync(file)) continue
    const text = readFileSync(file, 'utf8')
    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('#')) continue
      const eq = trimmed.indexOf('=')
      if (eq === -1) continue
      const key = trimmed.slice(0, eq).trim()
      let value = trimmed.slice(eq + 1).trim()
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1)
      }
      merged[key] = value
    }
  }
  return merged
}

export function getSiteUrl(env = loadEnv()) {
  const url = (env.VITE_SITE_URL || process.env.VITE_SITE_URL || 'http://localhost:5173').replace(/\/$/, '')
  return url
}

export const projectRoot = root