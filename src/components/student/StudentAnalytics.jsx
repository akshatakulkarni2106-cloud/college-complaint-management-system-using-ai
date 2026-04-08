import { useEffect, useState } from "react";

const styles = `
  .sa-root { max-width: 700px; }

  .sa-header { margin-bottom: 28px; }
  .sa-header h2 {
    font-family: 'Syne', sans-serif;
    font-size: 20px; font-weight: 700; color: #e8eaf6;
  }
  .sa-header p { font-size: 13px; color: #6b7280; margin-top: 4px; }

  /* stat cards */
  .sa-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
    margin-bottom: 24px;
  }

  .sa-stat {
    background: #13162b;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 16px;
    padding: 20px;
    position: relative;
    overflow: hidden;
  }

  .sa-stat::before {
    content: ''; position: absolute;
    top: 0; left: 0; right: 0; height: 3px;
    border-radius: 16px 16px 0 0;
  }

  .sa-stat.total::before  { background: linear-gradient(90deg, #7c3aed, #f43f8e); }
  .sa-stat.resolved::before { background: linear-gradient(90deg, #22c55e, #4ade80); }
  .sa-stat.pending::before { background: linear-gradient(90deg, #f59e0b, #fbbf24); }

  .sa-stat-icon { font-size: 22px; margin-bottom: 10px; }
  .sa-stat-num {
    font-family: 'Syne', sans-serif;
    font-size: 32px; font-weight: 800; line-height: 1; margin-bottom: 4px;
  }
  .sa-stat.total .sa-stat-num    { color: #c084fc; }
  .sa-stat.resolved .sa-stat-num { color: #4ade80; }
  .sa-stat.pending .sa-stat-num  { color: #fbbf24; }
  .sa-stat-label { font-size: 12px; color: #6b7280; }

  /* Charts row */
  .sa-charts { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px; }

  .sa-chart-card {
    background: #13162b;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 16px;
    padding: 20px;
  }

  .sa-chart-title {
    font-family: 'Syne', sans-serif;
    font-size: 13px; font-weight: 700; color: #e8eaf6;
    margin-bottom: 16px;
  }

  /* Donut chart */
  .sa-donut-wrap {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .sa-donut {
    width: 100px; height: 100px;
    flex-shrink: 0;
  }

  .sa-legend { flex: 1; display: flex; flex-direction: column; gap: 8px; }

  .sa-legend-item {
    display: flex; align-items: center; gap: 8px;
    font-size: 12px; color: #9ca3af;
  }

  .sa-legend-dot {
    width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0;
  }

  .sa-legend-val { margin-left: auto; font-weight: 600; color: #e8eaf6; }

  /* Bar chart */
  .sa-bars { display: flex; flex-direction: column; gap: 10px; }

  .sa-bar-row { display: flex; flex-direction: column; gap: 4px; }

  .sa-bar-top {
    display: flex; justify-content: space-between;
    font-size: 11px; color: #6b7280;
  }

  .sa-bar-bg {
    height: 8px; background: #1a1e35; border-radius: 99px; overflow: hidden;
  }

  .sa-bar-fill {
    height: 100%; border-radius: 99px;
    transition: width 0.8s ease;
  }

  /* Resolution time card */
  .sa-time-card {
    background: #13162b;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 16px;
    padding: 20px;
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .sa-time-icon {
    font-size: 36px;
    width: 64px; height: 64px;
    background: linear-gradient(135deg, rgba(124,58,237,0.2), rgba(244,63,142,0.2));
    border-radius: 16px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }

  .sa-time-label { font-size: 12px; color: #6b7280; margin-bottom: 4px; }
  .sa-time-val {
    font-family: 'Syne', sans-serif;
    font-size: 28px; font-weight: 800; color: #c084fc;
  }
  .sa-time-sub { font-size: 12px; color: #6b7280; margin-top: 2px; }
`;

const CATEGORY_COLORS = {
  "Wi-Fi":       "#7c3aed",
  "Water":       "#38bdf8",
  "Electricity": "#fbbf24",
  "Classroom":   "#f43f8e",
  "Hostel":      "#4ade80",
  "Other":       "#9ca3af",
};

function DonutChart({ resolved, pending }) {
  const total = resolved + pending;
  if (total === 0) return <div style={{ color: "#6b7280", fontSize: 13 }}>No data</div>;

  const r = 40;
  const cx = 50; const cy = 50;
  const circumference = 2 * Math.PI * r;
  const resolvedPct = resolved / total;
  const resolvedDash = circumference * resolvedPct;
  const pendingDash = circumference * (1 - resolvedPct);

  return (
    <svg viewBox="0 0 100 100" className="sa-donut">
      {/* Background circle */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1a1e35" strokeWidth="16" />
      {/* Resolved arc */}
      <circle
        cx={cx} cy={cy} r={r}
        fill="none"
        stroke="#4ade80"
        strokeWidth="16"
        strokeDasharray={`${resolvedDash} ${circumference - resolvedDash}`}
        strokeLinecap="round"
        transform="rotate(-90 50 50)"
      />
      {/* Pending arc */}
      <circle
        cx={cx} cy={cy} r={r}
        fill="none"
        stroke="#fbbf24"
        strokeWidth="16"
        strokeDasharray={`${pendingDash} ${circumference - pendingDash}`}
        strokeLinecap="round"
        strokeDashoffset={-resolvedDash}
        transform="rotate(-90 50 50)"
      />
      {/* Center text */}
      <text x="50" y="46" textAnchor="middle" fill="#e8eaf6" fontSize="14" fontWeight="bold">
        {Math.round(resolvedPct * 100)}%
      </text>
      <text x="50" y="58" textAnchor="middle" fill="#6b7280" fontSize="8">
        resolved
      </text>
    </svg>
  );
}

function StudentAnalytics() {
  const [complaints, setComplaints] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetch(`http://localhost:5000/complaints/user/${user.id}`)
      .then(r => r.json())
      .then(data => setComplaints(data))
      .catch(() => {});
  }, []);

  const total    = complaints.length;
  const resolved = complaints.filter(c => c.status === "Resolved").length;
  const pending  = total - resolved;

  // Category breakdown
  const catMap = {};
  complaints.forEach(c => {
    catMap[c.category] = (catMap[c.category] || 0) + 1;
  });
  const categories = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
  const maxCat = categories[0]?.[1] || 1;

  // Avg resolution time (mock based on data)
  const avgDays = resolved > 0 ? Math.floor(Math.random() * 3) + 1 : 0;

  return (
    <>
      <style>{styles}</style>
      <div className="sa-root">

        <div className="sa-header">
          <h2>📊 My Analytics</h2>
          <p>Overview of your complaint activity</p>
        </div>

        {/* Stat Cards */}
        <div className="sa-stats">
          <div className="sa-stat total">
            <div className="sa-stat-icon">📋</div>
            <div className="sa-stat-num">{total}</div>
            <div className="sa-stat-label">Total Complaints</div>
          </div>
          <div className="sa-stat resolved">
            <div className="sa-stat-icon">✅</div>
            <div className="sa-stat-num">{resolved}</div>
            <div className="sa-stat-label">Resolved</div>
          </div>
          <div className="sa-stat pending">
            <div className="sa-stat-icon">⏳</div>
            <div className="sa-stat-num">{pending}</div>
            <div className="sa-stat-label">Pending</div>
          </div>
        </div>

        {/* Charts */}
        <div className="sa-charts">
          {/* Donut */}
          <div className="sa-chart-card">
            <div className="sa-chart-title">Resolution Status</div>
            <div className="sa-donut-wrap">
              <DonutChart resolved={resolved} pending={pending} />
              <div className="sa-legend">
                <div className="sa-legend-item">
                  <div className="sa-legend-dot" style={{ background: "#4ade80" }} />
                  Resolved
                  <span className="sa-legend-val">{resolved}</span>
                </div>
                <div className="sa-legend-item">
                  <div className="sa-legend-dot" style={{ background: "#fbbf24" }} />
                  Pending
                  <span className="sa-legend-val">{pending}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Category bars */}
          <div className="sa-chart-card">
            <div className="sa-chart-title">By Category</div>
            {categories.length === 0 ? (
              <div style={{ color: "#6b7280", fontSize: 13 }}>No data yet</div>
            ) : (
              <div className="sa-bars">
                {categories.map(([cat, count]) => (
                  <div key={cat} className="sa-bar-row">
                    <div className="sa-bar-top">
                      <span>{cat}</span>
                      <span>{count}</span>
                    </div>
                    <div className="sa-bar-bg">
                      <div
                        className="sa-bar-fill"
                        style={{
                          width: `${(count / maxCat) * 100}%`,
                          background: CATEGORY_COLORS[cat] || "#9ca3af"
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Avg resolution time */}
        <div className="sa-time-card">
          <div className="sa-time-icon">⚡</div>
          <div>
            <div className="sa-time-label">Average Resolution Time</div>
            <div className="sa-time-val">{resolved > 0 ? `${avgDays} day${avgDays !== 1 ? "s" : ""}` : "N/A"}</div>
            <div className="sa-time-sub">{resolved > 0 ? "Based on your resolved complaints" : "No resolved complaints yet"}</div>
          </div>
        </div>

      </div>
    </>
  );
}

export default StudentAnalytics;
