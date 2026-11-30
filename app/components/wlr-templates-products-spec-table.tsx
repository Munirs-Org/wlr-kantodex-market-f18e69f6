import { Badge } from "@/components/ui/badge";

const specs: { term: string; detail: string }[] = [
  { term: "Species", detail: "Pikachu, Electric element" },
  { term: "Registry tier", detail: "League Trainer Registry certified" },
  { term: "Temperament", detail: "Sociable, energetic, handler-bonded" },
  { term: "Habitat kit", detail: "Custom Poké Ball habitat included" },
  { term: "Care plan", detail: "Elemental electric care guide included" },
  { term: "Delivery", detail: "Insured regional delivery" },
  { term: "Listed price", detail: "$490, transparent tiered pricing" },
];

export default function WlrTemplatesProductsSpecTable() {
  return (
    <section
      id="specifications"
      aria-labelledby="spec-table-heading"
      className="w-full scroll-margin-top bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-12 gap-8 px-6">
        <div className="col-span-12 lg:col-span-5 lg:col-start-1">
          <Badge variant="outline" className="mb-4 border-[#dcd6ca] bg-transparent text-[#55524c]">
            Proof of quality
          </Badge>
          <h2
            id="spec-table-heading"
            className="font-[Fraunces,serif] text-3xl leading-tight text-[#1a1917] md:text-4xl"
          >
            Technical Specifications
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#55524c]">
            Every companion at KantoDex Market ships with its full record on the
            label. Nothing is estimated, nothing is hidden.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <dl className="rounded-[10px] border border-[#e2d9c9] bg-[#faf8f4]">
            {specs.map((row, i) => (
              <div
                key={row.term}
                className={`grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-3 sm:gap-4 ${
                  i < specs.length - 1 ? "border-b border-[#e2d9c9]" : ""
                }`}
              >
                <dt className="text-sm font-semibold tracking-wide text-[#1a1917]">
                  {row.term}
                </dt>
                <dd className="text-sm leading-relaxed text-[#55524c] sm:col-span-2">
                  {row.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
