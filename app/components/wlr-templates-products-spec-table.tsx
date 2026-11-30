import { Badge } from "@/components/ui/badge";

const specs: Array<{ term: string; detail: string }> = [
  { term: "Companion", detail: "Pikachu, League Trainer Registry certified" },
  { term: "Registry tier", detail: "Standard certification, verified at intake" },
  { term: "Element", detail: "Electric, with elemental care guide included" },
  { term: "Habitat kit", detail: "Custom Poké Ball habitat kit, assembled to order" },
  { term: "Price", detail: "$490, listed plainly with no hidden fees" },
  { term: "Delivery", detail: "Insured regional delivery to your door" },
];

export default function WlrTemplatesProductsSpecTable() {
  return (
    <section
      id="technical-specifications"
      aria-labelledby="spec-table-heading"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-12 gap-8 lg:grid-cols-12">
          <div className="col-span-12 lg:col-span-5 lg:col-start-1">
            <Badge variant="outline" className="mb-5 border-[#dcd6ca] bg-transparent text-[#55524c]">
              Pikachu Companion
            </Badge>
            <h2
              id="spec-table-heading"
              className="font-[family-name:var(--font-display)] text-3xl leading-tight text-[#1a1917] md:text-4xl"
            >
              Technical Specifications
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[#55524c]">
              Every detail of this companion is documented before it leaves our
              care. Review the certification, habitat, and delivery terms below
              so you know exactly what arrives with your Pikachu.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <dl className="rounded-[10px] border border-[#dcd6ca] bg-[#faf8f4]">
              {specs.map((row, i) => (
                <div
                  key={row.term}
                  className={`grid grid-cols-1 gap-1 px-6 py-5 sm:grid-cols-3 sm:gap-6 ${
                    i < specs.length - 1 ? "border-b border-[#dcd6ca]" : ""
                  }`}
                >
                  <dt className="text-sm font-semibold uppercase tracking-wide text-[#55524c]">
                    {row.term}
                  </dt>
                  <dd className="text-base leading-relaxed text-[#1a1917] sm:col-span-2">
                    {row.detail}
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
