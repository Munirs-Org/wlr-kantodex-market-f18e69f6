import {
  BadgeCheck,
  Sparkles,
  BookOpen,
  Truck,
} from "lucide-react";

const benefits = [
  {
    icon: BadgeCheck,
    title: "League Trainer Registry certification",
    body: "Every companion ships with verified LTR certification, so your registration paperwork is complete before your companion ever leaves our care.",
  },
  {
    icon: Sparkles,
    title: "Custom Poké Ball habitat kit",
    body: "A fitted habitat kit tailored to your companion's element arrives in the box — no last-minute shopping trips, no mismatched gear.",
  },
  {
    icon: BookOpen,
    title: "Complete elemental care guide",
    body: "A written care guide covering feeding, training rhythms, and elemental needs, prepared for your specific companion rather than a generic manual.",
  },
  {
    icon: Truck,
    title: "Insured regional delivery",
    body: "Every delivery is fully insured from our door to yours, with careful handling standards for companions of every size and temperament.",
  },
];

export default function WlrTemplatesProductsFeatureGrid() {
  return (
    <section
      id="highlights-benefits"
      aria-labelledby="highlights-benefits-heading"
      className="bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-800">
            What&apos;s Included
          </p>
          <h2
            id="highlights-benefits-heading"
            className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-stone-900 [text-wrap:balance]"
          >
            Highlights &amp; Benefits
          </h2>
          <p className="mt-4 text-sm text-stone-600 leading-relaxed">
            Four guarantees attached to every KantoDex companion, not upsells.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          {benefits.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="flex min-w-0 flex-col rounded-xl border border-[#dcd6ca] bg-[#f2efe8] p-6"
            >
              <span
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#e8e3d9] text-[#9a3412]"
              >
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 text-base font-semibold text-stone-900">
                {title}
              </h3>
              <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                {body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
