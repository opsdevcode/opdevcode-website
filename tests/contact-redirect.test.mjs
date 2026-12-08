import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

describe('contact conversion path', () => {
  it('redirects /contact to the guided evaluation door without a second form', () => {
    const netlify = readFileSync(join(root, 'netlify.toml'), 'utf8')
    const block = netlify.match(
      /\[\[redirects\]\]\s*\n\s*from = "\/contact"\s*\n\s*to = "([^"]+)"\s*\n\s*status = (\d+)/
    )
    assert.ok(block, 'missing /contact redirect in netlify.toml')
    assert.equal(block[1], '/evaluate')
    assert.equal(block[2], '301')
  })
})