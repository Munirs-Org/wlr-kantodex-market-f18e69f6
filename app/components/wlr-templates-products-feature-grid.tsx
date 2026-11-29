import { BadgeCheck, Home, BookOpen, Truck } from "lucide-react";

const benefits = [
  {
    icon: BadgeCheck,
    title: "Registry Certified",
    body: "League Trainer Registry certification ships with every companion, verified before it leaves our care.",
  },
  {
    icon: Home,
    title: "Habitat Kit Included",
    body: "A custom Poké Ball habitat kit arrives with each companion, sized to its elemental needs.",
  },
  {
    icon: BookOpen,
    title: "Elemental Care Guide",
    body: "A complete care guide covering feeding, training, and comfort for your companion's element.",
  },
  {
    icon: Truck,
    title: "Insured Delivery",
    body: "Insured regional delivery brings every companion safely from our care to your door.",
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
            className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-stone-900"
          >
            Highlights &amp; Benefits
          </h2>
          <p className="mt-4 text-sm text-stone-600 leading-relaxed">
            Four guarantees attached to every KantoDex companion, not upsells.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 items-stretch">
          {benefits.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="min-w-0 flex flex-col rounded-xl border border-[#dcd6ca] bg-[#f2efe8] p-6"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#e8e3d9] text-[#9a3412]"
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
