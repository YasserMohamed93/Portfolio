import Link from "next/link";
import { CopyEmail } from "@/components/CopyEmail";
import { RobotFloor } from "@/components/RobotFloor";
import { filePath, getContent, site } from "@/content";
import { localPath } from "@/content/languages";
import styles from "./home.module.css";

export function HomePage({ lang }) {
  const t = getContent(lang);
  const { profile, home } = t;

  return (
    <>
      <section className={styles.hero}>
        <div className={`wrap ${styles.heroIn}`}>
          <div className={styles.pic}>
            <RobotFloor label={home.floorLabel} />
          </div>
          <div className={styles.intro}>
            <p className={styles.role}>{profile.title}</p>
            <h1 className={styles.name}>{profile.name}</h1>
            <p className={styles.fullName}>{profile.fullName}</p>
            <p className={styles.tagline}>{profile.tagline}</p>
            <p className={styles.summary}>{profile.summary}</p>
            <p className={styles.meta}>{profile.about}</p>
            <div className={styles.actions}>
              <a className="btn solid" href={site.links.linkedin}>LinkedIn</a>
              <a className="btn" href={site.links.github}>GitHub</a>
              {home.cv.map((cv) => (
                <a key={cv.file} className="btn" href={filePath(cv.file)} download={cv.name}>{cv.label}</a>
              ))}
              <Link className="btn" href={localPath(lang, "/#projects")}>{home.seeProjects}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band panel" aria-label={home.inNumbers} style={{ paddingBlock: "28px" }}>
        <div className={`wrap ${styles.stats}`}>
          {t.stats.map((s) => (
            <div key={s.label}>
              <strong dir="ltr">{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="band">
        <div className="wrap">
          <h2>{home.projects}</h2>
          <div className={styles.projects}>
            {t.projects.map((p) => (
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
                  {p.tags.map((tag) => (
                    <li key={tag} dir="auto">{tag}</li>
                  ))}
                </ul>
                <div className={styles.cardFoot}>
                  {p.link && p.slug && (
                    <Link className="btn solid" href={localPath(lang, p.link.href)}>{p.link.label}</Link>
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
          <h2>{home.experience}</h2>
          <ol className={styles.timeline}>
            {t.experience.map((e) => (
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
          <h2>{home.skills}</h2>
          <div className={styles.skills}>
            {t.skills.map((g) => (
              <div key={g.group} className={styles.skill}>
                <h3>{g.group}</h3>
                <ul className="tags">
                  {g.items.map((s) => (
                    <li key={s} dir="auto">{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h2 className={styles.eduHead}>{home.education}</h2>
          <ul className={styles.edu}>
            {t.education.map((e) => (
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
            <h2>{home.contactTitle}</h2>
            <p>{home.contactText}</p>
            <p className={styles.email}>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          <div className={styles.actions}>
            <CopyEmail className={`btn ${styles.lightBtn}`} email={site.email} label={home.copyEmail} copiedLabel={home.emailCopied} />
            <a className={`btn ${styles.ghostBtn}`} href={site.links.linkedin}>LinkedIn</a>
            <a className={`btn ${styles.ghostBtn}`} href={site.links.github}>GitHub</a>
            {home.cv.map((cv) => (
              <a key={cv.file} className={`btn ${styles.ghostBtn}`} href={filePath(cv.file)} download={cv.name}>{cv.label}</a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
