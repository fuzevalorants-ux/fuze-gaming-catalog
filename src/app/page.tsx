import { listCatalogProducts } from "@/features/catalog/application/list-products";
import StorefrontPage from "@/features/storefront/components/storefront-page";
import { listStorefrontBanners } from "@/features/storefront/server";
import TrackVisit from "@/features/analytics/components/track-visit";

// ISR: hourly safety net; admin saves and sheet-sync invalidate on demand. 60s here cost ~$25/month in ISR writes.
export const revalidate = 3600;

export default async function HomePage() {
  const products = await listCatalogProducts();
  const banners = await listStorefrontBanners();

  return (
    <>
      <TrackVisit />
      <StorefrontPage products={products} banners={banners} />
    </>
  );
}
