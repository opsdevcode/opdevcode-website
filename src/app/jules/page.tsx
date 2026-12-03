import type { Metadata } from 'next'
import Link from 'next/link'
import PageFrame from '@/components/PageFrame'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'JULES',
  description:
    'An OpsDevCode model experiment for engineering decisions grounded in operational evidence.',
  path: '/jules',
})

export default function JulesPage() {
  return (
    <PageFrame>
      <section className="section">
        <p className="rail-label">Research preview</p>
        <h1 className="page-title">JULES</h1>
        <p className="lede">Know what you can do next and what evidence supports it.</p>
        <p>
          We’re building JULES to answer engineering questions using the state of your systems and
          the policies that apply to them. Each recommendation should show which facts it used and
          what still needs checking.
        </p>
        <p>JULES is in development. This preview shows an illustrative example.</p>
      </section>

      <section className="section" aria-labelledby="jules-example">
        <h2 id="jules-example">Can this repository move to the new baseline?</h2>
        <p>
          The catalog has approved a newer baseline. The repository still has an obligation to
          follow its current baseline. The available records don’t show whether the newer baseline
          was assigned to this repository.
        </p>
        <p>
          <strong>Proposed next step.</strong> Check the repository’s assignment before proposing an
          upgrade. Approval tells us the baseline can be used. Assignment tells us whether it
          applies to this repository.
        </p>
      </section>

      <section className="section" aria-labelledby="jules-platform">
        <h2 id="jules-platform">How it fits into OpsDevCode</h2>
        <p>
          We’re starting with repository decisions backed by Repave. As the experiment expands,
          Overpass could provide infrastructure relationships and Toll could provide spend
          attribution. JULES would use the evidence from the products a team has installed, with
          Dispatch as the intended place to ask questions and review recommendations.
        </p>
        <p className="cta-follow">
          <Link href="/products">Explore the OpsDevCode products</Link>
        </p>
      </section>
    </PageFrame>
  )
}
