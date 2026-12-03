import type { Metadata } from 'next'
import Link from 'next/link'
import PageFrame from '@/components/PageFrame'
import { pageMeta } from '@/lib/seo'
import { CALENDLY_URL } from '@/lib/site'

export const metadata: Metadata = pageMeta({
  title: 'JULES',
  description:
    'Explore how JULES could help platform teams make decisions across repositories, infrastructure, policy, and cloud spend.',
  path: '/jules',
})

const retirementEvidence = [
  ['Repave', 'The repository is ready to archive.'],
  ['Overpass', 'An active service still depends on shared infrastructure owned by this service.'],
  ['Toll', 'The service still has attributed cloud spend.'],
] as const

const roadmap = [
  {
    title: 'Get repository decisions right',
    detail:
      'Start with Repave and baseline upgrades. Test whether JULES can distinguish catalog approval, repository assignment, policy obligations, and observed state. The evaluation checks the recommendation, its citations, and whether it identifies missing evidence.',
  },
  {
    title: 'Follow the impact of a change',
    detail:
      'Bring in Overpass infrastructure relationships and Toll spend attribution. Explore service retirement and migration decisions. Compare the same questions with Repave alone and with the full platform, including cases where the evidence is stale or incomplete.',
  },
  {
    title: 'Make recommendations reviewable',
    detail:
      'Bring the experience into Dispatch. Explore how people can review evidence and hand a proposed action back to the owning product. Where a team uses Mint, explore how compiled policy artifacts can clarify what a change is required to satisfy.',
  },
] as const

export default function JulesPage() {
  return (
    <PageFrame>
      <section className="section">
        <p className="rail-label">Research preview</p>
        <h1 className="page-title">JULES</h1>
        <p className="lede">See what a change would touch before you decide what to do.</p>
        <p>
          Can we retire this service? Should we move it to the new baseline? What would a
          migration leave running? JULES is an OpsDevCode model experiment that asks what teams
          could decide if repository state, infrastructure dependencies, policy, and spend were
          available in the same conversation.
        </p>
      </section>

      <section className="section" aria-labelledby="jules-example">
        <h2 id="jules-example" className="section-title">
          Try a service-retirement decision
        </h2>
        <p>
          Simulated walkthrough with sample evidence. Open either profile to see how the
          recommendation changes with the products available.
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
                retire the service.
              </dd>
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
                which charges would stop and which resources other teams still use.
              </dd>
            </div>
          </dl>
        </details>
      </section>

      <section className="section" aria-labelledby="jules-roadmap">
        <h2 id="jules-roadmap" className="section-title">
          Research roadmap
        </h2>
        <p>
          The first experiment focuses on repository baseline decisions. The roadmap describes
          what we want to test as the products evolve.
        </p>
        <ol className="access-list">
          {roadmap.map((stage) => (
            <li key={stage.title}>
              <strong>{stage.title}</strong>
              <span>{stage.detail}</span>
            </li>
          ))}
        </ol>
        <p>
          Each OpsDevCode product can be adopted on its own. JULES would work from the evidence
          available in the products a team uses, with Dispatch as the intended place to ask
          questions and review recommendations.
        </p>
        <p className="cta-row">
          <a className="btn primary" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            Bring us a platform decision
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
