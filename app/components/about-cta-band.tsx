import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutCtaBand() {
  return (
    <section
      id="about-cta-band"
      aria-labelledby="about-cta-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
      style={{ backgroundColor: "#9a3412" }}
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
        <h2
          id="about-cta-heading"
          className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-white"
          style={{ fontFamily: "var(--font-display), Fraunces, serif" }}
        >
          Questions about a companion?
        </h2>
        <p className="text-base md:text-lg text-white/90 max-w-xl">
          Our team is glad to help with pricing, certification, habitat kits, and
          delivery before you choose your companion.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/contact"
            className="text-sm font-semibold text-white underline underline-offset-4 decoration-white/60 hover:decoration-white transition-colors"
          >
            Contact KantoDex Market
          </Link>
          <Button asChild size="lg">
            <a href="/shop">Shop Pokémon</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
