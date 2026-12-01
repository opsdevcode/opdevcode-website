/** Browser-only correlation for evaluation forms. Not authentication. */

import { EVAL_QUERY_REF_KEY, EVAL_REF_EXACT_RE } from '@/lib/analytics.contract.mjs'

export { EVAL_QUERY_REF_KEY }

export const EVAL_ACCEPT_KEY = 'opsdevcode.eval.accepted'
export const EVAL_START_KEY = 'opsdevcode.eval.start'

export type AcceptedEvaluation = {
  kind: 'request' | 'feedback'
  request_ref: string
}

export function readAcceptedEvaluation(): AcceptedEvaluation | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = sessionStorage.getItem(EVAL_ACCEPT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<AcceptedEvaluation>
    if (parsed.kind !== 'request' && parsed.kind !== 'feedback') return null
    const request_ref = String(parsed.request_ref || '').trim()
    if (!EVAL_REF_EXACT_RE.test(request_ref)) return null
    return { kind: parsed.kind, request_ref }
  } catch {
    return null
  }
}

export function writeAcceptedEvaluation(value: AcceptedEvaluation): void {
  sessionStorage.setItem(EVAL_ACCEPT_KEY, JSON.stringify(value))
}

export function clearAcceptedEvaluation(): void {
  sessionStorage.removeItem(EVAL_ACCEPT_KEY)
}

export function markEvaluationStartOnce(): boolean {
  if (typeof window === 'undefined') return false
  if (sessionStorage.getItem(EVAL_START_KEY) === '1') return false
  sessionStorage.setItem(EVAL_START_KEY, '1')
  return true
}

export function encodeNetlifyForm(form: HTMLFormElement): string {
  const data = new FormData(form)
  const params = new URLSearchParams()
  data.forEach((value, key) => {
    if (typeof value === 'string') params.append(key, value)
  })
  return params.toString()
}

export const NETLIFY_FORMS_POST_PATH = '/__forms.html'

export async function postNetlifyForm(
  form: HTMLFormElement
): Promise<{ ok: boolean; status: number }> {
  const body = encodeNetlifyForm(form)
  const response = await fetch(NETLIFY_FORMS_POST_PATH, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  })
  return { ok: response.ok, status: response.status }
}
