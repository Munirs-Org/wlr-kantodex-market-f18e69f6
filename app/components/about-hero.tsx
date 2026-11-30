import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutHero() {
  return (
    <section
      id="about-hero"
      aria-labelledby="about-hero-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-12 gap-8">
          {/* Asymmetric left rail rule */}
          <div className="col-span-12 md:col-span-2 md:col-start-1">
            <div className="hidden md:block h-full w-px bg-border md:ml-auto" aria-hidden="true" />
          </div>

          <div className="col-span-12 md:col-start-3 md:col-span-8 max-w-4xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
              Our Mission
            </p>

            <h1
              id="about-hero-heading"
              className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-foreground text-balance"
            >
              About KantoDex Market
            </h1>

            <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground">
              Licensed KantoDex Market companions are ethically and transparently
              delivered, meeting the highest standards of certification and care.
              Each partner is a registered, traceable companion, not just a
              product, with League Trainer Registry certification, custom Poké
              Ball habitat kits, and insured regional delivery on every order.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" className="rounded-md">
                <Link href="/shop">Shop Pokémon</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
