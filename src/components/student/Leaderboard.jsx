import { useEffect, useState } from "react";

const styles = `
  .lb-root { max-width: 640px; }

  .lb-header { margin-bottom: 24px; }
  .lb-header h2 {
    font-family: 'Syne', sans-serif;
    font-size: 20px; font-weight: 700; color: #e8eaf6;
  }
  .lb-header p { font-size: 13px; color: #6b7280; margin-top: 4px; }

  /* Top 3 podium */
  .lb-podium {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    gap: 12px;
    margin-bottom: 28px;
  }

  .lb-podium-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .lb-podium-icon { font-size: 28px; }
  .lb-podium-name {
    font-size: 12px; font-weight: 600; color: #e8eaf6;
    text-align: center;
  }
  .lb-podium-count {
    font-family: 'Syne', sans-serif;
    font-size: 22px; font-weight: 800;
  }

  .lb-podium-block {
    width: 80px;
    border-radius: 12px 12px 0 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
  }

  .lb-podium-item.first .lb-podium-block  { height: 90px; background: linear-gradient(180deg, #fbbf24, #f59e0b); }
  .lb-podium-item.second .lb-podium-block { height: 65px; background: linear-gradient(180deg, #9ca3af, #6b7280); }
  .lb-podium-item.third .lb-podium-block  { height: 50px; background: linear-gradient(180deg, #cd7c2f, #a0522d); }

  .lb-podium-item.first .lb-podium-count  { color: #fbbf24; }
  .lb-podium-item.second .lb-podium-count { color: #9ca3af; }
  .lb-podium-item.third .lb-podium-count  { color: #cd7c2f; }

  /* Full list */
  .lb-list { display: flex; flex-direction: column; gap: 10px; }

  .lb-item {
    background: #13162b;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 14px;
    padding: 14px 18px;
    display: flex;
    align-items: center;
    gap: 14px;
    transition: border-color 0.2s;
  }

  .lb-item:hover { border-color: rgba(244,63,142,0.2); }

  .lb-rank {
    font-family: 'Syne', sans-serif;
    font-size: 18px; font-weight: 800;
    width: 32px; text-align: center;
    flex-shrink: 0;
    color: #6b7280;
  }

  .lb-rank.top { color: #fbbf24; }

  .lb-cat-icon {
    width: 40px; height: 40px;
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
    flex-shrink: 0;
  }

  .lb-info { flex: 1; }
  .lb-name { font-size: 14px; font-weight: 600; color: #e8eaf6; margin-bottom: 6px; }

  .lb-bar-bg {
    height: 6px; background: #1a1e35; border-radius: 99px; overflow: hidden;
  }

  .lb-bar-fill { height: 100%; border-radius: 99px; transition: width 0.8s ease; }

  .lb-count {
    font-family: 'Syne', sans-serif;
    font-size: 20px; font-weight: 800;
    color: #e8eaf6; flex-shrink: 0;
  }

  .lb-pct { font-size: 11px; color: #6b7280; text-align: right; }

  .lb-empty {
    text-align: center; padding: 60px 20px; color: #6b7280;
  }
  .lb-empty span { font-size: 40px; display: block; margin-bottom: 12px; }
`;

const CAT_META = {
  "Wi-Fi":       { icon: "📶", color: "#7c3aed" },
  "Water":       { icon: "💧", color: "#38bdf8" },
  "Electricity": { icon: "⚡", color: "#fbbf24" },
  "Classroom":   { icon: "🏫", color: "#f43f8e" },
  "Hostel":      { icon: "🏠", color: "#4ade80" },
  "Other":       { icon: "📌", color: "#9ca3af" },
};

function Leaderboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Fetch ALL complaints to build college-wide leaderboard
    fetch("http://localhost:5000/complaints")
      .then(r => r.json())
      .then(complaints => {
        const catMap = {};
        complaints.forEach(c => {
          const cat = c.category || "Other";
          if (!catMap[cat]) catMap[cat] = { total: 0, resolved: 0 };
          catMap[cat].total++;
          if (c.status === "Resolved") catMap[cat].resolved++;
        });
        const sorted = Object.entries(catMap)
          .map(([cat, v]) => ({ cat, ...v }))
          .sort((a, b) => b.total - a.total);
        setData(sorted);
      })
      .catch(() => {});
  }, []);

  const maxCount = data[0]?.total || 1;
  const grandTotal = data.reduce((s, d) => s + d.total, 0);

  const top3 = data.slice(0, 3);
  const podiumOrder = top3.length >= 3
    ? [top3[1], top3[0], top3[2]]
    : top3;

  const podiumClass = ["second", "first", "third"];

  return (
    <>
      <style>{styles}</style>
      <div className="lb-root">

        <div className="lb-header">
          <h2>⭐ Issue Leaderboard</h2>
          <p>Most reported problems across the college</p>
        </div>

        {data.length === 0 ? (
          <div className="lb-empty">
            <span>🏆</span>
            No data yet
          </div>
        ) : (
          <>
            {/* Podium */}
            {top3.length >= 2 && (
              <div className="lb-podium">
                {podiumOrder.map((item, i) => {
                  if (!item) return null;
                  const meta = CAT_META[item.cat] || CAT_META["Other"];
                  return (
                    <div key={item.cat} className={`lb-podium-item ${podiumClass[i]}`}>
                      <div className="lb-podium-icon">{meta.icon}</div>
                      <div className="lb-podium-count">{item.total}</div>
                      <div className="lb-podium-name">{item.cat}</div>
                      <div className="lb-podium-block">
                        {i === 1 ? "🥇" : i === 0 ? "🥈" : "🥉"}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Full list */}
            <div className="lb-list">
              {data.map((item, idx) => {
                const meta = CAT_META[item.cat] || CAT_META["Other"];
                const pct = Math.round((item.total / grandTotal) * 100);
                return (
                  <div key={item.cat} className="lb-item">
                    <div className={`lb-rank ${idx < 3 ? "top" : ""}`}>
                      {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${idx + 1}`}
                    </div>
                    <div className="lb-cat-icon" style={{ background: `${meta.color}22` }}>
                      {meta.icon}
                    </div>
                    <div className="lb-info">
                      <div className="lb-name">{item.cat}</div>
                      <div className="lb-bar-bg">
                        <div
                          className="lb-bar-fill"
                          style={{
                            width: `${(item.total / maxCount) * 100}%`,
                            background: meta.color,
                          }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="lb-count">{item.total}</div>
                      <div className="lb-pct">{pct}%</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default Leaderboard;
