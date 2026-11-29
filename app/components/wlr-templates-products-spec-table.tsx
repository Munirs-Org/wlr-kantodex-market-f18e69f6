import { Badge } from "@/components/ui/badge";

const specs: Array<{ term: string; value: string }> = [
  { term: "Species", value: "Pikachu" },
  { term: "Type", value: "Electric" },
  { term: "Certification", value: "League Trainer Registry" },
  { term: "Habitat Kit", value: "Custom Poké Ball Display Case" },
  { term: "Care Guide", value: "Elemental & Social" },
  { term: "Delivery", value: "Insured regional" },
];

export default function WlrTemplatesProductsSpecTable() {
  return (
    <section
      id="technical-specs"
      aria-labelledby="technical-specs-heading"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 lg:col-start-1">
            <Badge variant="outline" className="border-[#9a3412]/40 text-[#9a3412]">
              Registry Dossier
            </Badge>
            <h2
              id="technical-specs-heading"
              className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-stone-900"
            >
              Technical Specifications
            </h2>
            <p className="mt-4 text-base text-stone-600 leading-relaxed">
              Every companion ships League Trainer Registry certified, with
              habitat kit, care guide, and insurance documented line by line.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <dl className="rounded-xl border border-[#dcd6ca] bg-[#faf8f4] px-6 py-2 md:px-8">
              {specs.map((spec) => (
                <div
                  key={spec.term}
                  className="grid grid-cols-1 gap-1 border-b border-[#dcd6ca] py-4 last:border-b-0 sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="text-xs font-medium uppercase tracking-[0.2em] text-amber-800 sm:self-center">
                    {spec.term}
                  </dt>
                  <dd className="text-base font-medium text-stone-900 tabular-nums sm:col-span-2">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
