import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

function walk(dir) {
  const out = []
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, name.name)
    if (name.isDirectory()) out.push(...walk(full))
    else out.push(full)
  }
  return out
}

function assertUtf8Svg(raw, file) {
  let text
  try {
    text = new TextDecoder('utf-8', { fatal: true }).decode(raw)
  } catch {
    assert.fail(`${file} is not valid UTF-8 (latin-1 middle dots break <img> SVG)`)
  }
  assert.match(text, /<svg[\s>]/, file)
}

describe('public image assets', () => {
  it('keeps referenced brand and evaluation images on disk', () => {
    for (const rel of [
      'public/brand/og-opsdevcode.svg',
      'public/brand/og-opsdevcode.png',
      'public/brand/github-avatar-opsdevcode.png',
      'public/brand/favicon-opsdevcode.svg',
      'public/media/gtm-009a-linkedin.svg',
      'public/media/gtm-009a-linkedin.png',
      'public/brand/mark-mint.svg',
      'public/brand/mark-repave.svg',
      'public/brand/mark-overpass.svg',
      'public/brand/mark-toll.svg',
      'public/brand/mark-dispatch.svg',
    ]) {
      assert.equal(existsSync(join(root, rel)), true, rel)
    }
  })

  it('parses public SVGs as UTF-8 so <img> can render them', () => {
    const svgs = walk(join(root, 'public')).filter((p) => extname(p) === '.svg')
    assert.ok(svgs.length > 0)
    for (const file of svgs) {
      assertUtf8Svg(readFileSync(file), file)
    }
  })

  it('encodes the recorded-evaluation SVG as ASCII XML entities', () => {
    const rel = 'public/media/gtm-009a-linkedin.svg'
    const raw = readFileSync(join(root, rel))
    assert.equal(raw.includes(0xb7), false, `${rel} must not contain Latin-1 0xB7`)
    const text = raw.toString('ascii')
    assert.match(text, /&#183;/)
    assert.doesNotMatch(text, /\u00b7/)
  })

  it('points share cards and apple icons at PNG, not SVG', () => {
    const site = readFileSync(join(root, 'lib/site.ts'), 'utf8')
    const layout = readFileSync(join(root, 'src/app/layout.tsx'), 'utf8')
    assert.match(site, /COMPANY_BANNER_SRC = '\/brand\/og-opsdevcode\.png'/)
    assert.match(site, /COMPANY_APPLE_ICON_SRC = '\/brand\/github-avatar-opsdevcode\.png'/)
    assert.match(layout, /COMPANY_BANNER_SRC/)
    assert.match(layout, /COMPANY_APPLE_ICON_SRC/)
    assert.doesNotMatch(layout, /og-opsdevcode\.svg/)
  })

  it('renders the recorded evaluation figure from a PNG', () => {
    const page = readFileSync(join(root, 'src/app/labs/repave-evaluation/page.tsx'), 'utf8')
    assert.match(page, /gtm-009a-linkedin\.png/)
    assert.doesNotMatch(page, /src="\/media\/gtm-009a-linkedin\.svg"/)
  })

  it('eager-loads product marks so footer icons are not lazy-skipped', () => {
    const mark = readFileSync(join(root, 'components/BrandMark.tsx'), 'utf8')
    assert.match(mark, /loading="eager"/)
  })
})
