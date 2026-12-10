import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

function read(rel) {
  return readFileSync(join(root, rel), 'utf8')
}

describe('ecosystem navigation contract', () => {
  const ecosystem = read('lib/ecosystem.ts')
  const expectedSites = [
    ['Repave', 'https://repave.opsdevco.de'],
    ['Overpass', 'https://overpass.opsdevco.de'],
    ['Toll', 'https://toll.opsdevco.de'],
    ['Dispatch', 'https://dispatch.opsdevco.de'],
    ['Mint', 'https://mint.opsdevco.de'],
    ['Lantern', 'https://lantern.opsdevco.de'],
  ]

  it('hardcodes company, directory, and guided evaluation URLs', () => {
    assert.match(ecosystem, /ECOSYSTEM_CONTRACT_VERSION = '2026-12-08.1'/)
    assert.match(ecosystem, /ECOSYSTEM_COMPANY_URL = SITE_URL/)
    assert.match(ecosystem, /ECOSYSTEM_PRODUCTS_DIRECTORY_URL = `\$\{SITE_URL\}\/products`/)
    assert.match(ecosystem, /ECOSYSTEM_GUIDED_EVALUATION_URL = `\$\{SITE_URL\}\/evaluate`/)
  })

  it('lists every product site and overview path', () => {
    for (const [name, siteUrl] of expectedSites) {
      assert.match(ecosystem, new RegExp(`name: '${name}'`))
      assert.match(ecosystem, new RegExp(`siteUrl: '${siteUrl.replace(/\./g, '\\.')}'`))
    }
    for (const slug of ['repave', 'overpass', 'toll', 'dispatch', 'mint', 'lantern']) {
      assert.match(ecosystem, new RegExp(`overviewPath: overviewPath\\('${slug}'\\)`))
    }
  })

  it('exposes a primary Products menu outside the footer', () => {
    const header = read('components/Header.tsx')
    assert.match(header, /ProductsMenu/)
    assert.doesNotMatch(header, /href: '\/products', label: 'Products'/)
    const menu = read('components/ProductsMenu.tsx')
    assert.match(menu, /ECOSYSTEM_PRODUCTS/)
    assert.match(menu, /aria-expanded/)
    assert.match(menu, /All products/)
  })

  it('links product overview pages to dedicated websites and related products', () => {
    const slugPage = read('src/app/products/[slug]/page.tsx')
    const mintPage = read('src/app/products/mint/page.tsx')
    const actions = read('components/ProductOverviewActions.tsx')
    assert.match(actions, /Visit \{product\.name\} website/)
    assert.match(actions, /Guided evaluation/)
    assert.match(actions, /Related products/)
    assert.match(slugPage, /ProductOverviewCtas/)
    assert.match(slugPage, /ProductRelatedProducts/)
    assert.match(mintPage, /ProductOverviewCtas slug="mint"/)
    assert.match(mintPage, /ProductRelatedProducts slug="mint"/)
  })

  it('puts ecosystem company, directory, and product hosts in the shared footer', () => {
    const footer = read('components/EcosystemFooterLinks.tsx')
    assert.match(footer, /ECOSYSTEM_COMPANY_URL/)
    assert.match(footer, /ECOSYSTEM_PRODUCTS_DIRECTORY_URL/)
    assert.match(footer, /Guided evaluation/)
    assert.match(footer, /product\.siteUrl/)
  })

  it('matches the versioned snapshot and rejects drift', () => {
    const raw = read('nav-contract/2026-12-08.1.json')
    const contract = JSON.parse(raw)
    assert.equal(contract.contract_version, '2026-12-08.1')
    assert.equal(contract.company_url, 'https://opsdevco.de')
    assert.equal(contract.products_directory_url, 'https://opsdevco.de/products')
    assert.equal(contract.evaluation_url, 'https://opsdevco.de/evaluate')
    const ids = contract.products.map((item) => item.id)
    assert.deepEqual(ids, ['repave', 'overpass', 'toll', 'dispatch', 'mint', 'lantern'])
    assert.equal(new Set(ids).size, ids.length)
    for (const item of contract.products) {
      for (const url of [item.site_url, item.overview_url, item.docs_url]) {
        assert.equal(new URL(url).protocol, 'https:')
      }
      assert.match(ecosystem, new RegExp(`slug: '${item.id}'`))
      assert.match(ecosystem, new RegExp(`siteUrl: '${item.site_url}'`))
    }
    const digest = createHash('sha256').update(raw).digest('hex')
    assert.equal(digest, '6e5f2996aa9f835d23e077116642b078b66a033e771e080c43ced0ca02625ff0')
  })

  it('links named products on the homepage to product websites', () => {
    const home = read('src/app/page.tsx')
    assert.match(home, /ECOSYSTEM_PRODUCTS/)
    assert.match(home, /ProductSiteLink href=\{item\.siteUrl\}/)
    for (const [, siteUrl] of expectedSites) {
      assert.match(ecosystem, new RegExp(siteUrl.replace(/\./g, '\\.')))
    }
  })
})
