import ThemeToggle from "../components/ThemeToggle";
import ProofGallery from "../components/ProofGallery";
import { CareerTrajectory } from "../components/Charts";
import ToolsPopover from "../components/ToolsPopover";
import { profile, career, caseStudies, experience, expertise, credentials, proof } from "../content";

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

// A page section: a small label on the left, the content on the right.
function Section({ id, label, title, intro, children }) {
  return (
    <section id={id} className="section">
      <div className="section-label">
        <p>{label}</p>
      </div>
      <div className="section-body">
        {title && <h2>{title}</h2>}
        {intro && <p className="section-intro">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  const current = experience[0];

  return (
    <>
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a className="brand" href="#top">
            {profile.name}
          </a>
          <nav className="nav" aria-label="Sections">
            <a href="#impact">Impact</a>
            <a href="#proof">Proof</a>
            <a href="#case-studies">Work</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="top" className="wrap">
        <section className="hero" aria-labelledby="hero-name">
          <div className="hero-main">
            <h1 id="hero-name">{profile.name}</h1>
            <p className="hero-role">
              {profile.title}. {profile.subtitle}.
            </p>
            <p className="hero-summary">{profile.summary}</p>
            <p className="hero-links">
              <a className="button" href={`mailto:${profile.email}`}>
                Email me
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={`${base}/${profile.resumeFile}`} download>
                Resume (PDF)
              </a>
            </p>
          </div>

          <dl className="facts">
            {profile.photo && (
              <div className="facts-photo">
                <img src={`${base}/${profile.photo}`} alt={`Portrait of ${profile.name}`} />
              </div>
            )}
            <div>
              <dt>Now</dt>
              <dd>
                {current.role.replace(/\s*\(.*\)$/, "")}, {current.company}
              </dd>
            </div>
            <div>
              <dt>Experience</dt>
              <dd>{profile.yearsExperience} years</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>Open to senior SEO and GEO roles</dd>
            </div>
          </dl>
        </section>

        <Section id="impact" label="Impact" title={career.heading} intro={career.intro}>
          <ul className="stats">
            {career.stats.map((x) => {
              const figure = (
                <>
                  <span className="stat-value">
                    {x.value}
                    {x.suffix}
                  </span>
                  <span className="stat-label">{x.label}</span>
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
                </li>
              );
            })}
          </ul>

          <div className="trajectory-block">
            <h3>Career trajectory</h3>
            <p className="muted">Oldest to newest: the standout result from each stage.</p>
            <CareerTrajectory steps={trajectory} />
          </div>

          <dl className="range">
            <div>
              <dt>Industries</dt>
              <dd>{career.industries.join(", ")}</dd>
            </div>
            <div>
              <dt>Search surfaces</dt>
              <dd>{career.surfaces.join(", ")}</dd>
            </div>
          </dl>
        </Section>

        <Section
          id="proof"
          label="Proof"
          title="Screenshots from real dashboards"
          intro="GA4, Google Merchant Center and Semrush. Client URLs, account names and product names are blurred. Select one to see it full size."
        >
          <ProofGallery items={proof} />
        </Section>

        <Section id="case-studies" label="Work" title="Case studies" intro="The problem, what I did, and what changed.">
          <div className="cases">
            {caseStudies.map((c) => (
              <article key={c.client} className="case">
                <div className="case-head">
                  <h3>{c.client}</h3>
                  <p className="muted">{c.kind}</p>
                  {c.query && (
                    <p className="case-query">
                      <span>&ldquo;{c.query}&rdquo;</span>
                      <strong>{c.rank}</strong>
                    </p>
                  )}
                </div>
                <div className="case-body">
                  <p>{c.problem}</p>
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
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="experience"
          label="Experience"
          title="Where I've worked"
          intro={`${profile.yearsExperience} years in SEO and digital marketing, most recent first.`}
        >
          <ol className="rows">
            {experience.map((e) => (
              <li key={e.company + e.dates}>
                <span className="rows-date">{e.dates}</span>
                <span>
                  <strong>{e.role}</strong>
                  <span className="muted"> &middot; {e.company}</span>
                  <span className="rows-note">{e.note}</span>
                </span>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="expertise" label="Skills" title="What I work on">
          <dl className="skills">
            {expertise.map((x) => (
              <div key={x.area}>
                <dt>{x.area}</dt>
                <dd>{x.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="credentials" label="Education" title="Certifications and education">
          <ol className="rows">
            {credentials.map((c) => (
              <li key={c.name}>
                <span className="rows-date">{c.year}</span>
                <span>
                  <strong>{c.name}</strong>
                  <span className="muted"> &middot; {c.issuer}</span>
                </span>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" label="Contact">
          <div className="contact">
            <h2>Have a site that should be getting more search traffic?</h2>
            <p>
              I&rsquo;m open to senior SEO, GEO and organic growth roles, remote or in Islamabad. The fastest way to
              reach me is email.
            </p>
            <p className="contact-email">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
            <p className="hero-links">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={`${base}/${profile.resumeFile}`} download>
                Resume (PDF)
              </a>
            </p>
          </div>
        </Section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}
          </p>
          <p>{profile.location}</p>
        </div>
      </footer>
    </>
  );
}
