#!/usr/bin/env node
/**
 * Scan public direction sources and (optionally) the static export for leakage.
 * CONTROLLED/PRIVATE strategy does not belong in this public tree.
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, extname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

export const SOURCE_PATHS = [
  'lib/public-direction.ts',
  'lib/public-direction.disclosure.ts',
  'src/app/direction/page.tsx',
  'src/app/updates/page.tsx',
  'docs/public-direction.md',
]

/** Pages and the shipped payload. Classification tokens must not appear here. */
export const SHIPPED_SOURCE_PATHS = [
  'lib/public-direction.ts',
  'src/app/direction/page.tsx',
  'src/app/updates/page.tsx',
]

const TEXT_EXTS = new Set(['.html', '.js', '.css', '.json', '.txt', '.xml', '.svg'])

const DIRECTION_FINGERPRINT =
  /direction-compact-list|What is public now|Sequenced facts about published surfaces/

/** Patterns that must not appear in the direction contract, pages, or docs. */
export const SOURCE_FORBIDDEN = [
  { id: 'gtm-010', re: /GTM-010|gtm-010/i },
  { id: 'gtm-009-id', re: /gtm-009[ab]?/i },
  { id: 'linkedin', re: /linkedin/i },
  { id: 'toll-6', re: /TOLL-6/i },
  { id: 'admin-merge', re: /--admin/ },
  { id: 'ticket-odc', re: /ODC-\d+/ },
  { id: 'iso-date', re: /20\d{2}-\d{2}-\d{2}/ },
  { id: 'year', re: /\b20\d{2}\b/ },
  { id: 'quarter', re: /\bQ[1-4]\b/ },
  { id: 'half', re: /\bH[12]\b/ },
  { id: 'coming-soon', re: /coming soon/i },
  { id: 'this-quarter', re: /this quarter|next quarter/i },
  { id: 'ship-date', re: /ship date|\bETA\b/i },
  { id: 'roadmap', re: /roadmap/i },
  { id: 'confidential', re: /confidential|\bNDA\b/ },
  { id: 'sourcemap-url', re: /sourceMappingURL/ },
]

/**
 * Built chrome includes the footer year. Export scan still refuses campaign
 * IDs, maps, and unpublished-work language on direction HTML/JS.
 */
export const EXPORT_FORBIDDEN = SOURCE_FORBIDDEN.filter(
  (rule) => rule.id !== 'year' && rule.id !== 'iso-date'
)

/**
 * Classification tokens. English "private" in public SpecMint copy is allowed;
 * all-caps PRIVATE and CONTROLLED are process labels and must not ship.
 */
export const BUNDLE_FORBIDDEN = [
  { id: 'controlled-token', re: /\bCONTROLLED\b/ },
  { id: 'private-class', re: /['"]PRIVATE['"]/ },
  { id: 'default-disclosure', re: /DEFAULT_DISCLOSURE/ },
  { id: 'disclosure-levels', re: /DISCLOSURE_LEVELS/ },
  { id: 'disclosure-field', re: /disclosure:\s*['"]PUBLIC['"]/ },
]

export const FORBIDDEN = SOURCE_FORBIDDEN

export function findForbidden(text, patterns = FORBIDDEN) {
  const hits = []
  for (const rule of patterns) {
    if (rule.re.test(text)) hits.push(rule.id)
  }
  return hits
}

function walk(dir) {
  const out = []
  if (!existsSync(dir)) return out
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    const st = statSync(full)
    if (st.isDirectory()) out.push(...walk(full))
    else out.push(full)
  }
  return out
}

function isDirectionExportPath(rel) {
  const normalized = rel.replaceAll('\\', '/')
  return (
    normalized === 'direction.html' ||
    normalized === 'direction.txt' ||
    normalized.startsWith('direction/') ||
    normalized === 'updates.html' ||
    normalized === 'updates.txt' ||
    normalized.startsWith('updates/')
  )
}

export function scanSources(root = ROOT) {
  const findings = []
  for (const rel of SOURCE_PATHS) {
    const full = join(root, rel)
    if (!existsSync(full)) {
      findings.push({ file: rel, hits: ['missing-file'] })
      continue
    }
    const hits = findForbidden(readFileSync(full, 'utf8'), SOURCE_FORBIDDEN)
    if (hits.length) findings.push({ file: rel, hits })
  }
  for (const rel of SHIPPED_SOURCE_PATHS) {
    const full = join(root, rel)
    if (!existsSync(full)) continue
    const hits = findForbidden(readFileSync(full, 'utf8'), BUNDLE_FORBIDDEN)
    if (hits.length) findings.push({ file: rel, hits })
  }
  return findings
}

export function scanExport(outDir) {
  const findings = []
  const maps = []
  if (!existsSync(outDir)) {
    return { present: false, findings, maps }
  }
  for (const file of walk(outDir)) {
    const rel = relative(outDir, file).replaceAll('\\', '/')
    if (extname(file) === '.map') {
      maps.push(rel)
      continue
    }
    if (!TEXT_EXTS.has(extname(file))) continue
    const text = readFileSync(file, 'utf8')
    const bundleHits = findForbidden(text, BUNDLE_FORBIDDEN)
    if (bundleHits.length) findings.push({ file: rel, hits: bundleHits })
    const scan = isDirectionExportPath(rel) || DIRECTION_FINGERPRINT.test(text)
    if (!scan) continue
    const hits = findForbidden(text, EXPORT_FORBIDDEN)
    if (hits.length) findings.push({ file: rel, hits })
  }
  return { present: true, findings, maps }
}

function main() {
  const sourceFindings = scanSources()
  const outScan = scanExport(join(ROOT, 'out'))
  let failed = sourceFindings.length > 0
  if (sourceFindings.length) {
    console.error('Direction source leakage:')
    for (const row of sourceFindings) {
      console.error(`  ${row.file}: ${row.hits.join(', ')}`)
    }
  }
  if (outScan.present) {
    if (outScan.maps.length) {
      failed = true
      console.error('Source maps in out/:')
      for (const file of outScan.maps) console.error(`  ${file}`)
    }
    if (outScan.findings.length) {
      failed = true
      console.error('Direction export leakage:')
      for (const row of outScan.findings) {
        console.error(`  ${row.file}: ${row.hits.join(', ')}`)
      }
    }
  }
  if (failed) process.exit(1)
  const exportNote = outScan.present ? 'out/ scanned' : 'out/ absent (source scan only)'
  console.log(`public-direction leakage scan clean (${exportNote})`)
}

const invoked = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]
if (invoked) main()
