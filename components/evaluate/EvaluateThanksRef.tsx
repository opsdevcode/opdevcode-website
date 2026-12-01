'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

function ThanksInner() {
  const params = useSearchParams()
  const ref = params?.get('ref')
  const kind = params?.get('kind')
  return (
    <p className="lab-sim-banner" role="status">
      {kind === 'feedback'
        ? 'Feedback stored privately. It is not a public review and was not sent to analytics.'
        : ref
          ? `Request reference ${ref}. Keep it for follow-up. It does not grant access.`
          : 'If you submitted the form, keep the request reference shown before submit for follow-up.'}
    </p>
  )
}

export default function EvaluateThanksRef() {
  return (
    <Suspense fallback={<p className="lab-sim-banner" role="status">Confirming submission…</p>}>
      <ThanksInner />
    </Suspense>
  )
}
