import Link from "next/link";
import { Inter, Space_Grotesk } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const display = Space_Grotesk({ variable: "--font-display", subsets: ["latin"], weight: ["500", "700"] });
const text = Inter({ variable: "--font-text", subsets: ["latin"] });

export const metadata = {
  title: { default: `${profile.name} · Full-stack engineer`, template: `%s · ${profile.name}` },
  description: profile.tagline,
};

const nav = [
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <header className="site-head">
          <div className="wrap site-head-in">
            <Link href="/" className="logo">
              <span className="logo-mark" aria-hidden="true">YN</span>
              {profile.name}
            </Link>
            <nav aria-label="Main">
              {nav.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-foot">
          <div className="wrap site-foot-in">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <span>
              <a href={profile.links.linkedin}>LinkedIn</a>
              <a href={profile.links.github}>GitHub</a>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
