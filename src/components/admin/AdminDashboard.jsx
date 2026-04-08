import { useEffect, useState } from "react";
import Report from "./Report";
import AdminAnalytics from "./AdminAnalytics";
import Broadcast from "./Broadcast";
import StudentDirectory from "./StudentDirectory";
import "../../App.css";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@700;800&display=swap');

  :root {
    --bg: #0d0f1a;
    --surface: #13162b;
    --surface2: #1a1e35;
    --border: rgba(255,255,255,0.07);
    --accent: #f43f8e;
    --accent2: #7c3aed;
    --text: #e8eaf6;
    --muted: #6b7280;
    --green: #22c55e;
    --yellow: #f59e0b;
    --sidebar-w: 220px;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: var(--bg);
    font-family: 'DM Sans', sans-serif;
    color: var(--text);
  }

  .ad-root {
    display: flex;
    min-height: 100vh;
    background: var(--bg);
  }

  .ad-sidebar {
    width: var(--sidebar-w);
    background: var(--surface);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 0; left: 0; bottom: 0;
    z-index: 100;
  }

  .ad-sidebar::before {
    content: '';
    position: absolute;
    top: -80px; left: -80px;
    width: 220px; height: 220px;
    background: radial-gradient(circle, rgba(244,63,142,0.2), transparent 70%);
    pointer-events: none;
  }

  .ad-brand {
    padding: 26px 20px 18px;
    border-bottom: 1px solid var(--border);
  }

  .ad-brand-icon { font-size: 26px; display: block; margin-bottom: 8px; }

  .ad-brand-title {
    font-family: 'Syne', sans-serif;
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .ad-brand-sub {
    font-size: 11px;
    color: var(--muted);
    margin-top: 3px;
  }

  .ad-user-card {
    margin: 16px 14px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    border-radius: 14px;
    padding: 14px 16px;
    position: relative;
    overflow: hidden;
  }

  .ad-user-card::after {
    content: '';
    position: absolute;
    top: -20px; right: -20px;
    width: 80px; height: 80px;
    background: rgba(255,255,255,0.08);
    border-radius: 50%;
  }

  .ad-user-avatar {
    width: 36px; height: 36px;
    border-radius: 50%;
    background: rgba(255,255,255,0.2);
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
    margin-bottom: 10px;
  }

  .ad-user-name {
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 700;
    color: #fff;
  }

  .ad-user-role {
    font-size: 11px;
    color: rgba(255,255,255,0.75);
    margin-top: 2px;
  }

  .ad-nav {
    flex: 1;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .ad-nav-label {
    font-size: 10px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    padding: 8px 10px 4px;
    font-weight: 600;
  }

  .ad-nav-btn {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 14px;
    border-radius: 10px;
    border: none;
    background: transparent;
    color: var(--muted);
    font-size: 13.5px;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.2s;
    text-align: left;
    width: 100%;
    font-weight: 500;
  }

  .ad-nav-btn:hover { background: var(--surface2); color: var(--text); }

  .ad-nav-btn.active {
    background: linear-gradient(135deg, rgba(244,63,142,0.15), rgba(124,58,237,0.12));
    color: var(--accent);
    border: 1px solid rgba(244,63,142,0.2);
  }

  .ad-nav-icon { font-size: 16px; width: 20px; text-align: center; flex-shrink: 0; }

  .ad-sidebar-footer {
    padding: 12px 10px;
    border-top: 1px solid var(--border);
  }

  .ad-footer-btn {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 14px;
    border-radius: 10px;
    border: none;
    background: transparent;
    color: var(--muted);
    font-size: 13px;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.2s;
    width: 100%;
    text-align: left;
  }

  .ad-footer-btn:hover { background: rgba(244,63,142,0.1); color: var(--accent); }

  .ad-main {
    margin-left: var(--sidebar-w);
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  .ad-topbar {
    height: 62px;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 28px;
    position: sticky;
    top: 0;
    z-index: 50;
  }

  .ad-topbar-title {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 700;
  }

  .ad-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    margin-bottom: 28px;
  }

  .ad-stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 20px 22px;
    position: relative;
    overflow: hidden;
  }

  .ad-stat-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
  }

  .ad-stat-card.total::before   { background: linear-gradient(90deg, var(--accent2), var(--accent)); }
  .ad-stat-card.pending::before { background: linear-gradient(90deg, var(--yellow), #f97316); }
  .ad-stat-card.resolved::before { background: linear-gradient(90deg, var(--green), #16a34a); }

  .ad-stat-icon { font-size: 22px; margin-bottom: 10px; display: block; }

  .ad-stat-num {
    font-family: 'Syne', sans-serif;
    font-size: 30px;
    font-weight: 800;
    line-height: 1;
    margin-bottom: 4px;
  }

  .ad-stat-label { font-size: 12px; color: var(--muted); }

  .ad-page-content {
    padding: 28px;
    overflow-y: auto;
  }

  .ad-page-header { margin-bottom: 24px; }

  .ad-page-header h2 {
    font-family: 'Syne', sans-serif;
    font-size: 20px;
    font-weight: 700;
  }

  .ad-page-header p { color: var(--muted); font-size: 13px; margin-top: 4px; }

  .ad-complaint-list {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .ad-complaint-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 20px 22px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    transition: border-color 0.2s;
  }

  .ad-complaint-card:hover { border-color: rgba(244,63,142,0.25); }

  /* Suspicious card — yellow left border (AI) */
  .ad-complaint-card.suspicious {
    border-left: 3px solid #f59e0b;
  }

  /* SLA alert cards */
  .ad-complaint-card.sla-warn { border-color: rgba(245,158,11,0.4); background: rgba(245,158,11,0.03); }
  .ad-complaint-card.sla-crit { border-color: rgba(244,63,142,0.4); background: rgba(244,63,142,0.03); }

  .ad-complaint-info { flex: 1; }

  .ad-complaint-title {
    font-family: 'Syne', sans-serif;
    font-size: 15px;
    font-weight: 700;
    margin-bottom: 8px;
  }

  .ad-complaint-meta {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 10px;
  }

  .ad-meta-chip {
    font-size: 11px;
    padding: 3px 10px;
    border-radius: 20px;
    background: var(--surface2);
    color: var(--muted);
    border: 1px solid var(--border);
  }

  .ad-status-chip {
    font-size: 11px;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 20px;
  }

  .ad-status-chip.pending  { background: rgba(245,158,11,0.15); color: var(--yellow); border: 1px solid rgba(245,158,11,0.3); }
  .ad-status-chip.resolved { background: rgba(34,197,94,0.12);  color: var(--green);  border: 1px solid rgba(34,197,94,0.3); }

  /* SLA chips */
  .ad-sla-chip { font-size: 11px; font-weight: 600; padding: 3px 10px; border-radius: 20px; }
  .ad-sla-chip.warn { background: rgba(245,158,11,0.15); color: #fbbf24; border: 1px solid rgba(245,158,11,0.3); }
  .ad-sla-chip.crit { background: rgba(244,63,142,0.15); color: #f43f8e; border: 1px solid rgba(244,63,142,0.3); }

  /* AI badge */
  .ad-ai-badge { font-size: 11px; font-weight: 600; padding: 3px 10px; border-radius: 20px; }
  .ad-ai-badge.genuine    { background: rgba(34,197,94,0.12);  color: #22c55e; border: 1px solid rgba(34,197,94,0.3); }
  .ad-ai-badge.suspicious { background: rgba(245,158,11,0.15); color: #f59e0b; border: 1px solid rgba(245,158,11,0.4); }
  .ad-ai-badge.checking   { background: rgba(124,58,237,0.15); color: #a78bfa; border: 1px solid rgba(124,58,237,0.3); }

  /* AI reason box */
  .ad-ai-reason {
    margin-top: 8px;
    padding: 8px 12px;
    background: var(--surface2);
    border-radius: 8px;
    font-size: 12px;
    color: var(--muted);
    border-left: 3px solid #f59e0b;
    font-style: italic;
  }

  .ad-feedback-box {
    margin-top: 10px;
    padding: 10px 14px;
    background: var(--surface2);
    border-radius: 10px;
    font-size: 13px;
    color: var(--muted);
    border-left: 3px solid var(--accent);
    line-height: 1.6;
  }

  /* Buttons column on right */
  .ad-btn-col {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex-shrink: 0;
  }

  .ad-resolve-btn {
    padding: 9px 18px;
    background: linear-gradient(135deg, var(--green), #16a34a);
    border: none;
    border-radius: 10px;
    color: #fff;
    font-size: 13px;
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.15s;
    white-space: nowrap;
  }

  .ad-resolve-btn:hover { opacity: 0.88; transform: translateY(-1px); }

  /* Recheck button */
  .ad-recheck-btn {
    padding: 9px 18px;
    background: transparent;
    border: 1px solid rgba(124,58,237,0.5);
    border-radius: 10px;
    color: #a78bfa;
    font-size: 13px;
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    white-space: nowrap;
  }

  .ad-recheck-btn:hover { background: rgba(124,58,237,0.15); }
  .ad-recheck-btn:disabled { opacity: 0.5; cursor: not-allowed; }

  .ad-empty {
    text-align: center;
    padding: 60px 20px;
    color: var(--muted);
    font-size: 15px;
  }

  .ad-empty span { font-size: 40px; display: block; margin-bottom: 12px; }

  @media (max-width: 900px) {
    .ad-sidebar { display: none; }
    .ad-main { margin-left: 0; }
    .ad-stats { grid-template-columns: 1fr 1fr; }
  }
`;

/* ── Helpers ── */
function daysSince(dateStr) {
  if (!dateStr) return 0;
  const diff = Date.now() - new Date(dateStr).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

/* ── Single complaint card with AI badge, recheck, and SLA ── */
function ComplaintCard({ c, onResolve }) {
  const [aiStatus, setAiStatus]         = useState(c.ai_status || "Genuine");
  const [aiConfidence, setAiConfidence] = useState(c.ai_confidence || null);
  const [aiReason, setAiReason]         = useState(c.ai_reason || "");
  const [checking, setChecking]         = useState(false);

  const handleRecheck = async () => {
    setChecking(true);
    setAiStatus("Checking");
    try {
      const res  = await fetch(`http://localhost:5000/recheck/${c.id}`, { method: "POST" });
      const data = await res.json();
      setAiStatus(data.ai_check.ai_status);
      setAiConfidence(data.ai_check.ai_confidence);
      setAiReason(data.ai_check.ai_reason);
    } catch {
      setAiStatus(c.ai_status || "Genuine");
    } finally {
      setChecking(false);
    }
  };

  const isSuspicious = aiStatus === "Suspicious";
  const isPending    = c.status !== "Resolved";
  const days         = daysSince(c.created_at);
  const slaWarn      = isPending && days >= 2 && days < 4;
  const slaCrit      = isPending && days >= 4;

  // Combine suspicious + SLA class (suspicious takes visual priority on left border)
  const cardClass = [
    "ad-complaint-card",
    isSuspicious ? "suspicious" : slaCrit ? "sla-crit" : slaWarn ? "sla-warn" : "",
  ].filter(Boolean).join(" ");

  return (
    <div className={cardClass}>
      <div className="ad-complaint-info">
        <div className="ad-complaint-title">{c.title}</div>

        <div className="ad-complaint-meta">
          <span className="ad-meta-chip">📁 {c.category}</span>

          <span className={`ad-status-chip ${c.status === "Resolved" ? "resolved" : "pending"}`}>
            {c.status === "Resolved" ? "✅ Resolved" : "⏳ Pending"}
          </span>

          {/* SLA chips */}
          {slaCrit && <span className="ad-sla-chip crit">🚨 {days}d — Overdue!</span>}
          {slaWarn && <span className="ad-sla-chip warn">⚠️ {days}d — Due soon</span>}

          {/* AI badge */}
          <span className={`ad-ai-badge ${checking ? "checking" : isSuspicious ? "suspicious" : "genuine"}`}>
            {checking
              ? "🔄 Checking..."
              : isSuspicious
              ? `⚠ Suspicious${aiConfidence ? ` (${aiConfidence}%)` : ""}`
              : `✔ Genuine${aiConfidence ? ` (${aiConfidence}%)` : ""}`
            }
          </span>
        </div>

        {/* AI reason — only for suspicious */}
        {isSuspicious && aiReason && !checking && (
          <div className="ad-ai-reason">
            🤖 AI says: {aiReason}
          </div>
        )}

        {/* Complaint proof image */}
        {c.image && (
          <img
            src={c.image}
            alt="Complaint proof"
            style={{
              marginTop: "10px",
              width: "100%",
              maxHeight: "200px",
              objectFit: "cover",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.08)",
              cursor: "pointer",
            }}
            onClick={() => window.open(c.image, "_blank")}
            title="Click to view full image"
          />
        )}

        {c.feedback && (
          <div className="ad-feedback-box">
            ⭐ {c.rating} &nbsp;|&nbsp; 📝 {c.feedback}
          </div>
        )}
      </div>

      <div className="ad-btn-col">
        {/* Re-check AI */}
        <button
          className="ad-recheck-btn"
          onClick={handleRecheck}
          disabled={checking}
        >
          🔍 Re-check
        </button>

        {isPending && (
          <button className="ad-resolve-btn" onClick={() => onResolve(c.id)}>
            ✓ Mark Resolved
          </button>
        )}
      </div>
    </div>
  );
}

/* ── MAIN ADMIN DASHBOARD ── */
function AdminDashboard({ logout }) {
  const [complaints, setComplaints] = useState([]);
  const [page, setPage]             = useState("dashboard");

  const loadComplaints = () => {
    fetch("http://localhost:5000/complaints")
      .then((res) => res.json())
      .then((data) => setComplaints(data))
      .catch(() => alert("Error loading complaints"));
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const updateStatus = (id) => {
    fetch("http://localhost:5000/status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
     body: JSON.stringify({ id, status: "Resolved" }),
    })
      .then(() => loadComplaints())
      .catch(() => alert("Error updating status"));
  };

  const total    = complaints.length;
  const resolved = complaints.filter(c => c.status === "Resolved").length;
  const pending  = total - resolved;

  return (
    <>
      <style>{styles}</style>
      <div className="ad-root">

        {/* ── SIDEBAR ── */}
        <aside className="ad-sidebar">
          <div className="ad-brand">
            <span className="ad-brand-icon">🎓</span>
            <div className="ad-brand-title">College CMS</div>
            <div className="ad-brand-sub">Admin Panel</div>
          </div>

          <div className="ad-user-card">
            <div className="ad-user-avatar">🛡️</div>
            <div className="ad-user-name">Administrator</div>
            <div className="ad-user-role">Full Access</div>
          </div>

          <nav className="ad-nav">
            <div className="ad-nav-label">Complaints</div>
            <button
              className={`ad-nav-btn ${page === "dashboard" ? "active" : ""}`}
              onClick={() => setPage("dashboard")}
            >
              <span className="ad-nav-icon">📋</span> Complaints
            </button>
            <button
              className={`ad-nav-btn ${page === "report" ? "active" : ""}`}
              onClick={() => setPage("report")}
            >
              <span className="ad-nav-icon">📊</span> Report
            </button>

            <div className="ad-nav-label" style={{ marginTop: 8 }}>Tools</div>
            <button
              className={`ad-nav-btn ${page === "analytics" ? "active" : ""}`}
              onClick={() => setPage("analytics")}
            >
              <span className="ad-nav-icon">📈</span> Analytics
            </button>
            <button
              className={`ad-nav-btn ${page === "students" ? "active" : ""}`}
              onClick={() => setPage("students")}
            >
              <span className="ad-nav-icon">👥</span> Students
            </button>
            <button
              className={`ad-nav-btn ${page === "broadcast" ? "active" : ""}`}
              onClick={() => setPage("broadcast")}
            >
              <span className="ad-nav-icon">📣</span> Broadcast
            </button>
          </nav>

          <div className="ad-sidebar-footer">
            <button className="ad-footer-btn" onClick={logout}>
              <span className="ad-nav-icon">🚪</span> Logout
            </button>
          </div>
        </aside>

        {/* ── MAIN ── */}
        <div className="ad-main">
          <div className="ad-topbar">
            <div className="ad-topbar-title">🎓 College Complaint Management System</div>
          </div>

          <div className="ad-page-content">

            {/* ── COMPLAINTS PAGE ── */}
            {page === "dashboard" && (
              <>
                <div className="ad-page-header">
                  <h2>Admin Dashboard</h2>
                  <p>Manage and resolve student complaints</p>
                </div>

                <div className="ad-stats">
                  <div className="ad-stat-card total">
                    <span className="ad-stat-icon">📋</span>
                    <div className="ad-stat-num">{total}</div>
                    <div className="ad-stat-label">Total Complaints</div>
                  </div>
                  <div className="ad-stat-card pending">
                    <span className="ad-stat-icon">⏳</span>
                    <div className="ad-stat-num">{pending}</div>
                    <div className="ad-stat-label">Pending</div>
                  </div>
                  <div className="ad-stat-card resolved">
                    <span className="ad-stat-icon">✅</span>
                    <div className="ad-stat-num">{resolved}</div>
                    <div className="ad-stat-label">Resolved</div>
                  </div>
                </div>

                {complaints.length === 0 ? (
                  <div className="ad-empty">
                    <span>📭</span>
                    No complaints available
                  </div>
                ) : (
                  <div className="ad-complaint-list">
                    {complaints.map((c) => (
                      <ComplaintCard key={c.id} c={c} onResolve={updateStatus} />
                    ))}
                  </div>
                )}
              </>
            )}

            {page === "report"    && <Report goBack={() => setPage("dashboard")} />}
            {page === "analytics" && <AdminAnalytics />}
            {page === "students"  && <StudentDirectory />}
            {page === "broadcast" && <Broadcast />}

          </div>
        </div>

      </div>
    </>
  );
}

export default AdminDashboard;
