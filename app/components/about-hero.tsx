import Link from "next/link";
import { Check } from "lucide-react";

const keyPoints = [
  "League Trainer Registry certification with every companion",
  "Custom Poké Ball habitat kit included",
  "Insured regional delivery on all orders",
];

export default function AboutHero() {
  return (
    <section
      id="about-hero"
      aria-labelledby="about-hero-heading"
      className="bg-background"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
        <div className="grid grid-cols-12 gap-8">
          <div
            aria-hidden="true"
            className="col-span-12 hidden md:col-span-2 md:block"
          >
            <span className="block h-full w-px bg-border md:ml-auto" />
          </div>

          <div className="col-span-12 max-w-4xl md:col-start-3 md:col-span-8">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              About KantoDex Market
            </p>

            <h1
              id="about-hero-heading"
              className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-5xl"
            >
              About KantoDex Market
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Licensed KantoDex Market companions are ethically and
              transparently delivered, meeting the highest standards of
              certification and care. We aim to bridge the gap between
              competitive battling, companion collecting, and simplified,
              transparent retail for trainers across the region. Each partner
              is a registered, traceable companion, not just a product.
            </p>

            <ul className="mt-8 space-y-3">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-base text-foreground">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Shop Pokémon
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
