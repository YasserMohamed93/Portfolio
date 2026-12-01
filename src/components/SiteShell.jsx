import Link from "next/link";
import { LangSwitch } from "@/components/LangSwitch";
import { getContent, site } from "@/content";
import { localPath } from "@/content/languages";
import { fontClasses } from "@/fonts";
import "@/app/globals.css";

// The <html> page around every route: header with menu and language switch, and the footer.
// Each language has its own root layout, so lang and dir are right in the HTML from the start.
export function SiteShell({ lang, children }) {
  const t = getContent(lang);
  const nav = [
    { href: "/#projects", label: t.nav.projects },
    { href: "/#experience", label: t.nav.experience },
    { href: "/#skills", label: t.nav.skills },
    { href: "/#contact", label: t.nav.contact },
  ];

  return (
    <html lang={lang} dir={t.dir} className={fontClasses(lang)}>
      <body>
        <header className="site-head">
          <div className="wrap site-head-in">
            <Link href={localPath(lang, "/")} className="logo">
              <span className="logo-mark" aria-hidden="true">YM</span>
              {t.profile.name}
            </Link>
            <div className="site-head-end">
              <nav aria-label={t.nav.label}>
                {nav.map((n) => (
                  <Link key={n.href} href={localPath(lang, n.href)}>
                    {n.label}
                  </Link>
                ))}
              </nav>
              <LangSwitch lang={lang} label={t.nav.language} />
            </div>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-foot">
          <div className="wrap site-foot-in">
            <span>© {new Date().getFullYear()} {t.profile.name}</span>
            <span>
              <a href={site.links.linkedin}>LinkedIn</a>
              <a href={site.links.github}>GitHub</a>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
