import { IBM_Plex_Sans_Arabic, Inter, Noto_Sans_JP, Space_Grotesk } from "next/font/google";

export const display = Space_Grotesk({ variable: "--font-display", subsets: ["latin"], weight: ["500", "700"] });
export const text = Inter({ variable: "--font-text", subsets: ["latin"] });

// Only the Arabic and Japanese pages use these, so they are not preloaded on every page.
// The Arabic font brings its own Latin letters, so English words in Arabic text match its style.
export const arabic = IBM_Plex_Sans_Arabic({
  variable: "--font-ar",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  preload: false,
});
export const japanese = Noto_Sans_JP({ variable: "--font-ja", preload: false });

export function fontClasses(lang) {
  const extra = { ar: arabic.variable, ja: japanese.variable }[lang];
  return [display.variable, text.variable, extra].filter(Boolean).join(" ");
}
