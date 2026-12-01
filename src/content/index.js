import en from "./en";
import ar from "./ar";
import ja from "./ja";
import { languages, localPath } from "./languages";

// What stays the same in every language.
export const site = {
  email: "yasser.nasr1993@yahoo.com",
  website: "https://portfolio-tau-ten-ivjo21xk3n.vercel.app/",
  links: {
    linkedin: "https://www.linkedin.com/in/yasser-nasr-86b903170/",
    github: "https://github.com/YasserMohamed93",
  },
};

// A file in public/, with the sub-folder the site is served from (if any) in front.
export function filePath(path) {
  return `${process.env.PAGES_BASE_PATH || ""}${path}`;
}

const content = { en, ar, ja };

export function getContent(lang) {
  return content[lang];
}

export function siteMetadata(lang) {
  const t = getContent(lang);
  return {
    metadataBase: new URL(site.website),
    title: { default: t.meta.title, template: `%s · ${t.profile.name}` },
    description: t.profile.tagline,
  };
}

// Tells search engines where the same page lives in the other languages.
export function alternates(lang, path) {
  return {
    canonical: localPath(lang, path),
    languages: {
      ...Object.fromEntries(languages.map((l) => [l.code, localPath(l.code, path)])),
      "x-default": path,
    },
  };
}
