import { useState } from "react";
import RaiseComplaint from "./RaiseComplaint";
import ComplaintList from "./ComplaintList";
import Feedback from "./Feedback";
import SearchFilter from "./SearchFilter";
import Timeline from "./Timeline";
import Profile from "../Profile";
import Chatbot from "../Chatbot";
import Notifications from "./Notifications";
import Leaderboard from "./Leaderboard";
import StudentAnalytics from "./StudentAnalytics";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  :root {
    --bg: #0d0f1a;
    --surface: #13162b;
    --surface2: #1a1e35;
    --border: rgba(255,255,255,0.07);
    --accent: #f43f8e;
    --accent2: #7c3aed;
    --text: #e8eaf6;
    --muted: #6b7280;
    --sidebar-w: 240px;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: var(--bg);
    font-family: 'DM Sans', sans-serif;
    color: var(--text);
  }

  .sd-root {
    display: flex;
    min-height: 100vh;
  }

  .sd-sidebar {
    width: var(--sidebar-w);
    background: var(--surface);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 0; left: 0; bottom: 0;
    z-index: 100;
  }

  .sd-sidebar::before {
    content: '';
    position: absolute;
    top: -80px; left: -80px;
    width: 220px; height: 220px;
    background: radial-gradient(circle, rgba(124,58,237,0.25), transparent 70%);
    pointer-events: none;
  }

  .sd-brand {
    padding: 26px 20px 18px;
    border-bottom: 1px solid var(--border);
  }

  .sd-brand-icon { font-size: 26px; display: block; margin-bottom: 8px; }

  .sd-brand-title {
    font-family: 'Syne', sans-serif;
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    line-height: 1.3;
  }

  .sd-brand-sub {
    font-size: 11px;
    color: var(--muted);
    margin-top: 3px;
    letter-spacing: 0.04em;
  }

  .sd-user-card {
    margin: 16px 14px;
    background: linear-gradient(135deg, var(--accent2), var(--accent));
    border-radius: 14px;
    padding: 14px 16px;
    position: relative;
    overflow: hidden;
  }

  .sd-user-card::after {
    content: '';
    position: absolute;
    top: -20px; right: -20px;
    width: 80px; height: 80px;
    background: rgba(255,255,255,0.08);
    border-radius: 50%;
  }

  .sd-user-avatar {
    width: 36px; height: 36px;
    border-radius: 50%;
    background: rgba(255,255,255,0.2);
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
    margin-bottom: 10px;
  }

  .sd-user-name {
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 700;
    color: #fff;
  }

  .sd-user-role {
    font-size: 11px;
    color: rgba(255,255,255,0.75);
    margin-top: 2px;
  }

  .sd-nav {
    flex: 1;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    overflow-y: auto;
  }

  .sd-nav-label {
    font-size: 10px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    padding: 8px 10px 4px;
    font-weight: 600;
  }

  .sd-nav-btn {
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

  .sd-nav-btn:hover { background: var(--surface2); color: var(--text); }

  .sd-nav-btn.active {
    background: linear-gradient(135deg, rgba(244,63,142,0.15), rgba(124,58,237,0.12));
    color: var(--accent);
    border: 1px solid rgba(244,63,142,0.2);
  }

  .sd-nav-icon { font-size: 16px; width: 20px; text-align: center; flex-shrink: 0; }

  .sd-sidebar-footer {
    padding: 12px 10px;
    border-top: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .sd-footer-btn {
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

  .sd-footer-btn:hover { background: var(--surface2); color: var(--text); }
  .sd-footer-btn.logout:hover { background: rgba(244,63,142,0.1); color: var(--accent); }

  .sd-main {
    margin-left: var(--sidebar-w);
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  .sd-topbar {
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

  .sd-topbar-title {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 700;
  }

  .sd-topbar-right {
    font-size: 13px;
    color: var(--muted);
  }

  .sd-content-area {
    flex: 1;
    display: grid;
    grid-template-columns: 1fr 340px;
  }

  .sd-page-content {
    padding: 28px;
    overflow-y: auto;
    max-height: calc(100vh - 62px);
  }

  .sd-page-header {
    margin-bottom: 24px;
  }

  .sd-page-header h2 {
    font-family: 'Syne', sans-serif;
    font-size: 22px;
    font-weight: 700;
  }

  .sd-page-header p {
    color: var(--muted);
    font-size: 13px;
    margin-top: 4px;
  }

  .sd-chatbot-panel {
    background: var(--surface);
    border-left: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    max-height: calc(100vh - 62px);
    overflow: hidden;
    position: sticky;
    top: 62px;
  }

  .sd-chatbot-header {
    padding: 16px 20px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .sd-chatbot-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: #22c55e;
    box-shadow: 0 0 8px #22c55e;
    animation: blink 2s infinite;
  }

  @keyframes blink {
    0%,100% { opacity: 1; }
    50%      { opacity: 0.3; }
  }

  .sd-chatbot-title {
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 700;
  }

  .sd-chatbot-body {
    flex: 1;
    overflow-y: auto;
  }

  @media (max-width: 900px) {
    .sd-content-area { grid-template-columns: 1fr; }
    .sd-chatbot-panel { display: none; }
    .sd-sidebar { display: none; }
    .sd-main { margin-left: 0; }
  }
`;

const PAGE_META = {
  raise:         { title: "Raise a Complaint",   desc: "Submit a new issue for review" },
  list:          { title: "My Complaints",        desc: "Track all your submitted complaints" },
  search:        { title: "Search Complaints",    desc: "Find complaints by keyword or category" },
  timeline:      { title: "Complaint Timeline",   desc: "View the status history of this complaint" },
  feedback:      { title: "Give Feedback",        desc: "Rate how your complaint was handled" },
  profile:       { title: "My Profile",           desc: "Manage your account details" },
  notifications: { title: "Notifications",        desc: "Stay updated on your complaint activity" },
  leaderboard:   { title: "Leaderboard",          desc: "See top contributors and complaint stats" },
  analytics:     { title: "My Analytics",         desc: "Insights into your complaint history" },
};

function StudentDashboard({ logout }) {
  const [page, setPage] = useState("raise");
  const [timelineComplaint, setTimelineComplaint] = useState(null);
  const [feedbackComplaint, setFeedbackComplaint] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const meta = PAGE_META[page] || PAGE_META.raise;

  return (
    <>
      <style>{styles}</style>
      <div className="sd-root">

        <aside className="sd-sidebar">
          <div className="sd-brand">
            <span className="sd-brand-icon">🎓</span>
            <div className="sd-brand-title">College CMS</div>
            <div className="sd-brand-sub">Complaint Management</div>
          </div>

          {user && (
            <div className="sd-user-card">
              <div className="sd-user-avatar">👩‍🎓</div>
              <div className="sd-user-name">{user.name}</div>
              <div className="sd-user-role">Student</div>
            </div>
          )}

          <nav className="sd-nav">
            <div className="sd-nav-label">Complaints</div>
            <button className={`sd-nav-btn ${page === "raise" ? "active" : ""}`} onClick={() => setPage("raise")}>
              <span className="sd-nav-icon">📝</span> Raise Complaint
            </button>
            <button className={`sd-nav-btn ${page === "list" ? "active" : ""}`} onClick={() => setPage("list")}>
              <span className="sd-nav-icon">📋</span> My Complaints
            </button>
            <button className={`sd-nav-btn ${page === "search" ? "active" : ""}`} onClick={() => setPage("search")}>
              <span className="sd-nav-icon">🔍</span> Search
            </button>

            <div className="sd-nav-label">Insights</div>
            <button className={`sd-nav-btn ${page === "notifications" ? "active" : ""}`} onClick={() => setPage("notifications")}>
              <span className="sd-nav-icon">🔔</span> Notifications
            </button>
            <button className={`sd-nav-btn ${page === "leaderboard" ? "active" : ""}`} onClick={() => setPage("leaderboard")}>
              <span className="sd-nav-icon">🏆</span> Leaderboard
            </button>
            <button className={`sd-nav-btn ${page === "analytics" ? "active" : ""}`} onClick={() => setPage("analytics")}>
              <span className="sd-nav-icon">📊</span> My Analytics
            </button>
          </nav>

          <div className="sd-sidebar-footer">
            <button className="sd-footer-btn" onClick={() => setPage("profile")}>
              <span className="sd-nav-icon">👤</span> Profile
            </button>
            <button className="sd-footer-btn logout" onClick={logout}>
              <span className="sd-nav-icon">🚪</span> Logout
            </button>
          </div>
        </aside>

        <div className="sd-main">
          <div className="sd-topbar">
            <div className="sd-topbar-title">🎓 College Complaint Management System</div>
            {user && (
              <div className="sd-topbar-right">
                Welcome,&nbsp;<strong style={{ color: "#e8eaf6" }}>{user.name}</strong>
              </div>
            )}
          </div>

          <div className="sd-content-area">
            <div className="sd-page-content">
              <div className="sd-page-header">
                <h2>{meta.title}</h2>
                <p>{meta.desc}</p>
              </div>

              {page === "raise" && <RaiseComplaint />}

              {page === "list" && (
                <ComplaintList
                  openTimeline={(c) => {
                    setTimelineComplaint(c);
                    setPage("timeline");
                  }}
                  openFeedback={(c) => {
                    setFeedbackComplaint(c);
                    setPage("feedback");
                  }}
                />
              )}

              {page === "timeline" && timelineComplaint && (
                <Timeline complaint={timelineComplaint} goBack={() => setPage("list")} />
              )}

              {page === "feedback" && feedbackComplaint && (
                <Feedback complaint={feedbackComplaint} goBack={() => setPage("list")} />
              )}

              {page === "search" && <SearchFilter />}

              {page === "profile" && <Profile goBack={() => setPage("raise")} />}

              {page === "notifications" && <Notifications />}

              {page === "leaderboard" && <Leaderboard />}

              {page === "analytics" && <StudentAnalytics />}
            </div>

            <div className="sd-chatbot-panel">
              <div className="sd-chatbot-header">
                <div className="sd-chatbot-dot" />
                <div className="sd-chatbot-title">🤖 AI Assistant</div>
              </div>
              <div className="sd-chatbot-body">
                <Chatbot />
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}

export default StudentDashboard;
