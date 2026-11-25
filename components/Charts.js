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
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

// Ring chart: share of a whole (e.g. 94% organic, 355 of 357 approved).
export function Ring({ value, label, size = 168, stroke = 16, gradient = "ring-a" }) {
  const [ref, seen] = useInView();
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = seen ? c * (1 - value / 100) : c;
  return (
    <figure ref={ref} className="ring" style={{ width: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label}>
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--c1)" />
            <stop offset="100%" stopColor="var(--c2)" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--track)" strokeWidth={stroke} />
        <circle
          className="ring-value"
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${gradient})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
    </figure>
  );
}

// Before/after bars, e.g. 5.4K -> 6.2K keywords.
export function BeforeAfter({ before, after, beforeLabel, afterLabel, unit = "" }) {
  const [ref, seen] = useInView();
  const max = Math.max(before, after);
  return (
    <div ref={ref} className="ba" role="img" aria-label={`${beforeLabel}: ${before}${unit}. ${afterLabel}: ${after}${unit}.`}>
      {[
        { v: before, l: beforeLabel, cls: "ba-before" },
        { v: after, l: afterLabel, cls: "ba-after" },
      ].map((b) => (
        <div key={b.l} className="ba-row">
          <span className="ba-label">{b.l}</span>
          <span className="ba-track">
            <span className={`ba-bar ${b.cls}`} style={{ width: seen ? `${(b.v / max) * 100}%` : "0%" }} />
          </span>
          <span className="ba-value">
            {b.v}
            {unit}
          </span>
        </div>
      ))}
    </div>
  );
}

// Share of users by channel, from the GA4 acquisition report.
export function ChannelBars({ rows }) {
  const [ref, seen] = useInView();
  return (
    <ul ref={ref} className="channels" aria-label="Active users by channel">
      {rows.map((r) => (
        <li key={r.name}>
          <span className="channel-name">{r.name}</span>
          <span className="channel-track">
            <span className="channel-bar" style={{ width: seen ? `${Math.max(r.share, 0.6)}%` : "0%" }} />
          </span>
          <span className="channel-value">{r.share}%</span>
        </li>
      ))}
    </ul>
  );
}
