import Link from "next/link";
import { OrderRoute } from "@/components/OrderRoute";
import s from "./egyishop.module.css";

export const metadata = {
  title: "EgyIShop case study",
  description: "A bilingual online marketplace for Egyptian small shops, built with ASP.NET Core, Next.js and Azure.",
};

// Every figure here was counted from the project's own code.
const figures = [
  { value: "3", label: "roles: buyer, seller, admin" },
  { value: "35", label: "pages in the web app" },
  { value: "10", label: "API controllers" },
  { value: "21", label: "database tables" },
  { value: "2", label: "languages, Arabic and English" },
  { value: "5 MB", label: "picture limit, checked by content" },
];

const roles = [
  {
    who: "Buyers",
    items: [
      "Browse products and shops by category and location",
      "See similar products, and what other viewers of a product also viewed",
      "Cart, checkout and InstaPay payment proof upload",
      "Track orders, cancel or ask to cancel",
      "Review only products they bought",
      "Report a product, a user or a shop",
    ],
  },
  {
    who: "Sellers",
    items: [
      "A shop page with location and social links",
      "Products with pictures and variants such as size or colour",
      "Optional daily sales limit per product or variant",
      "Confirm payment, mark shipped and delivered, or reject",
      "Sales and product view statistics",
      "Email notice for every new order",
    ],
  },
  {
    who: "Admins",
    items: [
      "Dashboard of platform statistics and popularity rankings",
      "Grant seller subscriptions of 1 to 12 months",
      "Review reports: open, resolved or dismissed",
      "Manage categories and shop types",
      "Inbox for contact messages and seller requests",
      "User details, roles and reported accounts",
    ],
  },
];

const challenges = [
  { title: "Rate limits that know who is calling", body: "Login and sign-up allow 10 requests a minute per IP address. Contact messages, reports and phone reveals allow 30 per 10 minutes per account. The real client IP is worked out behind Azure's front end and the Next.js proxy first." },
  { title: "Uploads that can't pretend to be pictures", body: "Only JPG, PNG and WebP up to 5 MB are accepted, and each file's first bytes must match its type, so a renamed HTML page is refused. Every response also tells browsers not to guess content types." },
  { title: "Logout that really ends the session", body: "Each request checks its token against a list of revoked sessions in one database query. A daily background job removes expired tokens and codes so those tables stay small." },
  { title: "Counting views without storing who viewed", body: "Each person counts once per product or shop. IP addresses and visitor ids are stored only as keyed hashes (HMAC), so they can't be turned back into addresses." },
  { title: "Popularity that favours shops busy now", body: "Rankings score the last 30 days of visits, views and phone reveals, so an active shop rises above one that was busy long ago. Owners' visits to their own pages are never counted." },
  { title: "Seller access that ends on its own", body: "An admin grants 1 to 12 months of selling. When the time runs out, the account is a buyer again and its products are hidden, with no scheduled job needed." },
];

const stack = [
  ["Backend", "ASP.NET Core Web API, .NET 10, C#", "Controllers, feature services, background jobs"],
  ["Data", "SQL Server and Azure SQL, Entity Framework Core", "21 tables, with SQL scripts to create and seed the database"],
  ["Front end", "Next.js 16, React 19, Redux Toolkit, Axios", "Pages, app state, API calls"],
  ["Styling", "Bootstrap 5, SCSS", "One theme file sets every colour"],
  ["Auth", "JWT bearer tokens with revocation", "Login, roles, real logout"],
  ["Files", "Azure Blob Storage", "Product pictures"],
  ["Email", "MailKit over SMTP", "Verification codes, password reset, order notices"],
  ["Delivery", "GitHub Actions, Azure App Service", "Build on pull request, deploy on master"],
];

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

export default function EgyIShopCaseStudy() {
  return (
    <div className={s.page}>
      <div className={s.flag} aria-hidden="true" />

      <header className={`band ${s.top}`}>
        <div className="wrap">
          <Link href="/#projects" className={s.back}>← All projects</Link>
          <div className={s.topGrid}>
            <div>
              <div className={s.brand}>
                <Bag />
                <div>
                  <h1 className={s.mark}>
                    Egy<i>I</i>Shop
                  </h1>
                  <p className={s.ar} lang="ar" dir="rtl">إيجي آي شوب</p>
                </div>
              </div>
              <p className={s.lede}>A bilingual online marketplace where Egyptian small shops list their products, and buyers order and pay with InstaPay.</p>
              <dl className={s.meta}>
                <dt>Role</dt><dd>Solo full-stack developer: design, API, database, front end, deployment</dd>
                <dt>Built</dt><dd>October to November 2026</dd>
                <dt>Runs on</dt><dd>Azure App Service, Azure SQL, Azure Blob Storage</dd>
              </dl>
            </div>
            <div className={s.figs} aria-label="Project size">
              {figures.map((f) => (
                <div key={f.label}>
                  <strong>{f.value}</strong>
                  <span>{f.label}</span>
                </div>
              ))}
            </div>
          </div>

          <section className={s.routebox} aria-labelledby="route-h">
            <h2 id="route-h">Every order follows one path</h2>
            <p>The buyer pays the shop by InstaPay and uploads a screenshot. Only then can the seller move the order forward.</p>
            <OrderRoute />
            <div className={s.notes}>
              <p><b>Before confirmation</b> the buyer can cancel straight away.</p>
              <p><b>After confirmation</b> the buyer can only ask to cancel; the seller accepts or declines.</p>
              <p><b>Until it ships</b> the seller can reject the order.</p>
            </div>
          </section>
        </div>
      </header>

      <section className="band">
        <div className={`wrap ${s.two}`}>
          <div>
            <h2>Small shops sell on social media, where buyers can&apos;t find or trust them</h2>
            <p>Many small businesses in Egypt sell only through Facebook and Instagram posts. Buyers can&apos;t search across shops, compare products or see who is reliable, and every order is arranged by hand in private messages.</p>
          </div>
          <div>
            <h2>EgyIShop gives each one a real shop, orders and moderation</h2>
            <p>Each seller gets a shop page with its own address, a product catalogue with variants, and an order system. Payment uses InstaPay, which buyers in Egypt already use. Admins review reports about products, users and shops, so bad actors can be removed.</p>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>Three kinds of user, each with their own tools</h2>
          <div className={s.roles}>
            {roles.map((r) => (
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
          <h2>A Next.js front end over an ASP.NET Core API</h2>
          <p>The API is split into services by feature (accounts, products, orders, shops, reviews, reports, admin, storage, messaging), with request and response models kept apart from the database entities.</p>
          <div className={s.arch}>
            <div className={s.node}><b>Browser</b><span>Arabic and English, with right-to-left layout</span></div>
            <div className={s.arr} aria-hidden="true">→</div>
            <div className={s.node}><b>Next.js front end</b><span>React 19 and Redux; an /api proxy passes on the real client address</span></div>
            <div className={s.arr} aria-hidden="true">→</div>
            <div className={`${s.node} ${s.hot}`}><b>ASP.NET Core API</b><span>.NET 10, JWT auth, rate limits, background cleanup job</span></div>
            <div className={s.arr} aria-hidden="true">→</div>
            <div className={s.stores}>
              <div className={s.node}><b>SQL Server</b><span>21 tables through EF Core</span></div>
              <div className={s.node}><b>Azure Blob</b><span>Product pictures</span></div>
              <div className={s.node}><b>SMTP email</b><span>Codes and order notices</span></div>
            </div>
          </div>
          <p className={s.pipe}>GitHub Actions builds every pull request and deploys each push to master to Azure App Service. A health endpoint lets Azure check that the database is reachable.</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Problems I solved along the way</h2>
          <div className={s.grid3}>
            {challenges.map((c) => (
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
          <h2>Technology</h2>
          <div className={s.scroll}>
            <table className={s.table}>
              <thead>
                <tr><th>Layer</th><th>Technology</th><th>Used for</th></tr>
              </thead>
              <tbody>
                {stack.map(([layer, tech, use]) => (
                  <tr key={layer}>
                    <td data-l="Layer">{layer}</td>
                    <td data-l="Technology">{tech}</td>
                    <td data-l="Used for">{use}</td>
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
            <h2>What I learned</h2>
            <ul className={s.learn}>
              <li>Designing a system with several roles and clear rules about who can do what.</li>
              <li>Taking a project from local code to a live Azure deployment with automatic builds.</li>
              <li>Building security and privacy in from the start instead of adding them later.</li>
            </ul>
          </div>
          <div>
            <h2>See it working</h2>
            <p>The live site is at <a className={s.site} href="https://egyishop.com">egyishop.com</a>.</p>
            <p>The source code is private. I&apos;m happy to walk through the architecture and the code in an interview.</p>
            <p className={s.foot}>Figures on this page are counted from the project&apos;s own code.</p>
          </div>
        </div>
      </section>
      <div className={s.flag} aria-hidden="true" />
    </div>
  );
}
