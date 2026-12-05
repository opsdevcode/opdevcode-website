import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'

const root = join(import.meta.dirname, '..')

function read(rel) {
  return readFileSync(join(root, rel), 'utf8')
}

test('public Lantern page keeps the old path as a redirect', () => {
  const page = read('src/app/lantern/page.tsx')
  const netlify = read('netlify.toml')
  const sitemap = read('src/app/sitemap.ts')
  const site = read('lib/site.ts')

  assert.match(page, /Intelligence beyond the code/)
  assert.match(page, /Lantern by OpsDevCode/)
  assert.match(page, /path: '\/lantern'/)
  assert.doesNotMatch(page, /JULES|Jules|\/jules/)
  assert.doesNotMatch(page, /Research roadmap|research roadmap/i)
  assert.match(netlify, /from = "\/jules"\s+to = "\/lantern"\s+status = 301/)
  assert.match(netlify, /from = "\/jules\/\*"\s+to = "\/lantern\/:splat"\s+status = 301/)
  assert.match(sitemap, /'\/lantern'/)
  assert.match(site, /export const LANTERN_HOST = 'https:\/\/lantern\.opsdevco\.de'/)
  assert.doesNotMatch(site, /lantern: 'https:\/\/lantern\.opsdevco\.de'/)
})
