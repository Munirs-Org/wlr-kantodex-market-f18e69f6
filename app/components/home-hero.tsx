import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const keyPoints = [
  "Transparent tiered pricing from $490 to $2,450",
  "League Trainer Registry certification with every companion",
  "Insured regional delivery on all orders",
];

export default function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
              KantoDex Market
            </p>
            <h1
              id="home-hero-heading"
              className="mt-4 font-serif text-4xl tracking-tight text-stone-900 md:text-6xl"
            >
              Choose your companion
            </h1>
            <p className="mt-5 max-w-prose text-base text-stone-600 md:text-lg">
              Certified Pokémon companions at transparent tiered prices, each
              delivered with a League Trainer Registry certificate, custom
              Poké Ball habitat kit, and insured delivery.
            </p>
            <ul className="mt-6 space-y-3">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9a3412]"
                  />
                  <span className="text-sm text-stone-700">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button asChild className="bg-[#9a3412] text-white hover:bg-amber-900 focus-visible:ring-2 focus-visible:ring-amber-800 focus-visible:ring-offset-2 active:scale-[0.98]">
                <Link href="/shop">Shop Pokémon</Link>
              </Button>
            </div>
          </div>
          <div className="md:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#f2efe8]">
              <img
                src="/assets/images/home__hero__background.png"
                alt="Pikachu and Eevee companions displayed in a glass habitat kit with a Poké Ball"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
