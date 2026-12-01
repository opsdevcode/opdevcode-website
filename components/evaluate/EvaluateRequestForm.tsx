'use client'

import { useMemo, useState } from 'react'
import {
  EVALUATION_TERMS,
  EVALUATE_THANKS_HREF,
  availableScenarios,
  makeEvaluationRequestRef,
} from '@/lib/evaluation-catalog'

export default function EvaluateRequestForm() {
  const scenarios = availableScenarios()
  const requestRef = useMemo(() => makeEvaluationRequestRef(), [])
  const [consent, setConsent] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('')
  const [scenario, setScenario] = useState(scenarios[0]?.scenario_id ?? '')

  const missing = !name.trim() || !email.trim() || !role.trim() || !scenario || !consent

  return (
    <form
      className="eval-form"
      name="evaluation-request"
      method="POST"
      action={`${EVALUATE_THANKS_HREF}?ref=${encodeURIComponent(requestRef)}`}
      data-netlify="true"
      data-netlify-honeypot="bot-field"
    >
      <input type="hidden" name="form-name" value="evaluation-request" />
      <input type="hidden" name="request_ref" value={requestRef} />
      <p className="eval-honeypot">
        <label htmlFor="eval-bot">Leave blank</label>
        <input id="eval-bot" name="bot-field" type="text" tabIndex={-1} autoComplete="off" />
      </p>
      <p className="eval-ref" role="status">
        Request reference <code>{requestRef}</code> — assigned on this form, not a provisioned lab.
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
        <textarea id="eval-problem" name="problem" rows={4} />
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
        />
        <label htmlFor="eval-consent">{EVALUATION_TERMS}</label>
      </div>
      <p className="note">
        Submitting stores the request privately and notifies the founder. It does not provision an
        environment, install a GitHub App, or grant production credentials.
      </p>
      <button className="btn primary" type="submit" disabled={missing}>
        Request guided evaluation
      </button>
    </form>
  )
}
