import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const standards = [
  {
    title: "Transparent Pricing",
    description:
      "Tiered pricing for all eight companions listed openly — no hidden fees, no haggling. Pikachu ($490), Charmander ($620), Bulbasaur ($540), Squirtle ($560), Eevee ($680), Gengar ($1,380), Gyarados ($1,890), and Dragonite ($2,450).",
    badge: "Openly listed",
  },
  {
    title: "Elemental Expertise",
    description:
      "Detailed, element-specific care guides accompany every companion — from fire to water to grass types — so each one settles into your team with the right habitat, diet, and routine.",
    badge: "Care guides included",
  },
  {
    title: "Insured Regional Delivery",
    description:
      "Protected transit with insured delivery on all regional orders. Every companion travels in a custom Poké Ball habitat kit and arrives safely at your door.",
    badge: "Fully covered",
  },
];

export default function AboutFeatureCards() {
  return (
    <section
      id="standards-cards"
      aria-labelledby="standards-cards-heading"
      className="bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2 id="standards-cards-heading" className="sr-only">
          How KantoDex Market serves every trainer
        </h2>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#9a3412]">
          Our Standards
        </p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-700">
          Three commitments behind every companion we deliver.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {standards.map((standard) => (
            <Card
              key={standard.title}
              className="min-w-0 rounded-xl border border-[#dcd6ca] bg-[#f2efe8] transition-colors duration-200 hover:border-[#9a3412]/40 hover:shadow-sm"
            >
              <CardHeader>
                <Badge variant="secondary" className="w-fit rounded-md">
                  {standard.badge}
                </Badge>
                <CardTitle className="font-display text-xl text-[#1a1917]">
                  {standard.title}
                </CardTitle>
                <CardDescription className="text-base leading-relaxed text-stone-700">
                  {standard.description}
                </CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
