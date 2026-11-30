import { Badge } from "@/components/ui/badge";

const specs: { term: string; detail: string }[] = [
  { term: "Species", detail: "Pikachu, Electric element" },
  { term: "Registry tier", detail: "League Trainer Registry, Certified Starter" },
  { term: "Temperament", detail: "Sociable, quick to bond, gentle with beginners" },
  { term: "Habitat kit", detail: "Custom Poké Ball habitat with charge-safe bedding" },
  { term: "Care guide", detail: "Electric-element daily care and bonding routine" },
  { term: "Delivery", detail: "Insured regional delivery with acclimation support" },
];

export default function WlrTemplatesProductsSpecTable() {
  return (
    <section className="w-full bg-[#e8e3d9] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-5 lg:col-start-1">
            <Badge variant="secondary" className="mb-4 inline-flex">
              Pikachu Companion
            </Badge>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[#1a1917] md:text-4xl">
              Technical Specifications
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[#55524c]">
              Every Pikachu companion from KantoDex Market is documented before
              it leaves our care. The full record below travels with your
              companion, so you know exactly what arrives and how to settle it
              in.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <dl className="rounded-[10px] border border-[#dcd6ca] bg-[#faf8f4]">
              {specs.map((row, i) => (
                <div
                  key={row.term}
                  className={`grid grid-cols-1 gap-1 px-6 py-5 sm:grid-cols-3 sm:gap-6 ${
                    i > 0 ? "border-t border-[#e2d9c9]" : ""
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
