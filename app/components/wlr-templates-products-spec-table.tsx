import { Badge } from "@/components/ui/badge";

const specs: Array<{ term: string; detail: string }> = [
  { term: "Species", detail: "Pikachu, Electric type" },
  { term: "Registry certification", detail: "League Trainer Registry (LTR) verified" },
  { term: "Habitat kit", detail: "Custom Poké Ball habitat included" },
  { term: "Care guide", detail: "Elemental electric-type care guide" },
  { term: "Delivery", detail: "Insured regional delivery" },
  { term: "Price", detail: "$490, transparent tiered pricing" },
];

export default function WlrTemplatesProductsSpecTable() {
  return (
    <section
      id="technical-specifications"
      className="w-full bg-[#faf8f4] py-20 md:py-28"
      style={{ scrollMarginTop: "96px" }}
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Left editorial intro */}
          <div className="col-span-12 lg:col-span-5 lg:col-start-1">
            <Badge variant="outline" className="mb-4 inline-flex max-w-full truncate border-[#dcd6ca] text-[#55524c]">
              Companion details
            </Badge>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[#1a1917] md:text-4xl">
              Technical Specifications
            </h2>
            <p className="mt-4 max-w-[45ch] text-base leading-relaxed text-[#55524c]">
              Every Pikachu companion from KantoDex Market ships with its full
              record on file. Each line below is verified before the companion
              leaves our care, so you know exactly what arrives at your door.
            </p>
          </div>

          {/* Right definition-list spec table */}
          <div className="col-span-12 lg:col-span-7">
            <dl className="w-full rounded-[10px] border border-[#e2d9c9] bg-[#faf8f4]">
              {specs.map((spec, i) => (
                <div
                  key={spec.term}
                  className={`grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-3 sm:gap-4 md:px-6 ${
                    i < specs.length - 1 ? "border-b border-[#e2d9c9]" : ""
                  }`}
                >
                  <dt className="text-sm font-semibold tracking-wide text-[#1a1917]">
                    {spec.term}
                  </dt>
                  <dd className="text-sm leading-relaxed text-[#55524c] sm:col-span-2">
                    {spec.detail}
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
