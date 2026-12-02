'use client'

import { useEffect, useState } from 'react'
import { track } from '@/lib/analytics'
import {
  EVALUATION_TERMS,
  EVALUATE_THANKS_HREF,
  availableScenarios,
  makeEvaluationRequestRef,
} from '@/lib/evaluation-catalog'
import {
  markEvaluationStartOnce,
  postNetlifyForm,
  writeAcceptedEvaluation,
} from '@/lib/evaluation-session'

export default function EvaluateRequestForm() {
  const scenarios = availableScenarios()
  const [requestRef, setRequestRef] = useState('')
  const [consent, setConsent] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('')
  const [scenario, setScenario] = useState(scenarios[0]?.scenario_id ?? '')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    setRequestRef(makeEvaluationRequestRef())
  }, [])

  const missing =
    !name.trim() || !email.trim() || !role.trim() || !scenario || !consent || !requestRef

  function onStart() {
    if (!markEvaluationStartOnce()) return
    track({
      name: 'evaluation_start',
      properties: {
        product: 'company',
        source_surface: 'evaluate',
        cta: 'evaluate',
      },
    })
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    const form = event.currentTarget
    const honeypot = String(new FormData(form).get('bot-field') || '')
    if (honeypot) {
      setError('This host did not accept that submission.')
      return
    }
    setBusy(true)
    try {
      const result = await postNetlifyForm(form)
      if (!result.ok) {
        setError(
          `This host did not store the request (HTTP ${result.status}). Netlify Forms must be registered on the production site. Nothing was provisioned.`
        )
        return
      }
      writeAcceptedEvaluation({ kind: 'request', request_ref: requestRef })
      track({
        name: 'evaluation_submit',
        properties: {
          product: 'company',
          source_surface: 'evaluate',
          cta: 'evaluate',
        },
      })
      window.location.assign(`${EVALUATE_THANKS_HREF}?kind=request`)
    } catch {
      setError(
        'This host could not reach Netlify Forms. Local and unregistered previews do not persist requests.'
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <form
      className="eval-form"
      name="evaluation-request"
      method="POST"
      action="/__forms.html"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={onSubmit}
    >
      <input type="hidden" name="form-name" value="evaluation-request" />
      <input type="hidden" name="request_ref" value={requestRef} />
      <p className="eval-honeypot" aria-hidden="true">
        <label htmlFor="eval-bot">Leave blank</label>
        <input id="eval-bot" name="bot-field" type="text" tabIndex={-1} autoComplete="off" />
      </p>
      <p className="eval-ref" role="status">
        Correlation reference <code>{requestRef || '…'}</code> — a label for founder follow-up, not
        authentication and not a provisioned lab.
      </p>
      <div className="eval-field">
        <label htmlFor="eval-name">Contact name</label>
        <input
          id="eval-name"
          name="contact_name"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          onFocus={onStart}
        />
      </div>
      <div className="eval-field">
        <label htmlFor="eval-email">Work email</label>
        <input
          id="eval-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          onFocus={onStart}
        />
      </div>
      <div className="eval-field">
        <label htmlFor="eval-role">Professional role or context</label>
        <input
          id="eval-role"
          name="role"
          type="text"
          required
          value={role}
          onChange={(event) => setRole(event.target.value)}
          onFocus={onStart}
        />
      </div>
      <div className="eval-field">
        <label htmlFor="eval-scenario">Scenario</label>
        <select
          id="eval-scenario"
          name="scenario_id"
          required
          value={scenario}
          onChange={(event) => setScenario(event.target.value)}
          onFocus={onStart}
        >
          {scenarios.map((row) => (
            <option key={row.scenario_id} value={row.scenario_id}>
              {row.product}: {row.title}
            </option>
          ))}
        </select>
      </div>
      <div className="eval-field">
        <label htmlFor="eval-problem">Optional problem description</label>
        <textarea id="eval-problem" name="problem" rows={4} onFocus={onStart} />
      </div>
      <div className="eval-field eval-field--consent">
        <input
          id="eval-consent"
          name="consent"
          type="checkbox"
          value="yes"
          required
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          onFocus={onStart}
        />
        <label htmlFor="eval-consent">{EVALUATION_TERMS}</label>
      </div>
      <p className="note">
        A successful POST stores the request in the company Netlify form inbox and can notify the
        founder. It does not provision an environment. Confirmation is shown only after that POST
        succeeds.
      </p>
      {error ? (
        <p className="eval-form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="btn primary" type="submit" disabled={missing || busy}>
        {busy ? 'Submitting…' : 'Request guided evaluation'}
      </button>
    </form>
  )
}
