#!/usr/bin/env node
/**
 * Regenerate data/integration-catalog.v0.json from catalog/portfolio.v0.json and a pinned
 * mint-registry records snapshot. Requires network unless MINT_RECORDS_PATH is set.
 */
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const release = readFileSync(join(root, 'lib/mint-release.ts'), 'utf8')
const tagMatch = release.match(/MINT_REGISTRY_TAG = '([^']+)'/)
const defaultTag = tagMatch?.[1]
if (!defaultTag) {
  console.error('Could not read MINT_REGISTRY_TAG from lib/mint-release.ts')
  process.exit(1)
}

const portfolio = JSON.parse(readFileSync(join(root, 'catalog/portfolio.v0.json'), 'utf8'))
const pinTag = portfolio.mintRegistryPin?.tag || defaultTag

/** @param {string} identity */
function mintSlug(identity) {
  return identity.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

/** @param {Record<string, unknown>} integration @param {Record<string, unknown>} overlay */
function expandMint(integration, overlay) {
  const identity = String(integration.identity)
  const releaseInfo = integration.release && typeof integration.release === 'object' ? integration.release : null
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
    visibility: 'public',
    products: overlay.products,
    categories: overlay.categories,
    technologies: overlay.technologies || [],
    capabilities,
    executionSupport: integration.executionSupport,
    phases: integration.phases || [],
    targetKinds: integration.targetKinds || [],
    version: String(integration.version || ''),
    docs,
    install,
    developerOnboardingHref: 'https://opsdevco.de/integrations/develop',
  }
}

async function loadRecords() {
  const localPath = process.env.MINT_RECORDS_PATH
  if (localPath) {
    return JSON.parse(readFileSync(localPath, 'utf8'))
  }
  const url = `https://raw.githubusercontent.com/opsdevcode/mint-registry/${pinTag}/records/v0.json`
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`fetch ${url} failed: ${response.status}`)
  }
  return response.json()
}

const records = await loadRecords()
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
  if (item?.visibility === 'public' && item?.kind === 'composition') entries.push(item)
}
entries.sort((a, b) => String(a.id).localeCompare(String(b.id)))

const bundle = {
  schema: 'opsdevcode.integration-catalog/v0',
  version: 'v0',
  mintRegistryPin: portfolio.mintRegistryPin,
  generatedFrom: {
    portfolioSchema: 'opsdevcode.integration-portfolio/v0',
    recordsSchema: 'mint.catalog-records/v0',
  },
  entries,
}

const outPath = join(root, 'data/integration-catalog.v0.json')
writeFileSync(outPath, `${JSON.stringify(bundle, null, 2)}\n`)
const digest = createHash('sha256').update(JSON.stringify(bundle)).digest('hex')
console.log(`Wrote ${outPath} (${entries.length} entries) sha256:${digest}`)