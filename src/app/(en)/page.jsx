import { alternates } from "@/content";
import { HomePage } from "@/views/HomePage";

export const metadata = { alternates: alternates("en", "/") };

export default function Home() {
  return <HomePage lang="en" />;
}
