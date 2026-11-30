import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const keyPoints = [
  "League Trainer Registry certification",
  "Custom Poké Ball habitat kit included",
  "Insured regional delivery on every order",
];

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden min-h-[78svh] flex items-center justify-center py-20 md:py-28 bg-[var(--background)]">
      <img
        src="/assets/images/home__hero__background.png"
        alt="Studio-lit Pikachu and Eevee figurines in glass terrarium habitat beside a Poké Ball on cream backdrop"
        loading="eager"
        decoding="sync"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 62% 58% at 50% 50%, rgba(250,248,244,0.92) 0%, rgba(250,248,244,0.72) 45%, rgba(250,248,244,0.15) 100%)",
        }}
      />
      <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center px-6">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
          KantoDex Market
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-6xl font-semibold tracking-tight text-[var(--foreground)] text-balance">
          Choose your companion
        </h1>
        <p className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-[var(--muted-foreground)]">
          Certified Pokémon companions at transparent tiered prices, each
          delivered with habitat kit, care guide, and insurance.
        </p>
        <ul className="mt-7 flex flex-col items-center gap-2.5">
          {keyPoints.map((point) => (
            <li
              key={point}
              className="flex items-center gap-2.5 text-sm md:text-base font-medium text-[var(--foreground)]"
            >
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]">
                <Check className="h-3 w-3 text-white" strokeWidth={3} />
              </span>
              {point}
            </li>
          ))}
        </ul>
        <Button
          asChild
          size="lg"
          className="mt-9 rounded-[8px] bg-[var(--primary)] text-[var(--primary-foreground)] px-8"
        >
          <Link href="/shop">Shop Pokémon</Link>
        </Button>
      </div>
    </section>
  );
}
