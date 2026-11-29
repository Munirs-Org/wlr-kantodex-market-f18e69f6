import { Badge } from "@/components/ui/badge";

const specs: { term: string; value: string }[] = [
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
          {/* Left editorial intro */}
          <div className="lg:col-span-5 lg:col-start-1 min-w-0">
            <Badge variant="secondary" className="mb-5">
              Registry Dossier
            </Badge>
            <h2
              id="technical-specs-heading"
              className="text-3xl md:text-4xl font-semibold tracking-tight text-stone-900 [text-wrap:balance]"
            >
              Technical Specifications
            </h2>
            <p className="mt-4 text-base text-stone-600 leading-relaxed">
              Every companion ships League Trainer Registry certified, with
              habitat kit, care guide, and insurance documented line by line.
            </p>
          </div>

          {/* Right definition-list spec table */}
          <div className="lg:col-span-7 min-w-0">
            <dl className="min-w-0">
              {specs.map((spec) => (
                <div
                  key={spec.term}
                  className="grid grid-cols-1 gap-1 border-b border-[#dcd6ca] py-4 sm:grid-cols-3 sm:gap-4 sm:py-5"
                >
                  <dt className="text-xs font-medium uppercase tracking-[0.2em] text-amber-800 sm:pt-1">
                    {spec.term}
                  </dt>
                  <dd className="text-base text-stone-900 sm:col-span-2 tabular-nums">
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
