import HomeCareGrid from "./components/home-care-grid";
import HomeCatalogFeatured from "./components/home-catalog-featured";
import HomeDeliveryTimeline from "./components/home-delivery-timeline";
import HomeHero from "./components/home-hero";
import HomePriceRail from "./components/home-price-rail";
import HomeSplitEditorial from "./components/home-split-editorial";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeCatalogFeatured />
      <HomePriceRail />
      <HomeSplitEditorial />
      <HomeCareGrid />
      <HomeDeliveryTimeline />
    </>
  );
}
