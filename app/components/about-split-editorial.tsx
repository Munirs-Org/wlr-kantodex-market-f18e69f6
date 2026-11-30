import Link from "next/link";
import { BadgeCheck, Package } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const processSteps = [
  "Registry health screening and temperament review",
  "Official LTR certificate issued with every companion",
  "Insured regional delivery with the habitat kit included",
];

const kitItems = [
  "Custom Poké Ball habitat kit sized to the element",
  "Elemental care guide matched to your companion",
];

export default function AboutSplitEditorial() {
  return (
    <section
      id="ltr-certification"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
      style={{ scrollMarginTop: "96px" }}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 md:grid-cols-12 lg:gap-12">
        {/* Text column */}
        <div className="md:col-span-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#9a3412]">
            Certification
          </p>
          <h2 className="font-display text-3xl font-semibold leading-tight text-[#1a1917] md:text-4xl">
            League Trainer Registry (LTR) Certification Process
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#55524c]">
            Every companion at KantoDex Market is certified before it ships.
            Our registry process is transparent, documented, and included in
            the listed price.
          </p>

          <div className="mt-8 space-y-6">
            <Card className="relative overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#faf8f4] transition-shadow hover:shadow-md">
              <Link
                href="/shop"
                aria-label="Browse certified companions in the shop"
                className="after:absolute after:inset-0"
              />
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#9a3412]">
                  <BadgeCheck className="h-5 w-5 text-white" aria-hidden="true" />
                </div>
                <CardTitle className="font-display text-xl text-[#1a1917]">
                  LTR certification, step by step
                </CardTitle>
                <CardDescription className="text-sm text-[#55524c]">
                  Three checks stand between our care team and your door.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {processSteps.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2 text-sm text-[#1a1917]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9a3412]"
                        aria-hidden="true"
                      />
                      {step}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#faf8f4] transition-shadow hover:shadow-md">
              <Link
                href="/shop"
                aria-label="Shop companions with habitat kits"
                className="after:absolute after:inset-0"
              />
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#9a3412]">
                  <Package className="h-5 w-5 text-white" aria-hidden="true" />
                </div>
                <CardTitle className="font-display text-xl text-[#1a1917]">
                  Habitat kit included
                </CardTitle>
                <CardDescription className="text-sm text-[#55524c]">
                  Each companion arrives habitat-ready from day one.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {kitItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[#1a1917]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9a3412]"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Photographic slot */}
        <div className="md:col-span-6 md:pl-4">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#f2efe8]">
            <img
              src="/assets/images/about__features__card-image.png"
              alt="Clean studio photo: official certificate document beside an open Poké Ball habitat kit on warm neutral backdrop"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
