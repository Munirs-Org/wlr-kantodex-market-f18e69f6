import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import HomeHero from "./components/home-hero";
import HomeCatalogFeatured from "./components/home-catalog-featured";
import HomePriceRail from "./components/home-price-rail";
import HomeSplitEditorial from "./components/home-split-editorial";
import HomeCareGrid from "./components/home-care-grid";
import HomeDeliveryTimeline from "./components/home-delivery-timeline";

const fraunces = Fraunces({ subsets: ["latin"],
  variable: "--font-display",
  display: "swap", });

const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"],
  variable: "--font-body",
  display: "swap", });

export const metadata: Metadata = {
  title: "KantoDex Market — Certified Pokémon Companions",
  description:
    "Certified Pokémon companions at transparent tiered prices, each delivered with a habitat kit, elemental care guide, and insurance.",
};

export default function Page() {
  return (
    <div
      className={`${fraunces.variable} ${plusJakarta.variable} min-h-screen bg-[#faf8f4] font-[family-name:var(--font-body)] text-[#1a1917] antialiased`}
    >
      <div id="main">
        <HomeHero />
        <HomeCatalogFeatured />
        <HomePriceRail />
        <HomeSplitEditorial />
        <HomeCareGrid />
        <HomeDeliveryTimeline />
      </div>
      </div>
  );
}
