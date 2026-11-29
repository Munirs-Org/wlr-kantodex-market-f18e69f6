import Link from "next/link";

const eyebrow = "Our concierge promise";
const heading = "Contact Kantodex Market";
const subheading =
  "Our team of Kanto Region experts supports you at every stage, from selecting your ideal companion to League Trainer Registry certification and insured regional delivery.";
const keyPoints = [
  "Transparent tiered pricing from Pikachu ($490) to Dragonite ($2,450)",
  "Every companion ships with certification, habitat kit, and elemental care guide",
  "Let's discuss your perfect companion.",
];

export default function ContactEditorialSplit() {
  return (
    <section
      id="connect-intro"
      aria-labelledby="connect-intro-heading"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 items-start">
          <div className="min-w-0 lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-800 font-medium">
              {eyebrow}
            </p>
            <h2
              id="connect-intro-heading"
              className="mt-4 font-serif text-4xl md:text-5xl tracking-tight text-stone-900"
            >
              {heading}
            </h2>
            <p className="mt-5 max-w-[60ch] text-base text-stone-700 leading-relaxed">
              {subheading}
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <ul className="space-y-3 text-base text-stone-700 leading-relaxed">
                {keyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9a3412]"
                    />
                    <span className="tabular-nums">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8">
              <Link
                href="/wlr-templates/products"
                className="inline-flex items-center gap-2 rounded-md bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e3d9]"
              >
                Browse companions
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#f2efe8]">
              <img
                src="/assets/images/contact__features__card-image.png"
                alt="Squirtle companion with League Trainer Registry certificate and care guide"
                loading="eager"
                decoding="sync"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
