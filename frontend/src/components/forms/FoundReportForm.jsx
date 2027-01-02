import { useState } from "react";
import { Send } from "lucide-react";

export default function FoundReportForm({ onSubmit }) {
  const [finderContact, setFinderContact] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await onSubmit({ finder_contact: finderContact, message });
      setSent(true);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return <div className="notice success" role="status"><strong>Your note is on its way.</strong><span>Your contact details were sent privately to the poster.</span></div>;
  }

  return (
    <section className="action-card">
      <div className="section-heading"><span className="icon-tile"><Send size={18} /></span><div><p className="eyebrow">Private message</p><h2>Did you find it?</h2></div></div>
      <p className="muted-copy">Send the poster a note. Your contact details will not appear publicly.</p>
      <form className="stack-form" onSubmit={submit}>
        <label>Your contact details<input onChange={(event) => setFinderContact(event.target.value)} required value={finderContact} /></label>
        <label>Where and when did you find it?<textarea minLength={5} onChange={(event) => setMessage(event.target.value)} required rows={4} value={message} /></label>
        {error && <div className="notice error" role="alert">{error}</div>}
        <button className="button button-dark button-wide" disabled={submitting} type="submit">{submitting ? "Sending…" : "Send private report"} <Send size={15} /></button>
      </form>
    </section>
  );
}
