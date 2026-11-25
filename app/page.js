import SearchHero from "../components/SearchHero";
import ThemeToggle from "../components/ThemeToggle";
import ProofGallery from "../components/ProofGallery";
import { Ring, BeforeAfter, ChannelBars } from "../components/Charts";
import { profile, caseStudies, experience, expertise, credentials, proof, tools } from "../content";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

const channels = [
  { name: "Organic search", share: 93.69 },
  { name: "Referral", share: 5.57 },
  { name: "Paid search", share: 0.67 },
  { name: "AI assistants", share: 0.14 },
];

function Source({ children }) {
  return <p className="tile-source">{children}</p>;
}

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
            <a href="#results">Results</a>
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

        <section id="results" className="section">
          <div className="section-head">
            <h2>Results that show up in revenue</h2>
            <p>Real numbers from client dashboards. Each tile names the project and the data source.</p>
          </div>

          <div className="bento">
            <article className="tile tile-organic">
              <div className="tile-organic-top">
                <div>
                  <p className="tile-figure gradient-text">94%</p>
                  <p className="tile-text">of active users came from organic search, out of 110K+ users on a US e-commerce store.</p>
                </div>
                <Ring value={93.69} label="93.69% of active users from organic search" gradient="ring-organic" />
              </div>
              <ChannelBars rows={channels} />
              <Source>GA4, Zeunex, Aug 2025 &ndash; Nov 2026</Source>
            </article>

            <article className="tile tile-revenue">
              <p className="tile-figure">$25.9K</p>
              <p className="tile-text">revenue driven by organic search.</p>
              <Source>GA4, Zeunex</Source>
            </article>

            <article className="tile tile-merchant">
              <Ring value={99.4} label="355 of 357 products approved, 99.4%" size={132} stroke={13} gradient="ring-merchant" />
              <p className="tile-figure">99.4%</p>
              <p className="tile-text">Merchant Center approval, 355 of 357 products, with the Top Quality Store badge and 2.7K+ unpaid clicks in 28 days.</p>
              <Source>Google Merchant Center, Zeunex</Source>
            </article>

            <article className="tile tile-ai">
              <p className="tile-figure">1m 01s</p>
              <p className="tile-text">per session from AI assistant visitors, the highest-engagement channel.</p>
              <Source>GA4, Zeunex</Source>
            </article>

            <article className="tile tile-growth">
              <p className="tile-figure gradient-text">+15%</p>
              <p className="tile-text">US ranking keywords in 6 months for an e-learning platform.</p>
              <BeforeAfter before={5.4} after={6.2} unit="K" beforeLabel="Apr 2023" afterLabel="Sep 2023" />
              <Source>Illumeo</Source>
            </article>

            <article className="tile tile-rankings">
              <p className="tile-figure">#1</p>
              <ul className="rank-list">
                <li>applicant tracking system</li>
                <li>ats features</li>
                <li>keystone to breckenridge</li>
                <li>breckenridge to vail</li>
              </ul>
              <Source>RecruitBPM, Fresh Tracks</Source>
            </article>

            <article className="tile tile-local">
              <p className="tile-figure">9.1K</p>
              <p className="tile-text">monthly organic visits and a 25% US traffic share for a local transportation brand.</p>
              <Source>Fresh Tracks Transportation</Source>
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
