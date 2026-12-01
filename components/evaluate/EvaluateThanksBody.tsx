'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { EVALUATE_FEEDBACK_HREF, EVALUATE_HREF } from '@/lib/evaluation-catalog'
import { readAcceptedEvaluation } from '@/lib/evaluation-session'

export default function EvaluateThanksBody() {
  const [accepted, setAccepted] = useState<ReturnType<typeof readAcceptedEvaluation> | undefined>(
    undefined
  )

  useEffect(() => {
    setAccepted(readAcceptedEvaluation())
  }, [])

  if (accepted === undefined) {
    return <p className="lab-sim-banner">Checking whether a form POST succeeded in this browser…</p>
  }

  if (!accepted) {
    return (
      <>
        <h1 className="page-title">No submission was recorded for this visit</h1>
        <p className="lede">
          Opening this page directly does not store a request and does not mean Netlify accepted a
          form. Submit from the evaluation form. A correlation reference is not a login.
        </p>
        <p className="cta-follow">
          <Link href={EVALUATE_HREF}>Back to evaluation</Link>
        </p>
      </>
    )
  }

  const feedbackHref = `${EVALUATE_FEEDBACK_HREF}?ref=${encodeURIComponent(accepted.request_ref)}`

  return (
    <>
      <h1 className="page-title">
        {accepted.kind === 'feedback'
          ? 'Feedback POST succeeded. Nothing was provisioned.'
          : 'Request POST succeeded. Nothing was provisioned.'}
      </h1>
      <p className="lede">
        This browser recorded a successful Netlify Forms response for correlation{' '}
        <code>{accepted.request_ref}</code>. That is not authentication and not a sandbox. The
        founder still has to enable form notifications in Netlify for email follow-up.
      </p>
      <p className="lab-sim-banner" role="status">
        Keep {accepted.request_ref} for later feedback. Do not treat it as access.
      </p>
      <p className="cta-follow">
        <Link href={EVALUATE_HREF}>Back to evaluation</Link>
        <Link href={feedbackHref}>Send feedback with this reference</Link>
        <Link href="/labs">Labs</Link>
      </p>
    </>
  )
}
