import { useEffect, useState } from "react";

const styles = `
  .aa-root { max-width: 800px; }

  .aa-header { margin-bottom: 28px; }
  .aa-header h2 {
    font-family: 'Syne', sans-serif;
    font-size: 20px; font-weight: 700; color: #e8eaf6;
  }
  .aa-header p { font-size: 13px; color: #6b7280; margin-top: 4px; }

  .aa-stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    margin-bottom: 24px;
  }

  .aa-stat {
    background: #13162b;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 16px;
    padding: 18px;
    position: relative;
    overflow: hidden;
  }

  .aa-stat::before {
    content: ''; position: absolute;
    top: 0; left: 0; right: 0; height: 3px;
  }

  .aa-stat.s1::before { background: linear-gradient(90deg, #7c3aed, #f43f8e); }
  .aa-stat.s2::before { background: linear-gradient(90deg, #22c55e, #4ade80); }
  .aa-stat.s3::before { background: linear-gradient(90deg, #f59e0b, #fbbf24); }
  .aa-stat.s4::before { background: linear-gradient(90deg, #38bdf8, #818cf8); }

  .aa-stat-icon { font-size: 20px; margin-bottom: 8px; }
  .aa-stat-num {
    font-family: 'Syne', sans-serif;
    font-size: 28px; font-weight: 800; line-height: 1; margin-bottom: 4px;
  }
  .aa-stat.s1 .aa-stat-num { color: #c084fc; }
  .aa-stat.s2 .aa-stat-num { color: #4ade80; }
  .aa-stat.s3 .aa-stat-num { color: #fbbf24; }
  .aa-stat.s4 .aa-stat-num { color: #38bdf8; }
  .aa-stat-label { font-size: 11px; color: #6b7280; }

  /* Charts */
  .aa-charts { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; }

  .aa-card {
    background: #13162b;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 16px;
    padding: 20px;
  }

  .aa-card-title {
    font-family: 'Syne', sans-serif;
    font-size: 13px; font-weight: 700; color: #e8eaf6;
    margin-bottom: 18px;
  }

  /* Monthly bar chart */
  .aa-bar-chart {
    display: flex;
    align-items: flex-end;
    gap: 8px;
    height: 120px;
  }

  .aa-bar-col {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 100%;
    justify-content: flex-end;
    gap: 4px;
  }

  .aa-bar {
    width: 100%;
    border-radius: 6px 6px 0 0;
    transition: height 0.6s ease;
    min-height: 4px;
  }

  .aa-bar-month { font-size: 10px; color: #6b7280; }
  .aa-bar-val { font-size: 10px; color: #9ca3af; font-weight: 600; }

  /* Category breakdown */
  .aa-cat-list { display: flex; flex-direction: column; gap: 10px; }

  .aa-cat-row { display: flex; flex-direction: column; gap: 4px; }

  .aa-cat-top {
    display: flex; justify-content: space-between;
    font-size: 12px; color: #9ca3af;
  }

  .aa-cat-bg { height: 8px; background: #1a1e35; border-radius: 99px; overflow: hidden; }
  .aa-cat-fill { height: 100%; border-radius: 99px; transition: width 0.8s ease; }

  /* Resolution rate */
  .aa-rate-card {
    background: #13162b;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 16px;
    padding: 20px 24px;
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .aa-rate-num {
    font-family: 'Syne', sans-serif;
    font-size: 48px; font-weight: 800; color: #4ade80;
    flex-shrink: 0;
  }

  .aa-rate-label { font-size: 14px; font-weight: 600; color: #e8eaf6; margin-bottom: 4px; }
  .aa-rate-sub { font-size: 13px; color: #6b7280; }

  .aa-rate-bar-bg {
    height: 10px; background: #1a1e35; border-radius: 99px;
    overflow: hidden; margin-top: 12px;
  }

  .aa-rate-bar-fill {
    height: 100%;
    background: linear-gradient(90deg, #22c55e, #4ade80);
    border-radius: 99px;
    transition: width 0.8s ease;
  }
`;

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const CAT_COLORS = {
  "Wi-Fi": "#7c3aed", "Water": "#38bdf8",
  "Electricity": "#fbbf24", "Classroom": "#f43f8e",
  "Hostel": "#4ade80", "Other": "#9ca3af",
};

function AdminAnalytics() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/complaints")
      .then(r => r.json())
      .then(data => setComplaints(data))
      .catch(() => {});
  }, []);

  const total     = complaints.length;
  const resolved  = complaints.filter(c => c.status === "Resolved").length;
  const pending   = total - resolved;
  const feedbacks = complaints.filter(c => c.feedback).length;
  const rate      = total ? Math.round((resolved / total) * 100) : 0;

  // Monthly data
  const monthly = {};
  complaints.forEach(c => {
    if (!c.created_at) return;
    const m = new Date(c.created_at).getMonth();
    monthly[m] = (monthly[m] || 0) + 1;
  });
  const maxMonth = Math.max(...Object.values(monthly), 1);
  const last6 = Array.from({ length: 6 }, (_, i) => {
    const m = (new Date().getMonth() - 5 + i + 12) % 12;
    return { month: MONTHS[m], count: monthly[m] || 0 };
  });

  // Category breakdown
  const catMap = {};
  complaints.forEach(c => {
    catMap[c.category] = (catMap[c.category] || 0) + 1;
  });
  const cats = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
  const maxCat = cats[0]?.[1] || 1;

  return (
    <>
      <style>{styles}</style>
      <div className="aa-root">

        <div className="aa-header">
          <h2>📈 Admin Analytics</h2>
          <p>College-wide complaint statistics</p>
        </div>

        {/* Stats */}
        <div className="aa-stats">
          {[
            { cls: "s1", icon: "📋", num: total,     label: "Total" },
            { cls: "s2", icon: "✅", num: resolved,  label: "Resolved" },
            { cls: "s3", icon: "⏳", num: pending,   label: "Pending" },
            { cls: "s4", icon: "💬", num: feedbacks, label: "Feedbacks" },
          ].map(s => (
            <div key={s.label} className={`aa-stat ${s.cls}`}>
              <div className="aa-stat-icon">{s.icon}</div>
              <div className="aa-stat-num">{s.num}</div>
              <div className="aa-stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="aa-charts">
          {/* Monthly bar chart */}
          <div className="aa-card">
            <div className="aa-card-title">📅 Complaints per Month</div>
            <div className="aa-bar-chart">
              {last6.map(({ month, count }) => (
                <div key={month} className="aa-bar-col">
                  <div className="aa-bar-val">{count || ""}</div>
                  <div
                    className="aa-bar"
                    style={{
                      height: `${(count / maxMonth) * 80}px`,
                      background: "linear-gradient(180deg, #f43f8e, #7c3aed)",
                    }}
                  />
                  <div className="aa-bar-month">{month}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Category breakdown */}
          <div className="aa-card">
            <div className="aa-card-title">📁 By Category</div>
            <div className="aa-cat-list">
              {cats.slice(0, 5).map(([cat, count]) => (
                <div key={cat} className="aa-cat-row">
                  <div className="aa-cat-top">
                    <span>{cat}</span>
                    <span>{count}</span>
                  </div>
                  <div className="aa-cat-bg">
                    <div
                      className="aa-cat-fill"
                      style={{
                        width: `${(count / maxCat) * 100}%`,
                        background: CAT_COLORS[cat] || "#9ca3af",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Resolution rate */}
        <div className="aa-rate-card">
          <div className="aa-rate-num">{rate}%</div>
          <div style={{ flex: 1 }}>
            <div className="aa-rate-label">Resolution Rate</div>
            <div className="aa-rate-sub">{resolved} out of {total} complaints resolved</div>
            <div className="aa-rate-bar-bg">
              <div className="aa-rate-bar-fill" style={{ width: `${rate}%` }} />
            </div>
          </div>
        </div>

      </div>
    </>
  );
}

export default AdminAnalytics;
