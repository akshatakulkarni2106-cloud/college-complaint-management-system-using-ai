import { useState, useEffect, useRef } from "react";

function RaiseComplaint() {
  const [title, setTitle]             = useState("");
  const [category, setCategory]       = useState("Wi-Fi");
  const [description, setDescription] = useState("");
  const [phone, setPhone]             = useState("");
  const [image, setImage]             = useState(null);
  const [preview, setPreview]         = useState(null);

  // [NEW] AI suggestion states
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [aiLoading, setAiLoading]       = useState(false);
  const typingTimer                     = useRef(null);

  const categories = ["Wi-Fi", "Water", "Electricity", "Classroom", "Hostel"];

  // [NEW] Ask backend AI to suggest a category
  const getSuggestion = async (text) => {
    if (text.trim().length < 15) {
      setAiSuggestion(null);
      return;
    }
    setAiLoading(true);
    try {
      const res = await fetch("http://localhost:5000/suggest-category", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: text }),
      });
      const data = await res.json();
      if (data.category && categories.includes(data.category)) {
        setAiSuggestion(data.category);
      } else {
        setAiSuggestion(null);
      }
    } catch {
      setAiSuggestion(null);
    } finally {
      setAiLoading(false);
    }
  };

  // [NEW] Wait 1 second after student stops typing, then call AI
  const handleDescriptionChange = (e) => {
    const val = e.target.value;
    setDescription(val);
    setAiSuggestion(null);
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => getSuggestion(val), 1000);
  };

  useEffect(() => {
    return () => clearTimeout(typingTimer.current);
  }, []);

  // [NEW] Accept AI suggestion
  const acceptSuggestion = () => {
    setCategory(aiSuggestion);
    setAiSuggestion(null);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert("Image too large! Please upload under 2MB.");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    if (!title || !description || !phone) {
      alert("Please fill all fields");
      return;
    }
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please login first!");
      return;
    }
    fetch("http://localhost:5000/complaints", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title, category, description, phone,
        status: "Pending", user_id: user.id,
        image: image || null,
      }),
    })
      .then((res) => res.json())
      .then(() => {
        alert("Complaint submitted successfully 🎉");
        setTitle(""); setCategory("Wi-Fi");
        setDescription(""); setPhone("");
        setImage(null); setPreview(null);
        setAiSuggestion(null);
      })
      .catch(() => alert("Error sending complaint"));
  };

  return (
    <div className="form-wrapper">
      <div className="form-card">
        <h3>Raise a Complaint</h3>

        <label>Complaint Title</label>
        <input
          type="text"
          placeholder="Enter complaint title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Category</label>
        <select value={category} onChange={(e) => { setCategory(e.target.value); setAiSuggestion(null); }}>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>

        {/* [NEW] AI loading indicator */}
        {aiLoading && (
          <div style={{ marginTop: "6px", fontSize: "12px", color: "#a78bfa", display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ display: "inline-block", animation: "spin 1s linear infinite" }}>⏳</span>
            AI is suggesting a category...
          </div>
        )}

        {/* [NEW] AI suggestion card */}
        {aiSuggestion && !aiLoading && aiSuggestion !== category && (
          <div style={{
            marginTop: "8px",
            padding: "10px 14px",
            background: "rgba(124,58,237,0.12)",
            border: "1px solid rgba(124,58,237,0.35)",
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px",
          }}>
            <div style={{ fontSize: "13px", color: "#c4b5fd" }}>
              🤖 AI suggests: <strong style={{ color: "#a78bfa" }}>{aiSuggestion}</strong>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={acceptSuggestion}
                style={{
                  padding: "4px 12px",
                  background: "#7c3aed",
                  border: "none",
                  borderRadius: "6px",
                  color: "#fff",
                  fontSize: "12px",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                ✓ Use this
              </button>
              <button
                onClick={() => setAiSuggestion(null)}
                style={{
                  padding: "4px 10px",
                  background: "transparent",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "6px",
                  color: "#6b7280",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>
          </div>
        )}

        <label style={{ marginTop: "14px" }}>Description</label>
        <textarea
          rows="4"
          placeholder="Explain your issue — AI will suggest a category!"
          value={description}
          onChange={handleDescriptionChange}
        />

        <label>Phone Number</label>
        <input
          type="text"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <label>Upload Photo (optional)</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          style={{
            background: "#1a1e35",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "8px",
            padding: "8px",
            color: "#9ca3af",
            fontSize: "13px",
            cursor: "pointer",
            width: "100%",
          }}
        />

        {preview && (
          <div style={{ marginTop: "12px", position: "relative" }}>
            <img
              src={preview}
              alt="Preview"
              style={{
                width: "100%",
                maxHeight: "200px",
                objectFit: "cover",
                borderRadius: "10px",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            />
            <button
              onClick={() => { setImage(null); setPreview(null); }}
              style={{
                position: "absolute", top: "8px", right: "8px",
                background: "rgba(0,0,0,0.6)", border: "none",
                borderRadius: "50%", width: "26px", height: "26px",
                color: "#fff", cursor: "pointer", fontSize: "14px",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >✕</button>
          </div>
        )}

        <button onClick={handleSubmit}>Submit Complaint</button>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default RaiseComplaint;
