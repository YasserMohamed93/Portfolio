import { SiteShell } from "@/components/SiteShell";
import { siteMetadata } from "@/content";

// English pages, served at the root of the site.
export const metadata = siteMetadata("en");

export default function EnglishLayout({ children }) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
