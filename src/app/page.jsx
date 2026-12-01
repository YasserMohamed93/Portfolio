import Link from "next/link";
import { RobotFloor } from "@/components/RobotFloor";
import { education, experience, profile, projects, skills, stats } from "@/data/profile";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`wrap ${styles.heroIn}`}>
          <div className={styles.pic}>
            <RobotFloor />
          </div>
          <div className={styles.intro}>
            <p className={styles.role}>{profile.title}</p>
            <h1 className={styles.name}>{profile.name}</h1>
            <p className={styles.tagline}>{profile.tagline}</p>
            <p className={styles.summary}>{profile.summary}</p>
            <p className={styles.meta}>
              {profile.location}. Speaks {profile.languages}.
            </p>
            <div className={styles.actions}>
              <a className="btn solid" href={profile.links.linkedin}>LinkedIn</a>
              <a className="btn" href={profile.links.github}>GitHub</a>
              <Link className="btn" href="/#projects">See my projects</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band panel" aria-label="In numbers" style={{ paddingBlock: "28px" }}>
        <div className={`wrap ${styles.stats}`}>
          {stats.map((s) => (
            <div key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="band">
        <div className="wrap">
          <h2>Projects</h2>
          <div className={styles.projects}>
            {projects.map((p) => (
              <article key={p.name} className={`${styles.card} ${p.slug ? styles.featured : ""}`}>
                <p className={styles.kind}>{p.kind}</p>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <ul className={styles.points}>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <ul className="tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className={styles.cardFoot}>
                  {p.link && p.slug && (
                    <Link className="btn solid" href={p.link.href}>{p.link.label}</Link>
                  )}
                  {p.link && !p.slug && (
                    <a className="btn" href={p.link.href}>{p.link.label}</a>
                  )}
                  {p.note && <span className={styles.note}>{p.note}</span>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="band panel">
        <div className="wrap">
          <h2>Experience</h2>
          <ol className={styles.timeline}>
            {experience.map((e) => (
              <li key={e.role}>
                <p className={styles.when}>{e.when}</p>
                <div>
                  <h3>{e.role}</h3>
                  <p className={styles.org}>{e.org}</p>
                  <p>{e.about}</p>
                  {e.items.length > 0 && (
                    <ul className={styles.jobs}>
                      {e.items.map((it) => (
                        <li key={it.name}>
                          <span>{it.name}</span>
                          <span className={styles.jobWhen}>{it.when}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="skills" className="band">
        <div className="wrap">
          <h2>Skills</h2>
          <div className={styles.skills}>
            {skills.map((g) => (
              <div key={g.group} className={styles.skill}>
                <h3>{g.group}</h3>
                <ul className="tags">
                  {g.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h2 className={styles.eduHead}>Education and certificates</h2>
          <ul className={styles.edu}>
            {education.map((e) => (
              <li key={e.name}>
                <strong>{e.name}</strong>
                <span>{e.where}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className={`band ${styles.contact}`}>
        <div className={`wrap ${styles.contactIn}`}>
          <div>
            <h2>Get in touch</h2>
            <p>Email me, message me on LinkedIn, or look through my code on GitHub.</p>
            <p className={styles.email}>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
          </div>
          <div className={styles.actions}>
            <a className={`btn ${styles.lightBtn}`} href={`mailto:${profile.email}`}>Email me</a>
            <a className={`btn ${styles.ghostBtn}`} href={profile.links.linkedin}>LinkedIn</a>
            <a className={`btn ${styles.ghostBtn}`} href={profile.links.github}>GitHub</a>
          </div>
        </div>
      </section>
    </>
  );
}
