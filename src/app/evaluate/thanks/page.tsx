import type { Metadata } from 'next'
import Link from 'next/link'
import PageFrame from '@/components/PageFrame'
import EvaluateAnalytics from '@/components/evaluate/EvaluateAnalytics'
import EvaluateThanksRef from '@/components/evaluate/EvaluateThanksRef'
import { EVALUATE_FEEDBACK_HREF, EVALUATE_HREF, EVALUATE_THANKS_HREF } from '@/lib/evaluation-catalog'
import { pageMeta } from '@/lib/seo'

export const dynamic = 'force-static'

export const metadata: Metadata = pageMeta({
  title: 'Evaluation request received',
  description:
    'Your guided evaluation request was stored for founder follow-up. No environment was provisioned.',
  path: EVALUATE_THANKS_HREF,
})

export default function EvaluateThanksPage() {
  return (
    <PageFrame>
      <EvaluateAnalytics event="evaluation_submit" />
      <section className="section labs-hub">
        <p className="rail-label">Evaluation</p>
        <h1 className="page-title">Request received. Nothing was provisioned.</h1>
        <p className="lede">
          The founder has a private copy of this request. You will hear by email if the selected
          scenario can be scheduled. This page is not access to a sandbox, cluster, or customer
          repository.
        </p>
        <EvaluateThanksRef />
        <p className="cta-follow">
          <Link href={EVALUATE_HREF}>Back to evaluation</Link>
          <Link href={EVALUATE_FEEDBACK_HREF}>Send feedback after a session</Link>
          <Link href="/labs">Labs</Link>
        </p>
      </section>
    </PageFrame>
  )
}
