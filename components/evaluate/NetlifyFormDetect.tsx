/** Hidden static forms so Netlify registers evaluation-request and evaluation-feedback at build. */

export default function NetlifyFormDetect() {
  return (
    <div hidden>
      <form name="evaluation-request" data-netlify="true" data-netlify-honeypot="bot-field" hidden>
        <input type="hidden" name="form-name" value="evaluation-request" />
        <input name="bot-field" />
        <input name="request_ref" />
        <input name="contact_name" />
        <input name="email" />
        <input name="role" />
        <input name="scenario_id" />
        <input name="problem" />
        <input name="consent" />
      </form>
      <form name="evaluation-feedback" data-netlify="true" data-netlify-honeypot="bot-field" hidden>
        <input type="hidden" name="form-name" value="evaluation-feedback" />
        <input name="bot-field" />
        <input name="request_ref" />
        <input name="usefulness" />
        <input name="incorrect" />
        <input name="missing_evidence" />
        <input name="adoption_blockers" />
        <input name="next_scenario" />
        <input name="byo_interest" />
        <input name="self_hosted_interest" />
        <input name="continue_interest" />
      </form>
    </div>
  )
}
