import { egyIShopMetadata, EgyIShopPage } from "@/views/EgyIShopPage";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return egyIShopMetadata(lang);
}

export default async function EgyIShop({ params }) {
  const { lang } = await params;
  return <EgyIShopPage lang={lang} />;
}
