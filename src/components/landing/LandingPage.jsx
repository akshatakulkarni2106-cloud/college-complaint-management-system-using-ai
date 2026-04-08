import { useEffect, useRef, useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=DM+Sans:wght@300;400;500&display=swap');
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:       #07080f;
    --surface:  #0e1020;
    --surface2: #161828;
    --border:   rgba(255,255,255,0.06);
    --accent:   #f43f8e;
    --accent2:  #7c3aed;
    --accent3:  #06b6d4;
    --text:     #eef0fb;
    --muted:    #8b90a8;
  }

  html, body { background: var(--bg); }

  .lp-canvas {
    position: fixed; inset: 0;
    width: 100%; height: 100%;
    z-index: 0; pointer-events: none;
  }

  .lp-noise {
    position: fixed; inset: 0; z-index: 1; pointer-events: none;
    opacity: 0.028;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    background-size: 200px 200px;
  }

  .lp-grid {
    position: fixed; inset: 0; z-index: 1; pointer-events: none;
    background-image:
      linear-gradient(rgba(124,58,237,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(124,58,237,0.04) 1px, transparent 1px);
    background-size: 72px 72px;
    animation: gridDrift 28s linear infinite;
    mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%);
  }
  @keyframes gridDrift {
    from { background-position: 0 0; }
    to   { background-position: 72px 72px; }
  }

  .lp-root {
    position: relative; z-index: 2;
    min-height: 100vh;
    font-family: 'DM Sans', sans-serif;
    color: var(--text);
    overflow-x: hidden;
  }

  /* NAVBAR */
  .lp-nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 48px; height: 68px;
    background: rgba(7,8,15,0.7);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
    animation: navIn 0.6s ease both;
  }
  @keyframes navIn {
    from { opacity: 0; transform: translateY(-20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .lp-nav-brand {
    display: flex; align-items: center; gap: 11px;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 22px; letter-spacing: 0.12em; color: var(--text);
  }
  .lp-nav-brand-dot {
    width: 9px; height: 9px; border-radius: 50%;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    box-shadow: 0 0 12px rgba(244,63,142,0.7);
    animation: dotPulse 2s ease-in-out infinite;
  }
  @keyframes dotPulse {
    0%,100% { transform: scale(1);    box-shadow: 0 0 8px  rgba(244,63,142,0.6); }
    50%      { transform: scale(1.35); box-shadow: 0 0 20px rgba(244,63,142,0.9); }
  }
  .lp-nav-actions { display: flex; gap: 10px; align-items: center; }
  .lp-nav-btn {
    padding: 9px 22px; border-radius: 10px; font-size: 13.5px;
    font-family: 'DM Sans', sans-serif; font-weight: 500;
    cursor: pointer; transition: all 0.2s; border: none;
  }
  .lp-nav-btn.ghost {
    background: transparent; border: 1px solid var(--border); color: var(--muted);
  }
  .lp-nav-btn.ghost:hover {
    background: rgba(255,255,255,0.05); color: var(--text); border-color: rgba(255,255,255,0.15);
  }
  .lp-nav-btn.primary {
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    color: #fff; box-shadow: 0 4px 18px rgba(244,63,142,0.3);
  }
  .lp-nav-btn.primary:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(244,63,142,0.5); }

  /* HERO */
  .lp-hero {
    min-height: 100vh; display: flex; align-items: center; justify-content: center;
    flex-direction: column; text-align: center;
    padding: 120px 32px 80px; position: relative;
  }
  .lp-hero-eyebrow {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 6px 16px; border-radius: 100px;
    background: rgba(244,63,142,0.08); border: 1px solid rgba(244,63,142,0.2);
    font-size: 12px; font-weight: 600; letter-spacing: 0.1em;
    text-transform: uppercase; color: var(--accent);
    margin-bottom: 32px; animation: fadeUp 0.7s 0.2s both;
  }
  .lp-eyebrow-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--accent); animation: dotPulse 1.5s ease-in-out infinite;
  }
  .lp-hero-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(64px, 10vw, 130px);
    line-height: 0.92; letter-spacing: 0.02em;
    color: var(--text); max-width: 900px;
    animation: fadeUp 0.7s 0.35s both;
  }
  .lp-hero-title .accent-word {
    background: linear-gradient(135deg, var(--accent) 0%, var(--accent2) 50%, var(--accent3) 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text; display: inline-block; position: relative;
  }
  .lp-hero-title .accent-word::after {
    content: ''; position: absolute; bottom: 4px; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, var(--accent), var(--accent2), var(--accent3));
    border-radius: 2px; opacity: 0.5;
  }
  .lp-hero-sub {
    font-size: 17px; color: var(--muted); max-width: 520px;
    line-height: 1.75; margin: 28px auto 48px;
    animation: fadeUp 0.7s 0.5s both;
  }
  .lp-hero-ctas {
    display: flex; gap: 14px; align-items: center;
    flex-wrap: wrap; justify-content: center;
    animation: fadeUp 0.7s 0.65s both;
  }
  .lp-cta-primary {
    display: flex; align-items: center; gap: 8px; padding: 16px 36px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    border: none; border-radius: 14px; color: #fff; font-size: 15px;
    font-family: 'DM Sans', sans-serif; font-weight: 600;
    cursor: pointer; position: relative; overflow: hidden;
    box-shadow: 0 6px 30px rgba(244,63,142,0.4), 0 0 0 1px rgba(244,63,142,0.2);
    transition: all 0.25s;
  }
  .lp-cta-primary::before {
    content: ''; position: absolute; top: 0; left: -100%;
    width: 100%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent);
    transition: left 0.5s;
  }
  .lp-cta-primary:hover { transform: translateY(-3px); box-shadow: 0 12px 40px rgba(244,63,142,0.55); }
  .lp-cta-primary:hover::before { left: 100%; }
  .lp-cta-ghost {
    display: flex; align-items: center; gap: 8px; padding: 16px 36px;
    background: transparent; border: 1px solid rgba(255,255,255,0.12);
    border-radius: 14px; color: var(--text); font-size: 15px;
    font-family: 'DM Sans', sans-serif; font-weight: 500;
    cursor: pointer; transition: all 0.25s;
  }
  .lp-cta-ghost:hover { background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.22); transform: translateY(-2px); }

  /* SCROLL HINT */
  .lp-scroll-hint {
    position: absolute; bottom: 36px; left: 50%; transform: translateX(-50%);
    display: flex; flex-direction: column; align-items: center;
    gap: 8px; opacity: 0.4; animation: fadeUp 0.7s 1.2s both;
  }
  .lp-scroll-text { font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }
  .lp-scroll-line {
    width: 1px; height: 48px;
    background: linear-gradient(to bottom, var(--muted), transparent);
    animation: scrollLine 1.8s ease-in-out infinite;
  }
  @keyframes scrollLine {
    0%,100% { transform: scaleY(1) translateY(0); opacity: 0.4; }
    50%      { transform: scaleY(0.5) translateY(12px); opacity: 0.1; }
  }

  /* STATS */
  .lp-stats {
    display: flex; justify-content: center;
    border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
    background: rgba(14,16,32,0.6); backdrop-filter: blur(10px); overflow: hidden;
  }
  .lp-stat {
    flex: 1; max-width: 220px; padding: 36px 24px; text-align: center;
    border-right: 1px solid var(--border); position: relative;
    overflow: hidden; transition: background 0.3s;
  }
  .lp-stat:last-child { border-right: none; }
  .lp-stat::before {
    content: ''; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%);
    width: 0; height: 2px;
    background: linear-gradient(90deg, var(--accent), var(--accent2));
    transition: width 0.4s ease;
  }
  .lp-stat:hover { background: rgba(255,255,255,0.02); }
  .lp-stat:hover::before { width: 80%; }
  .lp-stat-num {
    font-family: 'Bebas Neue', sans-serif; font-size: 44px; letter-spacing: 0.04em;
    background: linear-gradient(135deg, #fff 40%, var(--muted));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text; line-height: 1;
  }
  .lp-stat-label { font-size: 12px; color: var(--muted); margin-top: 6px; letter-spacing: 0.06em; text-transform: uppercase; }

  /* FEATURES */
  .lp-features { padding: 100px 48px; max-width: 1200px; margin: 0 auto; }
  .lp-section-label {
    font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--accent2); margin-bottom: 14px;
    display: flex; align-items: center; gap: 10px;
  }
  .lp-section-label::before { content: ''; width: 28px; height: 1px; background: var(--accent2); }
  .lp-features-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(40px, 5vw, 64px); letter-spacing: 0.04em; line-height: 1;
    margin-bottom: 16px; max-width: 640px;
  }
  .lp-features-sub { font-size: 15px; color: var(--muted); max-width: 480px; line-height: 1.8; margin-bottom: 64px; }
  .lp-cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
  .lp-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 20px; padding: 32px 28px; position: relative;
    overflow: hidden; cursor: default;
    transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
  }
  .lp-card::before {
    content: ''; position: absolute; inset: 0;
    background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(124,58,237,0.06), transparent 60%);
    opacity: 0; transition: opacity 0.4s;
  }
  .lp-card:hover { transform: translateY(-6px); border-color: rgba(124,58,237,0.25); box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(124,58,237,0.1); }
  .lp-card:hover::before { opacity: 1; }
  .lp-card-icon {
    width: 52px; height: 52px; border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    font-size: 24px; margin-bottom: 20px;
  }
  .lp-card-glyph {
    position: absolute; right: 20px; top: 20px; font-size: 56px; opacity: 0.04;
    font-family: 'Bebas Neue', sans-serif; line-height: 1; pointer-events: none;
  }
  .lp-card-title { font-family: 'Space Grotesk', sans-serif; font-size: 17px; font-weight: 600; color: var(--text); margin-bottom: 10px; }
  .lp-card-desc { font-size: 13.5px; color: var(--muted); line-height: 1.75; }
  .lp-card-tag {
    display: inline-flex; align-items: center; margin-top: 18px;
    padding: 4px 11px; border-radius: 20px;
    font-size: 11px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase;
  }

  /* HOW IT WORKS */
  .lp-how { padding: 80px 48px 100px; max-width: 1200px; margin: 0 auto; }
  .lp-steps-row {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 0; margin-top: 64px; position: relative;
  }
  .lp-steps-row::before {
    content: ''; position: absolute; top: 36px; left: 10%; right: 10%; height: 1px;
    background: linear-gradient(90deg, transparent, var(--accent2), var(--accent), transparent);
    opacity: 0.3;
  }
  .lp-step { display: flex; flex-direction: column; align-items: center; text-align: center; padding: 0 20px; position: relative; }
  .lp-step-num {
    width: 72px; height: 72px; border-radius: 50%;
    background: var(--surface); border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Bebas Neue', sans-serif; font-size: 28px; color: var(--muted);
    margin-bottom: 20px; position: relative; z-index: 1; transition: all 0.3s;
  }
  .lp-step:hover .lp-step-num {
    background: linear-gradient(135deg, rgba(244,63,142,0.15), rgba(124,58,237,0.15));
    border-color: rgba(244,63,142,0.4); color: var(--accent);
    box-shadow: 0 0 30px rgba(244,63,142,0.2);
  }
  .lp-step-icon { font-size: 28px; margin-bottom: 16px; }
  .lp-step-title { font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 600; color: var(--text); margin-bottom: 8px; }
  .lp-step-desc { font-size: 13px; color: var(--muted); line-height: 1.7; }

  /* CTA BAND */
  .lp-cta-band {
    margin: 0 48px 80px; border-radius: 28px; padding: 72px 56px;
    background: linear-gradient(135deg, rgba(124,58,237,0.12), rgba(244,63,142,0.08));
    border: 1px solid rgba(124,58,237,0.2);
    display: flex; align-items: center; justify-content: space-between;
    gap: 40px; flex-wrap: wrap; position: relative; overflow: hidden;
  }
  .lp-cta-band::before {
    content: ''; position: absolute; top: -80px; right: -80px;
    width: 320px; height: 320px; border-radius: 50%;
    background: radial-gradient(circle, rgba(244,63,142,0.12), transparent 70%);
    pointer-events: none;
  }
  .lp-cta-band::after {
    content: ''; position: absolute; bottom: -60px; left: -60px;
    width: 240px; height: 240px; border-radius: 50%;
    background: radial-gradient(circle, rgba(124,58,237,0.1), transparent 70%);
    pointer-events: none;
  }
  .lp-cta-band-text { position: relative; z-index: 1; }
  .lp-cta-band-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(32px, 4vw, 52px); letter-spacing: 0.04em; line-height: 1; margin-bottom: 12px; }
  .lp-cta-band-sub { font-size: 15px; color: var(--muted); max-width: 360px; line-height: 1.7; }
  .lp-cta-band-actions { display: flex; gap: 12px; flex-wrap: wrap; position: relative; z-index: 1; }

  /* FOOTER */
  .lp-footer {
    border-top: 1px solid var(--border); padding: 28px 48px;
    display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;
  }
  .lp-footer-brand { font-family: 'Bebas Neue', sans-serif; font-size: 18px; letter-spacing: 0.1em; color: var(--muted); }
  .lp-footer-copy { font-size: 12px; color: rgba(139,144,168,0.5); }

  /* PARTICLES */
  .lp-particles { position: fixed; inset: 0; pointer-events: none; z-index: 1; overflow: hidden; }
  .lp-p { position: absolute; border-radius: 50%; opacity: 0; animation: pFloat linear infinite; }
  @keyframes pFloat {
    0%   { transform: translateY(100vh) scale(0); opacity: 0; }
    8%   { opacity: 0.5; }
    92%  { opacity: 0.2; }
    100% { transform: translateY(-10vh) scale(1.3); opacity: 0; }
  }

  /* CURSOR GLOW */
  .lp-cursor-glow {
    position: fixed; pointer-events: none; z-index: 0;
    width: 400px; height: 400px; border-radius: 50%;
    background: radial-gradient(circle, rgba(124,58,237,0.06), transparent 70%);
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
  }

  /* ANIMATIONS */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .reveal.visible { opacity: 1; transform: translateY(0); }

  /* RESPONSIVE */
  @media (max-width: 768px) {
    .lp-nav { padding: 0 20px; }
    .lp-features, .lp-how { padding: 60px 20px; }
    .lp-cta-band { margin: 0 20px 60px; padding: 48px 28px; }
    .lp-footer { padding: 24px 20px; }
    .lp-steps-row::before { display: none; }
    .lp-hero { padding: 110px 20px 80px; }
    .lp-stat { padding: 24px 12px; }
  }
`;

/* ── ANIMATED CANVAS ── */
function AnimatedBg() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let raf;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const orbs = [
      { x: 0.1,  y: 0.2,  r: 380, c: "124,58,237", s: 0.003, p: 0 },
      { x: 0.9,  y: 0.8,  r: 320, c: "244,63,142", s: 0.005, p: 1 },
      { x: 0.5,  y: 0.5,  r: 240, c: "6,182,212",  s: 0.002, p: 2 },
      { x: 0.85, y: 0.1,  r: 200, c: "244,63,142", s: 0.004, p: 3 },
      { x: 0.05, y: 0.9,  r: 180, c: "124,58,237", s: 0.006, p: 4 },
    ];
    const stars = Array.from({ length: 160 }, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1.1 + 0.1,
      a: Math.random() * 0.4 + 0.05,
      s: Math.random() * 0.018 + 0.004,
      p: Math.random() * Math.PI * 2,
    }));

    let t = 0;
    const draw = () => {
      const W = canvas.width, H = canvas.height;
      t++;
      ctx.fillStyle = "#07080f";
      ctx.fillRect(0, 0, W, H);
      orbs.forEach(o => {
        const ox = (o.x + Math.sin(t * o.s + o.p) * 0.1) * W;
        const oy = (o.y + Math.cos(t * o.s * 1.4 + o.p) * 0.09) * H;
        const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, o.r);
        g.addColorStop(0,   `rgba(${o.c},0.18)`);
        g.addColorStop(0.5, `rgba(${o.c},0.07)`);
        g.addColorStop(1,   `rgba(${o.c},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ox, oy, o.r, 0, Math.PI * 2);
        ctx.fill();
      });
      stars.forEach(s => {
        const a = s.a * (0.5 + 0.5 * Math.sin(t * s.s + s.p));
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={ref} className="lp-canvas" />;
}

/* ── FLOATING PARTICLES ── */
function Particles() {
  const items = Array.from({ length: 22 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    sz:   `${Math.random() * 5 + 2}px`,
    dur:  `${Math.random() * 14 + 10}s`,
    del:  `${Math.random() * 16}s`,
    bg:   i % 3 === 0 ? "rgba(244,63,142,0.45)" : i % 3 === 1 ? "rgba(124,58,237,0.45)" : "rgba(6,182,212,0.35)",
  }));
  return (
    <div className="lp-particles">
      {items.map(p => (
        <div key={p.id} className="lp-p" style={{ left: p.left, width: p.sz, height: p.sz, animationDuration: p.dur, animationDelay: p.del, background: p.bg }} />
      ))}
    </div>
  );
}

/* ── ANIMATED COUNTER ── */
function Counter({ target, suffix = "" }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();
      let current = 0;
      const step = Math.ceil(target / 60);
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        setVal(current);
        if (current >= target) clearInterval(timer);
      }, 22);
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{val}{suffix}</span>;
}

/* ── MAIN COMPONENT ── */
function LandingPage({ goLogin, goSignup }) {
  const cursorRef = useRef(null);

  useEffect(() => {
    const move = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + "px";
        cursorRef.current.style.top  = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleCardMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", ((e.clientX - rect.left) / rect.width  * 100) + "%");
    card.style.setProperty("--my", ((e.clientY - rect.top)  / rect.height * 100) + "%");
  };

  const features = [
    { icon: "📝", glyph: "01", title: "Raise Complaints",      desc: "Submit academic, hostel, or campus issues with photos, category tags, and detailed descriptions in seconds.",      color: "rgba(244,63,142,0.15)", border: "rgba(244,63,142,0.25)", tag: "Core",        tagColor: "rgba(244,63,142,0.12)", tagText: "#f43f8e" },
    { icon: "🤖", glyph: "02", title: "AI Verification",       desc: "Every complaint is auto-verified by Groq LLM to detect spam and ensure genuine issues get priority.",            color: "rgba(124,58,237,0.15)", border: "rgba(124,58,237,0.25)", tag: "AI Powered",  tagColor: "rgba(124,58,237,0.12)", tagText: "#a78bfa" },
    { icon: "📊", glyph: "03", title: "Live Tracking",         desc: "Real-time status updates, full timeline history, and personal analytics dashboard for every complaint.",         color: "rgba(6,182,212,0.15)",  border: "rgba(6,182,212,0.25)",  tag: "Analytics",   tagColor: "rgba(6,182,212,0.12)",  tagText: "#22d3ee" },
    { icon: "🔔", glyph: "04", title: "Instant Notifications", desc: "Get WhatsApp messages and emails the moment your complaint status changes — never miss an update.",              color: "rgba(245,158,11,0.15)", border: "rgba(245,158,11,0.25)", tag: "Alerts",      tagColor: "rgba(245,158,11,0.12)", tagText: "#fbbf24" },
    { icon: "🏆", glyph: "05", title: "Leaderboard",           desc: "Top active students are recognised. Stay engaged, contribute to campus improvement, earn your rank.",            color: "rgba(52,211,153,0.15)", border: "rgba(52,211,153,0.25)", tag: "Engagement",  tagColor: "rgba(52,211,153,0.12)", tagText: "#34d399" },
    { icon: "💬", glyph: "06", title: "AI Chatbot",            desc: "24/7 AI assistant answers your questions about the complaint process and guides you every step of the way.",     color: "rgba(124,58,237,0.15)", border: "rgba(124,58,237,0.25)", tag: "Support",     tagColor: "rgba(124,58,237,0.12)", tagText: "#a78bfa" },
  ];

  const steps = [
    { num: "01", icon: "✍️", title: "Register",   desc: "Create your account with your college email in under a minute." },
    { num: "02", icon: "📤", title: "Submit",     desc: "Describe your issue, pick a category, attach a photo if needed." },
    { num: "03", icon: "🔍", title: "AI Reviews", desc: "Our AI verifies your complaint and routes it to the right admin." },
    { num: "04", icon: "✅", title: "Resolved",   desc: "Get notified when resolved and give feedback on the outcome." },
  ];

  return (
    <>
      <style>{styles}</style>
      <AnimatedBg />
      <Particles />
      <div ref={cursorRef} className="lp-cursor-glow" />
      <div className="lp-noise" />
      <div className="lp-grid" />

      <div className="lp-root">

        {/* NAVBAR */}
        <nav className="lp-nav">
          <div className="lp-nav-brand">
            <div className="lp-nav-brand-dot" />
            COLLEGE CMS
          </div>
          <div className="lp-nav-actions">
            <button className="lp-nav-btn ghost"   onClick={goLogin}>Login</button>
            <button className="lp-nav-btn primary" onClick={goSignup}>Get Started →</button>
          </div>
        </nav>

        {/* HERO */}
        <section className="lp-hero">
          <div className="lp-hero-eyebrow">
            <div className="lp-eyebrow-dot" />
            Student Complaint Management
          </div>
          <h1 className="lp-hero-title">
            YOUR VOICE<br />
            <span className="accent-word">MATTERS</span><br />
            ON CAMPUS
          </h1>
          <p className="lp-hero-sub">
            Raise, track and resolve campus complaints with AI-powered verification,
            real-time updates, and instant notifications.
          </p>
          <div className="lp-hero-ctas">
            <button className="lp-cta-primary" onClick={goSignup}>🚀 Get Started Free</button>
            <button className="lp-cta-ghost"   onClick={goLogin}>Already have an account →</button>
          </div>
          <div className="lp-scroll-hint">
            <span className="lp-scroll-text">Scroll</span>
            <div className="lp-scroll-line" />
          </div>
        </section>

        {/* STATS */}
        <div className="lp-stats reveal">
          {[
            { num: 500, suf: "+", label: "Students Served"     },
            { num: 98,  suf: "%", label: "Resolution Rate"      },
            { num: 24,  suf: "h", label: "Avg. Response Time"   },
            { num: 6,   suf: "",  label: "Complaint Categories" },
          ].map((s, i) => (
            <div key={i} className="lp-stat">
              <div className="lp-stat-num"><Counter target={s.num} suffix={s.suf} /></div>
              <div className="lp-stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* FEATURES */}
        <section className="lp-features">
          <div className="reveal">
            <div className="lp-section-label">What We Offer</div>
            <h2 className="lp-features-title">EVERYTHING YOU NEED TO BE HEARD</h2>
            <p className="lp-features-sub">
              A complete complaint management system built for modern college campuses — powerful, fast, and fair.
            </p>
          </div>
          <div className="lp-cards-grid">
            {features.map((f, i) => (
              <div
                key={i}
                className="lp-card reveal"
                style={{ transitionDelay: `${i * 0.07}s` }}
                onMouseMove={handleCardMove}
              >
                <div className="lp-card-icon" style={{ background: f.color, border: `1px solid ${f.border}` }}>
                  {f.icon}
                </div>
                <div className="lp-card-glyph">{f.glyph}</div>
                <div className="lp-card-title">{f.title}</div>
                <div className="lp-card-desc">{f.desc}</div>
                <span className="lp-card-tag" style={{ background: f.tagColor, color: f.tagText, border: `1px solid ${f.border}` }}>
                  {f.tag}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="lp-how">
          <div className="reveal">
            <div className="lp-section-label">The Process</div>
            <h2 className="lp-features-title">HOW IT WORKS</h2>
            <p className="lp-features-sub">Four simple steps from complaint to resolution.</p>
          </div>
          <div className="lp-steps-row">
            {steps.map((s, i) => (
              <div key={i} className="lp-step reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="lp-step-num">{s.num}</div>
                <div className="lp-step-icon">{s.icon}</div>
                <div className="lp-step-title">{s.title}</div>
                <div className="lp-step-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA BAND */}
        <div className="lp-cta-band reveal">
          <div className="lp-cta-band-text">
            <h3 className="lp-cta-band-title">READY TO MAKE<br />YOUR VOICE HEARD?</h3>
            <p className="lp-cta-band-sub">
              Join hundreds of students already using the platform to improve campus life.
            </p>
          </div>
          <div className="lp-cta-band-actions">
            <button className="lp-cta-primary" onClick={goSignup}>Create Free Account 🎓</button>
            <button className="lp-cta-ghost"   onClick={goLogin}>Login Instead →</button>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="lp-footer">
          <div className="lp-footer-brand">COLLEGE CMS</div>
          <div className="lp-footer-copy">© 2025 College Complaint Management System. All rights reserved.</div>
        </footer>

      </div>
    </>
  );
}

export default LandingPage;
