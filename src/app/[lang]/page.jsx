import { alternates } from "@/content";
import { HomePage } from "@/views/HomePage";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { alternates: alternates(lang, "/") };
}

export default async function Home({ params }) {
  const { lang } = await params;
  return <HomePage lang={lang} />;
}
