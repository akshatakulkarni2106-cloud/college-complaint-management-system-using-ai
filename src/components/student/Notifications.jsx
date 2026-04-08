import { useEffect, useState } from "react";

const styles = `
  .notif-root { max-width: 640px; }

  .notif-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
  }

  .notif-top-left h2 {
    font-family: 'Syne', sans-serif;
    font-size: 20px; font-weight: 700; color: #e8eaf6;
  }

  .notif-top-left p { font-size: 13px; color: #6b7280; margin-top: 3px; }

  .notif-clear-btn {
    padding: 7px 16px;
    background: #1a1e35;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 8px;
    color: #9ca3af;
    font-size: 12px;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.2s;
  }

  .notif-clear-btn:hover { color: #f43f8e; border-color: rgba(244,63,142,0.3); }

  .notif-empty {
    text-align: center; padding: 60px 20px; color: #6b7280;
  }
  .notif-empty span { font-size: 40px; display: block; margin-bottom: 12px; }

  .notif-item {
    display: flex;
    gap: 14px;
    align-items: flex-start;
    background: #13162b;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 14px;
    padding: 16px 18px;
    margin-bottom: 10px;
    cursor: pointer;
    transition: border-color 0.2s;
    position: relative;
  }

  .notif-item.unread {
    border-color: rgba(244,63,142,0.2);
    background: rgba(244,63,142,0.03);
  }

  .notif-item:hover { border-color: rgba(244,63,142,0.3); }

  .notif-unread-dot {
    position: absolute;
    top: 16px; right: 16px;
    width: 8px; height: 8px;
    border-radius: 50%;
    background: #f43f8e;
    box-shadow: 0 0 8px rgba(244,63,142,0.6);
  }

  .notif-icon {
    width: 40px; height: 40px;
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
    flex-shrink: 0;
  }

  .notif-icon.resolved { background: rgba(34,197,94,0.12); }
  .notif-icon.pending  { background: rgba(245,158,11,0.12); }
  .notif-icon.info     { background: rgba(124,58,237,0.12); }
  .notif-icon.feedback { background: rgba(244,63,142,0.12); }

  .notif-content { flex: 1; }

  .notif-title {
    font-size: 14px; font-weight: 600; color: #e8eaf6; margin-bottom: 3px;
  }

  .notif-body { font-size: 13px; color: #9ca3af; line-height: 1.5; }

  .notif-time {
    font-size: 11px; color: #6b7280; margin-top: 6px;
  }

  .notif-badge {
    font-size: 11px; font-weight: 600;
    padding: 2px 8px; border-radius: 20px;
    display: inline-block; margin-top: 6px;
  }

  .notif-badge.resolved {
    background: rgba(34,197,94,0.12); color: #4ade80;
    border: 1px solid rgba(34,197,94,0.25);
  }

  .notif-badge.pending {
    background: rgba(245,158,11,0.12); color: #fbbf24;
    border: 1px solid rgba(245,158,11,0.25);
  }
`;

function timeAgo(dateStr) {
  const now = new Date();
  const then = new Date(dateStr);
  const diff = Math.floor((now - then) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    // Build notifications from complaints
    fetch(`http://localhost:5000/complaints/user/${user.id}`)
      .then(r => r.json())
      .then(complaints => {
        const notifs = [];

        complaints.forEach(c => {
          // Complaint raised
          notifs.push({
            id: `raised-${c.id}`,
            type: "pending",
            icon: "📝",
            title: "Complaint Submitted",
            body: `Your complaint "${c.title}" was submitted successfully.`,
            time: c.created_at,
            read: true,
          });

          // Resolved
          if (c.status === "Resolved") {
            notifs.push({
              id: `resolved-${c.id}`,
              type: "resolved",
              icon: "✅",
              title: "Complaint Resolved!",
              body: `Great news! Your complaint "${c.title}" has been resolved.`,
              time: c.created_at,
              read: false,
            });
          }

          // Feedback given
          if (c.feedback) {
            notifs.push({
              id: `feedback-${c.id}`,
              type: "feedback",
              icon: "⭐",
              title: "Feedback Submitted",
              body: `You gave feedback for "${c.title}". Thank you!`,
              time: c.created_at,
              read: true,
            });
          }
        });

        // Sort newest first
        notifs.sort((a, b) => new Date(b.time) - new Date(a.time));
        setNotifications(notifs);
      })
      .catch(() => {});
  }, []);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      <style>{styles}</style>
      <div className="notif-root">

        <div className="notif-top">
          <div className="notif-top-left">
            <h2>🔔 Notifications {unreadCount > 0 && `(${unreadCount} new)`}</h2>
            <p>Stay updated on your complaints</p>
          </div>
          {unreadCount > 0 && (
            <button className="notif-clear-btn" onClick={markAllRead}>
              Mark all read
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="notif-empty">
            <span>🔕</span>
            No notifications yet
          </div>
        ) : (
          notifications.map(n => (
            <div
              key={n.id}
              className={`notif-item ${!n.read ? "unread" : ""}`}
              onClick={() => markRead(n.id)}
            >
              {!n.read && <div className="notif-unread-dot" />}
              <div className={`notif-icon ${n.type}`}>{n.icon}</div>
              <div className="notif-content">
                <div className="notif-title">{n.title}</div>
                <div className="notif-body">{n.body}</div>
                <div className="notif-time">{timeAgo(n.time)}</div>
                <span className={`notif-badge ${n.type === "resolved" ? "resolved" : "pending"}`}>
                  {n.type === "resolved" ? "✅ Resolved" : n.type === "feedback" ? "⭐ Feedback" : "📝 Submitted"}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Notifications;
