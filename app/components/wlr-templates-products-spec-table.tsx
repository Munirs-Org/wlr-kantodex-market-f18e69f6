import { Badge } from "@/components/ui/badge";

const specs: { label: string; value: string }[] = [
  { label: "Companion", value: "Pikachu, Electric element" },
  { label: "Registry tier", value: "League Trainer Registry certified" },
  { label: "Listed price", value: "$490, transparent tiered pricing" },
  { label: "Habitat kit", value: "Custom Poké Ball habitat included" },
  { label: "Care guide", value: "Electric-element care guide included" },
  { label: "Delivery", value: "Insured regional delivery" },
  { label: "Health record", value: "Full veterinary record provided" },
  { label: "Temperament", value: "Energetic, social, trainer-bonded" },
];

export default function WlrTemplatesProductsSpecTable() {
  return (
    <section
      id="technical-specifications"
      className="w-full bg-[#faf8f4] py-20 md:py-28"
      style={{ scrollMarginTop: "96px" }}
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-12 gap-8 lg:grid-cols-12">
          {/* Left editorial intro */}
          <div className="col-span-12 lg:col-span-5 lg:col-start-1">
            <Badge variant="outline" className="mb-4 inline-flex max-w-full truncate border-[#dcd6ca] text-[#55524c]">
              Pikachu Companion
            </Badge>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[#1a1917] md:text-4xl">
              Technical Specifications
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[#55524c]">
              Every detail of this companion is documented before it leaves our
              care. Review the full record below, then reach out with any
              question about fit, habitat, or delivery.
            </p>
          </div>

          {/* Right definition-list spec table */}
          <div className="col-span-12 lg:col-span-7">
            <dl className="w-full rounded-[10px] border border-[#e2d9c9] bg-[#faf8f4]">
              {specs.map((spec, i) => (
                <div
                  key={spec.label}
                  className={`grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-3 sm:gap-4 md:px-6 ${
                    i < specs.length - 1 ? "border-b border-[#e2d9c9]" : ""
                  }`}
                >
                  <dt className="text-sm font-medium uppercase tracking-wide text-[#55524c]">
                    {spec.label}
                  </dt>
                  <dd className="text-base text-[#1a1917] sm:col-span-2">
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
