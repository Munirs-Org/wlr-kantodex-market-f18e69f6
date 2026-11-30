import type { Metadata } from "next";
import HomeCareGrid from "./components/home-care-grid";
import HomeCatalogFeatured from "./components/home-catalog-featured";
import HomeDeliveryTimeline from "./components/home-delivery-timeline";
import HomeHero from "./components/home-hero";
import HomePriceRail from "./components/home-price-rail";
import HomeSplitEditorial from "./components/home-split-editorial";

export const metadata: Metadata = {
  title: "Pokémon Companion E Commerce Store | KantoDex Market",
  description:
    "Discover pokémon companion e-commerce store with KantoDex Market. Featuring verified standards, dedicated quality, and client care. Call us now.",
};

export default function HomePage() {
  return (
    <div className="bg-[#faf8f4] text-[#1a1917]">
      <HomeHero />
      <HomeCatalogFeatured />
      <HomePriceRail />
      <HomeSplitEditorial />
      <HomeCareGrid />
      <HomeDeliveryTimeline />
    </div>
  );
}
