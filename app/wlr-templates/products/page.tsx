import type { Metadata } from "next";
import WlrTemplatesProductsCatalog from "../../components/wlr-templates-products-catalog";
import WlrTemplatesProductsFeatureGrid from "../../components/wlr-templates-products-feature-grid";
import WlrTemplatesProductsHero from "../../components/wlr-templates-products-hero";
import WlrTemplatesProductsSpecTable from "../../components/wlr-templates-products-spec-table";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Products by KantoDex Market — Center",
  description:
    "Explore wlr templates/products with KantoDex. Serving clients with reliable kantodex market solutions and verified quality standards. Call today.",
};

export default function WlrTemplatesProductsPage() {
  return (
    <div className="bg-[#faf8f4] text-[#1a1917]">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <WlrTemplatesProductsHero />
        <WlrTemplatesProductsSpecTable />
        <WlrTemplatesProductsFeatureGrid />
        <WlrTemplatesProductsCatalog />
      </div>
    </div>
  );
}