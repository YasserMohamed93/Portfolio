import Link from "next/link";
import { arabic, fontClasses, japanese } from "@/fonts";
import "./globals.css";

// The 404 page for any address that isn't a page. Each language has its own root layout, so this one
// stands on its own and says it in all three languages, each linking home.
export const metadata = { title: "Page not found · Yasser Mohamed" };

const notes = [
  { lang: "en", dir: "ltr", text: "This page doesn't exist.", home: "Go to the home page", href: "/" },
  { lang: "ar", dir: "rtl", text: "هذه الصفحة غير موجودة.", home: "الذهاب إلى الصفحة الرئيسية", href: "/ar/", font: "var(--font-ar)" },
  { lang: "ja", dir: "ltr", text: "このページは存在しません。", home: "ホームへ戻る", href: "/ja/", font: "var(--font-text), var(--font-ja)" },
];

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${fontClasses("en")} ${arabic.variable} ${japanese.variable}`}>
      <body>
        <main className="wrap band">
          <h1 style={{ fontSize: "clamp(48px, 8vw, 96px)", color: "var(--accent)" }}>404</h1>
          {notes.map((n) => (
            <p key={n.lang} lang={n.lang} dir={n.dir} style={{ fontSize: 20, fontFamily: n.font, width: "fit-content" }}>
              {/* Each home page has its own root layout and loads in full, so there is nothing to prefetch. */}
              {n.text} <Link href={n.href} prefetch={false}>{n.home}</Link>
            </p>
          ))}
        </main>
      </body>
    </html>
  );
}
