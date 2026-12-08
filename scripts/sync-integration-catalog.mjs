#!/usr/bin/env node
/**
 * Regenerate data/integration-catalog.v0.json from pinned catalog/fixtures only
 * (integration-portfolio.v0.json + mint-registry records snapshot). No network.
 */
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const fixturesDir = join(root, 'catalog/fixtures')
const portfolioPath = join(fixturesDir, 'integration-portfolio.v0.json')

const portfolio = JSON.parse(readFileSync(portfolioPath, 'utf8'))
const pinTag = portfolio.mintRegistryPin?.tag
if (!pinTag) {
  console.error(`set mintRegistryPin.tag in ${portfolioPath}`)
  process.exit(1)
}

const recordsPath = join(fixturesDir, `mint-registry-records-${pinTag}.json`)
let records
try {
  records = JSON.parse(readFileSync(recordsPath, 'utf8'))
} catch (error) {
  console.error(`read mint-registry fixture: ${recordsPath} (${error.message})`)
  process.exit(1)
}

/** @param {string} identity */
function mintSlug(identity) {
  return identity
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/**
 * Derive machine-readable verification_status from portfolio evidence rows.
 * @param {unknown} evidence
 */
function verificationStatusFromEvidence(evidence) {
  if (!Array.isArray(evidence) || evidence.length === 0) {
    return 'metadata_only'
  }
  const kinds = new Set(
    evidence
      .filter((row) => row && typeof row === 'object')
      .map((row) => String(row.kind || ''))
      .filter(Boolean)
  )
  if (kinds.has('command')) return 'reproducible'
  return 'referenced'
}

/** @param {Record<string, unknown>} integration */
function mintRegistryEvidence(integration) {
  /** @type {{ kind: string; label: string; ref: string }[]} */
  const rows = []
  if (integration.manifestDigest) {
    rows.push({
      kind: 'artifact',
      label: 'Manifest digest (mint-registry pin)',
      ref: String(integration.manifestDigest),
    })
  }
  if (integration.artifactDigest) {
    rows.push({
      kind: 'artifact',
      label: 'Release wheel digest (mint-registry pin)',
      ref: String(integration.artifactDigest),
    })
  }
  return rows
}

/** @param {Record<string, unknown>} integration @param {Record<string, unknown>} overlay */
function expandMint(integration, overlay) {
  const identity = String(integration.identity)
  const releaseInfo =
    integration.release && typeof integration.release === 'object' ? integration.release : null
  const docs = [
    {
      label: 'Integration Protocol v0 (language reference)',
      url: 'https://github.com/opsdevcode/specmint-language/blob/main/specification/mint/v0/integration-protocol.md',
    },
  ]
  if (releaseInfo?.url) {
    docs.unshift({ label: 'GitHub Release wheel', url: String(releaseInfo.url) })
  }
  const install = []
  if (releaseInfo?.repository) {
    install.push({
      label: 'Pin via mint integrations update --registry',
      url: 'https://opsdevco.de/products/mint/integration-authors',
    })
    install.push({
      label: `Source repository (${releaseInfo.repository})`,
      url: `https://github.com/${releaseInfo.repository}`,
    })
  }
  const capabilities = (integration.capabilities || [])
    .filter((item) => item && typeof item === 'object')
    .map((item) => String(item.id))
  const evidence = mintRegistryEvidence(integration)
  return {
    id: mintSlug(identity),
    mintIdentity: identity,
    kind: 'mint',
    name: `${integration.name ?? identity} (${identity})`,
    summary: String(integration.summary || '').trim(),
    classification: 'official',
    maintainer: { name: 'OpsDevCode', url: 'https://opsdevco.de/about' },
    maturity: 'preview',
    verification: integration.executionSupport === 'fake' ? 'conformance-tested' : 'documented',
    verification_status: verificationStatusFromEvidence(evidence),
    visibility: 'public',
    products: overlay.products,
    categories: overlay.categories,
    technologies: overlay.technologies || [],
    capabilities,
    executionSupport: integration.executionSupport,
    phases: integration.phases || [],
    targetKinds: integration.targetKinds || [],
    version: String(integration.version || ''),
    evidence,
    docs,
    install,
    developerOnboardingHref: 'https://opsdevco.de/integrations/develop',
  }
}

/** @param {Record<string, unknown>} item */
function expandComposition(item) {
  const evidence = Array.isArray(item.evidence) ? item.evidence : []
  return {
    ...item,
    evidence,
    verification_status: verificationStatusFromEvidence(evidence),
  }
}

const include = new Set(portfolio.mintIncludeIdentities || [])
const overlays = portfolio.mintOverlays || {}
const byIdentity = Object.fromEntries(
  (records.integrations || [])
    .filter((row) => row?.identity)
    .map((row) => [String(row.identity), row])
)
const missing = [...include].filter((id) => !byIdentity[id]).sort()
if (missing.length) {
  console.error(`mint-registry missing identities: ${missing.join(', ')}`)
  process.exit(1)
}

/** @type {Record<string, unknown>[]} */
const entries = []
for (const identity of [...include].sort()) {
  entries.push(expandMint(byIdentity[identity], overlays[identity]))
}
for (const item of portfolio.entries || []) {
  if (item?.visibility === 'public' && item?.kind === 'composition') {
    entries.push(expandComposition(item))
  }
}
entries.sort((a, b) => String(a.id).localeCompare(String(b.id)))

const bundle = {
  schema: 'opsdevcode.integration-catalog/v0',
  version: 'v0',
  mintRegistryPin: portfolio.mintRegistryPin,
  generatedFrom: {
    portfolioSchema: 'opsdevcode.integration-portfolio/v0',
    portfolioFixture: 'catalog/fixtures/integration-portfolio.v0.json',
    recordsSchema: 'mint.catalog-records/v0',
    recordsFixture: `catalog/fixtures/mint-registry-records-${pinTag}.json`,
  },
  entries,
}

const outPath = join(root, 'data/integration-catalog.v0.json')
writeFileSync(outPath, `${JSON.stringify(bundle, null, 2)}\n`)
const digest = createHash('sha256').update(JSON.stringify(bundle)).digest('hex')
console.log(`Wrote ${outPath} (${entries.length} entries) sha256:${digest}`)
