import type { Metadata } from 'next'
import Link from 'next/link'
import PageFrame from '@/components/PageFrame'
import EvaluateFeedbackForm from '@/components/evaluate/EvaluateFeedbackForm'
import { EVALUATE_FEEDBACK_HREF, EVALUATE_HREF } from '@/lib/evaluation-catalog'
import { pageMeta } from '@/lib/seo'

export const dynamic = 'force-static'

export const metadata: Metadata = pageMeta({
  title: 'Evaluation feedback',
  description: 'Private feedback after a guided OpsDevCode evaluation. Not stored in analytics.',
  path: EVALUATE_FEEDBACK_HREF,
})

export default function EvaluateFeedbackPage() {
  return (
    <PageFrame>
      <section className="section labs-hub">
        <p className="rail-label">Evaluation</p>
        <h1 className="page-title">Evaluation feedback</h1>
        <p className="lede">
          Tell the founder what was useful, incorrect, or blocking. Paste the original EVAL
          reference from the request. That label is not a login. This stays private and is not sent
          to Umami.
        </p>
        <EvaluateFeedbackForm />
        <p className="cta-follow">
          <Link href={EVALUATE_HREF}>Evaluation catalog</Link>
        </p>
      </section>
    </PageFrame>
  )
}
