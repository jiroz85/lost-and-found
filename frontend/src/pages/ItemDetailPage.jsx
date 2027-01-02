import { useEffect, useState } from "react";
import { ArrowLeft, CalendarDays, Check, KeyRound, MapPin, ShieldCheck } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import EmptyState from "../components/common/EmptyState.jsx";
import Loading from "../components/common/Loading.jsx";
import ClaimForm from "../components/forms/ClaimForm.jsx";
import FoundReportForm from "../components/forms/FoundReportForm.jsx";
import ItemBadge from "../components/items/ItemBadge.jsx";
import { claimItem, createFoundReport, getFoundReports, getItem, resolveItem } from "../services/itemService.js";
import { formatDate } from "../utils/formatDate.js";
import { getManageToken, saveManageToken } from "../utils/manageTokens.js";

export default function ItemDetailPage() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [manageToken, setManageToken] = useState("");
  const [tokenInput, setTokenInput] = useState("");
  const [reports, setReports] = useState(null);
  const [manageMessage, setManageMessage] = useState("");
  const [manageError, setManageError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    Promise.resolve()
      .then(() => Promise.all([getItem(id), getManageToken(id)]))
      .then(([foundItem, savedToken]) => {
        if (!active) return;
        setItem(foundItem);
        setManageToken(savedToken);
        setTokenInput(savedToken);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || "We couldn't load this listing.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [id]);

  async function useManageCode(event) {
    event.preventDefault();
    setBusy(true);
    setManageError("");
    setManageMessage("");
    try {
      if (item.type === "lost") {
        const result = await getFoundReports(id, tokenInput.trim());
        setReports(result.reports);
      }
      setManageToken(tokenInput.trim());
      saveManageToken(id, tokenInput.trim());
      setManageMessage(
        item.type === "lost"
          ? "Manage code accepted."
          : "Code saved. It will be verified when you mark the item resolved.",
      );
    } catch (requestError) {
      setManageError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  async function viewReports() {
    setBusy(true);
    setManageError("");
    setManageMessage("");
    try {
      const result = await getFoundReports(id, manageToken);
      setReports(result.reports);
      setManageMessage(`${result.reports.length} private report${result.reports.length === 1 ? "" : "s"} found.`);
    } catch (requestError) {
      setManageError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  async function markResolved() {
    setBusy(true);
    setManageError("");
    setManageMessage("");
    try {
      const result = await resolveItem(id, manageToken);
      setItem(result.item);
      setManageMessage("This listing has been marked resolved.");
    } catch (requestError) {
      setManageError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <main className="page-shell detail-page"><Loading label="Opening this listing" /></main>;
  if (error || !item) {
    return <main className="page-shell detail-page"><Link className="back-link" to="/"><ArrowLeft size={16} /> Back to the board</Link><EmptyState title="We couldn’t find this listing">{error || "It may have been removed."}</EmptyState></main>;
  }

  const canAct = item.status === "open";

  return (
    <main className="page-shell detail-page">
      <Link className="back-link" to="/"><ArrowLeft size={16} /> Back to the board</Link>
      <div className="detail-layout">
        <article className="detail-main">
          <div className="detail-cover">
            <span className="cover-index">COMMUNITY BOARD · ITEM FILE</span>
            <span className="cover-symbol"><ShieldCheck size={32} /></span>
            <span className="cover-bottom">A LITTLE CARE CAN GO A LONG WAY</span>
          </div>
          <div className="detail-content">
            <ItemBadge item={item} />
            <h1>{item.title}</h1>
            <p className="detail-description">{item.description}</p>
            <div className="detail-facts">
              <span><MapPin size={17} /><b>Last seen / found</b>{item.area}</span>
              <span><CalendarDays size={17} /><b>Date</b>{formatDate(item.event_date)}</span>
            </div>
            {item.status === "resolved" && <div className="notice success"><Check size={17} /><strong>This item has been marked resolved.</strong></div>}
            <div className="detail-privacy"><ShieldCheck size={18} /><p><b>Private by design</b><br />Contact details are never shown on public listings.</p></div>
          </div>
        </article>

        <aside className="detail-actions">
          {canAct && item.type === "found" && <ClaimForm item={item} onSubmit={(payload) => claimItem(id, payload)} />}
          {canAct && item.type === "lost" && <FoundReportForm onSubmit={(payload) => createFoundReport(id, payload)} />}
          <section className="action-card management-card">
            <div className="section-heading"><span className="icon-tile"><KeyRound size={18} /></span><div><p className="eyebrow">For the person who posted</p><h2>Manage listing</h2></div></div>
            <p className="muted-copy">Use the private code shown when you created this listing.</p>
            <form className="manage-form" onSubmit={useManageCode}>
              <label className="sr-only" htmlFor="manage-code">Manage code</label>
              <input autoComplete="off" id="manage-code" onChange={(event) => setTokenInput(event.target.value)} placeholder="Enter your manage code" value={tokenInput} />
              <button className="button button-outline" disabled={busy || !tokenInput.trim()} type="submit">{busy ? "Checking…" : "Unlock"}</button>
            </form>
            {manageError && <div className="notice error" role="alert">{manageError}</div>}
            {manageMessage && <div className="notice success" role="status">{manageMessage}</div>}
            {manageToken && (
              <div className="manage-actions">
                {item.type === "lost" && <button className="button button-outline button-wide" disabled={busy} onClick={viewReports} type="button">View finder reports</button>}
                {canAct && <button className="button button-dark button-wide" disabled={busy} onClick={markResolved} type="button">Mark as returned / resolved</button>}
                {reports && item.type === "lost" && (
                  <div className="private-reports">
                    <h3>Private finder reports</h3>
                    {reports.length === 0 ? <p>No reports yet.</p> : reports.map((report) => (
                      <article className="report-card" key={report.id}>
                        <time>{formatDate(report.created_at)}</time>
                        <p>{report.message}</p>
                        <a href={`mailto:${report.finder_contact}`}>{report.finder_contact}</a>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        </aside>
      </div>
    </main>
  );
}
