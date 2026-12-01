import type { Metadata } from 'next'
import Link from 'next/link'
import PageFrame from '@/components/PageFrame'
import EvaluateAnalytics from '@/components/evaluate/EvaluateAnalytics'
import EvaluateRequestForm from '@/components/evaluate/EvaluateRequestForm'
import NetlifyFormDetect from '@/components/evaluate/NetlifyFormDetect'
import { EVALUATION_SCENARIOS, EVALUATE_FEEDBACK_HREF, EVALUATE_HREF } from '@/lib/evaluation-catalog'
import { pageMeta } from '@/lib/seo'

export const dynamic = 'force-static'

export const metadata: Metadata = pageMeta({
  title: 'Guided evaluation',
  description:
    'Explore real engineering capabilities using controlled OpsDevCode-owned examples. Founder-assisted, early-access, no customer source required.',
  path: EVALUATE_HREF,
})

export default function EvaluatePage() {
  return (
    <PageFrame>
      <EvaluateAnalytics event="evaluation_start" />
      <NetlifyFormDetect />
      <section className="section labs-hub">
        <p className="rail-label">Evaluation</p>
        <h1 className="page-title">OpsDevCode Guided Evaluation Lab</h1>
        <p className="lede">
          Explore real engineering capabilities using controlled OpsDevCode-owned examples.
        </p>
        <p className="lab-sim-banner" role="status">
          Guided, founder-assisted, early-access. Real product behavior on sample repositories and
          specifications. No customer source, GitHub App, production credentials, purchase, or
          automatic provisioning.
        </p>
        <h2>What you can do</h2>
        <ol>
          <li>Read verified proofs for available scenarios.</li>
          <li>Request founder-assisted access to walk the same fixture.</li>
          <li>Inspect recorded evidence and limitations.</li>
          <li>Send private feedback and ask for a follow-up.</li>
        </ol>
        <h2>Available scenarios</h2>
        <p>
          Only scenarios that are recorded and safe to show are selectable. Unfinished product
          capabilities stay listed as not available.
        </p>
        <ul className="lab-index">
          {EVALUATION_SCENARIOS.map((row) => (
            <li key={row.scenario_id}>
              <article className="lab-index-card">
                <span className="lab-index-num">
                  {row.availability === 'AVAILABLE' ? 'Available' : 'Not available'} ·{' '}
                  {row.scenario_id}
                </span>
                <strong>
                  {row.product}: {row.title}
                </strong>
                <span className="lab-authority">
                  <span>{row.product}</span>
                  {row.execution_modes.length
                    ? row.execution_modes.join(' · ')
                    : 'no public execution mode'}
                </span>
                <p>{row.description}</p>
                <p className="lab-hint">{row.limitations}</p>
                {row.public_href ? (
                  <Link className="lab-index-go" href={row.public_href}>
                    Open recorded proof
                  </Link>
                ) : (
                  <span className="lab-index-go">Not offered for external evaluation yet</span>
                )}
              </article>
            </li>
          ))}
        </ul>
        <h2 id="request">Request guided evaluation</h2>
        <p>
          The founder reviews the request, prepares the selected available scenario, and follows up
          by email. Submitting this form does not create a tenant.
        </p>
        <EvaluateRequestForm />
        <p className="cta-follow">
          <Link href="/labs">Simulated labs</Link>
          <Link href={EVALUATE_FEEDBACK_HREF}>Send evaluation feedback</Link>
          <Link href="/products">Products</Link>
        </p>
      </section>
    </PageFrame>
  )
}
