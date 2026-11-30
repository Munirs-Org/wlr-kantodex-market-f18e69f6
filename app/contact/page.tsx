import type { Metadata } from "next";
import ContactHero from "../components/contact-hero";
import ContactEditorialSplit from "../components/contact-editorial-split";
import ContactFeatureCards from "../components/contact-feature-cards";
import ContactFooterCta from "../components/contact-footer-cta";

export const metadata: Metadata = {
  title: "Contact Kantodex Market by KantoDex Market — Guide",
  description:
    "Discover contact kantodex market with KantoDex Market. Featuring verified standards, dedicated quality, and client care. Inquire online now.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#faf8f4] text-[#1a1917]">
      <ContactHero />
      <ContactEditorialSplit />
      <ContactFeatureCards />
      <ContactFooterCta />
    </div>
  );
}
