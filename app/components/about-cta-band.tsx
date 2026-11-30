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
          className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-tight text-[var(--accent-foreground)] text-balance"
        >
          Questions about a companion?
        </h2>
        <p className="max-w-xl text-base md:text-lg text-[var(--accent-foreground)]/90">
          Our team is glad to help you choose the right companion, review
          certification details, or plan a habitat before you bring a new
          friend home.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="text-sm font-semibold text-[var(--accent-foreground)] underline underline-offset-4 hover:opacity-80 transition-opacity"
          >
            Contact our team
          </Link>
          <Button asChild size="lg">
            <Link href="/shop">Shop Pokémon</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
