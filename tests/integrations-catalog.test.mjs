import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

function read(rel) {
  return readFileSync(join(root, rel), 'utf8')
}

describe('integration catalog (Track 7D / wave 8)', () => {
  it('ships machine-readable catalog data and portfolio source', () => {
    const bundle = JSON.parse(read('data/integration-catalog.v0.json'))
    assert.equal(bundle.schema, 'opsdevcode.integration-catalog/v0')
    assert.ok(bundle.entries.length >= 10)
    const ids = new Set(bundle.entries.map((entry) => entry.id))
    assert.ok(ids.has('local-sandbox-ensure-marker'))
    assert.ok(ids.has('repo-github-plan'))
    assert.ok(ids.has('infra-terraform-plan'))
    assert.ok(ids.has('observability-otel-query'))
    assert.ok(ids.has('repave-overpass-sandbox-compose'))
    assert.ok(ids.has('overpass-toll-inventory-spend-compose'))
    assert.ok(ids.has('observability-prometheus-metrics-sandbox'))
    assert.ok(ids.has('gitlab-ci-pipeline-sandbox'))
    assert.ok(ids.has('economics-opencost-allocation-sandbox'))
    assert.ok(ids.has('engineering-change-assessment-compose'))
    assert.ok(ids.has('infra-kubernetes-resource-list-sandbox'))
    assert.ok(ids.has('gitops-argocd-application-sandbox'))
    assert.ok(ids.has('portal-backstage-catalog-sandbox'))
    assert.ok(ids.has('repo-gitlab-plan'))
    assert.ok(ids.has('jenkins-pipeline-sandbox'))
    assert.ok(ids.has('gitops-flux-deployment-sandbox'))
    assert.ok(ids.has('observability-grafana-dashboard-sandbox'))
    assert.ok(ids.has('itsm-servicenow-evidence-sandbox'))
    const changeAssessment = bundle.entries.find(
      (entry) => entry.id === 'engineering-change-assessment-compose'
    )
    assert.equal(changeAssessment.productNative, true)
    assert.equal(existsSync(join(root, 'catalog/fixtures/integration-portfolio.v0.json')), true)
    assert.equal(
      existsSync(join(root, 'catalog/fixtures/mint-registry-records-v0.5.0-alpha.0.json')),
      true
    )
    assert.equal(bundle.mintRegistryPin.tag, 'v0.5.0-alpha.0')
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

  it('lists integrations routes in production verification-matrix.json', () => {
    const matrix = JSON.parse(read('production-acceptance/verification-matrix.json'))
    assert.equal(matrix.schema, 'opsdevcode.production-axe-routes/v1')
    const urls = new Set((matrix.cases || []).map((row) => row.url))
    assert.ok(urls.has('https://opsdevco.de/integrations'))
    assert.ok(urls.has('https://opsdevco.de/integrations/develop'))
    assert.ok(urls.has('https://opsdevco.de/integrations/local-sandbox-ensure-marker'))
  })

  it('exports verification_status derived from portfolio evidence', () => {
    const bundle = JSON.parse(read('data/integration-catalog.v0.json'))
    const compose = bundle.entries.find((entry) => entry.id === 'repave-overpass-sandbox-compose')
    assert.equal(compose.verification_status, 'reproducible')
    assert.ok(Array.isArray(compose.evidence) && compose.evidence.length >= 1)
    const mint = bundle.entries.find((entry) => entry.id === 'local-sandbox-ensure-marker')
    assert.equal(mint.verification_status, 'referenced')
  })

  it('catalog:check passes with pinned mint-records fixture', () => {
    const result = spawnSync(process.execPath, ['scripts/check-integration-catalog.mjs'], {
      cwd: root,
      encoding: 'utf8',
    })
    assert.equal(result.status, 0, result.stderr || result.stdout || 'catalog:check failed')
  })

  it('does not claim hosted registry or latest alias on integrations hub', () => {
    const hub = read('src/app/integrations/page.tsx')
    assert.match(hub, /hosted registry service/)
    assert.match(hub, /releases\/latest/)
    assert.doesNotMatch(hub, /coming soon/i)
  })
})
