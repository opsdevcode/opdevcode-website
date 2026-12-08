import type { Metadata } from 'next'
import Link from 'next/link'
import PageFrame from '@/components/PageFrame'
import SystemMap from '@/components/SystemMap'
import ConvergePair from '@/components/ConvergePair'
import {
  GOVERN_LINE,
  INTELLIGENCE_DIRECTION_1,
  INTELLIGENCE_DIRECTION_2,
  OUTCOME_LINE,
  PLATFORM_NAME,
  RELEASE_PHILOSOPHY,
  VERIFY_LINE,
} from '@/lib/platform'
import { pageMeta } from '@/lib/seo'
import { CALENDLY_URL } from '@/lib/site'

export const metadata: Metadata = pageMeta({
  title: 'Approach',
  description:
    'Define the outcome, govern the change, and verify the result. Domain products keep gates and evidence. Intent is not authority.',
  path: '/approach',
})

export default function ApproachPage() {
  return (
    <PageFrame>
      <section className="section" id="overview">
        <p className="rail-label">Approach</p>
        <h1 className="page-title">
          {OUTCOME_LINE} {GOVERN_LINE} {VERIFY_LINE}
        </h1>
        <p className="lede approach-prose">
          {PLATFORM_NAME} keeps those three steps distinct. A human, an automation, or an agent can
          name an outcome. Domain products still own gates, stores, and evidence. Understanding a
          request does not authorize it. Lantern can brief from evidence. It does not become the
          gate, the store, or a required step. {RELEASE_PHILOSOPHY}
        </p>
        <p className="approach-prose">
          Most engineering systems collapse those steps. A ticket becomes a script. A script becomes
          a merge. A merge is treated as proof. Agents make the collapse faster. This approach
          refuses that collapse: intent is compiled, change is gated by the product that owns the
          domain, and the result is a record — including a refusal.
        </p>
        <p className="approach-prose">
          Architecture explains how the modules compose. This page explains how the work is supposed
          to happen, what we will not mix, and where a reader should go next.
        </p>
      </section>

      <section className="section" id="direction" aria-labelledby="direction-heading">
        <p className="rail-label">Direction</p>
        <h2 id="direction-heading" className="section-title">
          How intelligence should work in the ecosystem
        </h2>
        <p className="lede approach-prose">
          Philosophy and strategic direction — not a claim that any particular model, assistant, or
          unreleased product is available today.
        </p>
        <ul className="approach-refuse">
          <li>{INTELLIGENCE_DIRECTION_1}</li>
          <li>{INTELLIGENCE_DIRECTION_2}</li>
        </ul>
      </section>

      <section className="section" id="method" aria-labelledby="method-heading">
        <h2 id="method-heading" className="section-title">
          The method
        </h2>
        <p className="lede approach-prose">
          When a change is governed, three steps stay distinct. That is the method, not an adoption
          sequence and not a required first product. Who asks is a participant, not a fourth step.
        </p>
        <ol className="approach-seq">
          <li>
            <span>01</span>
            <h3>Define the outcome</h3>
            <p>
              Name what should be true in a form the platform can compile. Mint is the governed
              automation language: Mint, Markdown, JSON, or YAML in; canonical MintIR and an offline
              plan out. Mint does not apply. Local compile does not require SpecMint. Mint does not
              take domain authority from Repave, Overpass, Toll, or Dispatch.
            </p>
            <p>
              You can also start on a domain product with no Mint install. Language-led,
              product-led, and platform-led are independent choices — not stages.
            </p>
          </li>
          <li>
            <span>02</span>
            <h3>Govern the change</h3>
            <p>
              Domain products own gates. SpecMint is a separate governed lifecycle runtime Mint can
              compose with later — it is not a Mint requirement and not a customer SKU. SpecMint
              core is public; hosted execution stays private. Products still own their gates: Repave
              for repository lifecycle, Overpass for infrastructure state, Toll for economic
              evidence, Dispatch for governed interaction.
            </p>
            <p>
              A policy decision is an input to those workflows. It is not a substitute for them, and
              it is not a silent bypass.
            </p>
          </li>
          <li>
            <span>03</span>
            <h3>Verify the result</h3>
            <p>
              A governed change or a refusal — plus enough evidence to say what ran, against which
              facts, and why. Missing facts stay unknown. Unknown is not allow, deny, compliant, or
              noncompliant.
            </p>
            <p>
              Labs on this site demonstrate the contract without mutating a provider. They are not a
              production-connected customer result.
            </p>
          </li>
        </ol>
      </section>

      <section className="section" id="principles" aria-labelledby="principles-heading">
        <h2 id="principles-heading" className="section-title">
          How the work is designed
        </h2>
        <ol className="principle-rows">
          <li>
            <span>01 /</span>
            <div>
              <h3>Domain authority stays with the domain</h3>
              <p>
                Delivery, infrastructure state, economics, and governed interaction are related
                jobs. They are not the same job. Dispatch can carry a conversation across them. It
                does not own their stores, evaluate their gates, or approve its own work. Mint can
                name intent those products later govern. It does not become their authority.
              </p>
            </div>
          </li>
          <li>
            <span>02 /</span>
            <div>
              <h3>Integrate commodity. Own differentiation.</h3>
              <p>
                Source control, cloud platforms, infrastructure engines, and observability already
                exist. OpsDevCode integrates them rather than rebuilding them for ownership theater.
                Differentiation is the governed path: named intent, domain gates, and evidence that
                survives the change.
              </p>
            </div>
          </li>
          <li>
            <span>03 /</span>
            <div>
              <h3>Intent is not authority</h3>
              <p>
                Understanding an outcome does not automatically authorize its execution. Humans,
                automations, and agents may propose. They do not evaluate policy. A confirmation
                boundary, a dry-run, or a refusal is a successful path — not a failure of the
                product.
              </p>
            </div>
          </li>
          <li>
            <span>04 /</span>
            <div>
              <h3>State before automation</h3>
              <p>
                Reliable action depends on two readings: what should be true, and what is actually
                recorded as true. Declared state (for example a Repave baseline) and observed state
                (for example Overpass inventory from accepted snapshots) are different inputs.
                Acting without them is guesswork, even when the request is well written.
              </p>
            </div>
          </li>
          <li>
            <span>05 /</span>
            <div>
              <h3>Evidence over assumption</h3>
              <p>
                Changes should produce enough evidence to determine what happened and whether the
                intended outcome occurred. Citations, tenant and environment identifiers, and a
                decision record belong on the path. Narrative is not a substitute for a gate result.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section className="section" id="who-asks" aria-labelledby="who-asks-heading">
        <h2 id="who-asks-heading" className="section-title">
          Who can ask
        </h2>
        <p className="lede approach-prose">
          The same method applies whether the request comes from a person, a pipeline, or an agent.
          The participant changes. The gate does not.
        </p>
        <div className="approach-ask">
          <div>
            <h3>A human</h3>
            <p>
              An engineer or operator names an outcome in Mint, on a product host, or in a
              conversation Dispatch can carry. They remain accountable for confirmation where the
              product requires it.
            </p>
          </div>
          <div>
            <h3>An automation</h3>
            <p>
              CI, a bot, or a scheduled job can submit the same shape of request. Automation does
              not inherit extra authority. If the domain product would refuse a person, it refuses
              the job.
            </p>
          </div>
          <div>
            <h3>An agent</h3>
            <p>
              An agent may propose. It does not evaluate policy and does not approve its own work.
              Dispatch is the governed experience for that path — emerging, not a generally
              available agent product. The hosted assistant still runs in Repave today.
            </p>
          </div>
          <div>
            <h3>Relay is not a product</h3>
            <p>
              Relay is supporting conversational runtime consumed over a contract. It can carry a
              notification. It is not in the public family and does not join the product marks.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="authority" aria-labelledby="authority-heading">
        <h2 id="authority-heading" className="section-title">
          Where authority lives
        </h2>
        <p className="lede approach-prose">
          Independently adoptable products. Use one or several. None is a required first step.
        </p>
        <ul className="approach-authority">
          <li>
            <strong>Mint</strong>
            <span>
              Names and compiles intent. Alpha / Developer Preview. Compiles without SpecMint. No{' '}
              <code>mint apply</code>. Not production ready.
            </span>
          </li>
          <li>
            <strong>Repave</strong>
            <span>
              Governed repository lifecycle: generate, adopt, update, upgrade, observe, remediate.
              Gates are mandatory.
            </span>
          </li>
          <li>
            <strong>Overpass</strong>
            <span>
              Infrastructure state custody, inventory, relationships, impact, drift, and gated
              commit against stored state — not live-cloud apply.
            </span>
          </li>
          <li>
            <strong>Toll</strong>
            <span>
              Utilization and FOCUS evidence. Not an invoice, ledger, or savings engine. Spend
              attribution still executes in Repave until later extraction.
            </span>
          </li>
          <li>
            <strong>Dispatch</strong>
            <span>
              Intent → proposal → optional confirm-to-act. Does not move stores or evaluate gates
              owned by another domain.
            </span>
          </li>
          <li>
            <strong>SpecMint</strong>
            <span>
              Separate governed lifecycle runtime. Mint compiles without it. Not a customer SKU.
              Hosted execution stays private.
            </span>
          </li>
        </ul>
        <p className="section-note">
          Policy language on this site means a structured decision. In technical settings the first
          engine is Open Policy Agent. That implementation can change without renaming the products.
        </p>
      </section>

      <section className="section" id="refusals" aria-labelledby="refusals-heading">
        <h2 id="refusals-heading" className="section-title">
          What this approach refuses
        </h2>
        <ul className="approach-refuse">
          <li>A path that publishes ungated generate or treats a merge as proof of policy.</li>
          <li>
            Moving domain stores, remediations, or gate evaluation into one coordinating service.
          </li>
          <li>Treating a signed-in session, a ticket, or a fluent agent reply as a grant.</li>
          <li>Inventing missing facts so a decision can look complete.</li>
          <li>Silent exceptions. Time-bounded exceptions are recorded on the decision.</li>
          <li>
            Claiming a lab walk, a simulated plan, or a local compile as a production-connected
            customer result.
          </li>
        </ul>
      </section>

      <section className="section" id="maps" aria-labelledby="maps-heading">
        <h2 id="maps-heading" className="section-title">
          How the parts fit
        </h2>
        <p className="lede approach-prose">
          Policy is a plane through the products, not a product of its own. The family map is the
          commercial shape.
        </p>
        <SystemMap variant="policy" />
        <SystemMap variant="family" />
        <div className="converge-follow">
          <ConvergePair />
        </div>
        <p className="approach-prose">
          Convergence is an independent body of knowledge. OpsDevCode chooses to align with it. It
          is not an OpsDevCode specification, SKU, or runtime dependency.
        </p>
      </section>

      <section className="section" id="next" aria-labelledby="next-heading">
        <h2 id="next-heading" className="section-title">
          Where to go next
        </h2>
        <p className="cta-row approach-cta">
          <Link className="btn primary" href="/products">
            Products
          </Link>
          <Link className="btn" href="/architecture">
            Architecture
          </Link>
          <Link className="btn" href="/labs">
            Labs
          </Link>
          <Link className="btn" href="/direction">
            Direction
          </Link>
          <a className="btn" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            Talk to OpsDevCode
          </a>
        </p>
      </section>
    </PageFrame>
  )
}
