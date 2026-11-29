import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const keyPoints = [
  "League Trainer Registry certification included",
  "Custom Poké Ball habitat kit with every order",
  "Elemental care guide matched to your companion",
];

export default function HomeSplitEditorial() {
  return (
    <section
      id="registry-certified"
      aria-labelledby="registry-certified-heading"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-12">
          <div>
            <Badge variant="secondary" className="mb-4">
              Registry Certified
            </Badge>
            <h2
              id="registry-certified-heading"
              className="font-serif text-3xl tracking-tight text-stone-900 md:text-4xl"
            >
              Certified before it ships
            </h2>
            <p className="mt-4 max-w-prose text-base text-stone-600">
              Every companion leaves with League Trainer Registry certification
              — proof of health, temperament review, and licensed origin —
              alongside its custom Poké Ball habitat kit and elemental care
              guide.
            </p>
            <ul className="mt-6 space-y-3">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-base text-stone-700"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9a3412]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button asChild>
                <Link
                  href="/about"
                  className="focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
                >
                  Learn about our standards
                </Link>
              </Button>
            </div>
          </div>
          <div className="min-h-[240px] overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#f2efe8]">
            <img
              src="/assets/images/home__features__card-image.png"
              alt="League Trainer Registry certificate displayed with a Poké Ball"
              loading="eager"
              decoding="sync"
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
