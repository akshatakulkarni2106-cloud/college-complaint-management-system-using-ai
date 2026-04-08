import { useState, useRef, useEffect } from "react";

const styles = `
  .cb-root {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 400px;
    font-family: 'DM Sans', sans-serif;
  }

  /* ── MESSAGES AREA ── */
  .cb-messages {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    scrollbar-width: thin;
    scrollbar-color: rgba(255,255,255,0.1) transparent;
  }

  .cb-messages::-webkit-scrollbar { width: 4px; }
  .cb-messages::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }

  /* Empty state */
  .cb-empty {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: #6b7280;
    font-size: 13px;
    gap: 8px;
    padding: 30px;
    text-align: center;
  }

  .cb-empty-icon { font-size: 32px; }

  /* Message bubbles */
  .cb-bubble-wrap {
    display: flex;
    gap: 8px;
    align-items: flex-end;
  }

  .cb-bubble-wrap.user { flex-direction: row-reverse; }

  .cb-avatar {
    width: 28px; height: 28px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 13px;
    flex-shrink: 0;
  }

  .cb-avatar.bot  { background: linear-gradient(135deg, #7c3aed, #f43f8e); }
  .cb-avatar.user { background: #1a1e35; border: 1px solid rgba(255,255,255,0.1); }

  .cb-bubble {
    max-width: 78%;
    padding: 10px 14px;
    border-radius: 16px;
    font-size: 13.5px;
    line-height: 1.5;
  }

  .cb-bubble.user {
    background: linear-gradient(135deg, #f43f8e, #7c3aed);
    color: #fff;
    border-bottom-right-radius: 4px;
  }

  .cb-bubble.bot {
    background: #1a1e35;
    color: #e8eaf6;
    border: 1px solid rgba(255,255,255,0.07);
    border-bottom-left-radius: 4px;
  }

  .cb-sender {
    font-size: 10px;
    color: #6b7280;
    margin-bottom: 3px;
    padding: 0 4px;
  }

  .cb-bubble-wrap.user .cb-sender { text-align: right; }

  /* ── INPUT AREA ── */
  .cb-input-area {
    padding: 12px 14px;
    border-top: 1px solid rgba(255,255,255,0.07);
    display: flex;
    gap: 8px;
    align-items: center;
    background: #13162b;
  }

  .cb-input {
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

  .cb-input::placeholder { color: #6b7280; }
  .cb-input:focus { border-color: rgba(244,63,142,0.4); }

  .cb-send-btn {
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

  .cb-send-btn:hover { opacity: 0.88; transform: translateY(-1px); }
  .cb-send-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
`;

function Chatbot() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = { sender: "user", text: message };
    setChat([...chat, userMessage]);
    setMessage("");
    setLoading(true);

    const res = await fetch("http://localhost:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();
    const botMessage = { sender: "bot", text: data.reply };
    setChat((prev) => [...prev, botMessage]);
    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <>
      <style>{styles}</style>
      <div className="cb-root">

        {/* Messages */}
        <div className="cb-messages">
          {chat.length === 0 ? (
            <div className="cb-empty">
              <span className="cb-empty-icon">🤖</span>
              <span>Ask me anything about your complaints!</span>
            </div>
          ) : (
            chat.map((c, index) => (
              <div key={index} className={`cb-bubble-wrap ${c.sender}`}>
                <div className={`cb-avatar ${c.sender}`}>
                  {c.sender === "user" ? "👤" : "🤖"}
                </div>
                <div>
                  <div className="cb-sender">
                    {c.sender === "user" ? "You" : "AI Assistant"}
                  </div>
                  <div className={`cb-bubble ${c.sender}`}>{c.text}</div>
                </div>
              </div>
            ))
          )}

          {loading && (
            <div className="cb-bubble-wrap bot">
              <div className="cb-avatar bot">🤖</div>
              <div>
                <div className="cb-sender">AI Assistant</div>
                <div className="cb-bubble bot" style={{ color: "#6b7280" }}>Typing…</div>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="cb-input-area">
          <input
            className="cb-input"
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask something..."
          />
          <button
            className="cb-send-btn"
            onClick={sendMessage}
            disabled={!message.trim() || loading}
          >
            ➤
          </button>
        </div>

      </div>
    </>
  );
}

export default Chatbot;
