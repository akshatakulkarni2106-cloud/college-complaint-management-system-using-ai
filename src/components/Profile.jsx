import { useState, useRef, useEffect } from "react";

const styles = `
  .pf-root { max-width: 540px; }

  /* ── TABS ── */
  .pf-tabs {
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
    background: #13162b;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 12px;
    padding: 5px;
  }

  .pf-tab {
    flex: 1;
    padding: 9px;
    border: none;
    border-radius: 9px;
    background: transparent;
    color: #6b7280;
    font-size: 13px;
    font-family: 'DM Sans', sans-serif;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
  }

  .pf-tab.active {
    background: linear-gradient(135deg, rgba(244,63,142,0.15), rgba(124,58,237,0.12));
    color: #f43f8e;
    border: 1px solid rgba(244,63,142,0.2);
  }

  /* ── AVATAR ── */
  .pf-avatar-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 24px;
  }

  .pf-avatar-wrap {
    position: relative;
    width: 90px; height: 90px;
    margin-bottom: 12px;
  }

  .pf-avatar-img {
    width: 90px; height: 90px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid rgba(244,63,142,0.4);
    box-shadow: 0 0 20px rgba(244,63,142,0.2);
  }

  .pf-avatar-placeholder {
    width: 90px; height: 90px;
    border-radius: 50%;
    background: linear-gradient(135deg, #7c3aed, #f43f8e);
    display: flex; align-items: center; justify-content: center;
    font-size: 36px;
    border: 3px solid rgba(244,63,142,0.4);
    box-shadow: 0 0 20px rgba(244,63,142,0.2);
  }

  .pf-avatar-edit {
    position: absolute;
    bottom: 2px; right: 2px;
    width: 26px; height: 26px;
    border-radius: 50%;
    background: linear-gradient(135deg, #f43f8e, #7c3aed);
    border: 2px solid #0d0f1a;
    display: flex; align-items: center; justify-content: center;
    font-size: 12px;
    cursor: pointer;
    transition: transform 0.2s;
    padding: 0;
  }

  .pf-avatar-edit:hover { transform: scale(1.15); }

  .pf-avatar-name {
    font-family: 'Syne', sans-serif;
    font-size: 17px;
    font-weight: 700;
    color: #e8eaf6;
    margin-bottom: 4px;
  }

  .pf-avatar-role {
    font-size: 11px;
    color: #6b7280;
    background: #1a1e35;
    padding: 3px 12px;
    border-radius: 20px;
    border: 1px solid rgba(255,255,255,0.07);
    text-transform: capitalize;
  }

  .pf-uploading {
    font-size: 12px; color: #f43f8e;
    margin-top: 6px;
    animation: blink 1s infinite;
  }

  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.4} }

  /* ── INFO CARD ── */
  .pf-info-card {
    background: #13162b;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 16px;
    overflow: hidden;
    margin-bottom: 20px;
  }

  .pf-info-card::before {
    content: '';
    display: block;
    height: 2px;
    background: linear-gradient(90deg, #7c3aed, #f43f8e);
  }

  .pf-info-row {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 20px;
    border-bottom: 1px solid rgba(255,255,255,0.05);
  }

  .pf-info-row:last-child { border-bottom: none; }

  .pf-info-icon {
    font-size: 16px;
    width: 34px; height: 34px;
    background: #1a1e35;
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }

  .pf-info-label {
    font-size: 11px; color: #6b7280;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    font-weight: 600;
    margin-bottom: 2px;
  }

  .pf-info-value {
    font-size: 14px; color: #e8eaf6; font-weight: 500;
  }

  .pf-info-empty {
    font-size: 13px; color: #6b7280; font-style: italic;
  }

  /* ── EDIT FORM ── */
  .pf-form-card {
    background: #13162b;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 16px;
    padding: 20px;
    margin-bottom: 20px;
  }

  .pf-form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin-bottom: 16px;
  }

  .pf-form-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .pf-form-label {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    color: #6b7280;
  }

  .pf-form-input {
    padding: 10px 14px;
    background: #1a1e35;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 10px;
    color: #e8eaf6;
    font-size: 13.5px;
    font-family: 'DM Sans', sans-serif;
    outline: none;
    transition: border 0.2s;
    width: 100%;
  }

  .pf-form-input::placeholder { color: #6b7280; }
  .pf-form-input:focus {
    border-color: rgba(244,63,142,0.4);
    box-shadow: 0 0 0 3px rgba(244,63,142,0.08);
  }

  .pf-save-btn {
    width: 100%;
    padding: 11px;
    background: linear-gradient(135deg, #f43f8e, #7c3aed);
    border: none;
    border-radius: 10px;
    color: #fff;
    font-size: 14px;
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.15s;
  }

  .pf-save-btn:hover { opacity: 0.88; transform: translateY(-1px); }

  .pf-success {
    font-size: 12px; color: #4ade80;
    text-align: center; margin-top: 8px;
  }

  /* ── BACK BTN ── */
  .pf-back-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 11px 22px;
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

  .pf-back-btn:hover { background: #222640; color: #e8eaf6; transform: translateY(-1px); }
  .pf-file-input { display: none; }
`;

function Profile({ goBack }) {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const [tab, setTab] = useState("profile"); // "profile" | "info"
  const [image, setImage] = useState(user?.photo || null);
  const [uploading, setUploading] = useState(false);
  const [saved, setSaved] = useState(false);

  // Student info form state
  const [age, setAge] = useState(user?.age || "");
  const [branch, setBranch] = useState(user?.branch || "");
  const [division, setDivision] = useState(user?.division || "");
  const [rollNo, setRollNo] = useState(user?.roll_no || "");

  const fileRef = useRef(null);

  useEffect(() => {
    if (!user?.email) return;
    fetch(`http://localhost:5000/get-photo/${user.email}`)
      .then(res => res.json())
      .then(data => { if (data.photo) setImage(data.photo); })
      .catch(() => {});
  }, []);

  if (!user) return <p style={{ color: "#6b7280" }}>No user found</p>;

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result;
      setUploading(true);
      fetch("http://localhost:5000/upload-photo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email, photo: base64 }),
      })
        .then(res => res.json())
        .then(() => {
          setImage(base64);
          const updated = { ...user, photo: base64 };
          localStorage.setItem("user", JSON.stringify(updated));
          setUser(updated);
          setUploading(false);
        })
        .catch(() => { alert("Failed to upload photo"); setUploading(false); });
    };
    reader.readAsDataURL(file);
  };

  const handleSaveInfo = () => {
    fetch("http://localhost:5000/update-info", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: user.email, age, branch, division, roll_no: rollNo }),
    })
      .then(res => res.json())
      .then(() => {
        const updated = { ...user, age, branch, division, roll_no: rollNo };
        localStorage.setItem("user", JSON.stringify(updated));
        setUser(updated);
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
      })
      .catch(() => alert("Failed to save info"));
  };

  return (
    <>
      <style>{styles}</style>
      <div className="pf-root">

        {/* Avatar always visible */}
        <div className="pf-avatar-section">
          <div className="pf-avatar-wrap">
            {image
              ? <img className="pf-avatar-img" src={image} alt="Profile" />
              : <div className="pf-avatar-placeholder">👤</div>
            }
            <button className="pf-avatar-edit" onClick={() => fileRef.current.click()}>✏️</button>
            <input ref={fileRef} type="file" accept="image/*" className="pf-file-input" onChange={handleImageChange} />
          </div>
          <div className="pf-avatar-name">{user.name}</div>
          <div className="pf-avatar-role">{user.role}</div>
          {uploading && <div className="pf-uploading">⏳ Uploading...</div>}
        </div>

        {/* Tabs */}
        <div className="pf-tabs">
          <button className={`pf-tab ${tab === "profile" ? "active" : ""}`} onClick={() => setTab("profile")}>
            👤 Profile
          </button>
          <button className={`pf-tab ${tab === "info" ? "active" : ""}`} onClick={() => setTab("info")}>
            🎓 Student Info
          </button>
        </div>

        {/* ── PROFILE TAB ── */}
        {tab === "profile" && (
          <div className="pf-info-card">
            <div className="pf-info-row">
              <div className="pf-info-icon">👤</div>
              <div>
                <div className="pf-info-label">Full Name</div>
                <div className="pf-info-value">{user.name}</div>
              </div>
            </div>
            <div className="pf-info-row">
              <div className="pf-info-icon">📧</div>
              <div>
                <div className="pf-info-label">Email Address</div>
                <div className="pf-info-value">{user.email}</div>
              </div>
            </div>
            <div className="pf-info-row">
              <div className="pf-info-icon">🎓</div>
              <div>
                <div className="pf-info-label">Role</div>
                <div className="pf-info-value" style={{ textTransform: "capitalize" }}>{user.role}</div>
              </div>
            </div>
          </div>
        )}

        {/* ── STUDENT INFO TAB ── */}
        {tab === "info" && (
          <>
            {/* View current info */}
            <div className="pf-info-card">
              <div className="pf-info-row">
                <div className="pf-info-icon">🎂</div>
                <div>
                  <div className="pf-info-label">Age</div>
                  {user.age ? <div className="pf-info-value">{user.age}</div> : <div className="pf-info-empty">Not set</div>}
                </div>
              </div>
              <div className="pf-info-row">
                <div className="pf-info-icon">🏫</div>
                <div>
                  <div className="pf-info-label">Branch</div>
                  {user.branch ? <div className="pf-info-value">{user.branch}</div> : <div className="pf-info-empty">Not set</div>}
                </div>
              </div>
              <div className="pf-info-row">
                <div className="pf-info-icon">📚</div>
                <div>
                  <div className="pf-info-label">Division</div>
                  {user.division ? <div className="pf-info-value">{user.division}</div> : <div className="pf-info-empty">Not set</div>}
                </div>
              </div>
              <div className="pf-info-row">
                <div className="pf-info-icon">🔢</div>
                <div>
                  <div className="pf-info-label">Roll No</div>
                  {user.roll_no ? <div className="pf-info-value">{user.roll_no}</div> : <div className="pf-info-empty">Not set</div>}
                </div>
              </div>
            </div>

            {/* Edit form */}
            <div className="pf-form-card">
              <div className="pf-form-grid">
                <div className="pf-form-field">
                  <label className="pf-form-label">Age</label>
                  <input className="pf-form-input" placeholder="e.g. 20" value={age} onChange={e => setAge(e.target.value)} />
                </div>
                <div className="pf-form-field">
                  <label className="pf-form-label">Division</label>
                  <input className="pf-form-input" placeholder="e.g. A" value={division} onChange={e => setDivision(e.target.value)} />
                </div>
                <div className="pf-form-field">
                  <label className="pf-form-label">Branch</label>
                  <input className="pf-form-input" placeholder="e.g. Computer Science" value={branch} onChange={e => setBranch(e.target.value)} />
                </div>
                <div className="pf-form-field">
                  <label className="pf-form-label">Roll No</label>
                  <input className="pf-form-input" placeholder="e.g. 42" value={rollNo} onChange={e => setRollNo(e.target.value)} />
                </div>
              </div>
              <button className="pf-save-btn" onClick={handleSaveInfo}>Save Info ✓</button>
              {saved && <div className="pf-success">✅ Info saved successfully!</div>}
            </div>
          </>
        )}

        <button className="pf-back-btn" onClick={goBack}>← Back</button>
      </div>
    </>
  );
}

export default Profile;
