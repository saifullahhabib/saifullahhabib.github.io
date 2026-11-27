"use client";

import { useEffect, useState } from "react";
import { profile } from "../content";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// The opening moment: a search for the role is typed once, then the
// "AI answer" and Saif's profile appear as the top result.
export default function SearchHero() {
  const full = profile.searchQuery;
  const [typed, setTyped] = useState(full);
  const [revealed, setRevealed] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setTyped("");
    setRevealed(false);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) {
        clearInterval(id);
        setTimeout(() => setRevealed(true), 200);
      }
    }, 42);
    return () => clearInterval(id);
  }, [full]);

  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="hero-main">
        <div className="searchbar" role="img" aria-label={`Search: ${full}`}>
          <svg className="searchbar-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="searchbar-text">
            {typed}
            <span className={`caret ${revealed ? "caret-done" : ""}`} aria-hidden="true" />
          </span>
          <span className="searchbar-hint" aria-hidden="true">
            Result 1
          </span>
        </div>

        <div className={`reveal ${revealed ? "is-revealed" : ""}`}>
          <h1 id="hero-name" className="hero-name">
            {profile.name}
          </h1>
          <p className="hero-role">
            <span>{profile.title}</span>
            <span className="hero-role-sub">{profile.subtitle}</span>
          </p>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions">
            <a className="button" href="#contact">
              Hire me
            </a>
            <a className="button button-ghost" href={`${base}/${profile.resumeFile}`} download>
              Download resume
            </a>
          </div>
        </div>
      </div>

      <aside className={`hero-side reveal ${revealed ? "is-revealed" : ""}`} aria-label="AI search summary">
        <div className="portrait">
          {profile.photo ? (
            <img src={`${base}/${profile.photo}`} alt={`Portrait of ${profile.name}`} />
          ) : (
            <span className="portrait-initials" aria-hidden="true">
              {profile.initials}
            </span>
          )}
          <span className="portrait-badge">
            <span className="status-dot" aria-hidden="true" />
            Open to senior roles
          </span>
        </div>
        <div className="ai-card">
          <p className="ai-card-head">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2Z" fill="currentColor" />
              <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" fill="currentColor" />
            </svg>
            AI answer
          </p>
          <p className="ai-card-text">
            {profile.aiAnswer}
            {" "}
            <sup className="cite">[1]</sup>
          </p>
        </div>
      </aside>
    </section>
  );
}
