"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { basePath, languages, localPath } from "@/content/languages";

// Links to the page the visitor is on, in each of the other languages.
export function LangSwitch({ lang, label }) {
  const path = basePath(usePathname() || "/");

  return (
    <nav aria-label={label} className="lang-switch">
      {languages.map((l) =>
        l.code === lang ? (
          <span key={l.code} lang={l.code} aria-current="true">{l.label}</span>
        ) : (
          <Link key={l.code} href={localPath(l.code, path)} lang={l.code} hrefLang={l.code}>
            {l.label}
          </Link>
        ),
      )}
    </nav>
  );
}
