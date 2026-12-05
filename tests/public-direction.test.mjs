import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { scanExport, scanSources, SOURCE_PATHS } from '../scripts/scan-public-direction-leakage.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

function read(rel) {
  return readFileSync(join(root, rel), 'utf8')
}

const contract = read('lib/public-direction.ts')
const disclosure = read('lib/public-direction.disclosure.ts')
const directionPage = read('src/app/direction/page.tsx')
const updatesPage = read('src/app/updates/page.tsx')

describe('public direction contract', () => {
  it('keeps classification tokens off the shipped payload', () => {
    assert.match(disclosure, /DEFAULT_DISCLOSURE: DisclosureLevel = 'PRIVATE'/)
    assert.match(disclosure, /SHIPPED_DISCLOSURE: DisclosureLevel = 'PUBLIC'/)
    assert.match(disclosure, /DISCLOSURE_LEVELS = \['PUBLIC', 'CONTROLLED', 'PRIVATE'\]/)
    assert.doesNotMatch(contract, /CONTROLLED/)
    assert.doesNotMatch(contract, /['"]PRIVATE['"]/)
    assert.doesNotMatch(contract, /DEFAULT_DISCLOSURE/)
    assert.doesNotMatch(contract, /DISCLOSURE_LEVELS/)
    assert.doesNotMatch(contract, /disclosure:\s*['"]PUBLIC['"]/)
    assert.doesNotMatch(directionPage, /public-direction\.disclosure/)
    assert.doesNotMatch(updatesPage, /public-direction\.disclosure/)
    assert.doesNotMatch(contract, /public-direction\.disclosure/)
  })

  it('covers all five families on the availability ladder', () => {
    for (const name of ['Mint', 'Repave', 'Overpass', 'Toll', 'Dispatch']) {
      assert.match(directionPage, new RegExp(name))
    }
    for (const slug of ['mint', 'repave', 'overpass', 'toll', 'dispatch']) {
      assert.match(contract, new RegExp(`slug: '${slug}'`))
    }
    assert.match(directionPage, /AVAILABILITY_LADDER\.filter\(\(entry\) => entry\.inUse\)/)
    assert.doesNotMatch(directionPage, /Five states/)
    assert.doesNotMatch(directionPage, /In use' : 'Not claimed'/)
    for (const state of ['active-development', 'proof', 'guided-eval', 'verified-public', 'ga']) {
      assert.match(contract, new RegExp(`state: '${state}'`))
    }
    assert.match(contract, /availability: 'proof'/)
    assert.match(contract, /availability: 'guided-eval'/)
    assert.match(contract, /availability: 'active-development'/)
    assert.doesNotMatch(contract, /slug: 'mint'[\s\S]*?availability: 'ga'/)
    assert.doesNotMatch(contract, /availability: 'verified-public'/)
    assert.doesNotMatch(contract, /availability: 'ga'/)
  })

  it('mentions Mint and SpecMint only through the public allowlist', () => {
    assert.match(contract, /PUBLIC_MINT_SPECMINT_ALLOWLIST/)
    assert.match(contract, /SpecMint is the runtime, not a SKU/)
    assert.match(contract, /Mint compiles without it/)
    assert.match(contract, /not a customer SKU/)
    assert.match(contract, /Mint is the governed automation language/)
    assert.doesNotMatch(contract, /public entry product/)
    assert.doesNotMatch(contract, /runtime behind Mint/)
    assert.match(directionPage, /PUBLIC_MINT_SPECMINT_ALLOWLIST/)
    assert.match(directionPage, /Hosted SpecMint is not a customer SKU/)
    assert.doesNotMatch(directionPage, /mint\.opsdevco\.de/)
    assert.doesNotMatch(updatesPage, /mint\.opsdevco\.de/)
    assert.doesNotMatch(contract, /mint\.opsdevco\.de/)
    assert.doesNotMatch(directionPage, /evaluation-catalog/)
    assert.doesNotMatch(updatesPage, /evaluation-catalog/)
  })

  it('does not add a blog, a dated feed, or a new evaluation POST', () => {
    assert.equal(existsSync(join(root, 'src/app/blog')), false)
    assert.match(updatesPage, /not a blog/)
    assert.match(updatesPage, /no calendar/)
    assert.doesNotMatch(updatesPage, /<time/)
    assert.doesNotMatch(directionPage, /<time/)
    assert.doesNotMatch(directionPage, /data-netlify/)
    assert.doesNotMatch(updatesPage, /data-netlify/)
    assert.doesNotMatch(directionPage, /evaluation-request/)
    assert.doesNotMatch(updatesPage, /evaluation-request/)
  })
})

describe('public direction routes', () => {
  it('registers /direction and /updates in nav, sitemap, and a11y map', () => {
    const header = read('components/Header.tsx')
    const footer = read('components/Footer.tsx')
    const sitemap = read('src/app/sitemap.ts')
    const map = read('a11y/ui-impact-map.json')
    const about = read('src/app/about/page.tsx')
    const products = read('src/app/products/page.tsx')
    assert.match(header, /href: '\/direction'/)
    assert.match(footer, /href="\/direction"/)
    assert.match(footer, /href="\/updates"/)
    assert.match(sitemap, /'\/direction'/)
    assert.match(sitemap, /'\/updates'/)
    assert.match(map, /"\/direction"/)
    assert.match(map, /"\/updates"/)
    assert.match(about, /href="\/direction"/)
    assert.match(products, /href="\/direction"/)
  })

  it('keeps production source maps off', () => {
    const nextConfig = read('next.config.ts')
    assert.match(nextConfig, /productionBrowserSourceMaps:\s*false/)
  })
})

describe('public direction leakage scan', () => {
  it('keeps the contract, pages, and docs free of private schedule language', () => {
    for (const rel of SOURCE_PATHS) {
      assert.equal(existsSync(join(root, rel)), true, rel)
    }
    const findings = scanSources(root)
    assert.deepEqual(findings, [])
  })

  it('refuses source maps and leaked copy in out/ when a build is present', () => {
    const outDir = join(root, 'out')
    const result = scanExport(outDir)
    if (!result.present) {
      assert.equal(result.maps.length, 0)
      return
    }
    assert.deepEqual(result.maps, [])
    assert.deepEqual(result.findings, [])
  })
})
