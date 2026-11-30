"use client";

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
          className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-tight text-white"
          style={{ fontFamily: "var(--font-display), Fraunces, serif" }}
        >
          Questions about a companion?
        </h2>
        <p className="max-w-xl text-base md:text-lg text-white/90">
          Our team is glad to help with certification details, habitat kits, and
          delivery before you choose your companion.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="text-sm font-semibold text-white underline underline-offset-4 hover:text-white/80 transition-colors"
          >
            Contact us
          </Link>
          <Button asChild>
            <Link href="/shop">Shop Pokémon</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}