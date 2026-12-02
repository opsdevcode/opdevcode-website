import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { sourceSurfaceFromPath, buildEvent } from '../lib/analytics.contract.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

function read(rel) {
  return readFileSync(join(root, rel), 'utf8')
}

describe('public interactive labs', () => {
  it('publishes a Mint lab with captured compiler output', () => {
    assert.equal(existsSync(join(root, 'src/app/labs/mint/page.tsx')), true)
    const mintLab = read('lib/mint-lab.ts')
    const workbench = read('components/labs/MintLabWorkbench.tsx')
    const hub = read('src/app/labs/page.tsx')
    const release = read('lib/mint-release.ts')
    assert.match(release, /MINT_LAB_PYPI_VERSION = '0\.8\.0a2'/)
    assert.match(release, /MINT_LAB_GITHUB_TAG = 'v0\.8\.0-alpha\.2'/)
    assert.match(mintLab, /MINT_LAB_PYPI_VERSION/)
    assert.match(mintLab, /MINT_LAB_GITHUB_TAG/)
    assert.match(mintLab, /sha256:20a191b98c0cc869b129d65b0ae7b0203549ea9b8cabc5327cb4f98563e5f575/)
    assert.match(mintLab, /not a TypeScript compiler/)
    assert.match(workbench, /CAPTURED_LABEL/)
    assert.match(workbench, /does not compile Mint in the/)
    assert.match(workbench, /tabIndex=\{0\}/)
    assert.match(workbench, /Captured mint check JSON/)
    assert.match(hub, /href=\{MINT_LAB\.href\}/)
    assert.match(workbench, /mint apply/)
  })

  it('publishes /labs and three guided routes', () => {
    assert.equal(existsSync(join(root, 'src/app/labs/page.tsx')), true)
    assert.equal(existsSync(join(root, 'src/app/labs/[slug]/page.tsx')), true)
    const hub = read('src/app/labs/page.tsx')
    const data = read('lib/labs.ts')
    const workbench = read('components/labs/LabWorkbench.tsx')
    assert.match(data, /slug: 'create'/)
    assert.match(data, /slug: 'observe'/)
    assert.match(data, /slug: 'reclaim'/)
    assert.match(hub, /href=\{lab\.href\}/)
    assert.match(workbench, /VERIFICATION_PENDING/)
    assert.match(workbench, /REQUEST_RECLAIM/)
    assert.match(data, /environmentId: 'env-aws-lab-sandbox-01'/)
    assert.match(data, /environmentId: 'env-azure-lab-sandbox-01'/)
    assert.match(data, /environmentId: 'env-gcp-lab-sandbox-01'/)
    assert.match(data, /aws_s3_bucket/)
    assert.match(data, /azurerm_storage_account/)
    assert.match(data, /google_storage_bucket/)
    assert.match(data, /aws_sqs_queue/)
    assert.match(data, /azurerm_servicebus_queue/)
    assert.match(data, /google_pubsub_topic/)
  })

  it('labels simulated data and never claims cloud destroy or live apply', () => {
    const workbench = read('components/labs/LabWorkbench.tsx')
    const hub = read('src/app/labs/page.tsx')
    assert.match(workbench, /SIMULATED_LABEL/)
    assert.match(hub, /SIMULATED_LABEL/)
    assert.match(read('lib/labs.ts'), /Simulated lab data/)
    assert.match(workbench, /did not destroy infrastructure/)
    assert.match(workbench, /does not call AWS, Azure, or GCP/)
    assert.doesNotMatch(workbench, /destroyed your/)
    assert.doesNotMatch(hub, /sign up/)
    assert.doesNotMatch(hub, /href=["']#["']/)
    assert.doesNotMatch(workbench, /href=["']#["']/)
  })

  it('publishes recorded Repave evaluation evidence without simulating success', () => {
    assert.equal(existsSync(join(root, 'src/app/labs/repave-evaluation/page.tsx')), true)
    const page = read('src/app/labs/repave-evaluation/page.tsx')
    const hub = read('src/app/labs/page.tsx')
    const data = read('lib/repave-evaluation.ts')
    const analytics = read('components/labs/LabsAnalytics.tsx')
    assert.match(hub, /REPAVE_EVAL_HREF/)
    assert.match(data, /gtm-009a-v1/)
    assert.match(data, /gates_passed: false/)
    assert.match(data, /FAIL docs-drift/)
    assert.match(data, /SKIP terraform-fmt/)
    assert.match(page, /eval-gate--fail/)
    assert.match(page, /eval-gate--skip/)
    assert.match(page, /REPAVE_PROOF_URL/)
    assert.match(page, /EVALUATE_HREF/)
    assert.match(page, /recordedProof/)
    assert.match(page, /gtm-009a-linkedin.png/)
    assert.match(page, /from 'next\/image'/)
    assert.equal(existsSync(join(root, 'public/media/gtm-009a-linkedin.svg')), true)
    assert.equal(existsSync(join(root, 'public/media/gtm-009a-linkedin.png')), true)
    assert.match(analytics, /proofType === 'lifecycle'/)
    assert.match(analytics, /lifecycle/)
    assert.doesNotMatch(page, /gates passed/)
    assert.doesNotMatch(data, /status: drifted/)
    const lifecycleProof = buildEvent('proof_view', {
      product: 'company',
      source_surface: 'labs',
      proof_type: 'lifecycle',
    })
    assert.equal(lifecycleProof?.name, 'proof_view')
    assert.equal(lifecycleProof?.properties.proof_type, 'lifecycle')
  })

  it('keeps standing CTAs on real routes', () => {
    const ctas = read('components/labs/LabsCtas.tsx')
    assert.match(ctas, /href="\/products"/)
    assert.match(ctas, /EVALUATE_HREF/)
    assert.match(ctas, /CALENDLY_URL/)
    assert.match(ctas, /REPAVE_PROOF_URL/)
    assert.match(ctas, /className="btn primary"/)
    assert.doesNotMatch(ctas, /href=["']#/)
    assert.doesNotMatch(ctas, /href=["']["']/)
  })

  it('reuses Umami events without a second tracker', () => {
    assert.equal(sourceSurfaceFromPath('/labs'), 'labs')
    assert.equal(sourceSurfaceFromPath('/labs/create'), 'labs')
    const start = buildEvent('evaluation_start', {
      product: 'company',
      source_surface: 'labs',
      cta: 'evaluate',
    })
    assert.equal(start?.name, 'evaluation_start')
    const mintStart = buildEvent('evaluation_start', {
      product: 'mint',
      source_surface: 'labs',
      cta: 'evaluate',
    })
    assert.equal(mintStart?.name, 'evaluation_start')
    assert.equal(mintStart?.properties.product, 'mint')
    const proof = buildEvent('proof_view', {
      product: 'company',
      source_surface: 'labs',
      proof_type: 'other',
    })
    assert.equal(proof?.name, 'proof_view')
    const analytics = read('components/labs/LabsAnalytics.tsx')
    assert.match(analytics, /evaluation_start/)
    assert.match(analytics, /proof_view/)
    assert.doesNotMatch(analytics, /script\.js/)
    assert.doesNotMatch(read('src/app/labs/page.tsx'), /analytics\.opsdevco\.de\/script/)
  })

  it('keeps /labs/observe heading levels consecutive after the page title', () => {
    const workbench = read('components/labs/LabWorkbench.tsx')
    const css = read('src/styles/labs.css')
    assert.match(workbench, /<h1 className="page-title">\{lab\.title\}<\/h1>/)
    assert.match(workbench, /<h2>Approved \(Repave\)<\/h2>/)
    assert.match(workbench, /<h2>Observed \(Overpass\)<\/h2>/)
    assert.doesNotMatch(workbench, /<h3>Approved \(Repave\)<\/h3>/)
    assert.doesNotMatch(workbench, /<h3>Observed \(Overpass\)<\/h3>/)
    assert.match(css, /\.lab-compare h2 \{/)
    assert.doesNotMatch(css, /\.lab-compare h3 \{/)
  })

  it('wires nav, sitemap, and architecture to /labs', () => {
    const header = read('components/Header.tsx')
    const footer = read('components/Footer.tsx')
    const sitemap = read('src/app/sitemap.ts')
    const architecture = read('src/app/architecture/page.tsx')
    const home = read('src/app/page.tsx')
    assert.match(header, /href: '\/labs'/)
    assert.match(footer, /href="\/labs"/)
    assert.match(sitemap, /\/labs/)
    assert.match(sitemap, /\/labs\/create/)
    assert.match(sitemap, /\/labs\/mint/)
    assert.match(sitemap, /\/labs\/repave-evaluation/)
    assert.match(sitemap, /\/evaluate/)
    assert.match(architecture, /href="\/labs"/)
    assert.match(home, /href="\/labs"/)
  })
})
