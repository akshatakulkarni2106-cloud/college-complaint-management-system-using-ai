import { useState } from "react";

const styles = `
  .fb-root {
    max-width: 520px;
  }

  .fb-header {
    margin-bottom: 28px;
  }

  .fb-header h3 {
    font-family: 'Syne', sans-serif;
    font-size: 20px;
    font-weight: 700;
    color: #e8eaf6;
    margin-bottom: 4px;
  }

  .fb-header p {
    font-size: 13px;
    color: #6b7280;
  }

  .fb-complaint-chip {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: #1a1e35;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 10px;
    padding: 8px 14px;
    font-size: 13px;
    color: #9ca3af;
    margin-bottom: 28px;
  }

  .fb-label {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #6b7280;
    margin-bottom: 10px;
    display: block;
  }

  .fb-stars {
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
  }

  .fb-star {
    font-size: 28px;
    cursor: pointer;
    transition: transform 0.15s;
    filter: grayscale(1) opacity(0.4);
    background: none;
    border: none;
    padding: 0;
    line-height: 1;
  }

  .fb-star:hover,
  .fb-star.active {
    filter: grayscale(0) opacity(1);
    transform: scale(1.2);
  }

  .fb-star-hint {
    font-size: 12px;
    color: #6b7280;
    margin-top: -16px;
    margin-bottom: 20px;
    min-height: 18px;
  }

  .fb-textarea-wrap {
    margin-bottom: 24px;
  }

  .fb-textarea {
    width: 100%;
    padding: 12px 14px;
    background: #1a1e35;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    color: #e8eaf6;
    font-size: 14px;
    font-family: 'DM Sans', sans-serif;
    outline: none;
    resize: vertical;
    min-height: 100px;
    transition: border 0.2s;
    box-sizing: border-box;
  }

  .fb-textarea::placeholder { color: #6b7280; }
  .fb-textarea:focus {
    border-color: rgba(244,63,142,0.4);
    box-shadow: 0 0 0 3px rgba(244,63,142,0.08);
  }

  .fb-actions {
    display: flex;
    gap: 10px;
  }

  .fb-submit-btn {
    flex: 1;
    padding: 12px;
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

  .fb-submit-btn:hover { opacity: 0.88; transform: translateY(-1px); }
  .fb-submit-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

  .fb-back-btn {
    padding: 12px 22px;
    background: #1a1e35;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    color: #9ca3af;
    font-size: 14px;
    font-family: 'DM Sans', sans-serif;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
  }

  .fb-back-btn:hover {
    background: #222640;
    color: #e8eaf6;
    transform: translateY(-1px);
  }

  .fb-error {
    background: rgba(244,63,142,0.1);
    border: 1px solid rgba(244,63,142,0.25);
    border-radius: 10px;
    padding: 10px 14px;
    font-size: 13px;
    color: #f43f8e;
    margin-bottom: 16px;
  }
`;

const STAR_LABELS = ["", "Poor", "Fair", "Good", "Great", "Excellent"];

function Feedback({ complaint, goBack }) {
  const [rating, setRating] = useState(0);       // numeric 1-5
  const [comment, setComment] = useState("");
  const [hovered, setHovered] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submitFeedback = () => {
    setError("");

    if (!rating) {
      setError("Please select a star rating before submitting.");
      return;
    }
    if (!comment.trim()) {
      setError("Please write a comment before submitting.");
      return;
    }

    setLoading(true);

    fetch("http://localhost:5000/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        complaint_id: complaint.id,   // use complaint_id to match common backend conventions
        id: complaint.id,             // also send id as fallback
        rating: rating,               // numeric value (1-5)
        comment: comment.trim(),
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);
        return res.json();
      })
      .then((data) => {
        alert(data.message || "Feedback submitted successfully!");
        goBack();
      })
      .catch((err) => {
        console.error("Feedback error:", err);
        setError("Failed to submit feedback. Please try again.");
      })
      .finally(() => setLoading(false));
  };

  const display = hovered || rating;

  return (
    <>
      <style>{styles}</style>
      <div className="fb-root">

        <div className="fb-header">
          <h3>📝 Give Feedback</h3>
          <p>Let us know how your complaint was handled</p>
        </div>

        {complaint?.title && (
          <div className="fb-complaint-chip">
            📋 {complaint.title}
          </div>
        )}

        {/* Error message */}
        {error && <div className="fb-error">⚠️ {error}</div>}

        {/* Star Rating */}
        <label className="fb-label">Your Rating</label>
        <div className="fb-stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              className={`fb-star ${star <= display ? "active" : ""}`}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(0)}
              title={STAR_LABELS[star]}
            >
              ⭐
            </button>
          ))}
        </div>
        <div className="fb-star-hint">
          {display
            ? `${STAR_LABELS[display]} (${display}/5)`
            : "Click a star to rate"}
        </div>

        {/* Comment */}
        <div className="fb-textarea-wrap">
          <label className="fb-label">Your Feedback</label>
          <textarea
            className="fb-textarea"
            rows="4"
            placeholder="Tell us about your experience..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>

        {/* Actions */}
        <div className="fb-actions">
          <button
            className="fb-submit-btn"
            onClick={submitFeedback}
            disabled={loading}
          >
            {loading ? "Submitting…" : "Submit Feedback ✓"}
          </button>
          <button className="fb-back-btn" onClick={goBack} disabled={loading}>
            ← Back
          </button>
        </div>

      </div>
    </>
  );
}

export default Feedback;
