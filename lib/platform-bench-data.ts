export type PlatformBenchProduct = {
  label: string
  accent: string
  responsibility: string
  adoption: string
  illustrative: string[]
  implemented: string[]
}

export const PLATFORM_BENCH_PRODUCTS: Record<string, PlatformBenchProduct> = {
  repave: {
    label: 'Repave',
    accent: '#C4841A',
    responsibility:
      'Repository lifecycle custody: declared standards, approved baseline, observed state, classified differences, governed decisions, verification evidence.',
    adoption:
      'Independently deployable. Does not require Mint, Lantern, or other OpsDevCode products.',
    illustrative: [
      'Optional export of governance evidence toward an intelligence brief (Lantern direction — not a bundled integration).',
    ],
    implemented: ['Public product host: repave.opsdevco.de.'],
  },
  overpass: {
    label: 'Overpass',
    accent: '#1A7A72',
    responsibility:
      'Infrastructure state in customer custody — inventory, relationships, and impact without treating live cloud APIs as the system of record.',
    adoption:
      'Standalone infrastructure product; optional platform connections are customer-scoped.',
    illustrative: [
      'Evidence feeds toward Lantern briefs when a customer explicitly connects custody exports.',
    ],
    implemented: ['Public product host: overpass.opsdevco.de.'],
  },
  toll: {
    label: 'Toll',
    accent: '#2B5F9E',
    responsibility:
      'Engineering economics — FOCUS-shaped inputs into a Toll-owned record and semantics.',
    adoption:
      'Adopt Toll for economics evidence without adopting repository or intelligence products.',
    illustrative: ['Cross-product spend context in Lantern briefs when customer-enabled.'],
    implemented: ['Public product host: toll.opsdevco.de.'],
  },
  dispatch: {
    label: 'Dispatch',
    accent: '#5B4A8A',
    responsibility:
      'Governed intent — proposals and approvals; not an alternate apply path around existing runners.',
    adoption: 'Independent intent product; pairs with your execution toolchain.',
    illustrative: ['Intent signals in intelligence briefs when connected (illustrative).'],
    implemented: ['Public product host: dispatch.opsdevco.de.'],
  },
  mint: {
    label: 'Mint',
    accent: '#3F6F5B',
    responsibility:
      'Governed automation language — offline compile to reviewable plan; public surface does not imply default live apply.',
    adoption:
      'Install specmint CLI locally; hosted SpecMint is not a customer SKU on this surface.',
    illustrative: ['Plans referenced by other products only when you wire them.'],
    implemented: ['Company funnel: opsdevco.de/products/mint.'],
  },
  lantern: {
    label: 'Lantern',
    accent: '#7A5324',
    responsibility:
      'Engineering intelligence — cited briefs from customer-connected evidence; execution stays with owning products.',
    adoption: 'Evaluate alone; fixture labs on public host; no proprietary production LLM claimed.',
    illustrative: [
      'Optional connectors from sibling products (dashed paths — proposals vs evidenced on lantern.opsdevco.de).',
    ],
    implemented: ['Public product host: lantern.opsdevco.de.'],
  },
}

export const PLATFORM_BENCH_SLUGS = [
  'mint',
  'repave',
  'overpass',
  'toll',
  'dispatch',
  'lantern',
] as const
