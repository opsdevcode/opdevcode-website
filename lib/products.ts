import { MINT_GET_STARTED_HREF } from '@/lib/mint-journey'
import {
  CALENDLY_URL,
  MINT_LAB_HREF,
  PRODUCT_URLS,
  REPAVE_EVALUATE_URL,
  REPAVE_PROOF_URL,
  productSiteHref,
} from '@/lib/site'

export type ProductSlug = 'mint' | 'repave' | 'overpass' | 'toll' | 'dispatch' | 'lantern'

export type ProductMaturity = 'public-preview' | 'early-access' | 'in-development' | 'emerging'

export type Product = {
  slug: ProductSlug
  name: string
  domain: string
  job: string
  summary: string
  body: string[]
  owns: string[]
  doesNot: string[]
  maturity: ProductMaturity
  maturityLabel: string
  maturityIndex: string
  maturityNote: string
  compareRole: string
  compareProblem: string
  compareInput: string
  compareOutcome: string
  compareAvailability: string
  href: string
  publicUrl: string
  ctaLabel: string
  nextStepLabel: string
  ctaHref: string
  secondaryHref?: string
  secondaryLabel?: string
}

export const maturityCopy: Record<ProductMaturity, string> = {
  'public-preview': 'Alpha / Developer Preview',
  'early-access': 'Early access',
  'in-development': 'In development',
  emerging: 'Emerging',
}

export const products: Product[] = [
  {
    slug: 'mint',
    name: 'Mint',
    domain: 'Governed automation language',
    job: 'Name. Compile. Realize. Plan.',
    summary:
      'Express governed automation intent, compile it deterministically, and produce a plan domain products can own.',
    body: [
      'Mint is the governed automation language: CLI, SDK, editor, and protocol. It names intent and compiles it offline. It does not require SpecMint or a domain runtime, and it does not take lifecycle control from SpecMint or domain authority from Repave, Overpass, Toll, or Dispatch.',
      'This is Alpha / Developer Preview. Install locally. There is no mint apply and no default live provider execution. Hosted SpecMint is not generally available and is not a customer SKU. Company briefing and captured lab live on /products/mint and /labs/mint. Language source is GitHub. This company site is sales and adoption only.',
      'Integrations realize capabilities for a target. Executors stay privileged and separate. Official records live in the static mint-registry Git repo, not a hosted service.',
    ],
    owns: [
      'Intent authoring in Mint, with JSON, YAML, and structured Markdown as inputs',
      'Deterministic offline compilation to MintIR',
      'Capability, target, and integration realization binding',
      'Governed plan production without apply',
      'Language CLI, SDK, editor, and Integration Protocol v0',
      'Conformance for language and integration contracts',
    ],
    doesNot: [
      'Repository lifecycle (Repave)',
      'Infrastructure state custody (Overpass)',
      'Engineering economics (Toll)',
      'Cross-domain intelligent experience (Dispatch)',
      'Hosted SpecMint as a customer SKU',
      'Live provider apply or mint apply',
    ],
    maturity: 'public-preview',
    maturityLabel: 'Alpha / Developer Preview',
    maturityIndex: '00',
    compareRole: 'Name intent',
    compareProblem: 'Automation intent lives in tickets and scripts, with no governed language.',
    compareInput: 'A Mint project, catalogs, and declared realizations.',
    compareOutcome: 'Canonical MintIR and an offline governed plan — not an apply.',
    compareAvailability:
      'Alpha / Developer Preview. Local install. Compiles without SpecMint. Not generally available.',
    maturityNote:
      'Alpha / Developer Preview. The language CLI is installable and compiles offline without SpecMint or a domain runtime. There is no mint apply and no default live provider execution. Compilation is deterministic and fail-closed. Not production-ready. Hosted SpecMint stays private.',
    href: '/products/mint',
    publicUrl: '/products/mint',
    ctaLabel: 'Get started',
    nextStepLabel: 'Get started',
    ctaHref: MINT_GET_STARTED_HREF,
    secondaryHref: MINT_LAB_HREF,
    secondaryLabel: 'Mint lab',
  },
  {
    slug: 'repave',
    name: 'Repave',
    domain: 'Governed software delivery',
    job: 'Generate. Adopt. Configure. Upgrade. Observe. Remediate.',
    summary:
      'Keep a repository on an approved path with deterministic gates, provenance, and evidence.',
    body: [
      'Repave owns the governed lifecycle of software repositories: golden-path generation, brownfield adoption, configuration change on an approved baseline, standards upgrades, observation of governed state, and restore of supported drift.',
      'Those lifecycle capabilities are implemented. Hosted access is waitlist and invite — not general self-serve availability. Portal and catalog surfaces are ways to use Repave; they are not the product category, and Repave is not the OpsDevCode umbrella.',
      'Observe now attaches a structured policy preview — allowed, denied, conditionally allowed, or unknown — from recorded ownership, baseline, and evidence. Writes still stop on deterministic gates. That is evaluation and routing, not family-wide enforcement.',
    ],
    owns: [
      'Repository generation from approved blueprints',
      'Brownfield adoption without rewriting source',
      'Governed configuration change',
      'Standards and baseline upgrades',
      'Observe and supported remediate of governed files',
      'Deterministic gates and delivery evidence',
    ],
    doesNot: [
      'Infrastructure state custody (Overpass)',
      'Engineering economics (Toll)',
      'Cross-domain intelligent experience (Dispatch)',
    ],
    maturity: 'early-access',
    maturityLabel: 'Early access',
    maturityIndex: '01',
    compareRole: 'Govern delivery',
    compareProblem: 'Repositories drift from the approved path.',
    compareInput: 'An approved baseline, a repository, and a requested lifecycle change.',
    compareOutcome: 'A gated generate, adopt, update, upgrade, observe, or remediate record.',
    compareAvailability: 'Early access. Hosted generate is waitlist and invite.',
    maturityNote:
      'Implemented: generate, adopt, configure, upgrade, observe, and remediate. Hosted generate is waitlist and invite, not general self-serve. There is no card form on the waitlist.',
    href: '/products/repave',
    publicUrl: productSiteHref('repave'),
    ctaLabel: 'Try Repave with your repository',
    nextStepLabel: 'Request early access',
    ctaHref: REPAVE_EVALUATE_URL,
    secondaryHref: REPAVE_PROOF_URL,
    secondaryLabel: 'See the governed lifecycle',
  },
  {
    slug: 'overpass',
    name: 'Overpass',
    domain: 'Infrastructure state and understanding',
    job: 'Custody. Relationships. Drift. Impact. Transactions.',
    summary:
      'Keep stored infrastructure state readable — inventory, dependency, and gated change — without treating live cloud observation as a software-delivery problem.',
    body: [
      'Overpass understands infrastructure from state it holds: inventory, proven relationships, impact from that stored reachability, drift against that understanding, and gated state transactions.',
      'Those capabilities are implemented in the Overpass runtime. This is not live-cloud discovery, not a cloud apply engine, and not generally available. Hosted custody is enabled per early-access partner.',
      'Overpass supplies policy-evaluable infrastructure truth from accepted Terraform or OpenTofu snapshots and proven dependency edges. Policy interprets those facts. Overpass does not continuously evaluate policy, and it does not remediate — an authorized executor does.',
    ],
    owns: [
      'Terraform and OpenTofu state custody',
      'Infrastructure inventory from stored state',
      'Relationships proven from stored state',
      'Impact from stored reachability, not predicted outage',
      'Drift against stored understanding',
      'Gated state transactions that do not apply cloud resources',
    ],
    doesNot: [
      'Software delivery lifecycle (Repave)',
      'Engineering economics (Toll)',
      'Cross-domain intelligent experience (Dispatch)',
    ],
    maturity: 'in-development',
    maturityLabel: 'In development',
    maturityIndex: '02',
    compareRole: 'Understand state',
    compareProblem: 'Infrastructure change without durable, readable state.',
    compareInput: 'Accepted Terraform or OpenTofu state the product already holds.',
    compareOutcome:
      'Inventory, proven relationships, impact, drift, and a gated state transaction.',
    compareAvailability: 'In development. Hosted custody is enabled per early-access partner.',
    maturityNote:
      'Implementation-backed and in development. Inventory, relationships, impact, drift, and commit exist against stored state. Do not treat Overpass as live-cloud authority or as generally available.',
    href: '/products/overpass',
    publicUrl: productSiteHref('overpass'),
    ctaLabel: 'Explore Overpass',
    nextStepLabel: 'Explore Overpass',
    ctaHref: PRODUCT_URLS.overpass,
    secondaryHref: CALENDLY_URL,
    secondaryLabel: 'Talk to OpsDevCode',
  },
  {
    slug: 'toll',
    name: 'Toll',
    domain: 'Engineering economics',
    job: 'Spend. Ownership. Utilization. Evidence.',
    summary:
      'Connect spend and utilization evidence back to engineering ownership and decisions — as evidence, not as an invoice.',
    body: [
      'Toll is the engineering economics product: it connects cost and utilization evidence to ownership without becoming a billing warehouse or a savings engine.',
      'FOCUS ingest, persistence, and utilization sampling run in Toll. Spend attribution and waste recommendation still execute in Repave until later extraction. Toll does not invoice, execute purchases, or claim savings percentages.',
      'The policy direction is economic context: attributed spend, budgets, and thresholds as constraints that can require approvals or evidence near a cost boundary. Toll does not enforce spend in real time today.',
    ],
    owns: [
      'FOCUS ingest and persistence as cost evidence',
      'Utilization sampling from identified sources',
      'Engineering identity for ownership correlation',
      'Product authority for spend-to-ownership questions; spend/waste execution still in Repave',
      'Refusal to treat missing utilization as zero',
      'Period capture without invoice authority',
    ],
    doesNot: [
      'Invoicing and purchase execution',
      'Autonomous commitment purchases',
      'A full billing warehouse',
      'Software delivery (Repave) or state custody (Overpass)',
    ],
    maturity: 'in-development',
    maturityLabel: 'In development',
    maturityIndex: '03',
    compareRole: 'Attribute economics',
    compareProblem: 'Cost without engineering ownership.',
    compareInput: 'FOCUS evidence and identified utilization samples.',
    compareOutcome: 'Spend and utilization tied to engineering context — evidence, not an invoice.',
    compareAvailability: 'In development. Spend and waste execution still run in Repave.',
    maturityNote:
      'In development. FOCUS ingest/persistence and utilization are implemented in Toll. Spend attribution and waste recommendation still execute in Repave. Not generally available. No savings percentages.',
    href: '/products/toll',
    publicUrl: productSiteHref('toll'),
    ctaLabel: 'Explore Toll',
    nextStepLabel: 'Explore Toll',
    ctaHref: PRODUCT_URLS.toll,
    secondaryHref: CALENDLY_URL,
    secondaryLabel: 'Talk to OpsDevCode',
  },
  {
    slug: 'dispatch',
    name: 'Dispatch',
    domain: 'Governed intelligent experience',
    job: 'Intent. Proposal. Gate. Action.',
    summary:
      'Ask, propose, and where allowed act across engineering domains without moving policy authority into the agent.',
    body: [
      'Dispatch is the governed interaction product: intent to proposal to allowed action. It consumes Repave, Overpass, and Toll; those products remain authoritative. It is not a fourth data domain.',
      'The public Dispatch host is identity, not the hosted assistant. Today the assistant still runs in Repave. Generate is the wired write. Reads can surface other capabilities. Dispatch never evaluates the shared policy-decision port or approves its own work. This is not a standalone four-product interaction product.',
      'Direction — not current enforcement — includes who may invoke a capability, permitted scope, approval boundaries, dry-run versus execute, required evidence, and time-bounded delegation. Present capability is the hosted confirm path and identity host.',
    ],
    owns: [
      'Intent capture into a proposal',
      'Trust-ladder policy of use',
      'Capability-backed tools without taking domain stores',
      'Evidence-bound action where a domain product allows it',
      'Refusal when policy or evidence is missing',
      'A public identity distinct from the current hosted assistant',
    ],
    doesNot: [
      'Gate or policy evaluation (stays in domain products)',
      'Domain stores for delivery, state, or spend',
      'Approving its own work',
      'General autonomy or a generally available agent product',
    ],
    maturity: 'emerging',
    maturityLabel: 'Emerging',
    maturityIndex: '04',
    compareRole: 'Ask and act',
    compareProblem: 'Intent that cannot be proposed or refused with evidence.',
    compareInput: 'A request toward a domain product that already owns the work.',
    compareOutcome: 'A proposal, a confirmation boundary, or a refusal — not a new store.',
    compareAvailability:
      'Emerging. Public identity exists; the hosted assistant still runs in Repave.',
    maturityNote:
      'Emerging. Public identity exists. The hosted assistant still runs in Repave. Dispatch does not approve its own work and is not a generally available agent product.',
    href: '/products/dispatch',
    publicUrl: productSiteHref('dispatch'),
    ctaLabel: 'Explore Dispatch',
    nextStepLabel: 'Explore Dispatch',
    ctaHref: PRODUCT_URLS.dispatch,
    secondaryHref: CALENDLY_URL,
    secondaryLabel: 'Talk to the founder',
  },
  {
    slug: 'lantern',
    name: 'Lantern',
    domain: 'Engineering intelligence',
    job: 'Evidence. Brief. Refusal. Handoff.',
    summary:
      'Connect evidence across delivery, infrastructure, operations, reliability, security, and engineering economics.',
    body: [
      'Lantern is an independent engineering intelligence product. Intelligence beyond the code. It is designed to brief a decision from evidence the team already has. It is not a Repave module, not a Dispatch feature, not a coding assistant, and not a chatbot.',
      'The public demonstration is a deterministic fixture. Actual model execution is unverified. Lantern does not take domain stores, does not apply change, and is not a platform dependency.',
      'The dedicated site is not live. This company page is the introduction. Interest goes to the founder. Do not link a Lantern hostname until it answers with a valid certificate.',
    ],
    owns: [
      'A public product identity separate from Repave and Dispatch',
      'A fixture demonstration labeled as sample evidence',
      'A research roadmap with demonstrated, active, planned, and long-term labels',
      'Refusal when evidence is missing',
      'A handoff of any proposed action back to the owning product',
      'Independent adoption with no required companion product',
    ],
    doesNot: [
      'Model execution, accuracy, or benchmark claims',
      'Autonomous action or production availability',
      'Domain stores for delivery, state, or spend',
      'A mandatory platform dependency',
    ],
    maturity: 'emerging',
    maturityLabel: 'Emerging / Research Preview',
    maturityIndex: '05',
    compareRole: 'Brief from evidence',
    compareProblem: 'A decision that crosses delivery, infrastructure, operations, and cost.',
    compareInput: 'Evidence a team already holds. The public lab uses authored fixtures.',
    compareOutcome: 'A cited brief or a named evidence gap. Not an apply.',
    compareAvailability:
      'Emerging / Research Preview. Fixture demonstration only. Model execution is unverified. Not generally available.',
    maturityNote:
      'Emerging / Research Preview. The public lab is a deterministic fixture. Model execution is unverified. Not a coding assistant and not generally available.',
    href: '/products/lantern',
    publicUrl: '/products/lantern',
    ctaLabel: 'Talk to the founder',
    nextStepLabel: 'Talk to the founder',
    ctaHref: CALENDLY_URL,
  },
]

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export const productSlugs: ProductSlug[] = products.map((p) => p.slug)
