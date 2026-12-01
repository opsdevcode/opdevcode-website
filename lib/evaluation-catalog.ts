/** GTM-009B guided evaluation catalog. Public-safe, OpsDevCode-owned fixtures only. */

export const EVALUATE_HREF = '/evaluate'
export const EVALUATE_THANKS_HREF = '/evaluate/thanks'
export const EVALUATE_FEEDBACK_HREF = '/evaluate/feedback'

export const EVALUATION_TERMS =
  'This is a founder-assisted evaluation using OpsDevCode-owned examples. It is not a purchase, not a provisioned tenant, and not access to customer or proprietary source. No GitHub App, production credentials, or automatic sandbox is created by submitting this form.'

export type ExecutionMode = 'STATIC_PROOF' | 'FOUNDER_GUIDED' | 'ISOLATED_INTERACTIVE' | 'SELF_HOSTED'

export type ScenarioAvailability = 'AVAILABLE' | 'NOT_AVAILABLE'

export type EvaluationScenario = {
  scenario_id: string
  title: string
  product: 'repave' | 'mint' | 'overpass' | 'toll' | 'dispatch'
  description: string
  engineering_problem: string
  source_commit: string
  fixture: string
  required_permissions: string
  estimated_duration: string
  execution_modes: ExecutionMode[]
  expected_evidence: string
  limitations: string
  availability: ScenarioAvailability
  cleanup: string
  public_href?: string
}

export const EVALUATION_SCENARIOS: readonly EvaluationScenario[] = [
  {
    scenario_id: 'gtm-009a-v1',
    title: 'Brownfield Terraform observe-and-plan',
    product: 'repave',
    description:
      'Recorded Repave CLI evaluation of an OpsDevCode-owned brownfield Terraform tree. Observation completed is not governance. A generated plan is not gates passed.',
    engineering_problem:
      'An ungoverned legacy Terraform module with an ambiguous blueprint detection tie and a failing docs gate.',
    source_commit: '7b993851d94fff050777ccc34813aadde494ce8d',
    fixture: 'examples/evaluation/brownfield-terraform-legacy (OpsDevCode-owned)',
    required_permissions: 'None. Public recorded proof. Founder-guided replay uses the same fixture.',
    estimated_duration: '20–40 minutes founder-guided; 5 minutes to read the recorded proof',
    execution_modes: ['STATIC_PROOF', 'FOUNDER_GUIDED'],
    expected_evidence:
      'Observe completed, governed no, status unknown; explicit blueprint; plan generated; PASS 1 FAIL 1 SKIP 8; target git unchanged; no apply.',
    limitations:
      'SKIP means tools were missing on that runner, not that those gates passed. Plan ≠ apply. UNKNOWN ≠ drift. Not a customer repository.',
    availability: 'AVAILABLE',
    cleanup: 'Fixture workdir is disposable. Production git trees are not mutated.',
    public_href: '/labs/repave-evaluation',
  },
  {
    scenario_id: 'gtm-009b-mint-v1',
    title: 'Deterministic Mint compile and plan-only',
    product: 'mint',
    description:
      'Captured specmint compiler output against examples/projects/local-marker. Check and plan only. mint apply is not part of this evaluation.',
    engineering_problem:
      'Compile a local Mint specification and inspect MintIR plus a plan result without executing apply.',
    source_commit: 'captured mint CLI 0.8.0a2 / v0.8.0-alpha.2',
    fixture: 'examples/projects/local-marker (public Mint examples)',
    required_permissions: 'None for the captured lab. Founder-guided replay uses the public compiler.',
    estimated_duration: '10–25 minutes',
    execution_modes: ['STATIC_PROOF', 'FOUNDER_GUIDED'],
    expected_evidence:
      'Captured mint check digest sha256:20a191b98c0cc869b129d65b0ae7b0203549ea9b8cabc5327cb4f98563e5f575; MintIR; MintPlanResult. No apply.',
    limitations:
      'The company Mint lab does not compile in the browser. PLAN ≠ APPLY. Captured output is not a live recompile on this host.',
    availability: 'AVAILABLE',
    cleanup: 'No hosted tenant. Local compiler artifacts stay on the founder workstation.',
    public_href: '/labs/mint',
  },
  {
    scenario_id: 'gtm-009b-overpass-v1',
    title: 'Infrastructure inventory and relationships',
    product: 'overpass',
    description:
      'Overpass owns inventory, relate, and impact. A guided evaluation needs a bounded OpsDevCode-owned snapshot, not live customer state.',
    engineering_problem: 'Inspect inventory and proven relationship edges from an accepted Terraform or OpenTofu snapshot.',
    source_commit: 'not recorded for public evaluation',
    fixture: 'not published as a public-safe evaluation fixture',
    required_permissions: 'Would require founder-held Overpass store access; not granted to evaluators.',
    estimated_duration: 'n/a',
    execution_modes: [],
    expected_evidence: 'Not advertised. Simulated Environment V1 labs are not this scenario.',
    limitations:
      'Hosted store is off until OVERPASS_DATABASE_URL is set. Public /labs/observe is simulated, not Overpass production evidence. UNKNOWN ≠ DRIFT.',
    availability: 'NOT_AVAILABLE',
    cleanup: 'n/a',
  },
  {
    scenario_id: 'gtm-009b-toll-v1',
    title: 'Synthetic economics utilization evidence',
    product: 'toll',
    description:
      'Toll owns utilization sampling and FOCUS custody. A public evaluation needs a published synthetic sample package.',
    engineering_problem: 'Post synthetic utilization evidence without billing writes or spend attribution.',
    source_commit: 'not recorded for public evaluation',
    fixture: 'not published as a public-safe evaluation fixture',
    required_permissions: 'Would require founder-held Toll HTTP; not granted to evaluators.',
    estimated_duration: 'n/a',
    execution_modes: [],
    expected_evidence: 'Not advertised. Spend attribution still executes in Repave and is out of scope.',
    limitations:
      'No customer FOCUS. No invoicing. Simulated labs are not Toll production evidence.',
    availability: 'NOT_AVAILABLE',
    cleanup: 'n/a',
  },
  {
    scenario_id: 'gtm-009b-dispatch-v1',
    title: 'Capability discovery and routing',
    product: 'dispatch',
    description:
      'Dispatch is identity plus operator-only /intent. It is not a public assistant SKU.',
    engineering_problem: 'Discover which domain owns a capability without evaluating another product’s gates.',
    source_commit: 'not recorded for public evaluation',
    fixture: 'not published as a public-safe evaluation fixture',
    required_permissions: 'Operator token. Not granted to external evaluators.',
    estimated_duration: 'n/a',
    execution_modes: [],
    expected_evidence: 'Not advertised. Public GET / and /healthz are identity, not an evaluation door.',
    limitations:
      'DISPATCH_OPERATOR_TOKEN is not public. Dispatch never evaluates domain gates. Hosted assistant still runs in Repave.',
    availability: 'NOT_AVAILABLE',
    cleanup: 'n/a',
  },
] as const

export function availableScenarios(): EvaluationScenario[] {
  return EVALUATION_SCENARIOS.filter((row) => row.availability === 'AVAILABLE')
}

export function scenarioById(id: string): EvaluationScenario | undefined {
  return EVALUATION_SCENARIOS.find((row) => row.scenario_id === id)
}

export function makeEvaluationRequestRef(now = new Date()): string {
  const day = now.toISOString().slice(0, 10).replaceAll('-', '')
  const bytes = new Uint8Array(3)
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes)
  } else {
    bytes[0] = now.getUTCMinutes()
    bytes[1] = now.getUTCSeconds()
    bytes[2] = now.getUTCMilliseconds() % 256
  }
  const suffix = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
  return `EVAL-${day}-${suffix}`
}
