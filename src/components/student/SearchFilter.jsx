import { useEffect, useState } from "react";

const styles = `
  .sf-root {
    max-width: 700px;
  }

  /* ── FILTERS CARD ── */
  .sf-filters {
    background: #13162b;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 16px;
    padding: 20px 22px;
    margin-bottom: 24px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .sf-filters-title {
    font-family: 'Syne', sans-serif;
    font-size: 13px;
    font-weight: 700;
    color: #9ca3af;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 4px;
  }

  .sf-filters-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .sf-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .sf-field label {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    color: #6b7280;
  }

  .sf-input,
  .sf-select {
    width: 100%;
    padding: 10px 14px;
    background: #1a1e35;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 10px;
    color: #e8eaf6;
    font-size: 13.5px;
    font-family: 'DM Sans', sans-serif;
    outline: none;
    transition: border 0.2s;
  }

  .sf-input::placeholder { color: #6b7280; }

  .sf-input:focus,
  .sf-select:focus {
    border-color: rgba(244,63,142,0.4);
    box-shadow: 0 0 0 3px rgba(244,63,142,0.08);
  }

  .sf-select option { background: #1a1e35; }

  /* Search input full width */
  .sf-search-wrap {
    position: relative;
  }

  .sf-search-icon {
    position: absolute;
    left: 14px; top: 50%; transform: translateY(-50%);
    font-size: 14px;
    pointer-events: none;
  }

  .sf-input.with-icon { padding-left: 38px; }

  /* ── RESULTS HEADER ── */
  .sf-results-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
  }

  .sf-results-label {
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 700;
    color: #e8eaf6;
  }

  .sf-count-badge {
    font-size: 11px;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 20px;
    background: rgba(244,63,142,0.12);
    color: #f43f8e;
    border: 1px solid rgba(244,63,142,0.2);
  }

  /* ── RESULT CARDS ── */
  .sf-card {
    background: #13162b;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 14px;
    padding: 16px 18px;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    transition: border-color 0.2s;
  }

  .sf-card:hover { border-color: rgba(244,63,142,0.2); }

  .sf-card-info { flex: 1; }

  .sf-card-title {
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 700;
    color: #e8eaf6;
    margin-bottom: 8px;
  }

  .sf-card-meta {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .sf-chip {
    font-size: 11px;
    padding: 3px 10px;
    border-radius: 20px;
    background: #1a1e35;
    color: #9ca3af;
    border: 1px solid rgba(255,255,255,0.07);
  }

  .sf-status {
    font-size: 11px;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 20px;
  }

  .sf-status.resolved {
    background: rgba(34,197,94,0.12);
    color: #4ade80;
    border: 1px solid rgba(34,197,94,0.25);
  }

  .sf-status.pending {
    background: rgba(245,158,11,0.12);
    color: #fbbf24;
    border: 1px solid rgba(245,158,11,0.25);
  }

  /* ── EMPTY STATE ── */
  .sf-empty {
    text-align: center;
    padding: 50px 20px;
    color: #6b7280;
    font-size: 14px;
  }

  .sf-empty span { font-size: 36px; display: block; margin-bottom: 10px; }
`;

function SearchFilter({ goBack }) {
  const [complaints, setComplaints] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/complaints")
      .then((res) => res.json())
      .then((data) => setComplaints(data))
      .catch(() => alert("Backend not running"));
  }, []);

  const filteredComplaints = complaints.filter((c) => {
    return (
      c.title.toLowerCase().includes(searchText.toLowerCase()) &&
      (statusFilter === "" || c.status === statusFilter) &&
      (categoryFilter === "" || c.category === categoryFilter)
    );
  });

  return (
    <>
      <style>{styles}</style>
      <div className="sf-root">

        {/* ── FILTERS ── */}
        <div className="sf-filters">
          <div className="sf-filters-title">🔍 Filters</div>

          {/* Search input full width */}
          <div className="sf-field">
            <label>Search by Title</label>
            <div className="sf-search-wrap">
              <span className="sf-search-icon">🔍</span>
              <input
                className="sf-input with-icon"
                type="text"
                placeholder="Enter complaint title..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>
          </div>

          {/* Status + Category side by side */}
          <div className="sf-filters-row">
            <div className="sf-field">
              <label>Status</label>
              <select
                className="sf-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="">All Statuses</option>
                <option>Pending</option>
                <option>Resolved</option>
              </select>
            </div>

            <div className="sf-field">
              <label>Category</label>
              <select
                className="sf-select"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="">All Categories</option>
                <option>Wi-Fi</option>
                <option>Water</option>
                <option>Electricity</option>
                <option>Classroom</option>
                <option>Hostel</option>
              </select>
            </div>
          </div>
        </div>

        {/* ── RESULTS ── */}
        <div className="sf-results-header">
          <div className="sf-results-label">Results</div>
          <span className="sf-count-badge">{filteredComplaints.length} found</span>
        </div>

        {filteredComplaints.length === 0 ? (
          <div className="sf-empty">
            <span>🔎</span>
            No complaints match your filters
          </div>
        ) : (
          filteredComplaints.map((c, index) => (
            <div key={index} className="sf-card">
              <div className="sf-card-info">
                <div className="sf-card-title">{c.title}</div>
                <div className="sf-card-meta">
                  <span className="sf-chip">📁 {c.category}</span>
                  <span className={`sf-status ${c.status === "Resolved" ? "resolved" : "pending"}`}>
                    {c.status === "Resolved" ? "✅ Resolved" : "⏳ Pending"}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}

      </div>
    </>
  );
}

export default SearchFilter;
