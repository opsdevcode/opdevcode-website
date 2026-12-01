'use client'

import { useEffect } from 'react'
import { track } from '@/lib/analytics'

export default function EvaluateAnalytics({
  event,
}: {
  event: 'evaluation_start' | 'evaluation_submit' | 'proof_view'
}) {
  useEffect(() => {
    track({
      name: event,
      properties: {
        product: 'company',
        source_surface: 'evaluate',
        cta: 'evaluate',
      },
    })
  }, [event])
  return null
}
