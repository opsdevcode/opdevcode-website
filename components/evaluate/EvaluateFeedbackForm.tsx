'use client'

import { useEffect, useState } from 'react'
import { EVALUATE_THANKS_HREF, availableScenarios } from '@/lib/evaluation-catalog'
import {
  postNetlifyForm,
  readAcceptedEvaluation,
  writeAcceptedEvaluation,
} from '@/lib/evaluation-session'

export default function EvaluateFeedbackForm() {
  const scenarios = availableScenarios()
  const [requestRef, setRequestRef] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const fromQuery = String(params.get('ref') || '').trim()
    const accepted = readAcceptedEvaluation()
    if (fromQuery) {
      setRequestRef(fromQuery)
      // Same-session thanks links no longer put EVAL-… in the URL. Strip leftover
      // ?ref= so Umami pageviews/referrers do not keep the correlation label.
      if (params.has('ref')) {
        params.delete('ref')
        const next = `${window.location.pathname}${params.toString() ? `?${params}` : ''}${window.location.hash}`
        window.history.replaceState(window.history.state, '', next)
      }
      return
    }
    if (accepted?.request_ref) setRequestRef(accepted.request_ref)
  }, [])

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    const form = event.currentTarget
    const honeypot = String(new FormData(form).get('bot-field') || '')
    if (honeypot) {
      setError('This host did not accept that submission.')
      return
    }
    const ref = String(new FormData(form).get('request_ref') || '').trim()
    if (!ref) {
      setError('Enter the correlation reference from the original evaluation request.')
      return
    }
    setBusy(true)
    try {
      const result = await postNetlifyForm(form)
      if (!result.ok) {
        setError(
          `This host did not store the feedback (HTTP ${result.status}). Netlify Forms must be registered on the production site.`
        )
        return
      }
      writeAcceptedEvaluation({ kind: 'feedback', request_ref: ref })
      window.location.assign(`${EVALUATE_THANKS_HREF}?kind=feedback`)
    } catch {
      setError('This host could not reach Netlify Forms. Feedback was not stored.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form
      className="eval-form"
      name="evaluation-feedback"
      method="POST"
      action="/__forms.html"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={onSubmit}
    >
      <input type="hidden" name="form-name" value="evaluation-feedback" />
      <p className="eval-honeypot">
        <label htmlFor="fb-bot">Leave blank</label>
        <input id="fb-bot" name="bot-field" type="text" tabIndex={-1} autoComplete="off" />
      </p>
      <div className="eval-field">
        <label htmlFor="fb-ref">Original request reference</label>
        <input
          id="fb-ref"
          name="request_ref"
          type="text"
          required
          value={requestRef}
          onChange={(event) => setRequestRef(event.target.value)}
          autoComplete="off"
        />
        <p className="lab-hint">
          Use the EVAL-… label from the evaluation request. It is a correlation id, not a login.
          This form does not invent a new reference.
        </p>
      </div>
      <div className="eval-field">
        <label htmlFor="fb-useful">Usefulness</label>
        <select id="fb-useful" name="usefulness" required defaultValue="">
          <option value="" disabled>
            Select
          </option>
          <option value="high">High — I would continue</option>
          <option value="medium">Medium — useful with gaps</option>
          <option value="low">Low — did not answer the problem</option>
        </select>
      </div>
      <div className="eval-field">
        <label htmlFor="fb-incorrect">Incorrect or surprising behavior</label>
        <textarea id="fb-incorrect" name="incorrect" rows={3} />
      </div>
      <div className="eval-field">
        <label htmlFor="fb-missing">Missing evidence</label>
        <textarea id="fb-missing" name="missing_evidence" rows={3} />
      </div>
      <div className="eval-field">
        <label htmlFor="fb-blockers">Adoption blockers</label>
        <textarea id="fb-blockers" name="adoption_blockers" rows={3} />
      </div>
      <div className="eval-field">
        <label htmlFor="fb-next">Desired next scenario</label>
        <select id="fb-next" name="next_scenario" defaultValue="">
          <option value="">None / not sure</option>
          {scenarios.map((row) => (
            <option key={row.scenario_id} value={row.scenario_id}>
              {row.scenario_id}
            </option>
          ))}
        </select>
      </div>
      <div className="eval-field">
        <label htmlFor="fb-byo">Interest in BYO-repository evaluation</label>
        <select id="fb-byo" name="byo_interest" required defaultValue="unknown">
          <option value="yes">Yes</option>
          <option value="no">No</option>
          <option value="unknown">Not yet</option>
        </select>
      </div>
      <div className="eval-field">
        <label htmlFor="fb-self">Interest in self-hosted evaluation</label>
        <select id="fb-self" name="self_hosted_interest" required defaultValue="unknown">
          <option value="yes">Yes</option>
          <option value="no">No</option>
          <option value="unknown">Not yet</option>
        </select>
      </div>
      <div className="eval-field">
        <label htmlFor="fb-continue">Willingness to continue</label>
        <select id="fb-continue" name="continue_interest" required defaultValue="unknown">
          <option value="yes">Yes</option>
          <option value="no">No</option>
          <option value="unknown">Not yet</option>
        </select>
      </div>
      <p className="note">
        Feedback is stored privately with the founder after a successful POST. It is not sent to
        Umami and is not a public review.
      </p>
      {error ? (
        <p className="eval-form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="btn primary" type="submit" disabled={busy || !requestRef.trim()}>
        {busy ? 'Submitting…' : 'Send feedback'}
      </button>
    </form>
  )
}
