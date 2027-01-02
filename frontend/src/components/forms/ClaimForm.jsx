import { useState } from "react";
import { ArrowRight, LockKeyhole } from "lucide-react";

export default function ClaimForm({ item, onSubmit }) {
  const [identifier, setIdentifier] = useState("");
  const [answer, setAnswer] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [attemptsLeft, setAttemptsLeft] = useState(3);

  function changeIdentifier(value) {
    setIdentifier(value);
    setAnswer("");
    setError("");
    setResult(null);
    setAttemptsLeft(3);
  }

  async function submit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      setResult(await onSubmit({ claimant_identifier: identifier, answer }));
      setAnswer("");
    } catch (requestError) {
      setError(requestError.message);
      if (requestError.status === 403) {
        setAttemptsLeft(requestError.data?.attempts_left ?? Math.max(attemptsLeft - 1, 0));
      }
      if (requestError.status === 429) setAttemptsLeft(0);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="action-card">
      <div className="section-heading">
        <span className="icon-tile"><LockKeyhole size={19} /></span>
        <div><p className="eyebrow">Private verification</p><h2>Is this yours?</h2></div>
      </div>
      <p className="muted-copy">Answer the finder’s question correctly to reveal their contact details.</p>
      <div className="question-box"><span>Finder’s question</span><strong>{item.secret_question || "Ask the finder to verify a detail."}</strong></div>
      {result?.verified ? (
        <div className="notice success" role="status">
          <strong>That sounds like a match.</strong>
          <span>Contact the finder: <b>{result.contact_info}</b></span>
          <span>Please arrange to meet in a safe, public place.</span>
        </div>
      ) : (
        <form className="stack-form" onSubmit={submit}>
          <label>Contact identifier <span>Used only to limit repeated guesses</span>
            <input autoComplete="email" onChange={(event) => changeIdentifier(event.target.value)} required value={identifier} />
          </label>
          <label>Your answer
            <input onChange={(event) => setAnswer(event.target.value)} required value={answer} />
          </label>
          {error && <div className="notice error" role="alert">{error}{attemptsLeft > 0 && <b> {attemptsLeft} attempt{attemptsLeft === 1 ? "" : "s"} left.</b>}</div>}
          {attemptsLeft === 0 ? (
            <div className="notice error">Claims are locked for this identifier. Please try again later.</div>
          ) : (
            <button className="button button-dark button-wide" disabled={submitting} type="submit">
              {submitting ? "Checking…" : "Verify answer"} <ArrowRight size={16} />
            </button>
          )}
        </form>
      )}
    </section>
  );
}
