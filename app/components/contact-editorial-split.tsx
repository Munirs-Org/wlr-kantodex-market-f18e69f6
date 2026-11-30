import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ContactEditorialSplit() {
  return (
    <section
      id="contact-editorial-split"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <Card className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <CardHeader className="pb-4">
                <CardTitle className="font-[family-name:var(--font-display)] text-3xl md:text-4xl leading-tight tracking-tight text-[var(--foreground)]">
                  Connect with KantoDex Market
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[var(--foreground)]/80 text-base leading-relaxed">
                  <p>
                    Every companion we place is certified through the League
                    Trainer Registry before it ships, so your questions deserve
                    answers from the same team that prepares each habitat kit.
                  </p>
                  <p>
                    Tell us which companion you are considering, from Pikachu to
                    Dragonite, and we will walk you through tiered pricing,
                    elemental care guides, and insured regional delivery.
                  </p>
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Link
                  href="/shop"
                  className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
                >
                  Browse companions
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </CardFooter>
            </div>
            <div className="lg:col-span-5">
              <div className="relative min-h-[280px] w-full overflow-hidden rounded-lg border border-[var(--border)]">
                <img
                  src="/assets/images/contact__features__card-image.png"
                  alt="Squirtle figurine in habitat tray beside Official Certificate scroll and care guide booklet"
                  loading="eager"
                  decoding="sync"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
