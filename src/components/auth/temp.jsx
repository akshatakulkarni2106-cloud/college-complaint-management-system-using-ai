import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@700;800&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --accent: #f43f8e;
    --accent2: #7c3aed;
    --text: #e8eaf6;
    --muted: #9ca3af;
  }

  body { font-family: 'DM Sans', sans-serif; color: var(--text); }

  .su-canvas {
    position: fixed; top: 0; left: 0;
    width: 100%; height: 100%; z-index: 0;
  }

  .su-grid {
    position: fixed; top: 0; left: 0;
    width: 100%; height: 100%;
    pointer-events: none; z-index: 1;
    background-image:
      linear-gradient(rgba(124,58,237,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(124,58,237,0.04) 1px, transparent 1px);
    background-size: 60px 60px;
    animation: gridMove 20s linear infinite;
  }
  @keyframes gridMove {
    0%   { background-position: 0 0; }
    100% { background-position: 60px 60px; }
  }

  .su-particles {
    position: fixed; top: 0; left: 0;
    width: 100%; height: 100%;
    pointer-events: none; z-index: 2; overflow: hidden;
  }
  .su-particle {
    position: absolute; border-radius: 50%;
    animation: floatUp linear infinite; opacity: 0;
  }
  @keyframes floatUp {
    0%   { transform: translateY(100vh) scale(0); opacity: 0; }
    10%  { opacity: 0.5; }
    90%  { opacity: 0.25; }
    100% { transform: translateY(-10vh) scale(1.2); opacity: 0; }
  }

  .su-emojis {
    position: fixed; top: 0; left: 0;
    width: 100%; height: 100%;
    pointer-events: none; z-index: 2; overflow: hidden;
  }
  .su-emoji {
    position: absolute;
    animation: emojiFloat linear infinite;
    opacity: 0; user-select: none;
  }
  @keyframes emojiFloat {
    0%   { transform: translateY(110vh) rotate(0deg); opacity: 0; }
    8%   { opacity: 0.55; }
    92%  { opacity: 0.3; }
    100% { transform: translateY(-10vh) rotate(360deg); opacity: 0; }
  }

  .su-confetti-wrap {
    position: fixed; top: 0; left: 0;
    width: 100%; height: 100%;
    pointer-events: none; z-index: 100; overflow: hidden;
  }
  .confetti-piece {
    position: absolute; top: -10px;
    border-radius: 2px;
    animation: confettiFall linear forwards;
  }
  @keyframes confettiFall {
    0%   { transform: translateY(0) rotate(0deg) scale(1); opacity: 1; }
    80%  { opacity: 1; }
    100% { transform: translateY(110vh) rotate(720deg) scale(0.5); opacity: 0; }
  }

  .su-root {
    min-height: 100vh;
    display: flex; align-items: center; justify-content: center;
    position: relative; z-index: 3; padding: 24px;
  }

  .su-card {
    position: relative; z-index: 10;
    background: rgba(13, 15, 26, 0.84);
    backdrop-filter: blur(30px);
    -webkit-backdrop-filter: blur(30px);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 28px;
    padding: 48px 44px;
    width: 100%; max-width: 430px;
    box-shadow:
      0 0 0 1px rgba(124,58,237,0.08),
      0 32px 80px rgba(0,0,0,0.65),
      inset 0 1px 0 rgba(255,255,255,0.06);
    animation: cardIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
    transition: box-shadow 0.4s;
  }
  .su-card:hover {
    box-shadow:
      0 0 0 1px rgba(124,58,237,0.2),
      0 32px 80px rgba(0,0,0,0.65),
      0 0 60px rgba(124,58,237,0.08),
      inset 0 1px 0 rgba(255,255,255,0.08);
  }
  @keyframes cardIn {
    from { opacity: 0; transform: translateY(32px) scale(0.96); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  .su-card::before {
    content: '';
    position: absolute; top: 0; left: 50%; transform: translateX(-50%);
    width: 55%; height: 2px;
    background: linear-gradient(90deg, transparent, #7c3aed, #f43f8e, transparent);
    border-radius: 0 0 4px 4px;
    box-shadow: 0 0 20px rgba(124,58,237,0.5);
    transition: width 0.4s;
  }
  .su-card:hover::before { width: 85%; }

  .su-card::after {
    content: '';
    position: absolute; inset: -1px;
    border-radius: 28px;
    background: linear-gradient(135deg, rgba(124,58,237,0.12), transparent 40%, rgba(244,63,142,0.1));
    pointer-events: none; z-index: -1;
  }

  .su-icon-wrap { display: flex; justify-content: center; margin-bottom: 14px; }
  .su-icon-circle {
    width: 68px; height: 68px; border-radius: 50%;
    background: linear-gradient(135deg, rgba(124,58,237,0.22), rgba(244,63,142,0.22));
    border: 1px solid rgba(124,58,237,0.35);
    display: flex; align-items: center; justify-content: center;
    font-size: 32px;
    animation: iconPulse 3s ease-in-out infinite;
  }
  @keyframes iconPulse {
    0%,100% { box-shadow: 0 0 20px rgba(124,58,237,0.2); }
    50%      { box-shadow: 0 0 44px rgba(124,58,237,0.45), 0 0 70px rgba(244,63,142,0.2); }
  }

  .su-card h2 {
    font-family: 'Syne', sans-serif;
    font-size: 23px; font-weight: 800;
    text-align: center; color: var(--text);
    margin-bottom: 4px; letter-spacing: 0.01em;
  }

  .su-typewriter {
    text-align: center; font-size: 13px;
    color: var(--muted); margin-bottom: 26px; min-height: 20px;
  }
  .su-cursor {
    display: inline-block; width: 2px; height: 13px;
    background: #7c3aed; margin-left: 2px; vertical-align: middle;
    animation: blink 0.75s step-end infinite;
  }
  @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }

  .su-steps {
    display: flex; align-items: center; justify-content: center;
    gap: 8px; margin-bottom: 24px;
  }
  .su-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: rgba(255,255,255,0.12);
    transition: all 0.35s cubic-bezier(0.34,1.56,0.64,1);
  }
  .su-dot.active { width: 26px; border-radius: 4px; background: linear-gradient(90deg, #7c3aed, #f43f8e); box-shadow: 0 0 12px rgba(124,58,237,0.55); }
  .su-dot.done { background: rgba(124,58,237,0.55); }

  .su-field { margin-bottom: 15px; }
  .su-field label {
    display: flex; align-items: center; gap: 6px;
    font-size: 11px; font-weight: 600;
    letter-spacing: 0.09em; text-transform: uppercase;
    color: var(--muted); margin-bottom: 7px;
  }
  .su-label-check { font-size: 12px; animation: popIn 0.3s cubic-bezier(0.34,1.56,0.64,1); }
  @keyframes popIn { from { transform: scale(0); } to { transform: scale(1); } }

  .su-input-wrap { position: relative; }
  .su-input-icon {
    position: absolute; left: 14px; top: 50%;
    transform: translateY(-50%); font-size: 15px; pointer-events: none;
  }
  .su-input {
    width: 100%; padding: 13px 42px 13px 42px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 14px; color: var(--text);
    font-size: 14px; font-family: 'DM Sans', sans-serif;
    outline: none;
    transition: border 0.2s, box-shadow 0.2s, background 0.2s;
  }
  .su-input::placeholder { color: rgba(156,163,175,0.55); }
  .su-input:focus {
    border-color: rgba(124,58,237,0.55);
    background: rgba(124,58,237,0.04);
    box-shadow: 0 0 0 3px rgba(124,58,237,0.12), 0 0 22px rgba(124,58,237,0.09);
  }
  .su-input.valid { border-color: rgba(52,211,153,0.45); background: rgba(52,211,153,0.03); }

  .su-eye {
    position: absolute; right: 14px; top: 50%;
    transform: translateY(-50%);
    cursor: pointer; font-size: 16px;
    opacity: 0.5; transition: opacity 0.2s; user-select: none;
  }
  .su-eye:hover { opacity: 1; }

  .strength-bar-wrap { display: flex; gap: 4px; margin-top: 8px; }
  .strength-seg {
    flex: 1; height: 3px; border-radius: 2px;
    background: rgba(255,255,255,0.08);
    transition: background 0.35s, transform 0.2s;
  }
  .strength-seg.weak   { background: #ef4444; }
  .strength-seg.medium { background: #f59e0b; }
  .strength-seg.strong { background: #34d399; transform: scaleY(1.4); }
  .strength-label { font-size: 11px; margin-top: 5px; color: var(--muted); }
  .strength-label.weak   { color: #ef4444; }
  .strength-label.medium { color: #f59e0b; }
  .strength-label.strong { color: #34d399; }

  .su-tips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
  .su-tip {
    font-size: 10px; padding: 3px 8px; border-radius: 20px;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.08);
    color: var(--muted); transition: all 0.25s;
  }
  .su-tip.met { background: rgba(52,211,153,0.12); border-color: rgba(52,211,153,0.3); color: #34d399; }

  .su-btn {
    width: 100%; padding: 14px; margin-top: 10px;
    background: linear-gradient(135deg, #7c3aed, #f43f8e);
    border: none; border-radius: 14px;
    color: #fff; font-size: 15px;
    font-family: 'Syne', sans-serif; font-weight: 700;
    letter-spacing: 0.04em; cursor: pointer;
    position: relative; overflow: hidden;
    transition: transform 0.15s, box-shadow 0.2s, opacity 0.2s;
    box-shadow: 0 4px 20px rgba(124,58,237,0.35);
  }
  .su-btn::before {
    content: '';
    position: absolute; top: 0; left: -100%;
    width: 100%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent);
    transition: left 0.5s;
  }
  .su-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(124,58,237,0.55), 0 0 60px rgba(244,63,142,0.2); }
  .su-btn:hover:not(:disabled)::before { left: 100%; }
  .su-btn:active { transform: translateY(0); }
  .su-btn:disabled { opacity: 0.55; cursor: not-allowed; }

  .su-divider { display: flex; align-items: center; gap: 12px; margin: 20px 0 16px; }
  .su-divider::before, .su-divider::after { content: ''; flex: 1; height: 1px; background: rgba(255,255,255,0.06); }
  .su-divider span { font-size: 12px; color: var(--muted); }

  .su-switch { text-align: center; font-size: 13.5px; color: var(--muted); }
  .su-switch span { color: #7c3aed; font-weight: 600; cursor: pointer; transition: opacity 0.2s; }
  .su-switch span:hover { opacity: 0.75; text-decoration: underline; }

  .su-success {
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    padding: 16px 0;
    animation: cardIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
  }
  .su-success-circle {
    width: 88px; height: 88px; border-radius: 50%;
    background: linear-gradient(135deg, rgba(52,211,153,0.2), rgba(124,58,237,0.2));
    border: 2px solid rgba(52,211,153,0.45);
    display: flex; align-items: center; justify-content: center;
    font-size: 40px; margin-bottom: 20px;
    animation: successPop 0.6s cubic-bezier(0.34,1.56,0.64,1) both;
    box-shadow: 0 0 50px rgba(52,211,153,0.3);
  }
  @keyframes successPop {
    from { transform: scale(0) rotate(-20deg); opacity: 0; }
    to   { transform: scale(1) rotate(0deg); opacity: 1; }
  }
  .su-success-title { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 800; color: var(--text); margin-bottom: 8px; }
  .su-success-sub { font-size: 13px; color: var(--muted); margin-bottom: 24px; text-align: center; }
  .su-redirect-bar { width: 200px; height: 3px; border-radius: 2px; background: rgba(255,255,255,0.08); overflow: hidden; }
  .su-redirect-fill { height: 100%; border-radius: 2px; background: linear-gradient(90deg, #7c3aed, #f43f8e); animation: fillBar 2s linear forwards; }
  @keyframes fillBar { from { width: 0; } to { width: 100%; } }
`;

// ── TYPEWRITER HOOK ──
function useTypewriter(texts, speed = 65, pause = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[idx];
    let timeout;
    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), speed / 2);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setIdx(i => (i + 1) % texts.length);
    }
    setDisplayed(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, idx, texts, speed, pause]);

  return displayed;
}

// ── CONFETTI ──
function Confetti({ active }) {
  const [pieces, setPieces] = useState([]);
  useEffect(() => {
    if (!active) return;
    const colors = ["#f43f8e","#7c3aed","#34d399","#f59e0b","#60a5fa","#fff","#fb923c"];
    setPieces(Array.from({ length: 100 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      width: `${Math.random() * 8 + 5}px`,
      height: `${Math.random() * 14 + 6}px`,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: `${Math.random() * 1.5 + 1.5}s`,
      delay: `${Math.random() * 0.8}s`,
      rotate: `${Math.random() * 360}deg`,
    })));
    const t = setTimeout(() => setPieces([]), 4000);
    return () => clearTimeout(t);
  }, [active]);
  if (!pieces.length) return null;
  return (
    <div className="su-confetti-wrap">
      {pieces.map(p => (
        <div key={p.id} className="confetti-piece" style={{
          left: p.left, width: p.width, height: p.height,
          background: p.color, animationDuration: p.duration,
          animationDelay: p.delay, transform: `rotate(${p.rotate})`,
        }} />
      ))}
    </div>
  );
}

// ── PARTICLES ──
function Particles() {
  const items = Array.from({ length: 18 }, (_, i) => ({
    id: i, left: `${Math.random() * 100}%`,
    size: `${Math.random() * 6 + 3}px`,
    dur: `${Math.random() * 10 + 8}s`,
    delay: `${Math.random() * 12}s`,
    bg: i % 2 === 0 ? "rgba(124,58,237,0.5)" : "rgba(244,63,142,0.5)",
  }));
  return (
    <div className="su-particles">
      {items.map(p => (
        <div key={p.id} className="su-particle" style={{
          left: p.left, width: p.size, height: p.size,
          animationDuration: p.dur, animationDelay: p.delay, background: p.bg,
        }} />
      ))}
    </div>
  );
}

// ── FLOATING EMOJIS ──
function FloatingEmojis() {
  const emojis = ["✨","🎓","💫","🌟","🔥","⚡","🎯","💎","🚀","🌈","💜","🎆"];
  const items = Array.from({ length: 14 }, (_, i) => ({
    id: i, emoji: emojis[i % emojis.length],
    left: `${Math.random() * 100}%`,
    dur: `${Math.random() * 14 + 12}s`,
    delay: `${Math.random() * 15}s`,
    size: `${Math.random() * 12 + 16}px`,
  }));
  return (
    <div className="su-emojis">
      {items.map(p => (
        <div key={p.id} className="su-emoji" style={{
          left: p.left, fontSize: p.size,
          animationDuration: p.dur, animationDelay: p.delay,
        }}>{p.emoji}</div>
      ))}
    </div>
  );
}

// ── CANVAS with mouse aurora ──
function AnimatedBackground() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    const onMouse = (e) => {
      mouseRef.current = { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight };
    };
    window.addEventListener("mousemove", onMouse);

    const orbs = [
      { x: 0.2, y: 0.3, r: 310, color: "124,58,237", speed: 0.004, phase: 0 },
      { x: 0.8, y: 0.6, r: 270, color: "244,63,142", speed: 0.006, phase: 1 },
      { x: 0.5, y: 0.8, r: 200, color: "79,70,229",  speed: 0.003, phase: 2 },
      { x: 0.1, y: 0.1, r: 180, color: "244,63,142", speed: 0.005, phase: 3 },
      { x: 0.9, y: 0.85,r: 160, color: "124,58,237", speed: 0.007, phase: 4 },
    ];

    const stars = Array.from({ length: 130 }, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1.2 + 0.2,
      alpha: Math.random() * 0.5 + 0.1,
      speed: Math.random() * 0.02 + 0.005,
      phase: Math.random() * Math.PI * 2,
    }));

    let t = 0;
    const draw = () => {
      const W = canvas.width; const H = canvas.height;
      t++;
      ctx.fillStyle = "#0d0f1a";
      ctx.fillRect(0, 0, W, H);

      orbs.forEach(o => {
        const ox = (o.x + Math.sin(t * o.speed + o.phase) * 0.12) * W;
        const oy = (o.y + Math.cos(t * o.speed * 1.3 + o.phase) * 0.1) * H;
        const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, o.r);
        g.addColorStop(0, `rgba(${o.color},0.2)`);
        g.addColorStop(0.5, `rgba(${o.color},0.08)`);
        g.addColorStop(1, `rgba(${o.color},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ox, oy, o.r, 0, Math.PI * 2); ctx.fill();
      });

      // Mouse aurora
      const mx = mouseRef.current.x * W;
      const my = mouseRef.current.y * H;
      const ag = ctx.createRadialGradient(mx, my, 0, mx, my, 230);
      ag.addColorStop(0, "rgba(124,58,237,0.13)");
      ag.addColorStop(0.5, "rgba(244,63,142,0.06)");
      ag.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(mx, my, 230, 0, Math.PI * 2); ctx.fill();

      stars.forEach(s => {
        const alpha = s.alpha * (0.6 + 0.4 * Math.sin(t * s.speed + s.phase));
        ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha})`; ctx.fill();
      });

      for (let y = 0; y < H; y += 4) { ctx.fillStyle = "rgba(0,0,0,0.025)"; ctx.fillRect(0, y, W, 1); }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  return <canvas ref={canvasRef} className="su-canvas" />;
}

// ── PASSWORD STRENGTH ──
function getStrength(pwd) {
  if (!pwd) return { level: 0, label: "", key: "" };
  let s = 0;
  if (pwd.length >= 6) s++;
  if (pwd.length >= 10) s++;
  if (/[A-Z]/.test(pwd)) s++;
  if (/[0-9]/.test(pwd)) s++;
  if (/[^A-Za-z0-9]/.test(pwd)) s++;
  if (s <= 2) return { level: 1, label: "Weak", key: "weak" };
  if (s <= 3) return { level: 2, label: "Medium", key: "medium" };
  return { level: 3, label: "Strong 🔥", key: "strong" };
}

// ── MAIN ──
function Signup({ goBack }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [confetti, setConfetti] = useState(false);

  const subtitle = useTypewriter([
    "Join the College Complaint System ✨",
    "Your voice matters 🎯",
    "Get started in seconds 🚀",
    "Secure & easy signup 🔒",
  ]);

  const strength = getStrength(password);
  const isNameValid = name.trim().length >= 2;
  const isEmailValid = email.endsWith("@gmail.com");
  const isPasswordValid = password.length >= 6;
  const step = [isNameValid, isEmailValid, isPasswordValid].filter(Boolean).length;

  const pwdTips = [
    { label: "6+ chars", met: password.length >= 6 },
    { label: "Uppercase", met: /[A-Z]/.test(password) },
    { label: "Number", met: /[0-9]/.test(password) },
    { label: "Symbol", met: /[^A-Za-z0-9]/.test(password) },
  ];

  const handleSignup = () => {
    if (!isNameValid) { alert("Enter your full name (min 2 chars)"); return; }
    if (!isEmailValid) { alert("Use a valid @gmail.com email"); return; }
    if (!isPasswordValid) { alert("Password must be at least 6 characters"); return; }
    setLoading(true);
    fetch("http://localhost:5000/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    })
      .then(r => r.json())
      .then(data => {
        setLoading(false);
        if (data.message === "Signup successful") {
          setConfetti(true);
          setTimeout(() => setSuccess(true), 400);
          setTimeout(() => goBack(), 2800);
        } else {
          alert(data.message);
        }
      })
      .catch(() => { setLoading(false); alert("Backend error"); });
  };

  const handleKey = (e) => { if (e.key === "Enter") handleSignup(); };

  return (
    <>
      <style>{styles}</style>
      <AnimatedBackground />
      <div className="su-grid" />
      <Particles />
      <FloatingEmojis />
      <Confetti active={confetti} />

      <div className="su-root">
        <div className="su-card">

          {success ? (
            <div className="su-success">
              <div className="su-success-circle">🎉</div>
              <p className="su-success-title">Welcome aboard!</p>
              <p className="su-success-sub">Account created successfully.<br />Redirecting to login…</p>
              <div className="su-redirect-bar"><div className="su-redirect-fill" /></div>
            </div>
          ) : (
            <>
              <div className="su-icon-wrap">
                <div className="su-icon-circle">✨</div>
              </div>

              <h2>Create Account</h2>
              <p className="su-typewriter">{subtitle}<span className="su-cursor" /></p>

              <div className="su-steps">
                {[0, 1, 2].map(i => (
                  <div key={i} className={`su-dot ${i < step ? "done" : ""} ${i === step ? "active" : ""}`} />
                ))}
              </div>

              {/* Name */}
              <div className="su-field">
                <label>Full Name {isNameValid && <span className="su-label-check">✅</span>}</label>
                <div className="su-input-wrap">
                  <span className="su-input-icon">👤</span>
                  <input className={`su-input ${isNameValid ? "valid" : ""}`}
                    type="text" placeholder="Your full name"
                    value={name} onChange={e => setName(e.target.value)} onKeyDown={handleKey} />
                </div>
              </div>

              {/* Email */}
              <div className="su-field">
                <label>Email {isEmailValid && <span className="su-label-check">✅</span>}</label>
                <div className="su-input-wrap">
                  <span className="su-input-icon">📧</span>
                  <input className={`su-input ${isEmailValid ? "valid" : ""}`}
                    type="email" placeholder="you@gmail.com"
                    value={email} onChange={e => setEmail(e.target.value)} onKeyDown={handleKey} />
                </div>
              </div>

              {/* Password */}
              <div className="su-field">
                <label>Password {isPasswordValid && <span className="su-label-check">✅</span>}</label>
                <div className="su-input-wrap">
                  <span className="su-input-icon">🔒</span>
                  <input className={`su-input ${isPasswordValid ? "valid" : ""}`}
                    type={showPwd ? "text" : "password"} placeholder="Min. 6 characters"
                    value={password} onChange={e => setPassword(e.target.value)} onKeyDown={handleKey} />
                  <span className="su-eye" onClick={() => setShowPwd(s => !s)}>
                    {showPwd ? "🙈" : "👁️"}
                  </span>
                </div>
                {password.length > 0 && (
                  <>
                    <div className="strength-bar-wrap">
                      {[1, 2, 3].map(seg => (
                        <div key={seg} className={`strength-seg ${strength.level >= seg ? strength.key : ""}`} />
                      ))}
                    </div>
                    <p className={`strength-label ${strength.key}`}>{strength.label} password</p>
                    <div className="su-tips">
                      {pwdTips.map(tip => (
                        <span key={tip.label} className={`su-tip ${tip.met ? "met" : ""}`}>
                          {tip.met ? "✓ " : ""}{tip.label}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <button className="su-btn" onClick={handleSignup} disabled={loading}>
                {loading ? "Creating account…" : "Create Account →"}
              </button>

              <div className="su-divider"><span>or</span></div>

              <p className="su-switch">
                Already have an account?{" "}
                <span onClick={goBack}>Login 💙</span>
              </p>
            </>
          )}

        </div>
      </div>
    </>
  );
}

export default Signup;
