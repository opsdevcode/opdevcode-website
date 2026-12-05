import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

describe('independent adoption paths', () => {
  it('names three choices that are not stages', () => {
    const paths = readFileSync(join(root, 'lib/adoption-paths.ts'), 'utf8')
    const home = readFileSync(join(root, 'src/app/page.tsx'), 'utf8')
    assert.match(paths, /id: 'language'/)
    assert.match(paths, /id: 'product'/)
    assert.match(paths, /id: 'platform'/)
    assert.match(paths, /not a sequence or maturity ladder/)
    assert.match(paths, /does not require SpecMint/)
    assert.match(paths, /No required first product/)
    assert.match(paths, /href: '\/products\/mint'/)
    assert.match(paths, /href: '\/products'/)
    assert.match(paths, /href: '\/architecture'/)
    assert.match(home, /ADOPTION_PATHS/)
    assert.doesNotMatch(home, /start-featured--mint/)
    assert.doesNotMatch(paths, /generally available as a bundle/)
  })
})
