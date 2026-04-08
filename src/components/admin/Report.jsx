import { useEffect, useState } from "react";

const styles = `
  .rp-root {
    max-width: 680px;
    margin: 0 auto;
  }

  .rp-header {
    margin-bottom: 28px;
  }

  .rp-header h3 {
    font-family: 'Syne', sans-serif;
    font-size: 22px;
    font-weight: 700;
    color: #e8eaf6;
    margin-bottom: 4px;
  }

  .rp-header p {
    font-size: 13px;
    color: #6b7280;
  }

  /* ── STAT CARDS ── */
  .rp-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 28px;
  }

  .rp-card {
    background: #13162b;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 18px;
    padding: 24px 26px;
    position: relative;
    overflow: hidden;
    transition: transform 0.2s;
  }

  .rp-card:hover { transform: translateY(-2px); }

  .rp-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    border-radius: 18px 18px 0 0;
  }

  .rp-card.total::before    { background: linear-gradient(90deg, #7c3aed, #f43f8e); }
  .rp-card.pending::before  { background: linear-gradient(90deg, #f59e0b, #f97316); }
  .rp-card.resolved::before { background: linear-gradient(90deg, #22c55e, #16a34a); }
  .rp-card.feedback::before { background: linear-gradient(90deg, #38bdf8, #6366f1); }

  .rp-card-icon {
    font-size: 28px;
    display: block;
    margin-bottom: 14px;
  }

  .rp-card-num {
    font-family: 'Syne', sans-serif;
    font-size: 42px;
    font-weight: 800;
    line-height: 1;
    margin-bottom: 6px;
    color: #e8eaf6;
  }

  .rp-card.total    .rp-card-num { color: #c084fc; }
  .rp-card.pending  .rp-card-num { color: #fbbf24; }
  .rp-card.resolved .rp-card-num { color: #4ade80; }
  .rp-card.feedback .rp-card-num { color: #38bdf8; }

  .rp-card-label {
    font-size: 13px;
    color: #6b7280;
    font-weight: 500;
  }

  /* ── PROGRESS BAR ── */
  .rp-progress-section {
    background: #13162b;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 18px;
    padding: 24px 26px;
    margin-bottom: 24px;
  }

  .rp-progress-title {
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 700;
    color: #e8eaf6;
    margin-bottom: 18px;
  }

  .rp-progress-row {
    margin-bottom: 14px;
  }

  .rp-progress-top {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    color: #6b7280;
    margin-bottom: 6px;
  }

  .rp-bar-bg {
    height: 8px;
    background: #1a1e35;
    border-radius: 99px;
    overflow: hidden;
  }

  .rp-bar-fill {
    height: 100%;
    border-radius: 99px;
    transition: width 0.6s ease;
  }

  .rp-bar-fill.resolved { background: linear-gradient(90deg, #22c55e, #4ade80); }
  .rp-bar-fill.pending  { background: linear-gradient(90deg, #f59e0b, #fbbf24); }
  .rp-bar-fill.feedback { background: linear-gradient(90deg, #38bdf8, #818cf8); }

  /* ── BACK BUTTON ── */
  .rp-back-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 11px 22px;
    background: linear-gradient(135deg, #f43f8e, #7c3aed);
    border: none;
    border-radius: 12px;
    color: #fff;
    font-size: 14px;
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.15s;
  }

  .rp-back-btn:hover { opacity: 0.88; transform: translateY(-1px); }
`;

function Report({ goBack }) {
  const [total, setTotal] = useState(0);
  const [pending, setPending] = useState(0);
  const [resolved, setResolved] = useState(0);
  const [feedbackCount, setFeedbackCount] = useState(0);

  useEffect(() => {
    fetch("http://localhost:5000/complaints")
      .then((res) => res.json())
      .then((complaints) => {
        setTotal(complaints.length);
        setPending(complaints.filter((c) => c.status === "Pending").length);
        setResolved(complaints.filter((c) => c.status === "Resolved").length);
        setFeedbackCount(complaints.filter((c) => c.feedback).length);
      });
  }, []);

  const resolvedPct  = total ? Math.round((resolved  / total) * 100) : 0;
  const pendingPct   = total ? Math.round((pending   / total) * 100) : 0;
  const feedbackPct  = total ? Math.round((feedbackCount / total) * 100) : 0;

  return (
    <>
      <style>{styles}</style>
      <div className="rp-root">

        <div className="rp-header">
          <h3>📊 Complaint Report</h3>
          <p>Overview of all complaints and their current status</p>
        </div>

        {/* Stat Cards */}
        <div className="rp-grid">
          <div className="rp-card total">
            <span className="rp-card-icon">📋</span>
            <div className="rp-card-num">{total}</div>
            <div className="rp-card-label">Total Complaints</div>
          </div>

          <div className="rp-card pending">
            <span className="rp-card-icon">⏳</span>
            <div className="rp-card-num">{pending}</div>
            <div className="rp-card-label">Pending</div>
          </div>

          <div className="rp-card resolved">
            <span className="rp-card-icon">✅</span>
            <div className="rp-card-num">{resolved}</div>
            <div className="rp-card-label">Resolved</div>
          </div>

          <div className="rp-card feedback">
            <span className="rp-card-icon">💬</span>
            <div className="rp-card-num">{feedbackCount}</div>
            <div className="rp-card-label">Feedback Received</div>
          </div>
        </div>

        {/* Progress Bars */}
        <div className="rp-progress-section">
          <div className="rp-progress-title">Resolution Breakdown</div>

          <div className="rp-progress-row">
            <div className="rp-progress-top">
              <span>✅ Resolved</span>
              <span>{resolvedPct}%</span>
            </div>
            <div className="rp-bar-bg">
              <div className="rp-bar-fill resolved" style={{ width: `${resolvedPct}%` }} />
            </div>
          </div>

          <div className="rp-progress-row">
            <div className="rp-progress-top">
              <span>⏳ Pending</span>
              <span>{pendingPct}%</span>
            </div>
            <div className="rp-bar-bg">
              <div className="rp-bar-fill pending" style={{ width: `${pendingPct}%` }} />
            </div>
          </div>

          <div className="rp-progress-row">
            <div className="rp-progress-top">
              <span>💬 Feedback Rate</span>
              <span>{feedbackPct}%</span>
            </div>
            <div className="rp-bar-bg">
              <div className="rp-bar-fill feedback" style={{ width: `${feedbackPct}%` }} />
            </div>
          </div>
        </div>

        <button className="rp-back-btn" onClick={goBack}>
          ← Back to Dashboard
        </button>

      </div>
    </>
  );
}

export default Report;
