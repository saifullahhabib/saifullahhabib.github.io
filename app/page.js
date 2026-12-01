import SearchHero from "../components/SearchHero";
import ProofGallery from "../components/ProofGallery";
import { CountUp, CareerTrajectory } from "../components/Charts";
import ToolsPopover from "../components/ToolsPopover";
import { profile, career, caseStudies, experience, expertise, credentials, proof, tools } from "../content";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// The experience list (newest first) as trajectory steps (oldest first).
// Only roles with a highlight number appear on the chart.
const trajectory = [...experience]
  .reverse()
  .filter((e) => e.highlight?.figure)
  .map((e) => ({
    label: e.short || e.role,
    figure: e.highlight.figure,
    text: e.highlight.text,
  }));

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

          <div className="impact">
            <ul className="tile impact-stats">
              {career.stats.map((x) => {
                const figure = (
                  <>
                    <span className="impact-stat gradient-text">
                      <CountUp value={x.value} suffix={x.suffix} />
                    </span>
                    <span className="impact-label">{x.label}</span>
                  </>
                );
                return (
                  <li key={x.label} className={x.groups ? "has-popover" : undefined}>
                    {x.groups ? (
                      <ToolsPopover groups={x.groups} label={x.label}>
                        {figure}
                      </ToolsPopover>
                    ) : (
                      figure
                    )}
                    {x.chips && (
                      <ul className="tags tags-small">
                        {x.chips.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>

            <article className="tile impact-trajectory">
              <div className="impact-trajectory-head">
                <h3>Career trajectory</h3>
                <p>Oldest to newest: the standout result from each stage.</p>
              </div>
              <CareerTrajectory steps={trajectory} />
            </article>

            <article className="tile impact-range">
              <div>
                <h3>Industries</h3>
                <ul className="tags">
                  {career.industries.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Search surfaces</h3>
                <ul className="tags">
                  {career.surfaces.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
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
            {credentials.map((c) =>
              c.url ? (
                <li key={c.name} className="credential-linked">
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${c.name}, ${c.issuer}, ${c.year}${c.score ? `, ${c.score} score` : ""}. Verify credential (opens in a new tab)`}
                  >
                    <span>
                      <strong>{c.name}</strong>
                      <span className="muted">
                        {c.issuer}
                        <span className="credential-verify">
                          Verify
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </span>
                      {c.score && <span className="credential-score">{c.score} score</span>}
                    </span>
                    <span className="credential-year">{c.year}</span>
                  </a>
                </li>
              ) : (
                <li key={c.name}>
                  <span>
                    <strong>{c.name}</strong>
                    <span className="muted">{c.issuer}</span>
                  </span>
                  <span className="credential-year">{c.year}</span>
                </li>
              )
            )}
          </ul>
        </section>

        <section id="contact" className="section">
          <div className="contact">
            <h2>Let&rsquo;s grow your search traffic and AI visibility</h2>
            <p>I&rsquo;m open to senior SEO, GEO and organic growth roles, remote worldwide or in Islamabad. I&rsquo;ve grown search traffic for brands targeting the US, UK, Canada, UAE and Turkey.</p>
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
