import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function HomeSplitEditorial() {
  return (
    <section
      id="certified"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
      style={{ scrollMarginTop: "96px" }}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
        <div>
          <Badge variant="secondary" className="mb-5">
            League Trainer Registry
          </Badge>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[#1a1917] md:text-4xl">
            Certified before it ships
          </h2>
          <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-[#55524c]">
            Every companion leaves KantoDex Market with official League Trainer
            Registry certification, a custom Poké Ball habitat kit, and an
            elemental care guide. Insured regional delivery brings each one to
            your door, ready to train.
          </p>
          <div className="mt-8">
            <Button asChild>
              <Link href="/about">Learn about our standards</Link>
            </Button>
          </div>
        </div>
        <div className="relative">
          <div className="overflow-hidden rounded-[12px] border border-[#dcd6ca] bg-[#f2efe8]">
            <img
              src="/assets/images/home__features__card-image.png"
              alt="Official League Trainer Registry certificate beside a Poké Ball on terracotta surface"
              loading="eager"
              decoding="sync"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
