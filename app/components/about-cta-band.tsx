import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutCtaBand() {
  return (
    <section
      id="about-cta-band"
      aria-labelledby="about-cta-heading"
      className="w-full bg-[#9a3412] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col items-center gap-6 max-w-2xl mx-auto text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#f5c9b0]">
            Talk to our concierge team
          </p>
          <h2
            id="about-cta-heading"
            className="font-serif text-3xl md:text-4xl tracking-tight text-white"
          >
            Questions about a companion?
          </h2>
          <p className="text-lg text-[#f2e4da]">
            Learn more about certification, habitat kits, or delivery — write to{" "}
            <a
              href="mailto:concierge@kantodexmarket.com"
              className="break-all underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#9a3412]"
            >
              concierge@kantodexmarket.com
            </a>{" "}
            or reach us via our{" "}
            <Link
              href="/contact"
              className="underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#9a3412]"
            >
              contact page
            </Link>
            .
          </p>
          <Button asChild size="lg" className="mt-2">
            <Link href="/shop">Shop Pokémon</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
