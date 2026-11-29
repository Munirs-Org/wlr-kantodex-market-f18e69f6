import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const specs: { term: string; detail: string }[] = [
  { term: "Species", detail: "Pikachu, Electric element" },
  { term: "Registry tier", detail: "League Trainer Registry certified" },
  { term: "Temperament", detail: "Sociable, quick to bond, gentle with beginners" },
  { term: "Habitat kit", detail: "Custom Poké Ball habitat with charge-safe bedding" },
  { term: "Care guide", detail: "Electric-element feeding and bonding guide included" },
  { term: "Delivery", detail: "Insured regional delivery with acclimation support" },
  { term: "Price", detail: "$490, transparent tiered pricing" },
];

export default function WlrTemplatesProductsSpecTable() {
  return (
    <section
      aria-labelledby="spec-table-heading"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-12 gap-8 px-6">
        <div className="col-span-12 lg:col-span-5 lg:col-start-1">
          <Badge variant="outline" className="mb-5 border-[#dcd6ca] text-[#1a1917]">
            Companion details
          </Badge>
          <h2
            id="spec-table-heading"
            className="font-display text-3xl font-semibold leading-tight text-[#1a1917] md:text-4xl"
          >
            Technical Specifications
          </h2>
          <p className="mt-4 max-w-[45ch] text-base leading-relaxed text-[#55524c]">
            Every Pikachu companion at KantoDex Market ships with its full
            record on the table. No fine print, no surprises: the same facts
            our trainers review before adoption are listed here in plain
            language.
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
          <dl className="overflow-hidden rounded-[10px] border border-[#dcd6ca] bg-[#faf8f4]">
            {specs.map((spec, i) => (
              <div
                key={spec.term}
                className={`grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-3 sm:gap-4 md:px-6 ${
                  i < specs.length - 1 ? "border-b border-[#dcd6ca]" : ""
                }`}
              >
                <dt className="text-sm font-semibold uppercase tracking-wide text-[#55524c]">
                  {spec.term}
                </dt>
                <dd className="text-sm leading-relaxed text-[#1a1917] sm:col-span-2">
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
