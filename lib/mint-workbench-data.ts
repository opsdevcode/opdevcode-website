export type MintBenchStageId = 'spec' | 'validate' | 'compile' | 'artifacts' | 'plan'

export type MintBenchStage = {
  id: MintBenchStageId
  label: string
  summary: string
  detail: string
  panelTitle: string
  code: string
  executionNote: string
}

/** Public-safe fixture from examples/projects/local-marker (plan-only; no mint apply). */
export const MINT_BENCH_STAGES: MintBenchStage[] = [
  {
    id: 'spec',
    label: 'Specification',
    summary: 'Human-authored Mint unit',
    detail:
      'Intent, capability binding, sandbox target, evidence, and governance constraints — authored offline.',
    panelTitle: 'main.mint (local-marker fixture)',
    code: `mint v0
automation as-local-marker-1 {
  owner "platform@opsdevcode.com"
  intent "Ensure a sandbox marker exists after an authorized plan"
  use local.sandbox.ensure_marker v1alpha1
  sandbox fixture-alpha
  evidence marker.present
  require authorization
  forbid mutation
  status draft
}`,
    executionNote: 'Authoring only — not execution.',
  },
  {
    id: 'validate',
    label: 'Validation',
    summary: 'Closed catalog and constraints',
    detail:
      'Edition, catalog pins, and unit constraints are checked before compile. Unsupported required capabilities fail closed.',
    panelTitle: 'mint validate (conceptual)',
    code: `# edition v0 · catalog closed on disk
# forbid mutation · require authorization
# local.sandbox.ensure_marker@v1alpha1 must resolve

mint validate --project examples/projects/local-marker`,
    executionNote: 'Validation rejects unsupported intent — it does not apply changes.',
  },
  {
    id: 'compile',
    label: 'Compilation',
    summary: 'Deterministic Mint IR',
    detail:
      'Compile binds the automation to catalog digests and produces stable IR — offline, reproducible, no provider calls.',
    panelTitle: 'mint compile (fixture output shape)',
    code: `mint compile --project examples/projects/local-marker

# → mint-ir.json (digest-stable)
# verb: local.sandbox.ensure_marker v1alpha1
# target: fixture-alpha (sandbox)`,
    executionNote: 'Compilation stops at IR — not a live apply.',
  },
  {
    id: 'artifacts',
    label: 'Artifacts',
    summary: 'Generated artifact set',
    detail:
      'Adapters emit classified artifacts with provenance (catalog digest, IR digest, operation id). Planning does not write the sandbox marker.',
    panelTitle: 'plan.json → artifacts.items (excerpt)',
    code: `{
  "classification": "sandbox-marker",
  "identity": "local.sandbox.ensure_marker/markers/fixture-alpha.json",
  "provenance": {
    "adapterId": "local.sandbox.ensure_marker",
    "mode": "plan-only"
  }
}`,
    executionNote: 'Artifacts describe desired state — Mint does not perform mint apply.',
  },
  {
    id: 'plan',
    label: 'Governed plan',
    summary: 'Plan-only composite result',
    detail:
      'The governed output is a MintPlanResult: composite plan, provenance, and ok status. SpecMint or other runtimes may continue after plan — Mint itself stops here.',
    panelTitle: 'MintPlanResult (fixture fields)',
    code: `{
  "kind": "MintPlanResult",
  "ok": true,
  "provenance": { "mode": "plan-only" },
  "plan": { "kind": "MintCompositePlan" }
}`,
    executionNote: 'Plan output ≠ execution. No default live provider execution.',
  },
]

export const MINT_BENCH_STAGE_IDS = MINT_BENCH_STAGES.map((s) => s.id)