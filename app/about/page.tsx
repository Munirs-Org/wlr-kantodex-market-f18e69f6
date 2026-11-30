import type { Metadata } from "next";
import AboutCtaBand from "../components/about-cta-band";
import AboutFeatureCards from "../components/about-feature-cards";
import AboutHero from "../components/about-hero";
import AboutProcessSteps from "../components/about-process-steps";
import AboutSplitEditorial from "../components/about-split-editorial";

export const metadata: Metadata = {
  title: "KantoDex Market | About Kantodex Market (Overview)",
  description:
    "Discover about kantodex market with KantoDex Market. Featuring verified standards, dedicated quality, and client care. Learn more online today.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#faf8f4] text-[#1a1917] font-[family-name:var(--font-body)]">
      <AboutHero />
      <AboutSplitEditorial />
      <AboutFeatureCards />
      <AboutCtaBand />
      <AboutProcessSteps />
    </div>
  );
}
