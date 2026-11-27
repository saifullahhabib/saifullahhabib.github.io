"use client";

import { useEffect, useRef, useState } from "react";

// Starts the chart animation once the chart scrolls into view.
function useInView() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

// A number that counts up once it scrolls into view. The server renders the
// final value, so the real number is there without JavaScript.
export function CountUp({ value, suffix = "" }) {
  const [ref, seen] = useInView();
  const [shown, setShown] = useState(value);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShown(0);
    setArmed(true);
  }, []);

  useEffect(() => {
    if (!armed || !seen) return;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / 1400, 1);
      setShown(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [armed, seen, value]);

  return (
    <span ref={ref} className="countup">
      {shown}
      {suffix}
    </span>
  );
}

// Career trajectory: one point per role, rising from the first job to the
// current one, with each role's standout result in a card beneath it.
// `steps` is oldest first: [{ label, figure, headline, text }]. The label is used as
// a key only; the cards show just the result.
export function CareerTrajectory({ steps }) {
  const [ref, seen] = useInView();
  const n = steps.length;
  const W = 1000;
  const H = 200;
  const top = 22;
  const bottom = H - 22;
  const pts = steps.map((_, i) => ({
    x: ((i + 0.5) / n) * W,
    y: n > 1 ? bottom - (i / (n - 1)) * (bottom - top) : top,
  }));
  let line = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < n; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const mid = (b.x - a.x) / 2;
    line += ` C ${a.x + mid} ${a.y}, ${b.x - mid} ${b.y}, ${b.x} ${b.y}`;
  }
  const area = `${line} L ${pts[n - 1].x} ${H} L ${pts[0].x} ${H} Z`;

  return (
    <div ref={ref} className={`trajectory ${seen ? "is-seen" : ""}`} style={{ "--steps": n }}>
      <svg className="trajectory-chart" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <defs>
          <linearGradient id="traj-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--c1)" />
            <stop offset="100%" stopColor="var(--c2)" />
          </linearGradient>
          <linearGradient id="traj-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--c2)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--c1)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {pts.map((p, i) => (
          <line key={`d${i}`} className="trajectory-drop" x1={p.x} y1={p.y} x2={p.x} y2={H} />
        ))}
        <path className="trajectory-area" d={area} fill="url(#traj-area)" />
        <path className="trajectory-line" d={line} pathLength="1" stroke="url(#traj-line)" />
        {pts.map((p, i) => (
          <g key={`p${i}`} className="trajectory-point" style={{ "--i": i }}>
            {i === n - 1 && <circle className="trajectory-pulse" cx={p.x} cy={p.y} r="9" />}
            <circle cx={p.x} cy={p.y} r="9" className="trajectory-dot" />
          </g>
        ))}
      </svg>
      <ol className="trajectory-steps">
        {steps.map((s, i) => (
          <li key={s.label + s.years} className={i === n - 1 ? "is-current" : undefined} style={{ "--i": i }}>
            {s.figure ? (
              <span className="step-figure gradient-text">{s.figure}</span>
            ) : (
              s.headline && <span className="step-figure step-headline gradient-text">{s.headline}</span>
            )}
            {s.text && <span className="step-text">{s.text}</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}
