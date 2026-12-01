import Link from "next/link";
import { Fragment } from "react";
import { OrderRoute } from "@/components/OrderRoute";
import { alternates, getContent } from "@/content";
import { localPath } from "@/content/languages";
import s from "./egyishop.module.css";

const PATH = "/projects/egyishop/";

export function egyIShopMetadata(lang) {
  const t = getContent(lang).egyishop;
  return { title: t.title, description: t.description, alternates: alternates(lang, PATH) };
}

function Bag() {
  return (
    <svg className={s.bag} viewBox="0 0 100 110" aria-hidden="true">
      <defs>
        <clipPath id="eg-bag">
          <path d="M14 34 H86 L94 100 Q94 104 90 104 H10 Q6 104 6 100 Z" />
        </clipPath>
      </defs>
      <path d="M32 40 V24 Q32 8 50 8 Q68 8 68 24 V40" fill="none" stroke="#c09300" strokeWidth="7" strokeLinecap="round" />
      <g clipPath="url(#eg-bag)">
        <rect x="0" y="34" width="100" height="24" fill="#ce1126" />
        <rect x="0" y="58" width="100" height="23" fill="#fff" />
        <rect x="0" y="81" width="100" height="24" fill="#111" />
      </g>
      <path d="M14 34 H86 L94 100 Q94 104 90 104 H10 Q6 104 6 100 Z" fill="none" stroke="#c09300" strokeWidth="5" strokeLinejoin="round" />
      <circle cx="32" cy="40" r="4" fill="#c09300" />
      <circle cx="68" cy="40" r="4" fill="#c09300" />
      <path d="M50 62 C44 62 38 64 34 69 C40 70 45 69 50 66 C55 69 60 70 66 69 C62 64 56 62 50 62Z M46 72 H54 V76 H46Z" fill="#c09300" />
    </svg>
  );
}

function Node({ node, hot }) {
  const [name, about] = node;
  return (
    <div className={`${s.node} ${hot ? s.hot : ""}`}>
      <b>{name}</b>
      <span>{about}</span>
    </div>
  );
}

export function EgyIShopPage({ lang }) {
  const all = getContent(lang);
  const t = all.egyishop;
  const arrow = <div className={s.arr} aria-hidden="true">→</div>;

  return (
    <div className={s.page}>
      <div className={s.flag} aria-hidden="true" />

      <header className={`band ${s.top}`}>
        <div className="wrap">
          <Link href={localPath(lang, "/#projects")} className={s.back}>{t.back}</Link>
          <div className={s.topGrid}>
            <div>
              <div className={s.brand}>
                <Bag />
                <div>
                  <h1 className={s.mark} dir="ltr">
                    Egy<i>I</i>Shop
                  </h1>
                  <p className={s.ar} lang="ar" dir="rtl">إيجي آي شوب</p>
                </div>
              </div>
              <p className={s.lede}>{t.lede}</p>
              <dl className={s.meta}>
                {t.meta.map(([term, value]) => (
                  <Fragment key={term}>
                    <dt>{term}</dt>
                    <dd>{value}</dd>
                  </Fragment>
                ))}
              </dl>
            </div>
            <div className={s.figs} aria-label={t.figuresLabel}>
              {t.figures.map((f) => (
                <div key={f.label}>
                  <strong>{f.value}</strong>
                  <span>{f.label}</span>
                </div>
              ))}
            </div>
          </div>

          <section className={s.routebox} aria-labelledby="route-h">
            <h2 id="route-h">{t.routeTitle}</h2>
            <p>{t.routeText}</p>
            <OrderRoute t={all.orderRoute} rtl={all.dir === "rtl"} />
            <div className={s.notes}>
              {t.routeNotes.map((n) => (
                <p key={n.bold}><b>{n.bold}</b>{n.text}</p>
              ))}
            </div>
          </section>
        </div>
      </header>

      <section className="band">
        <div className={`wrap ${s.two}`}>
          <div>
            <h2>{t.problemTitle}</h2>
            <p>{t.problemText}</p>
          </div>
          <div>
            <h2>{t.answerTitle}</h2>
            <p>{t.answerText}</p>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>{t.rolesTitle}</h2>
          <div className={s.roles}>
            {t.roles.map((r) => (
              <div key={r.who} className={s.card}>
                <span className={s.who}>{r.who}</span>
                <ul>
                  {r.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`band ${s.dark}`}>
        <div className="wrap">
          <h2>{t.archTitle}</h2>
          <p>{t.archText}</p>
          <div className={s.arch}>
            <Node node={t.arch.browser} />
            {arrow}
            <Node node={t.arch.front} />
            {arrow}
            <Node node={t.arch.api} hot />
            {arrow}
            <div className={s.stores}>
              {t.arch.stores.map((n) => (
                <Node key={n[0]} node={n} />
              ))}
            </div>
          </div>
          <p className={s.pipe}>{t.pipeline}</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>{t.challengesTitle}</h2>
          <div className={s.grid3}>
            {t.challenges.map((c) => (
              <div key={c.title} className={s.card}>
                <h3>{c.title}</h3>
                <p className={s.cardText}>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>{t.techTitle}</h2>
          <div className={s.scroll}>
            <table className={s.table}>
              <thead>
                <tr>
                  {t.techHead.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.stack.map(([layer, tech, use]) => (
                  <tr key={layer}>
                    <td data-l={t.techHead[0]}>{layer}</td>
                    <td data-l={t.techHead[1]}>{tech}</td>
                    <td data-l={t.techHead[2]}>{use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className={`band ${s.close}`}>
        <div className={`wrap ${s.two}`}>
          <div>
            <h2>{t.learnedTitle}</h2>
            <ul className={s.learn}>
              {t.learned.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{t.liveTitle}</h2>
            <p>
              {t.live.before}
              <a className={s.site} href="https://egyishop.com" dir="ltr">egyishop.com</a>
              {t.live.after}
            </p>
            <p>{t.privateCode}</p>
            <p className={s.foot}>{t.footnote}</p>
          </div>
        </div>
      </section>
      <div className={s.flag} aria-hidden="true" />
    </div>
  );
}
