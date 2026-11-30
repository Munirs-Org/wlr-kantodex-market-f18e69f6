import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const specs: { term: string; detail: string }[] = [
  {
    term: "Species",
    detail: "Pikachu, Electric element, small companion class",
  },
  {
    term: "Registry certification",
    detail: "League Trainer Registry certified before it ships",
  },
  {
    term: "Habitat kit",
    detail: "Custom Poké Ball habitat included with every companion",
  },
  {
    term: "Care guide",
    detail: "Elemental care guide tailored to Electric companions",
  },
  {
    term: "Delivery",
    detail: "Insured regional delivery with arrival-day handoff",
  },
  {
    term: "Price",
    detail: "$490, listed plainly with no hidden fees",
  },
];

export default function WlrTemplatesProductsSpecTable() {
  return (
    <section
      id="technical-specifications"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
      aria-labelledby="spec-table-heading"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-12 gap-8 px-6 lg:grid-cols-12">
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
          <p className="mt-4 max-w-[45ch] text-base leading-relaxed text-[#55524c]">
            Every detail of this companion is documented before it leaves our
            care, so you know exactly what arrives at your door.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#9a3412] underline-offset-4 hover:underline"
          >
            Ask about this companion
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <dl className="rounded-[10px] border border-[#dcd6ca] bg-[#faf8f4]">
            {specs.map((spec, index) => (
              <div
                key={spec.term}
                className={`grid grid-cols-1 gap-1 px-6 py-5 sm:grid-cols-3 sm:gap-6 ${
                  index < specs.length - 1 ? "border-b border-[#dcd6ca]" : ""
                }`}
              >
                <dt className="text-sm font-semibold uppercase tracking-wide text-[#55524c]">
                  {spec.term}
                </dt>
                <dd className="text-base leading-relaxed text-[#1a1917] sm:col-span-2">
                  {spec.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
