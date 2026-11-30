import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import type { Metadata } from "next";
import ShopHero from "../components/shop-hero";
import ShopCatalogGrid from "../components/shop-catalog-grid";
import ShopCareGuides from "../components/shop-care-guides";
import ShopFooterCta from "../components/shop-footer-cta";

export const metadata: Metadata = {
  title: "Shop Pokémon Companion E Commerce Store | KantoDex",
  description:
    "Discover shop pokémon companion e-commerce store with KantoDex Market. Featuring verified standards, dedicated quality, and client care. Call us now.",
};

export default function ShopPage() {
  return (
    <div className="bg-[#faf8f4] text-[#1a1917]">
      <ShopHero />
      <ShopCatalogGrid />
      <ShopCareGuides />
      <ShopFooterCta />
    
      <section data-wlr-cpt-hub-feed="products" className="mx-auto max-w-6xl px-6 py-12">
        <DynamicPostFeed postTypeSlug="products" limit={24} />
      </section>
</div>
  );
}
