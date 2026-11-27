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

// Career trajectory: one point per role, rising from the first job to the
// current one, with each role's standout result in a column beneath it.
// `steps` is oldest first: [{ label, figure, text }]. The label is used as
// a key only; the columns show just the result.
export function CareerTrajectory({ steps }) {
  const [ref, seen] = useInView();
  const n = steps.length;
  const W = 1000;
  const H = 170;
  const top = 16;
  const bottom = H - 16;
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

  return (
    <div ref={ref} className={`trajectory ${seen ? "is-seen" : ""}`} style={{ "--steps": n }}>
      <svg className="trajectory-chart" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        {pts.map((p, i) => (
          <line key={`d${i}`} className="trajectory-drop" x1={p.x} y1={p.y} x2={p.x} y2={H} />
        ))}
        <path className="trajectory-line" d={line} pathLength="1" />
        {pts.map((p, i) => (
          <circle
            key={`p${i}`}
            className={`trajectory-dot ${i === n - 1 ? "is-current" : ""}`}
            cx={p.x}
            cy={p.y}
            r="5.5"
          />
        ))}
      </svg>
      <ol className="trajectory-steps">
        {steps.map((s, i) => (
          <li key={s.label + i} className={i === n - 1 ? "is-current" : undefined}>
            {s.figure && <span className="step-figure">{s.figure}</span>}
            {s.text && <span className="step-text">{s.text}</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}
