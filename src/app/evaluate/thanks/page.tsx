import type { Metadata } from 'next'
import PageFrame from '@/components/PageFrame'
import EvaluateThanksBody from '@/components/evaluate/EvaluateThanksBody'
import { EVALUATE_THANKS_HREF } from '@/lib/evaluation-catalog'
import { pageMeta } from '@/lib/seo'

export const dynamic = 'force-static'

export const metadata: Metadata = pageMeta({
  title: 'Evaluation form result',
  description:
    'Shown after a successful evaluation form POST. A direct visit is not a stored request.',
  path: EVALUATE_THANKS_HREF,
})

export default function EvaluateThanksPage() {
  return (
    <PageFrame>
      <section className="section labs-hub">
        <p className="rail-label">Evaluation</p>
        <EvaluateThanksBody />
      </section>
    </PageFrame>
  )
}
