import { useState, useRef, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

const styles = `
  .lc-root {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 400px;
    font-family: 'DM Sans', sans-serif;
  }

  /* ── HEADER ── */
  .lc-header {
    padding: 12px 16px;
    background: #13162b;
    border-bottom: 1px solid rgba(255,255,255,0.07);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .lc-header-left {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .lc-online-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: #4ade80;
    box-shadow: 0 0 6px #4ade80;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  .lc-header-title {
    color: #e8eaf6;
    font-size: 14px;
    font-weight: 600;
  }

  .lc-online-count {
    font-size: 11px;
    color: #6b7280;
  }

  .lc-room-badge {
    font-size: 11px;
    padding: 3px 10px;
    border-radius: 20px;
    background: rgba(124,58,237,0.2);
    color: #a78bfa;
    border: 1px solid rgba(124,58,237,0.3);
  }

  /* ── NAME INPUT SCREEN ── */
  .lc-join-screen {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 32px;
    gap: 16px;
  }

  .lc-join-icon { font-size: 40px; }

  .lc-join-title {
    color: #e8eaf6;
    font-size: 16px;
    font-weight: 600;
  }

  .lc-join-sub {
    color: #6b7280;
    font-size: 13px;
    text-align: center;
  }

  .lc-join-input {
    width: 100%;
    max-width: 280px;
    background: #1a1e35;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    padding: 10px 14px;
    color: #e8eaf6;
    font-size: 13.5px;
    font-family: 'DM Sans', sans-serif;
    outline: none;
    transition: border 0.2s;
    text-align: center;
  }

  .lc-join-input::placeholder { color: #6b7280; }
  .lc-join-input:focus { border-color: rgba(244,63,142,0.4); }

  .lc-join-btn {
    padding: 10px 28px;
    border-radius: 12px;
    border: none;
    background: linear-gradient(135deg, #f43f8e, #7c3aed);
    color: white;
    font-size: 13.5px;
    font-weight: 600;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.15s;
  }

  .lc-join-btn:hover { opacity: 0.88; transform: translateY(-1px); }
  .lc-join-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }

  /* ── MESSAGES AREA ── */
  .lc-messages {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    scrollbar-width: thin;
    scrollbar-color: rgba(255,255,255,0.1) transparent;
  }

  .lc-messages::-webkit-scrollbar { width: 4px; }
  .lc-messages::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }

  /* System messages */
  .lc-system-msg {
    text-align: center;
    font-size: 11px;
    color: #6b7280;
    padding: 2px 0;
  }

  /* Message bubbles */
  .lc-bubble-wrap {
    display: flex;
    gap: 8px;
    align-items: flex-end;
  }

  .lc-bubble-wrap.me { flex-direction: row-reverse; }

  .lc-avatar {
    width: 28px; height: 28px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 12px;
    font-weight: 700;
    flex-shrink: 0;
    color: #fff;
  }

  .lc-bubble {
    max-width: 75%;
    padding: 10px 14px;
    border-radius: 16px;
    font-size: 13.5px;
    line-height: 1.5;
  }

  .lc-bubble.me {
    background: linear-gradient(135deg, #f43f8e, #7c3aed);
    color: #fff;
    border-bottom-right-radius: 4px;
  }

  .lc-bubble.other {
    background: #1a1e35;
    color: #e8eaf6;
    border: 1px solid rgba(255,255,255,0.07);
    border-bottom-left-radius: 4px;
  }

  .lc-sender {
    font-size: 10px;
    color: #6b7280;
    margin-bottom: 3px;
    padding: 0 4px;
  }

  .lc-bubble-wrap.me .lc-sender { text-align: right; }

  .lc-time {
    font-size: 10px;
    color: rgba(255,255,255,0.3);
    margin-top: 3px;
    padding: 0 4px;
  }

  .lc-bubble-wrap.me .lc-time { text-align: right; }

  /* Typing indicator */
  .lc-typing {
    font-size: 11px;
    color: #6b7280;
    padding: 0 4px;
    min-height: 16px;
    transition: opacity 0.3s;
  }

  /* ── INPUT AREA ── */
  .lc-input-area {
    padding: 12px 14px;
    border-top: 1px solid rgba(255,255,255,0.07);
    display: flex;
    gap: 8px;
    align-items: center;
    background: #13162b;
  }

  .lc-input {
    flex: 1;
    background: #1a1e35;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    padding: 10px 14px;
    color: #e8eaf6;
    font-size: 13.5px;
    font-family: 'DM Sans', sans-serif;
    outline: none;
    transition: border 0.2s;
  }

  .lc-input::placeholder { color: #6b7280; }
  .lc-input:focus { border-color: rgba(244,63,142,0.4); }

  .lc-send-btn {
    width: 38px; height: 38px;
    border-radius: 10px;
    border: none;
    background: linear-gradient(135deg, #f43f8e, #7c3aed);
    color: white;
    font-size: 16px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
    transition: opacity 0.2s, transform 0.15s;
    padding: 0;
  }

  .lc-send-btn:hover { opacity: 0.88; transform: translateY(-1px); }
  .lc-send-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
`;

/* Random avatar color per user */
const avatarColors = [
  "#7c3aed","#f43f8e","#0ea5e9","#10b981","#f59e0b","#ef4444","#8b5cf6"
];

function getColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + hash * 31;
  return avatarColors[Math.abs(hash) % avatarColors.length];
}

function getInitials(name) {
  return name.trim().split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
}

function formatTime(ts) {
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function LiveChat({ user }) {
  const [joined, setJoined]         = useState(false);
  const [displayName, setDisplayName] = useState(user?.name || "");
  const [messages, setMessages]     = useState([]);
  const [input, setInput]           = useState("");
  const [onlineCount, setOnlineCount] = useState(0);
  const [typingText, setTypingText] = useState("");
  const typingTimer                 = useRef(null);
  const bottomRef                   = useRef(null);
  const isTyping                    = useRef(false);

  /* ── Socket events ── */
  useEffect(() => {
    socket.on("receive_message", (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    socket.on("user_joined", ({ name, onlineCount }) => {
      setOnlineCount(onlineCount);
      setMessages(prev => [...prev, { type: "system", text: `${name} joined the chat` }]);
    });

    socket.on("user_left", ({ name, onlineCount }) => {
      setOnlineCount(onlineCount);
      setMessages(prev => [...prev, { type: "system", text: `${name} left the chat` }]);
    });

    socket.on("online_count", (count) => setOnlineCount(count));

    socket.on("typing", ({ name }) => {
      setTypingText(`${name} is typing...`);
      clearTimeout(typingTimer.current);
      typingTimer.current = setTimeout(() => setTypingText(""), 2000);
    });

    return () => {
      socket.off("receive_message");
      socket.off("user_joined");
      socket.off("user_left");
      socket.off("online_count");
      socket.off("typing");
    };
  }, []);

  /* Auto scroll */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* ── Join room ── */
  const joinChat = () => {
    if (!displayName.trim()) return;
    socket.emit("join", { name: displayName.trim() });
    setJoined(true);
  };

  /* ── Send message ── */
  const sendMessage = () => {
    if (!input.trim()) return;
    const msg = {
      name: displayName,
      text: input.trim(),
      timestamp: Date.now(),
      socketId: socket.id,
    };
    socket.emit("send_message", msg);
    setInput("");
    isTyping.current = false;
  };

  /* ── Typing indicator ── */
  const handleInputChange = (e) => {
    setInput(e.target.value);
    if (!isTyping.current) {
      isTyping.current = true;
      socket.emit("typing", { name: displayName });
    }
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => { isTyping.current = false; }, 1500);
  };

  const handleKey = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  /* ── Render ── */
  return (
    <>
      <style>{styles}</style>
      <div className="lc-root">

        {/* Header */}
        <div className="lc-header">
          <div className="lc-header-left">
            <div className="lc-online-dot" />
            <div>
              <div className="lc-header-title">Live Chat</div>
              <div className="lc-online-count">{onlineCount} online</div>
            </div>
          </div>
          <div className="lc-room-badge">All Students</div>
        </div>

        {/* Join screen */}
        {!joined ? (
          <div className="lc-join-screen">
            <div className="lc-join-icon">💬</div>
            <div className="lc-join-title">Join the Live Chat</div>
            <div className="lc-join-sub">Chat with all students in real time</div>
            <input
              className="lc-join-input"
              type="text"
              placeholder="Your name..."
              value={displayName}
              onChange={e => setDisplayName(e.target.value)}
              onKeyDown={e => e.key === "Enter" && joinChat()}
            />
            <button
              className="lc-join-btn"
              onClick={joinChat}
              disabled={!displayName.trim()}
            >
              Join Chat →
            </button>
          </div>
        ) : (
          <>
            {/* Messages */}
            <div className="lc-messages">
              {messages.map((msg, i) => {
                if (msg.type === "system") {
                  return <div key={i} className="lc-system-msg">— {msg.text} —</div>;
                }
                const isMe = msg.socketId === socket.id;
                return (
                  <div key={i} className={`lc-bubble-wrap ${isMe ? "me" : "other"}`}>
                    <div
                      className="lc-avatar"
                      style={{ background: getColor(msg.name) }}
                    >
                      {getInitials(msg.name)}
                    </div>
                    <div>
                      <div className="lc-sender">{isMe ? "You" : msg.name}</div>
                      <div className={`lc-bubble ${isMe ? "me" : "other"}`}>
                        {msg.text}
                      </div>
                      <div className="lc-time">{formatTime(msg.timestamp)}</div>
                    </div>
                  </div>
                );
              })}
              <div className="lc-typing">{typingText}</div>
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="lc-input-area">
              <input
                className="lc-input"
                type="text"
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKey}
                placeholder="Type a message..."
              />
              <button
                className="lc-send-btn"
                onClick={sendMessage}
                disabled={!input.trim()}
              >
                ➤
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default LiveChat;
