import { useState } from "react";
import { ArrowLeft, Check, Copy, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import FoundItemForm from "../components/forms/FoundItemForm.jsx";
import LostItemForm from "../components/forms/LostItemForm.jsx";
import { createItem } from "../services/itemService.js";
import { saveManageToken } from "../utils/manageTokens.js";

function today() {
  return new Date().toISOString().slice(0, 10);
}

const blankValues = () => ({
  category: "id",
  title: "",
  description: "",
  area: "",
  event_date: today(),
  contact_info: "",
  secret_question: "",
  secret_answer: "",
});

export default function PostItemPage() {
  const [type, setType] = useState("lost");
  const [values, setValues] = useState(blankValues);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [savedItem, setSavedItem] = useState(null);
  const [copied, setCopied] = useState(false);
  const [storageWarning, setStorageWarning] = useState("");

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const payload = {
        ...values,
        type,
        ...(type === "lost" ? { secret_question: null, secret_answer: null } : {}),
      };
      const result = await createItem(payload);
      setSavedItem(result);
      try {
        saveManageToken(result.item.id, result.manage_token);
      } catch {
        setStorageWarning("This code could not be saved in this browser. Keep a copy somewhere safe.");
      }
    } catch (requestError) {
      setError(requestError.message || "Your item could not be posted. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(savedItem.manage_token);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Copying was blocked. Select and copy the manage code manually.");
    }
  }

  if (savedItem) {
    return (
      <main className="page-shell post-page">
        <Link className="back-link" to="/"><ArrowLeft size={16} /> Back to the board</Link>
        <section className="success-panel">
          <span className="success-mark"><Check size={25} /></span>
          <p className="eyebrow">You made a difference</p>
          <h1>Your item is on the board.</h1>
          <p className="muted-copy">Keep this manage code. You’ll need it to mark the item resolved or view private finder reports.</p>
          <div className="manage-code">
            <span>YOUR PRIVATE MANAGE CODE</span>
            <code>{savedItem.manage_token}</code>
            <button aria-label="Copy manage code" className="icon-button" onClick={copyCode} type="button">
              {copied ? <Check size={17} /> : <Copy size={17} />}
            </button>
          </div>
          {storageWarning && <div className="notice error" role="alert">{storageWarning}</div>}
          <Link className="button button-dark" to={`/items/${savedItem.item.id}`}>View your listing <ArrowLeft className="rotate-arrow" size={16} /></Link>
        </section>
      </main>
    );
  }

  const Form = type === "lost" ? LostItemForm : FoundItemForm;

  return (
    <main className="page-shell post-page">
      <Link className="back-link" to="/"><ArrowLeft size={16} /> Back to the board</Link>
      <div className="post-layout">
        <aside className="post-intro">
          <p className="eyebrow">A small act of care</p>
          <h1>Let’s get it<br /><em>back where it belongs.</em></h1>
          <p>Tell the community what happened. Keep identifying details private so the right person can verify they’re the owner.</p>
          <div className="post-privacy"><ShieldCheck size={20} /><span><b>Your contact stays private.</b><br />It is only shared after a successful verification.</span></div>
        </aside>
        <section className="post-panel">
          <div className="type-switch" role="tablist" aria-label="Choose lost or found">
            <button aria-selected={type === "lost"} className={type === "lost" ? "selected" : ""} onClick={() => setType("lost")} role="tab" type="button">I lost something</button>
            <button aria-selected={type === "found"} className={type === "found" ? "selected" : ""} onClick={() => setType("found")} role="tab" type="button">I found something</button>
          </div>
          <div className="post-form-heading"><p className="eyebrow">Listing details</p><h2>{type === "lost" ? "What are you looking for?" : "What did you find?"}</h2></div>
          <p className="privacy-tip"><ShieldCheck size={16} /> Mask sensitive details—for example, “Fayda ID (Name: A**** B****)”. Never post full ID or phone numbers.</p>
          {error && <div className="notice error" role="alert">{error}</div>}
          <Form onChange={updateField} onSubmit={submit} submitting={submitting} values={values} />
        </section>
      </div>
    </main>
  );
}
