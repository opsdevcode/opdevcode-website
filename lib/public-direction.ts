/**
 * Public direction payload. The only data that may appear on /direction and
 * /updates, in client bundles, metadata, or build artifacts.
 *
 * Mint and SpecMint facts ship only through PUBLIC_MINT_SPECMINT_ALLOWLIST.
 * Do not import process classification modules from pages or this file.
 */

import { MINT_GET_STARTED_HREF, MINT_HUB_HREF } from '@/lib/mint-journey'
import {
  CALENDLY_URL,
  MINT_LAB_HREF,
  MINT_LANGUAGE_URL,
  PRODUCT_URLS,
  REPAVE_EVALUATE_URL,
  REPAVE_PROOF_URL,
  SPECMINT_PLATFORM_URL,
} from '@/lib/site'

export const AVAILABILITY_STATES = [
  'active-development',
  'proof',
  'guided-eval',
  'verified-public',
  'ga',
] as const
export type AvailabilityState = (typeof AVAILABILITY_STATES)[number]

export const PUBLIC_FAMILY_SLUGS = [
  'mint',
  'repave',
  'overpass',
  'toll',
  'dispatch',
  'lantern',
] as const
export type PublicFamilySlug = (typeof PUBLIC_FAMILY_SLUGS)[number]

export type AvailabilityLadderEntry = {
  state: AvailabilityState
  label: string
  meaning: string
  inUse: boolean
}

export const AVAILABILITY_LADDER: readonly AvailabilityLadderEntry[] = [
  {
    state: 'active-development',
    label: 'Active development',
    meaning:
      'The product exists and has a public identity. There is no public evaluation fixture and no verified public customer surface.',
    inUse: true,
  },
  {
    state: 'proof',
    label: 'Proof',
    meaning:
      'A recorded or captured public demonstration exists. It is not a provisioned tenant and not production-ready.',
    inUse: true,
  },
  {
    state: 'guided-eval',
    label: 'Guided eval',
    meaning:
      'A founder-assisted evaluation is available on published terms. It is not self-serve general availability.',
    inUse: true,
  },
  {
    state: 'verified-public',
    label: 'Verified public',
    meaning: 'A public surface the company stands behind as published. No family is at this state.',
    inUse: false,
  },
  {
    state: 'ga',
    label: 'GA',
    meaning: 'Generally available to customers on published terms. No family is at this state.',
    inUse: false,
  },
] as const

export type PublicDirectionFamily = {
  slug: PublicFamilySlug
  name: string
  domain: string
  availability: AvailabilityState
  availabilityNote: string
  publicNow: readonly string[]
  notClaimed: readonly string[]
  nextStepLabel: string
  nextStepHref: string
}

export const PUBLIC_DIRECTION_FAMILIES: readonly PublicDirectionFamily[] = [
  {
    slug: 'mint',
    name: 'Mint',
    domain: 'Governed automation language',
    availability: 'proof',
    availabilityNote:
      'Alpha / Developer Preview. Local install and a captured lab. Compiles without SpecMint. Not production-ready.',
    publicNow: [
      'Governed automation language: CLI, SDK, editor, and protocol. Independently adoptable.',
      'Local install. Deterministic offline compile and plan. No apply. No SpecMint runtime required.',
      'Company briefing on /products/mint and captured lab on /labs/mint',
      'Language source on GitHub',
    ],
    notClaimed: [
      'Production-ready language or hosted customer SKU',
      'mint apply or default live provider execution',
      'A required first product or a SpecMint runtime dependency',
      'Hosted SpecMint as a customer SKU',
    ],
    nextStepLabel: 'Get started',
    nextStepHref: MINT_GET_STARTED_HREF,
  },
  {
    slug: 'repave',
    name: 'Repave',
    domain: 'Governed software delivery',
    availability: 'guided-eval',
    availabilityNote:
      'Lifecycle capabilities are implemented. Hosted generate is waitlist and invite. Recorded proof and founder-guided evaluation are public.',
    publicNow: [
      'Generate, adopt, configure, upgrade, observe, and remediate as implemented capabilities',
      'Recorded proof of a governed observe-and-plan on an OpsDevCode-owned fixture',
      'Founder-guided evaluation on published terms',
      'Public product host and waitlist-first hosted generate',
    ],
    notClaimed: [
      'General self-serve hosted generate',
      'Ungated generate or a path around configured gates',
      'A card form or public price list',
    ],
    nextStepLabel: 'Request early access',
    nextStepHref: REPAVE_EVALUATE_URL,
  },
  {
    slug: 'overpass',
    name: 'Overpass',
    domain: 'Infrastructure state and understanding',
    availability: 'active-development',
    availabilityNote:
      'Public identity host. Inventory, relationships, impact, drift, and gated commit exist against stored state. Not a public evaluation door.',
    publicNow: [
      'Public identity host',
      'Implementation against stored Terraform or OpenTofu state the product already holds',
    ],
    notClaimed: [
      'Live-cloud discovery or a cloud apply engine',
      'A public evaluation fixture',
      'General availability',
    ],
    nextStepLabel: 'Explore Overpass',
    nextStepHref: PRODUCT_URLS.overpass,
  },
  {
    slug: 'toll',
    name: 'Toll',
    domain: 'Engineering economics',
    availability: 'active-development',
    availabilityNote:
      'Public identity host. FOCUS ingest, persistence, and utilization sampling run in Toll. Spend and waste execution still run in Repave.',
    publicNow: [
      'Public identity host',
      'FOCUS ingest and persistence as cost evidence',
      'Utilization sampling from identified sources',
    ],
    notClaimed: [
      'Invoicing, purchase execution, or savings percentages',
      'Spend attribution or waste recommendation extracted from Repave',
      'A public evaluation fixture',
      'General availability',
    ],
    nextStepLabel: 'Explore Toll',
    nextStepHref: PRODUCT_URLS.toll,
  },
  {
    slug: 'dispatch',
    name: 'Dispatch',
    domain: 'Governed intelligent experience',
    availability: 'active-development',
    availabilityNote:
      'Public identity host. The hosted assistant still runs in Repave. Dispatch does not evaluate domain gates or approve its own work.',
    publicNow: [
      'Public identity host',
      'Intent to proposal to allowed action as the interaction model',
    ],
    notClaimed: [
      'A standalone four-product interaction product',
      'A public assistant SKU',
      'Gate or policy evaluation (stays in domain products)',
      'General availability',
    ],
    nextStepLabel: 'Explore Dispatch',
    nextStepHref: PRODUCT_URLS.dispatch,
  },
  {
    slug: 'lantern',
    name: 'Lantern',
    domain: 'Engineering intelligence',
    availability: 'proof',
    availabilityNote:
      'Dedicated site https://lantern.opsdevco.de. The lab is a deterministic fixture. Model execution is unverified.',
    publicNow: ['Company product page', 'Fixture demonstration described as sample evidence'],
    notClaimed: [
      'A live model or a benchmark',
      'Autonomous execution',
      'A live model or autonomous execution',
      'General availability',
      'A coding assistant or chatbot',
    ],
    nextStepLabel: 'Open Lantern',
    nextStepHref: 'https://lantern.opsdevco.de',
  },
] as const

export type PublicMintSpecmintFact = {
  id: string
  title: string
  body: string
  href?: string
  hrefLabel?: string
}

/** Mint and SpecMint public facts. Nothing else about those names ships. */
export const PUBLIC_MINT_SPECMINT_ALLOWLIST: readonly PublicMintSpecmintFact[] = [
  {
    id: 'mint-entry',
    title: 'Mint is the governed automation language',
    body: 'The language, CLI, SDK, editor, and protocol. It names intent and compiles it offline without SpecMint or a domain runtime. It is independently adoptable. It does not own Repave, Overpass, Toll, or Dispatch domains.',
    href: MINT_HUB_HREF,
    hrefLabel: 'Mint briefing',
  },
  {
    id: 'mint-install',
    title: 'Local install. No apply.',
    body: 'Install locally. Compilation is deterministic and fail-closed. There is no mint apply and no default live provider execution. Not production-ready.',
    href: MINT_GET_STARTED_HREF,
    hrefLabel: 'Get started',
  },
  {
    id: 'mint-lab',
    title: 'Captured compile lab',
    body: 'The company Mint lab is a captured check-and-plan. It does not compile in the browser. Plan is not apply.',
    href: MINT_LAB_HREF,
    hrefLabel: 'Mint lab',
  },
  {
    id: 'mint-source',
    title: 'Language source is public',
    body: 'Language source lives in the specmint-language GitHub repository. Official records live in the static mint-registry Git repo, not a hosted service.',
    href: MINT_LANGUAGE_URL,
    hrefLabel: 'specmint-language',
  },
  {
    id: 'specmint-runtime',
    title: 'SpecMint is the runtime, not a SKU',
    body: 'SpecMint is a separate governed lifecycle runtime. Mint compiles without it. SpecMint is not a customer SKU. SpecMint core is public. The hosted service stays private and is not generally available.',
    href: SPECMINT_PLATFORM_URL,
    hrefLabel: 'specmint-platform',
  },
] as const

export type PublicUpdate = {
  id: string
  sequence: string
  title: string
  summary: string
  families: readonly PublicFamilySlug[]
  href: string
  hrefLabel: string
}

/**
 * Sequenced public facts. Not a blog. No calendar. Existing company routes
 * already cover evaluation; this list does not add a form.
 */
export const PUBLIC_UPDATES: readonly PublicUpdate[] = [
  {
    id: 'five-families',
    sequence: '01',
    title: 'Independently adoptable products',
    summary:
      'Repave, Overpass, Toll, Dispatch, Mint, and Lantern. Language-led, product-led, and platform-led are independent choices, not stages. No product is the required start. The update id keeps the earlier sequence key.',
    families: ['mint', 'repave', 'overpass', 'toll', 'dispatch', 'lantern'],
    href: '/products',
    hrefLabel: 'Products',
  },
  {
    id: 'mint-public-entry',
    sequence: '02',
    title: 'Mint language is publicly installable',
    summary:
      'Local install, captured lab, and GitHub source. Mint compiles without SpecMint. Hosted SpecMint is not a customer SKU and is not generally available.',
    families: ['mint'],
    href: MINT_HUB_HREF,
    hrefLabel: 'Mint',
  },
  {
    id: 'guided-eval-doors',
    sequence: '03',
    title: 'Guided evaluation for Repave and Mint',
    summary:
      'Repave recorded proof plus founder-guided replay. Mint captured compile and plan. Overpass, Toll, and Dispatch are not public evaluation doors.',
    families: ['repave', 'mint'],
    href: '/evaluate',
    hrefLabel: 'Evaluate',
  },
  {
    id: 'identity-hosts',
    sequence: '04',
    title: 'Overpass, Toll, and Dispatch publish identity hosts',
    summary:
      'Those hosts are identity, not public evaluation, not general availability, and not a fourth data domain for Dispatch.',
    families: ['overpass', 'toll', 'dispatch'],
    href: '/direction',
    hrefLabel: 'Direction',
  },
] as const

export const DIRECTION_HREF = '/direction'
export const UPDATES_HREF = '/updates'
export const EVALUATE_HREF = '/evaluate'
export const TALK_HREF = CALENDLY_URL
export const REPAVE_PROOF_HREF = REPAVE_PROOF_URL

export function availabilityLabel(state: AvailabilityState): string {
  const row = AVAILABILITY_LADDER.find((entry) => entry.state === state)
  return row?.label ?? state
}

export function publicFamily(slug: PublicFamilySlug): PublicDirectionFamily {
  const row = PUBLIC_DIRECTION_FAMILIES.find((family) => family.slug === slug)
  if (!row) {
    throw new Error(`Unknown public family: ${slug}`)
  }
  return row
}
