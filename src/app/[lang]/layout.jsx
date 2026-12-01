import { SiteShell } from "@/components/SiteShell";
import { siteMetadata } from "@/content";
import { prefixedLangs } from "@/content/languages";

// Arabic and Japanese pages, served under /ar/ and /ja/. Any other folder name is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLangs.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return siteMetadata(lang);
}

export default async function LanguageLayout({ children, params }) {
  const { lang } = await params;
  return <SiteShell lang={lang}>{children}</SiteShell>;
}
