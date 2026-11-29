import type { Metadata } from "next";
import WlrTemplatesProductsHero from "../../components/wlr-templates-products-hero";
import WlrTemplatesProductsSpecTable from "../../components/wlr-templates-products-spec-table";
import WlrTemplatesProductsFeatureGrid from "../../components/wlr-templates-products-feature-grid";
import WlrTemplatesProductsCatalog from "../../components/wlr-templates-products-catalog";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Products by KantoDex Market — Center",
  description:
    "Explore wlr templates/products with KantoDex. Serving clients with reliable kantodex market solutions and verified quality standards. Call today.",
};

export default function WlrTemplatesProductsPage() {
  return (
    <>
      <WlrTemplatesProductsHero />
      <WlrTemplatesProductsSpecTable />
      <WlrTemplatesProductsFeatureGrid />
      <WlrTemplatesProductsCatalog />
    </>
  );
}