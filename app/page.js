import SearchHero from "../components/SearchHero";
import ThemeToggle from "../components/ThemeToggle";
import ProofGallery from "../components/ProofGallery";
import { CareerLadder } from "../components/Charts";
import { profile, career, caseStudies, experience, expertise, credentials, proof, tools } from "../content";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "Feb 2019" -> months since year 0. "Present" -> the month the site was built.
function toMonth(text, isEnd) {
  if (/present/i.test(text)) {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth() + 1;
  }
  const [m, y] = text.trim().split(/\s+/);
  return Number(y) * 12 + MONTHS.indexOf(m.slice(0, 3)) + (isEnd ? 1 : 0);
}

// "Oct 2023", "Jul 2025" -> "2023–25"; "Aug 2025", "Present" -> "2025–now".
function yearSpan(start, end) {
  const a = start.trim().slice(-4);
  if (/present/i.test(end)) return `${a}–now`;
  const b = end.trim().slice(-4);
  return a === b ? a : `${a}–${b.slice(2)}`;
}

// The experience list, turned into bars for the career ladder chart.
const ladderRoles = experience.map((e) => {
  const [start, end] = e.dates.split(/\s*[–-]\s*/);
  return {
    label: e.short || e.role,
    detail: `${e.company} · ${yearSpan(start, end)}`,
    start: toMonth(start, false),
    end: toMonth(end, true),
  };
});
const ladderFrom = Math.min(...ladderRoles.map((r) => r.start));
const ladderTo = Math.max(...ladderRoles.map((r) => r.end));

export default function Home() {
  return (
    <>
      <div className="backdrop" aria-hidden="true" />
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true">
              {profile.initials}
            </span>
            <span className="brand-name">{profile.name}</span>
          </a>
          <nav className="nav" aria-label="Sections">
            <a href="#impact">Impact</a>
            <a href="#proof">Proof</a>
            <a href="#case-studies">Case studies</a>
            <a href="#experience">Experience</a>
          </nav>
          <div className="topbar-actions">
            <ThemeToggle />
            <a className="button button-small" href="#contact">
              Contact
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="wrap">
        <SearchHero />

        <section className="tools" aria-label="Tools I use">
          <div className="marquee">
            <ul className="marquee-track">
              {[...tools, ...tools].map((t, i) => (
                <li key={t + i} aria-hidden={i >= tools.length ? "true" : undefined}>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="impact" className="section">
          <div className="section-head">
            <h2>{career.heading}</h2>
            <p>{career.intro}</p>
          </div>

          <div className="bento">
            <article className="tile tile-journey">
              <div className="tile-journey-top">
                <p className="tile-figure gradient-text">{profile.yearsExperience}</p>
                <p className="tile-text">
                  years in SEO and digital marketing, across {experience.length} roles at {experience.length} companies.
                </p>
              </div>
              <CareerLadder roles={ladderRoles} from={ladderFrom} to={ladderTo} />
            </article>

            {career.scale.map((x, i) => (
              <article key={x.figure + x.text} className={`tile tile-scale tile-scale-${i + 1}`}>
                <p className="tile-figure">{x.figure}</p>
                <p className="tile-text">{x.text}</p>
              </article>
            ))}

            <article className="tile tile-industries">
              <p className="tile-figure">{career.industries.length}</p>
              <p className="tile-text">industries, for {career.businessModels}.</p>
              <ul className="tags">
                {career.industries.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </article>

            <article className="tile tile-surfaces">
              <p className="tile-figure">{career.surfaces.length}</p>
              <p className="tile-text">search surfaces, from classic Google results to AI answers.</p>
              <ul className="tags">
                {career.surfaces.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </article>

            <article className="tile tile-milestones">
              <h3 className="tile-heading">A standout result at every stage</h3>
              <ol className="milestones">
                {career.milestones.map((m) => (
                  <li key={m.year + m.company}>
                    <span className="milestone-year">{m.year}</span>
                    <span className="milestone-figure gradient-text">{m.figure}</span>
                    <span className="milestone-text">{m.text}</span>
                    <span className="milestone-company">{m.company}</span>
                  </li>
                ))}
              </ol>
            </article>
          </div>
        </section>

        <section id="proof" className="section">
          <div className="section-head">
            <h2>Proof from real dashboards</h2>
            <p>Screenshots from GA4, Google Merchant Center and SEO tools. Client URLs, account names and product names are blurred. Select one to see it full size.</p>
          </div>
          <ProofGallery items={proof} />
        </section>

        <section id="case-studies" className="section">
          <div className="section-head">
            <h2>Case studies</h2>
            <p>The problem, what I did, and what changed.</p>
          </div>
          <div className="cases">
            {caseStudies.map((c) => (
              <article key={c.client} className="tile case">
                <div className="case-top">
                  <div>
                    <h3>{c.client}</h3>
                    <p className="case-kind">{c.kind}</p>
                  </div>
                  {c.query && (
                    <p className="case-query">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
                        <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                      </svg>
                      {c.query}
                      <strong>{c.rank}</strong>
                    </p>
                  )}
                </div>
                <p className="case-problem">{c.problem}</p>
                <ul className="case-outcome">
                  {c.outcome.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
                <details className="case-details">
                  <summary>What I did</summary>
                  <ul>
                    {c.work.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                </details>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <div className="section-head">
            <h2>Experience</h2>
            <p>{profile.yearsExperience} years in SEO and digital marketing, most recent first.</p>
          </div>
          <ol className="timeline">
            {experience.map((e, i) => (
              <li key={e.company + e.dates} className={`timeline-item ${i === 0 ? "is-current" : ""}`}>
                <p className="timeline-dates">{e.dates}</p>
                <div className="timeline-body">
                  <h3>{e.role}</h3>
                  <p className="timeline-company">{e.company}</p>
                  <p className="timeline-note">{e.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="expertise" className="section">
          <div className="section-head">
            <h2>What I work on</h2>
          </div>
          <div className="skills">
            {expertise.map((x) => (
              <article key={x.area} className="tile skill">
                <h3>{x.area}</h3>
                <p>{x.items}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="credentials" className="section">
          <div className="section-head">
            <h2>Certifications and education</h2>
          </div>
          <ul className="credentials">
            {credentials.map((c) => (
              <li key={c.name}>
                <span>
                  <strong>{c.name}</strong>
                  <span className="muted">{c.issuer}</span>
                </span>
                <span className="credential-year">{c.year}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="section">
          <div className="contact">
            <h2>Let&rsquo;s grow your search traffic and AI visibility</h2>
            <p>I&rsquo;m open to senior SEO, GEO and organic growth roles, remote or in Islamabad.</p>
            <div className="hero-actions">
              <a className="button" href={`mailto:${profile.email}`}>
                Email me
              </a>
              <a className="button button-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                View LinkedIn
              </a>
              <a className="button button-ghost" href={`${base}/${profile.resumeFile}`} download>
                Download resume
              </a>
            </div>
            <p className="contact-line">
              {profile.email}
              <br />
              {profile.location}
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}. Built with Next.js and React.
          </p>
        </div>
      </footer>
    </>
  );
}
