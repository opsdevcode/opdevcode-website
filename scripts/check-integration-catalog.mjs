#!/usr/bin/env node
/**
 * Fail when data/integration-catalog.v0.json drifts from catalog/portfolio.v0.json
 * and the pinned mint-registry records snapshot (offline fixture in CI).
 */
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const catalogPath = join(root, 'data/integration-catalog.v0.json')
const fixturePath = join(root, 'catalog/fixtures/mint-registry-records-v0.3.0-alpha.0.json')

const before = readFileSync(catalogPath, 'utf8')
const sync = spawnSync(process.execPath, [join(root, 'scripts/sync-integration-catalog.mjs')], {
  cwd: root,
  env: { ...process.env, MINT_RECORDS_PATH: fixturePath },
  encoding: 'utf8',
})
if (sync.status !== 0) {
  process.stderr.write(sync.stderr || sync.stdout || 'catalog:sync failed\n')
  process.exit(sync.status ?? 1)
}

const after = readFileSync(catalogPath, 'utf8')
if (before !== after) {
  process.stderr.write(
    'data/integration-catalog.v0.json is out of date — regenerate with:\n' +
      '  MINT_RECORDS_PATH=catalog/fixtures/mint-registry-records-v0.3.0-alpha.0.json npm run catalog:sync\n'
  )
  process.exit(1)
}

process.stdout.write('integration catalog matches portfolio sources\n')
