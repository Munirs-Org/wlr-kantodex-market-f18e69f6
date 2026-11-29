import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const keyPoints = [
  {
    title: "Verified before listing",
    body: "LTR verification covers species, move sets, and habitat kit combinations, with insurance on every order.",
  },
  {
    title: "Registry record confirmed",
    body: "Data verification confirms each companion's registry record before delivery.",
  },
  {
    title: "KantoDex Market Habitat Kit",
    body: "Every companion ships with a custom Poké Ball habitat kit — a band companion, not just a product.",
  },
];

export default function AboutSplitEditorial() {
  return (
    <section
      id="ltr-certification-split"
      aria-labelledby="ltr-certification-heading"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {/* Text column — left */}
          <div className="min-w-0 md:col-span-6">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#9a3412]">
              Certification &amp; Care
            </p>
            <h2
              id="ltr-certification-heading"
              className="mt-4 font-serif text-3xl tracking-tight text-[#1a1917] md:text-4xl"
              style={{ fontFamily: "var(--font-display, Fraunces), serif" }}
            >
              League Trainer Registry (LTR) Certification Process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#55524c]">
              Every companion passes a physical League Trainer Registry check verifying
              species, method, and habitat readiness before listing.
            </p>

            <div className="mt-8 space-y-6">
              {keyPoints.map((point) => (
                <Card
                  key={point.title}
                  className="rounded-xl border border-[#dcd6ca] bg-[#faf8f4]"
                >
                  <CardHeader>
                    <CardTitle className="font-serif text-lg text-[#1a1917]">
                      {point.title}
                    </CardTitle>
                    <CardDescription className="text-base leading-relaxed text-[#55524c]">
                      {point.body}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="h-px w-full bg-[#dcd6ca]" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Photographic slot — right, slight offset */}
          <div className="min-w-0 md:col-span-6 md:mt-10">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#f2efe8]">
              <img
                src="/assets/images/about__features__card-image.png"
                alt="League Trainer Registry certificate displayed beside an open Poké Ball habitat kit"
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
