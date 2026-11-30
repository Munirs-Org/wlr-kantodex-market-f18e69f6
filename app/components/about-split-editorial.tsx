import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ShieldCheck, Package } from "lucide-react";

const steps = [
  {
    title: "Registry evaluation",
    body: "Every companion receives a full League Trainer Registry (LTR) health and temperament review before listing.",
  },
  {
    title: "Certified paperwork",
    body: "Each companion ships with its official LTR certificate, elemental care guide, and verified lineage record.",
  },
];

export default function AboutSplitEditorial() {
  return (
    <section
      id="about-split-editorial"
      className="w-full py-20 md:py-28"
      style={{ backgroundColor: "#e8e3d9" }}
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
          {/* Text column */}
          <div className="md:col-span-6">
            <Badge variant="secondary" className="mb-4">
              Certification
            </Badge>
            <h2 className="font-display text-3xl font-semibold leading-tight text-[#1a1917] md:text-4xl">
              League Trainer Registry (LTR) Certification Process
            </h2>
            <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-[#55524c]">
              Every companion at KantoDex Market is certified before it ships.
              Our two-part process pairs official registry approval with a
              habitat kit built for the species you bring home.
            </p>

            <div className="mt-8 space-y-5">
              {/* Card 1: LTR certification */}
              <Card className="relative overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#faf8f4] transition-shadow hover:shadow-sm">
                <Link
                  href="/shop"
                  className="after:absolute after:inset-0"
                  aria-label="Browse certified companions in the shop"
                />
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#9a3412] text-white">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <CardTitle className="text-lg text-[#1a1917]">
                      LTR certification process
                    </CardTitle>
                  </div>
                  <CardDescription className="text-sm text-[#55524c]">
                    Two verification stages every companion completes before
                    listing.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-3">
                    {steps.map((step, i) => (
                      <li key={step.title} className="flex gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#9a3412] text-[11px] font-semibold tabular-nums text-[#9a3412]">
                          {i + 1}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#1a1917]">
                            {step.title}
                          </p>
                          <p className="text-sm leading-relaxed text-[#55524c]">
                            {step.body}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="link" className="relative z-10 px-0">
                    <Link href="/shop">
                      See certified companions
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </Button>
                </CardFooter>
              </Card>

              {/* Card 2: Habitat kit */}
              <Card className="relative overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#faf8f4] transition-shadow hover:shadow-sm">
                <Link
                  href="/contact"
                  className="after:absolute after:inset-0"
                  aria-label="Ask about a custom Poké Ball habitat kit"
                />
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#9a3412] text-white">
                      <Package className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <CardTitle className="text-lg text-[#1a1917]">
                      Custom Poké Ball habitat kit
                    </CardTitle>
                  </div>
                  <CardDescription className="text-sm text-[#55524c]">
                    Each kit is matched to your companion&apos;s element and
                    ships with the certificate.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-[#55524c]">
                    Habitat kits arrive assembled and element-tuned, so your
                    companion settles in from the first night home.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="link" className="relative z-10 px-0">
                    <Link href="/contact">
                      Ask about a kit
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>

          {/* Photographic slot */}
          <div className="md:col-span-6 md:mt-10">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#f2efe8]">
              <img
                src="/assets/images/about__features__card-image.png"
                alt="Clean studio photo: official certificate document beside an open Poké Ball habitat kit on warm neutral backdrop"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
