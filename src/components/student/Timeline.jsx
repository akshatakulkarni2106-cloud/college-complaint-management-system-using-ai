const styles = `
  .tl-root {
    max-width: 580px;
  }

  .tl-header {
    margin-bottom: 28px;
  }

  .tl-header h3 {
    font-family: 'Syne', sans-serif;
    font-size: 20px;
    font-weight: 700;
    color: #e8eaf6;
    margin-bottom: 4px;
  }

  .tl-header p {
    font-size: 13px;
    color: #6b7280;
  }

  /* ── COMPLAINT INFO CARD ── */
  .tl-info-card {
    background: #13162b;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 16px;
    padding: 20px 22px;
    margin-bottom: 28px;
  }

  .tl-info-title {
    font-family: 'Syne', sans-serif;
    font-size: 16px;
    font-weight: 700;
    color: #e8eaf6;
    margin-bottom: 8px;
  }

  .tl-info-meta {
    font-size: 13px;
    color: #6b7280;
  }

  /* ── TIMELINE ── */
  .tl-track {
    display: flex;
    flex-direction: column;
    gap: 0;
    margin-bottom: 28px;
    padding-left: 8px;
  }

  .tl-step {
    display: flex;
    gap: 18px;
    position: relative;
  }

  /* Vertical line between steps */
  .tl-step:not(:last-child) .tl-line {
    position: absolute;
    left: 15px;
    top: 36px;
    bottom: -10px;
    width: 2px;
    background: rgba(255,255,255,0.07);
  }

  .tl-step.done:not(:last-child) .tl-line {
    background: linear-gradient(180deg, #f43f8e, rgba(244,63,142,0.1));
  }

  .tl-dot-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex-shrink: 0;
  }

  .tl-dot {
    width: 32px; height: 32px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 14px;
    flex-shrink: 0;
    border: 2px solid rgba(255,255,255,0.08);
    background: #1a1e35;
    position: relative;
    z-index: 1;
  }

  .tl-step.done .tl-dot {
    background: linear-gradient(135deg, #f43f8e, #7c3aed);
    border-color: transparent;
    box-shadow: 0 0 16px rgba(244,63,142,0.35);
  }

  .tl-step.pending .tl-dot {
    background: #1a1e35;
    border-color: rgba(255,255,255,0.12);
  }

  .tl-content {
    padding: 4px 0 28px;
    flex: 1;
  }

  .tl-step-label {
    font-size: 14px;
    font-weight: 600;
    color: #e8eaf6;
    margin-bottom: 3px;
  }

  .tl-step.pending .tl-step-label {
    color: #6b7280;
  }

  .tl-step-time {
    font-size: 12px;
    color: #6b7280;
  }

  .tl-step-badge {
    display: inline-block;
    margin-top: 6px;
    font-size: 11px;
    padding: 2px 10px;
    border-radius: 20px;
    font-weight: 600;
  }

  .tl-step-badge.done {
    background: rgba(34,197,94,0.12);
    color: #4ade80;
    border: 1px solid rgba(34,197,94,0.25);
  }

  .tl-step-badge.waiting {
    background: rgba(107,114,128,0.12);
    color: #6b7280;
    border: 1px solid rgba(107,114,128,0.2);
  }

  /* ── BACK BUTTON ── */
  .tl-back-btn {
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

  .tl-back-btn:hover { opacity: 0.88; transform: translateY(-1px); }
`;

function Timeline({ complaint, goBack }) {
  const isResolved = complaint.status === "Resolved";

  return (
    <>
      <style>{styles}</style>
      <div className="tl-root">

        <div className="tl-header">
          <h3>🕒 Complaint Timeline</h3>
          <p>Track the progress of your complaint</p>
        </div>

        {/* Complaint Info */}
        <div className="tl-info-card">
          <div className="tl-info-title">{complaint.title || "Complaint"}</div>
          <div className="tl-info-meta">📁 {complaint.category} &nbsp;|&nbsp; 🆔 #{complaint.id}</div>
        </div>

        {/* Timeline Steps */}
        <div className="tl-track">

          {/* Step 1 - Raised */}
          <div className="tl-step done">
            <div className="tl-dot-wrap">
              <div className="tl-dot">📌</div>
              <div className="tl-line" />
            </div>
            <div className="tl-content">
              <div className="tl-step-label">Complaint Raised</div>
              <div className="tl-step-time">{complaint.created_at}</div>
              <span className="tl-step-badge done">Submitted</span>
            </div>
          </div>

          {/* Step 2 - Under Review */}
          <div className="tl-step done">
            <div className="tl-dot-wrap">
              <div className="tl-dot">🔍</div>
              <div className="tl-line" />
            </div>
            <div className="tl-content">
              <div className="tl-step-label">Under Review</div>
              <div className="tl-step-time">Admin reviewing your complaint</div>
              <span className="tl-step-badge done">In Progress</span>
            </div>
          </div>

          {/* Step 3 - Resolved */}
          <div className={`tl-step ${isResolved ? "done" : "pending"}`}>
            <div className="tl-dot-wrap">
              <div className="tl-dot">{isResolved ? "✅" : "⏳"}</div>
            </div>
            <div className="tl-content">
              <div className="tl-step-label">
                {isResolved ? "Complaint Resolved" : "Awaiting Resolution"}
              </div>
              <div className="tl-step-time">
                {isResolved ? "Your issue has been resolved" : "Pending admin action"}
              </div>
              <span className={`tl-step-badge ${isResolved ? "done" : "waiting"}`}>
                {isResolved ? "Resolved ✓" : "Pending"}
              </span>
            </div>
          </div>

        </div>

        <button className="tl-back-btn" onClick={goBack}>
          ← Back
        </button>

      </div>
    </>
  );
}

export default Timeline;
