const specs: Array<{ term: string; detail: string }> = [
  { term: "Species", detail: "Pikachu, Electric type" },
  { term: "Registry certification", detail: "League Trainer Registry verified" },
  { term: "Habitat kit", detail: "Custom Poké Ball habitat included" },
  { term: "Care guide", detail: "Elemental electric care guide" },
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
          <div className="col-span-12 lg:col-span-5 lg:col-start-1">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#9a3412]">
              Pikachu Companion
            </p>
            <h2 className="font-[Fraunces,serif] text-3xl leading-tight text-[#1a1917] md:text-4xl">
              Technical Specifications
            </h2>
            <p className="mt-4 max-w-[45ch] text-base leading-relaxed text-[#55524c]">
              Every Pikachu companion from KantoDex Market ships with its full
              record on the label. Nothing hidden, nothing estimated.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <dl className="rounded-[10px] border border-[#e2d9c9] bg-[#f2efe8]">
              {specs.map((row, i) => (
                <div
                  key={row.term}
                  className={`grid grid-cols-1 gap-1 px-6 py-5 sm:grid-cols-3 sm:gap-6 ${
                    i < specs.length - 1 ? "border-b border-[#e2d9c9]" : ""
                  }`}
                >
                  <dt className="text-sm font-semibold text-[#1a1917]">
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
      </div>
    </section>
  );
}
