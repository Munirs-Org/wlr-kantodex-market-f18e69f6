import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const standards = [
  {
    badge: "Transparent Pricing",
    title: "Every tier listed openly",
    body: "Tiered pricing for all eight companions is published plainly — Pikachu ($490), Charmander ($620), Bulbasaur ($540), Squirtle ($560), Eevee ($680), Gengar ($1,380), Gyarados ($1,890), and Dragonite ($2,450). No hidden fees, no haggling.",
    prices: ["$490", "$620", "$540", "$560", "$680", "$1,380", "$1,890", "$2,450"],
  },
  {
    badge: "Elemental Expertise",
    title: "Care guides by element",
    body: "Detailed, element-specific care guides accompany every companion — from fire to water to grass types — so each trainer knows exactly how to feed, house, and bond with their new partner.",
  },
  {
    badge: "Insured Regional Delivery",
    title: "Protected transit, always",
    body: "Every regional order ships with insured delivery, so your companion arrives safely, comfortably, and fully covered from our care to your door.",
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
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-700">
          Three commitments behind every companion we deliver.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {standards.map((item) => (
            <Card
              key={item.badge}
              className="min-w-0 rounded-xl border-[#dcd6ca] bg-[#f2efe8] transition hover:border-[#c47a5a] hover:shadow-sm"
            >
              <CardHeader>
                <Badge variant="secondary" className="w-fit rounded-md border-[#dcd6ca] bg-[#e8e3d9] text-[#1a1917]">
                  {item.badge}
                </Badge>
                <CardTitle className="pt-2 font-display text-xl text-[#1a1917]">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-stone-700">{item.body}</p>
                {item.prices ? (
                  <p className="mt-4 text-sm tabular-nums text-stone-600">
                    {item.prices.join(" · ")}
                  </p>
                ) : null}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
