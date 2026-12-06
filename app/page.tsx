import Chat from "./components/Chat";
import Typer from "./components/Typer";
import { profile } from "@/lib/profile";

export default function Home() {
  return (
    <main>
      <div className="bg" aria-hidden>
        <div className="orb orb--a" />
        <div className="orb orb--b" />
        <div className="orb orb--c" />
        <div className="grid" />
      </div>

      <nav className="nav">
        <a href="#top" className="logo" aria-label="Abdeldjalil Sichaib, back to top">
          <img src="/icon.svg" alt="" width={40} height={40} />
        </a>
        <div className="nav__links">
          <a href="#clients">Clients</a>
          <a href="#work">Work</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#ask" className="nav__cta">
            Ask my AI
          </a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero__left">
          <p className="eyebrow mono">
            <span className="pulse" /> {profile.location} · open to talk
          </p>
          <h1>
            {profile.name}
            <span className="hero__role">
              <Typer
                words={[
                  "builds AI agents.",
                  "ships enterprise AI.",
                  "leads technical delivery.",
                  "founded 4 companies.",
                ]}
              />
            </span>
          </h1>
          <p className="lead">{profile.tagline}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#ask">
              Talk to my AI
            </a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
          <div className="stats">
            {profile.stats.map((s) => (
              <div key={s.label} className="stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero__right" id="ask">
          <Chat />
        </div>
      </section>

      <section className="section about">
        <h2 className="section__title">
          <span className="mono accent">01</span> About
        </h2>
        <div className="about__grid">
          {profile.about.map((a) => (
            <div key={a.title} className="card card--glass">
              <h3 className="mono">{a.title}</h3>
              <p>{a.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="clients">
        <h2 className="section__title">
          <span className="mono accent">02</span> Client work
        </h2>
        <div className="clients">
          {profile.clients.map((c) => (
            <article key={c.industry} className="card card--glass client">
              <span className="tag mono">
                {c.location} · {c.size}
              </span>
              <h3>{c.industry}</h3>
              <p className="client__outcome">{c.outcome}</p>
              <p className="muted">{c.work}</p>
              <div className="stack">
                {c.stack.map((s) => (
                  <span key={s} className="mono">
                    {s}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="work">
        <h2 className="section__title">
          <span className="mono accent">03</span> Experience
        </h2>
        <ol className="timeline">
          {profile.experience.map((e) => (
            <li key={e.role + e.org} className="timeline__item">
              <div className="timeline__dot" />
              <div className="card card--glass">
                <div className="timeline__head">
                  <h3>
                    {e.role} <span className="accent">@ {e.org}</span>
                  </h3>
                  <span className="mono muted">
                    {e.period} · {e.place}
                  </span>
                </div>
                {e.points.length > 0 && (
                  <ul>
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" id="education">
        <h2 className="section__title">
          <span className="mono accent">04</span> Education
        </h2>
        <div className="schools">
          {profile.education.map((e) => (
            <div key={e.school} className="card card--glass school">
              <div className="school__logo">
                <img src={e.logo} alt={`${e.school} logo`} />
              </div>
              <div>
                <span className="mono accent school__year">{e.year}</span>
                <h3>{e.degree}</h3>
                <p className="school__name">{e.school}</p>
                <p className="muted">{e.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <h2 className="section__title">
          <span className="mono accent">05</span> Built with AI
        </h2>
        <div className="projects">
          {profile.projects.map((p) => {
            const inner = (
              <>
                <span className="tag mono">{p.kind}</span>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="stack">
                  {p.stack.map((s) => (
                    <span key={s} className="mono">
                      {s}
                    </span>
                  ))}
                </div>
                {p.link && (
                  <span className="project__link mono">
                    {p.link.includes("github.com") ? "view on GitHub" : "visit site"} ↗
                  </span>
                )}
              </>
            );
            return p.link ? (
              <a key={p.name} className="card project" href={p.link} target="_blank" rel="noreferrer">
                {inner}
              </a>
            ) : (
              <div key={p.name} className="card project">
                {inner}
              </div>
            );
          })}
        </div>
      </section>

      <section className="section" id="skills">
        <h2 className="section__title">
          <span className="mono accent">06</span> Skills &amp; certifications
        </h2>
        <div className="skills">
          {profile.skills.map((g) => (
            <div key={g.group} className="card card--glass">
              <h3 className="mono">{g.group}</h3>
              <div className="pills">
                {g.items.map((i) => (
                  <span key={i} className="pill">
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="certs">
          {profile.certifications.map((c) => (
            <div key={c.name} className="card card--glass cert">
              <div className="cert__logo">
                <img src={c.logo} alt={`${c.name} badge`} />
              </div>
              <div>
                <h3>{c.name}</h3>
                <p className="muted">{c.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section contact">
        <h2>Let&apos;s build something that ships.</h2>
        <p className="lead">The fastest way to reach me is email or LinkedIn.</p>
        <div className="hero__actions center">
          <a className="btn btn--primary" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
        <p className="mono muted footer">© {new Date().getFullYear()} Abdeldjalil Sichaib · built with AI</p>
      </section>

      <a href="#ask" className="fab" aria-label="Ask my AI">
        <span className="pulse" /> Ask my AI
      </a>
    </main>
  );
}
