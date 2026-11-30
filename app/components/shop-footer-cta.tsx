import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ShopFooterCta() {
  return (
    <section
      id="shop-footer-cta"
      className="w-full bg-[var(--accent)] text-[var(--accent-foreground)]"
      style={{ padding: "clamp(72px, 10vw, 140px) 0" }}
    >
      <div className="mx-auto grid max-w-3xl grid-cols-1 place-items-center gap-6 px-6 text-center">
        <h2 className="font-display text-3xl font-semibold leading-tight text-white md:text-4xl">
          Every companion arrives certified, covered, and habitat-ready
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-white/90">
          Each companion ships with League Trainer Registry certification,
          a custom Poké Ball habitat kit, and its elemental care guide.
          Insured regional delivery brings it all to your door.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/about">Learn about certification</Link>
          </Button>
          <Link
            href="/contact"
            className="text-sm font-semibold text-white underline-offset-4 hover:underline"
          >
            Questions? Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
