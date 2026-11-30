import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function HomeSplitEditorial() {
  return (
    <section
      id="certified"
      className="w-full py-20 md:py-28"
      style={{ backgroundColor: "#e8e3d9" }}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
        <div>
          <Badge variant="secondary" className="mb-5">
            League Trainer Registry
          </Badge>
          <h2
            className="text-3xl font-semibold leading-tight md:text-4xl"
            style={{ color: "#1a1917", fontFamily: "var(--font-display, Fraunces), serif" }}
          >
            Certified before it ships
          </h2>
          <p className="mt-4 max-w-[55ch] text-base leading-relaxed" style={{ color: "#55524c" }}>
            Every companion passes a full League Trainer Registry evaluation before
            leaving our care. You receive the original certificate, a custom Poké Ball
            habitat kit, and an elemental care guide matched to your companion.
          </p>
          <Button asChild className="mt-8">
            <Link href="/about">Learn about our standards</Link>
          </Button>
        </div>
        <div className="relative min-h-[280px] overflow-hidden rounded-xl border md:min-h-[420px]"
          style={{ borderColor: "#dcd6ca" }}
        >
          <img
            src="/assets/images/home__features__card-image.png"
            alt="Official League Trainer Registry certificate beside a Poké Ball on terracotta surface"
            loading="eager"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
