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

// Career ladder: each role as a bar on a shared year axis, newest on top,
// so the bars climb from the first internship to the current role.
// `roles` is [{ label, detail, start, end }] with start/end in months
// (year * 12 + month index); `from`/`to` set the axis range.
export function CareerLadder({ roles, from, to }) {
  const [ref, seen] = useInView();
  const span = to - from;
  const firstYear = Math.ceil(from / 12);
  const lastYear = Math.floor(to / 12);
  const years = [];
  for (let y = firstYear; y <= lastYear; y++) years.push(y);
  return (
    <div ref={ref} className="ladder">
      <ol className="ladder-rows">
        {roles.map((r, i) => (
          <li key={r.label + r.start} className={i === 0 ? "is-current" : undefined}>
            <span className="ladder-label">
              {r.label}
              <span className="ladder-detail">{r.detail}</span>
            </span>
            <span className="ladder-track">
              <span
                className="ladder-bar"
                style={{
                  left: `${((r.start - from) / span) * 100}%`,
                  width: seen ? `${((r.end - r.start) / span) * 100}%` : "0%",
                  transitionDelay: `${(roles.length - 1 - i) * 90}ms`,
                }}
              />
            </span>
          </li>
        ))}
      </ol>
      <div className="ladder-axis" aria-hidden="true">
        <span />
        <span className="ladder-years">
          {years.map((y) => (
            <span key={y} style={{ left: `${((y * 12 - from) / span) * 100}%` }}>
              {y}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
