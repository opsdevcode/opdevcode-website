import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

function read(rel) {
  return readFileSync(join(root, rel), 'utf8')
}

describe('security page', () => {
  const page = read('src/app/security/page.tsx')

  it('is a dedicated route with canonical metadata', () => {
    assert.match(page, /path: '\/security'/)
    assert.doesNotMatch(page, /noindex/)
  })

  it('is linked from the footer and listed in the sitemap', () => {
    assert.match(read('components/Footer.tsx'), /<Link href="\/security">Security<\/Link>/)
    assert.match(read('src/app/sitemap.ts'), /'\/security'/)
  })

  it('keeps internal and remediation vocabulary out of the public page', () => {
    const forbidden = [
      /NO_GO/,
      /DEPLOYMENT_DECISION/,
      /remediat/i,
      /finding/i,
      /\bCVE\b/,
      /specmint/i,
      /\bRelay\b/,
      /_TOKEN|_SECRET|REPAVE_/,
      /auth0/i,
      /\binternal audit\b/i,
    ]
    for (const pattern of forbidden) {
      assert.doesNotMatch(page, pattern, `forbidden term ${pattern}`)
    }
  })

  it('makes no unsubstantiated security, timing, or isolation promises', () => {
    const forbidden = [
      /encrypt/i,
      /tenant isolation/i,
      /isolat/i,
      /\bcomplian(t|ce) with\b/i,
      /\bwithin \w+ (business )?(hours|days)\b/i,
      /\b\d{2,3}(\.\d+)?%/,
      /uptime/i,
      /\bguarantee/i,
    ]
    for (const pattern of forbidden) {
      assert.doesNotMatch(page, pattern, `unsubstantiated term ${pattern}`)
    }
  })

  it('takes reporting and contact addresses from site constants with real destinations', () => {
    assert.match(page, /SECURITY_REPORT_EMAIL/)
    assert.match(page, /CONTACT_EMAIL/)
    assert.doesNotMatch(page, /href="#"/)
    assert.doesNotMatch(page, /href=\{?['"]#['"]/)
  })
})
