import { profile } from "../content";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// The hero: name, role, summary and actions, with the portrait and the
// "AI answer" card beside them.
export default function SearchHero() {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="hero-main">
        <div>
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

      <aside className="hero-side" aria-label="AI search summary">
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
          </p>
        </div>
      </aside>
    </section>
  );
}
