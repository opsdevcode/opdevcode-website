import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

function read(rel) {
  return readFileSync(join(root, rel), 'utf8')
}

describe('integration catalog (Track 7D)', () => {
  it('ships machine-readable catalog data and portfolio source', () => {
    const bundle = JSON.parse(read('data/integration-catalog.v0.json'))
    assert.equal(bundle.schema, 'opsdevcode.integration-catalog/v0')
    assert.ok(bundle.entries.length >= 3)
    const ids = new Set(bundle.entries.map((entry) => entry.id))
    assert.ok(ids.has('local-sandbox-ensure-marker'))
    assert.ok(ids.has('repo-github-plan'))
    assert.ok(ids.has('repave-overpass-sandbox-compose'))
    assert.equal(existsSync(join(root, 'catalog/portfolio.v0.json')), true)
  })

  it('publishes searchable directory routes and primary nav link', () => {
    for (const rel of [
      'src/app/integrations/page.tsx',
      'src/app/integrations/develop/page.tsx',
      'src/app/integrations/[id]/page.tsx',
      'components/IntegrationCatalogDirectory.tsx',
      'lib/integration-catalog.ts',
    ]) {
      assert.equal(existsSync(join(root, rel)), true, rel)
    }
    const header = read('components/Header.tsx')
    assert.match(header, /href: '\/integrations'/)
    const sitemap = read('src/app/sitemap.ts')
    assert.match(sitemap, /\/integrations/)
    assert.match(sitemap, /\/integrations\/develop/)
    const journey = read('lib/mint-journey.ts')
    assert.match(journey, /MINT_INTEGRATIONS_HREF = '\/integrations'/)
  })

  it('does not claim hosted registry or latest alias on integrations hub', () => {
    const hub = read('src/app/integrations/page.tsx')
    assert.match(hub, /hosted registry service/)
    assert.match(hub, /releases\/latest/)
    assert.doesNotMatch(hub, /coming soon/i)
  })
})