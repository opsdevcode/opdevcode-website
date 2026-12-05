import type { Metadata } from 'next'
import Link from 'next/link'
import PageFrame from '@/components/PageFrame'
import { pageMeta } from '@/lib/seo'
import { CALENDLY_URL } from '@/lib/site'

export const metadata: Metadata = pageMeta({
  title: 'Lantern',
  absoluteTitle: 'Lantern by OpsDevCode',
  description:
    'Intelligence beyond the code. Lantern reads evidence, proposes a next step, cites sources, and abstains when the facts are missing or stale.',
  path: '/lantern',
})

const retirementEvidence = [
  ['Repave', 'The repository is ready to archive.'],
  ['Overpass', 'An active service still depends on shared infrastructure owned by this service.'],
  ['Toll', 'The service still has attributed cloud spend.'],
] as const

export default function LanternPage() {
  return (
    <PageFrame>
      <section className="section">
        <p className="rail-label">Research preview</p>
        <h1 className="page-title">Lantern</h1>
        <p className="lede">Intelligence beyond the code.</p>
        <p>
          Lantern by OpsDevCode is an independent, technology-agnostic engineering intelligence
          product. It helps teams make evidence-grounded decisions across repository engineering,
          delivery, infrastructure, operations, reliability, security, and engineering economics. It
          reads evidence, proposes a next step, cites its sources, and names missing or stale facts.
          It abstains when the evidence is insufficient. Domain products keep policy evaluation and
          change authority. Lantern can be adopted on its own.
        </p>
        <p>
          This page is a fixture demo on the company site. It is not a verified model run. The
          dedicated product site at{' '}
          <a href="https://lantern.opsdevco.de/labs">lantern.opsdevco.de</a> publishes labeled labs
          only.
        </p>
      </section>

      <section className="section" aria-labelledby="lantern-example">
        <h2 id="lantern-example" className="section-title">
          Try a service-retirement decision
        </h2>
        <p>
          Simulated walkthrough with sample evidence for service retirement, baseline upgrades, and
          migrations. Open either profile to see how the recommendation changes with the evidence
          available. Overpass supplies infrastructure relationships. Dispatch is not asked to take
          the action.
        </p>
        <details className="compare-band" open>
          <summary>Repave only</summary>
          <dl>
            <div>
              <dt>Repository evidence</dt>
              <dd>{retirementEvidence[0][1]}</dd>
            </div>
            <div>
              <dt>Recommended next step</dt>
              <dd>
                Verify infrastructure dependencies and ongoing charges before deciding whether to
                retire the service. The repository fact is not an approval to archive it.
              </dd>
            </div>
            <div>
              <dt>Missing facts</dt>
              <dd>No infrastructure relationship and no spend evidence are in this profile.</dd>
            </div>
          </dl>
        </details>
        <details className="compare-band">
          <summary>Repave, Overpass, and Toll</summary>
          <dl>
            {retirementEvidence.map(([source, fact]) => (
              <div key={source}>
                <dt>{source}</dt>
                <dd>{fact}</dd>
              </div>
            ))}
            <div>
              <dt>Recommended next step</dt>
              <dd>
                Hold the retirement. Coordinate with the dependent service’s owner, then confirm
                which charges would stop and which resources other teams still use. This is a
                proposal, not an assignment or an obligation to change.
              </dd>
            </div>
          </dl>
        </details>
      </section>

      <section className="section" aria-labelledby="lantern-next">
        <h2 id="lantern-next" className="section-title">
          Early access
        </h2>
        <p>
          Each OpsDevCode product can be adopted on its own. Lantern works from the evidence a team
          already has. It does not replace the product that owns the policy or the change.
        </p>
        <p>
          The public product site publishes fixture demonstrations and research notes. It does not
          publish a product roadmap or performance claims.
        </p>
        <p className="cta-row">
          <a className="btn primary" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            Bring us a platform decision
          </a>
        </p>
        <p className="cta-follow">
          <a href="https://lantern.opsdevco.de/labs" target="_blank" rel="noopener noreferrer">
            Open the Lantern fixture lab
          </a>
        </p>
        <p className="cta-follow">
          <Link href="/labs">Explore the platform labs</Link>
        </p>
        <p className="cta-follow">
          <Link href="/products">See how the products fit together</Link>
        </p>
      </section>
    </PageFrame>
  )
}
