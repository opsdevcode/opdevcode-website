import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const tokens = readFileSync(join(root, 'src/styles/design-tokens.css'), 'utf8')
const siteCss = readFileSync(join(root, 'src/styles/site.css'), 'utf8')
const foundation = readFileSync(join(root, 'docs/public-design-foundation.md'), 'utf8')
const marksDir = join(root, 'public/brand')

const productSlugs = ['mint', 'repave', 'overpass', 'toll', 'dispatch', 'lantern']

describe('public experience drift guards', () => {
  it('declares canonical ink and paper tokens', () => {
    assert.match(tokens, /--ink-deep:\s*#121614/)
    assert.match(tokens, /--color-bg:\s*#f3efe6/)
    assert.match(tokens, /--frame-narrow:/)
    assert.match(foundation, /dual-surface B\+A/i)
  })

  it('ships official product marks', () => {
    for (const slug of productSlugs) {
      assert.equal(existsSync(join(marksDir, `mark-${slug}.svg`)), true)
    }
  })

  it('uses interior shell and dual-surface homepage markers in layout', () => {
    const frame = readFileSync(join(root, 'components/PageFrame.tsx'), 'utf8')
    assert.match(frame, /site-shell--interior/)
    assert.match(siteCss, /\.home-hero-dual/)
    assert.match(siteCss, /\.mint-hero-dual/)
  })

  it('does not mask horizontal overflow on body', () => {
    assert.doesNotMatch(siteCss, /body\s*\{[^}]*overflow-x:\s*hidden/i)
  })

  it('covers product accent classes for portfolio slugs', () => {
    for (const slug of productSlugs) {
      assert.match(siteCss, new RegExp(`product-page--${slug}`))
      assert.match(siteCss, new RegExp(`product-card--portfolio\\.product-card--${slug}`))
    }
  })

  it('lists all app routes as page.tsx files', () => {
    const appDir = join(root, 'src/app')
    const pages = []
    const walk = (dir) => {
      for (const name of readdirSync(dir, { withFileTypes: true })) {
        const p = join(dir, name.name)
        if (name.isDirectory()) walk(p)
        else if (name.name === 'page.tsx') pages.push(p.slice(appDir.length))
      }
    }
    walk(appDir)
    assert.ok(pages.length >= 20, `expected public route modules, got ${pages.length}`)
    assert.ok(pages.some((p) => p.includes('/products/mint/page.tsx')))
  })
})