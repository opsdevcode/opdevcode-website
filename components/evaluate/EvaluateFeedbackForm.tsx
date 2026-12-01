'use client'

import { useMemo } from 'react'
import { EVALUATE_THANKS_HREF, availableScenarios, makeEvaluationRequestRef } from '@/lib/evaluation-catalog'

export default function EvaluateFeedbackForm() {
  const scenarios = availableScenarios()
  const fallbackRef = useMemo(() => makeEvaluationRequestRef(), [])

  return (
    <form
      className="eval-form"
      name="evaluation-feedback"
      method="POST"
      action={`${EVALUATE_THANKS_HREF}?kind=feedback`}
      data-netlify="true"
      data-netlify-honeypot="bot-field"
    >
      <input type="hidden" name="form-name" value="evaluation-feedback" />
      <p className="eval-honeypot">
        <label htmlFor="fb-bot">Leave blank</label>
        <input id="fb-bot" name="bot-field" type="text" tabIndex={-1} autoComplete="off" />
      </p>
      <div className="eval-field">
        <label htmlFor="fb-ref">Request reference</label>
        <input id="fb-ref" name="request_ref" type="text" defaultValue={fallbackRef} required />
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
        Feedback is stored privately with the founder. It is not sent to Umami and is not a public
        review.
      </p>
      <button className="btn primary" type="submit">
        Send feedback
      </button>
    </form>
  )
}
