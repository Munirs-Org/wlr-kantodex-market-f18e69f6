import Link from "next/link";
import { Check } from "lucide-react";

const keyPoints = [
  "League Trainer Registry certified",
  "Transparent tiered pricing",
  "Insured regional delivery",
];

export default function AboutHero() {
  return (
    <section
      id="about-hero"
      className="w-full bg-background py-20 md:py-28"
      aria-labelledby="about-hero-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 col-start-1 md:col-span-8 md:col-start-3 md:border-l md:border-border md:pl-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              About KantoDex Market
            </p>
            <h1
              id="about-hero-heading"
              className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-5xl"
            >
              About KantoDex Market
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              We are a licensed storefront for individual Pokémon companions,
              pairing every Pikachu, Charmander, Bulbasaur, Squirtle, Eevee,
              Gengar, Gyarados, and Dragonite with League Trainer Registry
              certification, a custom Poké Ball habitat kit, elemental care
              guides, and insured regional delivery. Each partner is a
              registered, traceable companion, not just a product.
            </p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-sm font-medium text-foreground"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Shop Pokémon
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Questions about a companion?
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
