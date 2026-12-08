#!/usr/bin/env node
/**
 * Production WCAG axe scan for mapped marketing hosts (desktop).
 * Routes are defined in verification-matrix.json (historical filename retained).
 */
import { createRequire } from 'node:module'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const require = createRequire(join(root, 'package.json'))
const { chromium } = require('playwright')
const { default: AxeBuilder } = require('@axe-core/playwright')

const matrix = JSON.parse(readFileSync(join(here, 'verification-matrix.json'), 'utf8'))
const routes = (matrix.cases || []).map((row) => ({
  name: row.id,
  url: row.url,
}))

const outDir = join(here, 'reports')
mkdirSync(outDir, { recursive: true })

const results = []
let violationRules = 0

const browser = await chromium.launch()
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
})
for (const route of routes) {
  const page = await context.newPage()
  await page.goto(route.url, { waitUntil: 'domcontentloaded', timeout: 120_000 })
  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
  violationRules += axe.violations.length
  results.push({
    route: route.name,
    url: route.url,
    violations: axe.violations.length,
    ids: axe.violations.map((x) => x.id),
  })
  await page.close()
}
await context.close()
await browser.close()

const summary = {
  schema: matrix.schema,
  scanned: results.length,
  violationRules,
  results,
  note: 'production desktop axe scan; integrations hub, develop, and catalog detail included',
}
writeFileSync(join(outDir, 'production-axe-nine-routes.json'), JSON.stringify(summary, null, 2))
console.log(JSON.stringify(summary))
process.exit(violationRules > 0 ? 1 : 0)
