import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutCtaBand() {
  return (
    <section
      id="about-cta-band"
      aria-labelledby="about-cta-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
        <h2
          id="about-cta-heading"
          className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-tight text-[var(--accent-foreground)]"
        >
          Questions about a companion?
        </h2>
        <p className="text-base md:text-lg text-white/90 max-w-xl">
          Our team is glad to walk you through certification, care guides, and
          delivery before you choose. Reach out any time, or browse the full
          roster of certified companions.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/contact"
            className="text-sm font-semibold text-white underline underline-offset-4 decoration-white/60 hover:decoration-white transition-colors"
          >
            Contact KantoDex Market
          </Link>
          <Button asChild>
            <Link href="/shop">Shop Pokémon</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
