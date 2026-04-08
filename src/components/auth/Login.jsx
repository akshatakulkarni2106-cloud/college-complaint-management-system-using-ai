import { useState, useEffect, useRef } from "react";
import Signup from "./temp";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@700;800&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --accent: #f43f8e;
    --accent2: #7c3aed;
    --surface: rgba(13, 15, 26, 0.75);
    --border: rgba(255,255,255,0.08);
    --text: #e8eaf6;
    --muted: #9ca3af;
  }

  body {
    font-family: 'DM Sans', sans-serif;
    color: var(--text);
  }

  /* ── CANVAS BACKGROUND ── */
  .login-canvas {
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    z-index: 0;
  }

  /* ── FULL PAGE ── */
  .login-root {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    z-index: 1;
  }

  /* Floating particles overlay */
  .login-particles {
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    pointer-events: none;
    z-index: 2;
    overflow: hidden;
  }

  .particle {
    position: absolute;
    border-radius: 50%;
    animation: floatUp linear infinite;
    opacity: 0;
  }

  @keyframes floatUp {
    0%   { transform: translateY(100vh) scale(0); opacity: 0; }
    10%  { opacity: 0.6; }
    90%  { opacity: 0.3; }
    100% { transform: translateY(-10vh) scale(1.2); opacity: 0; }
  }

  /* Animated grid lines */
  .login-grid {
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    pointer-events: none;
    z-index: 1;
    background-image:
      linear-gradient(rgba(124,58,237,0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(124,58,237,0.05) 1px, transparent 1px);
    background-size: 60px 60px;
    animation: gridMove 20s linear infinite;
  }

  @keyframes gridMove {
    0%   { background-position: 0 0; }
    100% { background-position: 60px 60px; }
  }

  /* ── CARD ── */
  .login-card {
    position: relative;
    z-index: 10;
    background: rgba(13, 15, 26, 0.82);
    backdrop-filter: blur(28px);
    -webkit-backdrop-filter: blur(28px);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 28px;
    padding: 48px 44px;
    width: 100%;
    max-width: 420px;
    box-shadow:
      0 0 0 1px rgba(244,63,142,0.08),
      0 32px 80px rgba(0,0,0,0.6),
      inset 0 1px 0 rgba(255,255,255,0.06);
    animation: cardIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  @keyframes cardIn {
    from { opacity: 0; transform: translateY(30px) scale(0.96); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  .login-card::before {
    content: '';
    position: absolute;
    top: 0; left: 50%; transform: translateX(-50%);
    width: 55%; height: 2px;
    background: linear-gradient(90deg, transparent, #f43f8e, #7c3aed, transparent);
    border-radius: 0 0 4px 4px;
    box-shadow: 0 0 20px rgba(244,63,142,0.5);
  }

  .login-card::after {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: 28px;
    background: linear-gradient(135deg, rgba(244,63,142,0.1), transparent 40%, rgba(124,58,237,0.1));
    pointer-events: none;
    z-index: -1;
  }

  /* ── ICON ── */
  .login-icon-wrap {
    display: flex;
    justify-content: center;
    margin-bottom: 16px;
  }

  .login-icon-circle {
    width: 64px; height: 64px;
    border-radius: 50%;
    background: linear-gradient(135deg, rgba(244,63,142,0.2), rgba(124,58,237,0.2));
    border: 1px solid rgba(244,63,142,0.3);
    display: flex; align-items: center; justify-content: center;
    font-size: 30px;
    box-shadow: 0 0 30px rgba(244,63,142,0.2);
    animation: iconPulse 3s ease-in-out infinite;
  }

  @keyframes iconPulse {
    0%,100% { box-shadow: 0 0 20px rgba(244,63,142,0.2); }
    50%      { box-shadow: 0 0 40px rgba(244,63,142,0.4), 0 0 60px rgba(124,58,237,0.2); }
  }

  .login-card h2 {
    font-family: 'Syne', sans-serif;
    font-size: 22px;
    font-weight: 800;
    text-align: center;
    color: var(--text);
    margin-bottom: 6px;
    letter-spacing: 0.01em;
  }

  .login-sub {
    text-align: center;
    font-size: 13px;
    color: var(--muted);
    margin-bottom: 32px;
  }

  /* ── INPUT ── */
  .login-field { margin-bottom: 16px; }

  .login-field label {
    display: block;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 7px;
  }

  .login-input-wrap { position: relative; }

  .login-input-icon {
    position: absolute;
    left: 14px; top: 50%; transform: translateY(-50%);
    font-size: 15px;
    pointer-events: none;
  }

  .login-input {
    width: 100%;
    padding: 13px 14px 13px 42px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 14px;
    color: var(--text);
    font-size: 14px;
    font-family: 'DM Sans', sans-serif;
    outline: none;
    transition: border 0.2s, box-shadow 0.2s, background 0.2s;
  }

  .login-input::placeholder { color: rgba(156,163,175,0.6); }

  .login-input:focus {
    border-color: rgba(244,63,142,0.5);
    background: rgba(244,63,142,0.04);
    box-shadow: 0 0 0 3px rgba(244,63,142,0.1), 0 0 20px rgba(244,63,142,0.08);
  }

  /* ── BUTTON ── */
  .login-btn {
    width: 100%;
    padding: 14px;
    margin-top: 10px;
    background: linear-gradient(135deg, #f43f8e, #7c3aed);
    border: none;
    border-radius: 14px;
    color: #fff;
    font-size: 15px;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    letter-spacing: 0.04em;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: transform 0.15s, box-shadow 0.2s;
    box-shadow: 0 4px 20px rgba(244,63,142,0.3);
  }

  .login-btn::before {
    content: '';
    position: absolute;
    top: 0; left: -100%;
    width: 100%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
    transition: left 0.5s;
  }

  .login-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(244,63,142,0.45), 0 0 60px rgba(124,58,237,0.2);
  }

  .login-btn:hover::before { left: 100%; }
  .login-btn:active { transform: translateY(0); }

  /* ── DIVIDER ── */
  .login-divider {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 22px 0 18px;
  }

  .login-divider::before,
  .login-divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: rgba(255,255,255,0.06);
  }

  .login-divider span { font-size: 12px; color: var(--muted); }

  /* ── SIGNUP ── */
  .login-switch {
    text-align: center;
    font-size: 13.5px;
    color: var(--muted);
  }

  .login-switch span {
    color: #f43f8e;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s;
  }

  .login-switch span:hover { opacity: 0.8; text-decoration: underline; }
`;

// Floating Particles Component
function Particles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    width: `${Math.random() * 6 + 3}px`,
    height: `${Math.random() * 6 + 3}px`,
    animationDuration: `${Math.random() * 10 + 8}s`,
    animationDelay: `${Math.random() * 10}s`,
    background: i % 2 === 0 ? "rgba(244,63,142,0.5)" : "rgba(124,58,237,0.5)",
  }));

  return (
    <div className="login-particles">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            width: p.width,
            height: p.height,
            animationDuration: p.animationDuration,
            animationDelay: p.animationDelay,
            background: p.background,
          }}
        />
      ))}
    </div>
  );
}

// Canvas animated background
function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Orbs — speeds increased 10x so movement is clearly visible
    const orbs = [
      { x: 0.15, y: 0.2,  r: 320, color: "124,58,237",  speed: 0.004, phase: 0 },
      { x: 0.85, y: 0.75, r: 280, color: "244,63,142",  speed: 0.006, phase: 1 },
      { x: 0.5,  y: 0.5,  r: 200, color: "79,70,229",   speed: 0.003, phase: 2 },
      { x: 0.8,  y: 0.15, r: 180, color: "244,63,142",  speed: 0.005, phase: 3 },
      { x: 0.1,  y: 0.85, r: 160, color: "124,58,237",  speed: 0.007, phase: 4 },
    ];

    // Stars
    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.2 + 0.2,
      alpha: Math.random() * 0.5 + 0.1,
      speed: Math.random() * 0.02 + 0.005,
      phase: Math.random() * Math.PI * 2,
    }));

    let t = 0;

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      t += 1;

      // Dark base
      ctx.fillStyle = "#0d0f1a";
      ctx.fillRect(0, 0, W, H);

      // Animated orbs
      orbs.forEach((o) => {
        const ox = (o.x + Math.sin(t * o.speed + o.phase) * 0.12) * W;
        const oy = (o.y + Math.cos(t * o.speed * 1.3 + o.phase) * 0.10) * H;
        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, o.r);
        grad.addColorStop(0, `rgba(${o.color},0.22)`);
        grad.addColorStop(0.5, `rgba(${o.color},0.09)`);
        grad.addColorStop(1, `rgba(${o.color},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ox, oy, o.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Twinkling stars
      stars.forEach((s) => {
        const alpha = s.alpha * (0.6 + 0.4 * Math.sin(t * s.speed + s.phase));
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.fill();
      });

      // Subtle scanline effect
      for (let y = 0; y < H; y += 4) {
        ctx.fillStyle = "rgba(0,0,0,0.03)";
        ctx.fillRect(0, y, W, 1);
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="login-canvas" />;
}

function Login({ setRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showSignup, setShowSignup] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }
    setLoading(true);
    fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);
        if (data.message === "Login successful") {
          localStorage.setItem("user", JSON.stringify(data.user));
          setRole(data.user.role);
        } else {
          alert(data.message);
        }
      })
      .catch(() => {
        setLoading(false);
        alert("Backend error");
      });
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  if (showSignup) return <Signup goBack={() => setShowSignup(false)} />;

  return (
    <>
      <style>{styles}</style>

      {/* Animated canvas background */}
      <AnimatedBackground />

      {/* Moving grid overlay */}
      <div className="login-grid" />

      {/* Floating particles */}
      <Particles />

      <div className="login-root">
        <div className="login-card">

          <div className="login-icon-wrap">
            <div className="login-icon-circle">🎓</div>
          </div>

          <h2>College Complaint System</h2>
          <p className="login-sub">Login to continue</p>

          <div className="login-field">
            <label>Email</label>
            <div className="login-input-wrap">
              <span className="login-input-icon">📧</span>
              <input
                className="login-input"
                type="email"
                placeholder="you@college.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={handleKey}
              />
            </div>
          </div>

          <div className="login-field">
            <label>Password</label>
            <div className="login-input-wrap">
              <span className="login-input-icon">🔒</span>
              <input
                className="login-input"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={handleKey}
              />
            </div>
          </div>

          <button
            className="login-btn"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login →"}
          </button>

          <div className="login-divider">
            <span>or</span>
          </div>

          <p className="login-switch">
            New user?{" "}
            <span onClick={() => setShowSignup(true)}>Sign up 💖</span>
          </p>

        </div>
      </div>
    </>
  );
}

export default Login;

