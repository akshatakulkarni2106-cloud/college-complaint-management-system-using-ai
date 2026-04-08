import { useEffect, useState } from "react";

const styles = `
  .sdir-root { max-width: 860px; }

  .sdir-header { margin-bottom: 24px; }
  .sdir-header h2 { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700; color: var(--text); }
  .sdir-header p  { color: var(--muted); font-size: 13px; margin-top: 4px; }

  .sdir-search-bar {
    width: 100%;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 12px 16px;
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    outline: none;
    margin-bottom: 20px;
    transition: border-color 0.2s;
  }
  .sdir-search-bar:focus { border-color: rgba(244,63,142,0.4); }

  .sdir-stats-row {
    display: flex;
    gap: 12px;
    margin-bottom: 20px;
  }

  .sdir-stat {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 14px 20px;
    flex: 1;
    text-align: center;
  }
  .sdir-stat-num {
    font-family: 'Syne', sans-serif;
    font-size: 24px;
    font-weight: 800;
  }
  .sdir-stat-num.pink   { color: var(--accent); }
  .sdir-stat-num.purple { color: #a78bfa; }
  .sdir-stat-num.green  { color: #22c55e; }
  .sdir-stat-label { font-size: 11px; color: var(--muted); margin-top: 3px; }

  .sdir-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 14px;
  }

  .sdir-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 18px 20px;
    cursor: pointer;
    transition: border-color 0.2s, transform 0.15s;
    position: relative;
    overflow: hidden;
  }
  .sdir-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--accent2), var(--accent));
    opacity: 0;
    transition: opacity 0.2s;
  }
  .sdir-card:hover { border-color: rgba(244,63,142,0.3); transform: translateY(-2px); }
  .sdir-card:hover::before { opacity: 1; }

  .sdir-card-top {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
  }

  .sdir-avatar {
    width: 42px; height: 42px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--accent2), var(--accent));
    display: flex; align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif;
    font-size: 16px;
    font-weight: 700;
    color: #fff;
    flex-shrink: 0;
  }

  .sdir-name {
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 700;
  }

  .sdir-email {
    font-size: 11px;
    color: var(--muted);
    margin-top: 2px;
    word-break: break-all;
  }

  .sdir-chips {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .sdir-chip {
    font-size: 11px;
    padding: 3px 10px;
    border-radius: 20px;
    background: var(--surface2);
    color: var(--muted);
    border: 1px solid var(--border);
  }
  .sdir-chip.complaints { color: #a78bfa; border-color: rgba(124,58,237,0.3); background: rgba(124,58,237,0.1); }
  .sdir-chip.resolved   { color: #22c55e; border-color: rgba(34,197,94,0.3);  background: rgba(34,197,94,0.08); }
  .sdir-chip.pending    { color: var(--yellow); border-color: rgba(245,158,11,0.3); background: rgba(245,158,11,0.08); }

  /* ── Modal overlay ── */
  .sdir-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.6);
    backdrop-filter: blur(4px);
    z-index: 200;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  .sdir-modal {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    width: 100%;
    max-width: 560px;
    max-height: 80vh;
    overflow-y: auto;
    padding: 28px;
    position: relative;
  }

  .sdir-modal-close {
    position: absolute;
    top: 16px; right: 16px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 8px;
    color: var(--muted);
    font-size: 18px;
    width: 32px; height: 32px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.2s;
  }
  .sdir-modal-close:hover { color: var(--accent); border-color: rgba(244,63,142,0.3); }

  .sdir-modal-top {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 20px;
  }

  .sdir-modal-avatar {
    width: 56px; height: 56px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--accent2), var(--accent));
    display: flex; align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif;
    font-size: 22px;
    font-weight: 700;
    color: #fff;
    flex-shrink: 0;
  }

  .sdir-modal-name {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 700;
  }
  .sdir-modal-email { font-size: 13px; color: var(--muted); margin-top: 3px; }

  .sdir-modal-section {
    margin-bottom: 18px;
  }
  .sdir-modal-section-title {
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--muted);
    margin-bottom: 10px;
  }

  .sdir-complaint-row {
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 12px 14px;
    margin-bottom: 8px;
  }
  .sdir-complaint-row-title {
    font-weight: 600;
    font-size: 13px;
    margin-bottom: 4px;
  }
  .sdir-complaint-row-meta {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    font-size: 11px;
    color: var(--muted);
  }

  .sdir-empty {
    text-align: center;
    padding: 60px 20px;
    color: var(--muted);
    font-size: 15px;
  }
  .sdir-empty span { font-size: 40px; display: block; margin-bottom: 12px; }

  .sdir-loading {
    text-align: center;
    padding: 40px;
    color: var(--muted);
  }
`;

function getInitials(name = "") {
  return name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
}

export default function StudentDirectory() {
  const [students,   setStudents]   = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [search,     setSearch]     = useState("");
  const [loading,    setLoading]    = useState(true);
  const [selected,   setSelected]   = useState(null); // selected student for modal

  useEffect(() => {
    Promise.all([
      fetch("http://localhost:5000/students").then(r => r.json()),
      fetch("http://localhost:5000/complaints").then(r => r.json()),
    ])
      .then(([s, c]) => {
        setStudents(s);
        setComplaints(c);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  // Per-student complaint stats
  const studentComplaints = (studentId) =>
    complaints.filter(c => c.user_id === studentId);

  const totalComplaints  = complaints.length;
  const totalResolved    = complaints.filter(c => c.status === "Resolved").length;
  const totalPending     = totalComplaints - totalResolved;

  return (
    <>
      <style>{styles}</style>
      <div className="sdir-root">

        <div className="sdir-header">
          <h2>👥 Student Directory</h2>
          <p>All registered students and their complaint history</p>
        </div>

        {/* Stats row */}
        <div className="sdir-stats-row">
          <div className="sdir-stat">
            <div className="sdir-stat-num pink">{students.length}</div>
            <div className="sdir-stat-label">Total Students</div>
          </div>
          <div className="sdir-stat">
            <div className="sdir-stat-num purple">{totalComplaints}</div>
            <div className="sdir-stat-label">Total Complaints</div>
          </div>
          <div className="sdir-stat">
            <div className="sdir-stat-num green">{totalResolved}</div>
            <div className="sdir-stat-label">Resolved</div>
          </div>
          <div className="sdir-stat">
            <div className="sdir-stat-num" style={{ color: "var(--yellow)" }}>{totalPending}</div>
            <div className="sdir-stat-label">Pending</div>
          </div>
        </div>

        {/* Search */}
        <input
          className="sdir-search-bar"
          placeholder="🔍  Search by name or email…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        {loading ? (
          <div className="sdir-loading">Loading students…</div>
        ) : filtered.length === 0 ? (
          <div className="sdir-empty">
            <span>👤</span>
            No students found
          </div>
        ) : (
          <div className="sdir-grid">
            {filtered.map(s => {
              const sc       = studentComplaints(s.id);
              const resolved = sc.filter(c => c.status === "Resolved").length;
              const pending  = sc.length - resolved;
              return (
                <div key={s.id} className="sdir-card" onClick={() => setSelected(s)}>
                  <div className="sdir-card-top">
                    <div className="sdir-avatar">{getInitials(s.name)}</div>
                    <div>
                      <div className="sdir-name">{s.name}</div>
                      <div className="sdir-email">{s.email}</div>
                    </div>
                  </div>
                  <div className="sdir-chips">
                    <span className="sdir-chip complaints">📋 {sc.length} complaints</span>
                    {resolved > 0 && <span className="sdir-chip resolved">✅ {resolved} resolved</span>}
                    {pending  > 0 && <span className="sdir-chip pending">⏳ {pending} pending</span>}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Student Detail Modal ── */}
        {selected && (() => {
          const sc       = studentComplaints(selected.id);
          const resolved = sc.filter(c => c.status === "Resolved").length;
          const pending  = sc.length - resolved;
          return (
            <div className="sdir-overlay" onClick={() => setSelected(null)}>
              <div className="sdir-modal" onClick={e => e.stopPropagation()}>
                <button className="sdir-modal-close" onClick={() => setSelected(null)}>✕</button>

                <div className="sdir-modal-top">
                  <div className="sdir-modal-avatar">{getInitials(selected.name)}</div>
                  <div>
                    <div className="sdir-modal-name">{selected.name}</div>
                    <div className="sdir-modal-email">{selected.email}</div>
                  </div>
                </div>

                {/* Summary chips */}
                <div className="sdir-chips" style={{ marginBottom: 20 }}>
                  <span className="sdir-chip complaints">📋 {sc.length} total</span>
                  <span className="sdir-chip resolved">✅ {resolved} resolved</span>
                  <span className="sdir-chip pending">⏳ {pending} pending</span>
                </div>

                <div className="sdir-modal-section">
                  <div className="sdir-modal-section-title">Complaint History</div>
                  {sc.length === 0 ? (
                    <div style={{ color: "var(--muted)", fontSize: 13 }}>No complaints filed yet.</div>
                  ) : (
                    sc.map(c => (
                      <div key={c.id} className="sdir-complaint-row">
                        <div className="sdir-complaint-row-title">{c.title}</div>
                        <div className="sdir-complaint-row-meta">
                          <span>📁 {c.category}</span>
                          <span>{c.status === "Resolved" ? "✅ Resolved" : "⏳ Pending"}</span>
                          {c.created_at && (
                            <span>🗓 {new Date(c.created_at).toLocaleDateString()}</span>
                          )}
                          {c.ai_status && (
                            <span style={{ color: c.ai_status === "Suspicious" ? "#f59e0b" : "#22c55e" }}>
                              {c.ai_status === "Suspicious" ? "⚠ Suspicious" : "✔ Genuine"}
                            </span>
                          )}
                        </div>
                        {c.feedback && (
                          <div style={{ marginTop: 6, fontSize: 12, color: "var(--muted)", fontStyle: "italic" }}>
                            ⭐ {c.rating} — {c.feedback}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          );
        })()}

      </div>
    </>
  );
}
