import { useState } from "react";

const styles = `
  .bc-root { max-width: 680px; }

  .bc-header { margin-bottom: 24px; }
  .bc-header h2 { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700; color: var(--text); }
  .bc-header p  { color: var(--muted); font-size: 13px; margin-top: 4px; }

  .bc-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 24px 26px;
    display: flex;
    flex-direction: column;
    gap: 18px;
    margin-bottom: 28px;
  }

  .bc-field { display: flex; flex-direction: column; gap: 6px; }

  .bc-label {
    font-size: 12px;
    font-weight: 600;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  .bc-input, .bc-textarea, .bc-select {
    width: 100%;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 10px;
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    padding: 11px 14px;
    outline: none;
    transition: border-color 0.2s;
  }
  .bc-input:focus, .bc-textarea:focus, .bc-select:focus {
    border-color: rgba(244,63,142,0.4);
  }
  .bc-textarea { min-height: 130px; resize: none; }
  .bc-select   { cursor: pointer; }

  .bc-send-btn {
    padding: 12px 28px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    border: none;
    border-radius: 10px;
    color: #fff;
    font-size: 14px;
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.15s;
    align-self: flex-start;
  }
  .bc-send-btn:hover    { opacity: 0.88; transform: translateY(-1px); }
  .bc-send-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

  .bc-toast {
    padding: 12px 16px;
    border-radius: 10px;
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 20px;
  }
  .bc-toast.success { background: rgba(34,197,94,0.12);  color: #22c55e; border: 1px solid rgba(34,197,94,0.3); }
  .bc-toast.error   { background: rgba(244,63,142,0.12); color: #f43f8e; border: 1px solid rgba(244,63,142,0.3); }

  .bc-history-title {
    font-family: 'Syne', sans-serif;
    font-size: 16px;
    font-weight: 700;
    margin-bottom: 14px;
  }

  .bc-history-list { display: flex; flex-direction: column; gap: 10px; }

  .bc-hist-item {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 14px 18px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
  }
  .bc-hist-subject { font-weight: 600; font-size: 14px; margin-bottom: 4px; }
  .bc-hist-meta    { font-size: 12px; color: var(--muted); display: flex; gap: 10px; flex-wrap: wrap; }

  .bc-hist-badge {
    font-size: 11px;
    padding: 3px 10px;
    border-radius: 20px;
    background: rgba(244,63,142,0.1);
    color: var(--accent);
    border: 1px solid rgba(244,63,142,0.2);
    flex-shrink: 0;
    height: fit-content;
  }

  .bc-empty {
    text-align: center;
    padding: 30px;
    color: var(--muted);
    font-size: 13px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
  }
`;

export default function Broadcast() {
  const [subject,  setSubject]  = useState("");
  const [message,  setMessage]  = useState("");
  const [audience, setAudience] = useState("all");
  const [sending,  setSending]  = useState(false);
  const [toast,    setToast]    = useState(null);
  const [history,  setHistory]  = useState([]);

  const handleSend = async () => {
    if (!subject.trim() || !message.trim()) {
      setToast({ type: "error", text: "❌ Please fill in both subject and message." });
      setTimeout(() => setToast(null), 3000);
      return;
    }
    setSending(true);
    setToast(null);
    try {
      const res = await fetch("http://localhost:5000/broadcast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, message, audience }),
      });
      if (!res.ok) throw new Error();
      const audienceLabel =
        audience === "all"      ? "All Students" :
        audience === "pending"  ? "Students w/ Pending Complaints" :
                                  "Students w/ Resolved Complaints";
      setToast({ type: "success", text: `✅ Broadcast sent to ${audienceLabel}!` });
      setHistory(prev => [{
        subject,
        audience: audienceLabel,
        sentAt: new Date().toLocaleString(),
      }, ...prev]);
      setSubject("");
      setMessage("");
    } catch {
      setToast({ type: "error", text: "❌ Failed to send. Is the server running?" });
    } finally {
      setSending(false);
      setTimeout(() => setToast(null), 4000);
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="bc-root">

        <div className="bc-header">
          <h2>📣 Broadcast Message</h2>
          <p>Send announcements directly to students via the system</p>
        </div>

        {toast && (
          <div className={`bc-toast ${toast.type}`}>{toast.text}</div>
        )}

        <div className="bc-card">
          <div className="bc-field">
            <label className="bc-label">Audience</label>
            <select className="bc-select" value={audience} onChange={e => setAudience(e.target.value)}>
              <option value="all">👥 All Students</option>
              <option value="pending">⏳ Students with Pending Complaints</option>
              <option value="resolved">✅ Students with Resolved Complaints</option>
            </select>
          </div>

          <div className="bc-field">
            <label className="bc-label">Subject</label>
            <input
              className="bc-input"
              placeholder="e.g. Maintenance scheduled this weekend…"
              value={subject}
              onChange={e => setSubject(e.target.value)}
            />
          </div>

          <div className="bc-field">
            <label className="bc-label">Message</label>
            <textarea
              className="bc-textarea"
              placeholder="Write your announcement here…"
              value={message}
              onChange={e => setMessage(e.target.value)}
            />
          </div>

          <button
            className="bc-send-btn"
            onClick={handleSend}
            disabled={sending}
          >
            {sending ? "📤 Sending…" : "📣 Send Broadcast"}
          </button>
        </div>

        <div className="bc-history-title">📬 Sent History</div>
        {history.length === 0 ? (
          <div className="bc-empty">No broadcasts sent yet this session.</div>
        ) : (
          <div className="bc-history-list">
            {history.map((h, i) => (
              <div key={i} className="bc-hist-item">
                <div>
                  <div className="bc-hist-subject">{h.subject}</div>
                  <div className="bc-hist-meta">
                    <span>👥 {h.audience}</span>
                    <span>🕐 {h.sentAt}</span>
                  </div>
                </div>
                <span className="bc-hist-badge">Sent</span>
              </div>
            ))}
          </div>
        )}

      </div>
    </>
  );
}
