import { useEffect, useState } from "react";

const styles = `
  .cl-root {}

  .cl-page-title {
    font-family: 'Syne', sans-serif;
    font-size: 16px;
    font-weight: 700;
    color: #e8eaf6;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .cl-empty {
    text-align: center;
    padding: 60px 20px;
    color: #6b7280;
    font-size: 15px;
  }

  .cl-empty span { font-size: 40px; display: block; margin-bottom: 12px; }

  .cl-card {
    background: #13162b;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 16px;
    padding: 18px 20px;
    margin-bottom: 14px;
    transition: border-color 0.2s;
  }

  .cl-card:hover { border-color: rgba(244,63,142,0.2); }

  .cl-card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
    gap: 12px;
  }

  .cl-card-title {
    font-family: 'Syne', sans-serif;
    font-size: 15px;
    font-weight: 700;
    color: #e8eaf6;
  }

  .cl-status {
    font-size: 11px;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 20px;
    flex-shrink: 0;
  }

  .cl-status.resolved {
    background: rgba(34,197,94,0.12);
    color: #4ade80;
    border: 1px solid rgba(34,197,94,0.25);
  }

  .cl-status.pending {
    background: rgba(245,158,11,0.12);
    color: #fbbf24;
    border: 1px solid rgba(245,158,11,0.25);
  }

  .cl-category {
    font-size: 12px;
    color: #6b7280;
    margin-bottom: 14px;
  }

  .cl-category span {
    background: #1a1e35;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 6px;
    padding: 2px 8px;
    color: #9ca3af;
    font-size: 12px;
  }

  .cl-complaint-img {
    width: 100%;
    max-height: 200px;
    object-fit: cover;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.08);
    margin-bottom: 14px;
    cursor: pointer;
    transition: opacity 0.2s;
  }

  .cl-complaint-img:hover { opacity: 0.85; }

  .cl-img-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.85);
    z-index: 999;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .cl-img-overlay img {
    max-width: 90vw;
    max-height: 90vh;
    border-radius: 12px;
    box-shadow: 0 0 40px rgba(0,0,0,0.6);
  }

  .cl-img-overlay-close {
    position: absolute;
    top: 20px;
    right: 24px;
    background: rgba(255,255,255,0.1);
    border: none;
    color: #fff;
    font-size: 22px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .cl-card-actions {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .cl-btn-timeline {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 14px;
    background: #1a1e35;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 8px;
    color: #9ca3af;
    font-size: 12.5px;
    font-family: 'DM Sans', sans-serif;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
  }

  .cl-btn-timeline:hover {
    background: #222640;
    color: #e8eaf6;
    border-color: rgba(255,255,255,0.15);
    transform: translateY(-1px);
  }

  .cl-btn-feedback {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 14px;
    background: linear-gradient(135deg, rgba(244,63,142,0.15), rgba(124,58,237,0.12));
    border: 1px solid rgba(244,63,142,0.25);
    border-radius: 8px;
    color: #f43f8e;
    font-size: 12.5px;
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
  }

  .cl-btn-feedback:hover {
    background: linear-gradient(135deg, rgba(244,63,142,0.25), rgba(124,58,237,0.2));
    transform: translateY(-1px);
  }

  .cl-feedback-box {
    margin-top: 14px;
    padding: 12px 14px;
    background: #1a1e35;
    border-radius: 10px;
    border-left: 3px solid #f43f8e;
    font-size: 13px;
    color: #9ca3af;
    line-height: 1.7;
  }
`;

function ComplaintList({ openFeedback = () => {}, openTimeline = () => {} }) {
  const [complaints, setComplaints] = useState([]);
  const [fullImg, setFullImg] = useState(null);
  const user = JSON.parse(localStorage.getItem("user"));

  const loadComplaints = () => {
    fetch(`http://localhost:5000/complaints/user/${user.id}`)
      .then((res) => res.json())
      .then((data) => setComplaints(data))
      .catch(() => alert("Failed to load complaints"));
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  // Case-insensitive resolved check
  const isResolved = (status) =>
    typeof status === "string" && status.toLowerCase() === "resolved";

  // Show feedback button if resolved AND no feedback yet
  // feedback field might be null, undefined, or empty string — all treated as "no feedback"
  const hasFeedback = (c) =>
    c.feedback && c.feedback.toString().trim() !== "";

  return (
    <>
      <style>{styles}</style>
      <div className="cl-root">

        <div className="cl-page-title">📋 My Complaints</div>

        {fullImg && (
          <div className="cl-img-overlay" onClick={() => setFullImg(null)}>
            <button className="cl-img-overlay-close">✕</button>
            <img src={fullImg} alt="Full view" onClick={(e) => e.stopPropagation()} />
          </div>
        )}

        {complaints.length === 0 ? (
          <div className="cl-empty">
            <span>📭</span>
            No complaints yet
          </div>
        ) : (
          complaints.map((c) => (
            <div key={c.id} className="cl-card">

              <div className="cl-card-header">
                <div className="cl-card-title">📌 {c.title}</div>
                <span className={`cl-status ${isResolved(c.status) ? "resolved" : "pending"}`}>
                  {isResolved(c.status) ? "✅ Resolved" : "⏳ Pending"}
                </span>
              </div>

              <div className="cl-category">
                📁 <span>{c.category}</span>
              </div>

              {c.image && (
                <img
                  src={c.image}
                  alt="Complaint proof"
                  className="cl-complaint-img"
                  onClick={() => setFullImg(c.image)}
                  title="Click to enlarge"
                />
              )}

              <div className="cl-card-actions">
                <button className="cl-btn-timeline" onClick={() => openTimeline(c)}>
                  🕒 Timeline
                </button>

                {/* Show feedback button if resolved and no feedback submitted yet */}
                {isResolved(c.status) && !hasFeedback(c) && (
                  <button className="cl-btn-feedback" onClick={() => openFeedback(c)}>
                    ✍️ Give Feedback
                  </button>
                )}
              </div>

              {hasFeedback(c) && (
                <div className="cl-feedback-box">
                  ⭐ <b>Rating:</b> {c.rating} <br />
                  📝 <b>Feedback:</b> {c.feedback}
                </div>
              )}

            </div>
          ))
        )}
      </div>
    </>
  );
}

export default ComplaintList;
