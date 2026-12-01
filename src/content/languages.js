// The site's languages. English lives at the root (/), the others under their own folder (/ar/, /ja/).
// Kept apart from the content files so the language switcher can use it without loading every translation.

export const languages = [
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
  { code: "ja", label: "日本語" },
];

export const defaultLang = "en";
export const prefixedLangs = languages.map((l) => l.code).filter((c) => c !== defaultLang);

// localPath("ar", "/projects/egyishop/") -> "/ar/projects/egyishop/"; English paths stay as they are.
export function localPath(lang, path) {
  return lang === defaultLang ? path : `/${lang}${path}`;
}

// The same page's path without its language folder: "/ja/projects/egyishop/" -> "/projects/egyishop/".
export function basePath(pathname) {
  const rest = pathname.replace(new RegExp(`^/(${prefixedLangs.join("|")})(?=/|$)`), "") || "/";
  return rest.endsWith("/") ? rest : `${rest}/`;
}
