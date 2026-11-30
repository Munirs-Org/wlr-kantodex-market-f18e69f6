import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";

export default function HomeSplitEditorial() {
  return (
    <section
      id="certified"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
      aria-labelledby="certified-heading"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
        <div>
          <Badge variant="secondary" className="mb-4 inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            League Trainer Registry
          </Badge>
          <h2
            id="certified-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[#1a1917] md:text-4xl"
          >
            Certified before it ships
          </h2>
          <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-[#55524c]">
            Every companion passes a League Trainer Registry health and
            temperament review before leaving our care. The certificate travels
            with your Poké Ball, so you always know exactly who raised your
            partner and how.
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
