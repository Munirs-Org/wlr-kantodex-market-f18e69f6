import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Sparkles, BookOpen } from "lucide-react";

const keyPoints = [
  {
    icon: ShieldCheck,
    text: "League Trainer Registry certification included",
  },
  {
    icon: Sparkles,
    text: "Custom Poké Ball habitat kit with every order",
  },
  {
    icon: BookOpen,
    text: "Elemental care guide matched to your companion",
  },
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
            <Badge variant="secondary" className="mb-5 bg-[#f2efe8] text-amber-800">
              Registry Certified
            </Badge>
            <h2
              id="registry-certified-heading"
              className="font-serif text-3xl md:text-4xl tracking-tight text-stone-900"
            >
              Certified before it ships
            </h2>
            <p className="mt-4 text-base text-stone-600 max-w-prose">
              Every companion leaves with League Trainer Registry certification,
              proof of health, temperament review, and licensed origin,
              alongside its custom Poké Ball habitat kit and elemental care
              guide.
            </p>
            <ul className="mt-8 space-y-4">
              {keyPoints.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f2efe8] text-[#9a3412]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-stone-800">{text}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button asChild>
                <Link href="/about">Learn about our standards</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#f2efe8]">
              <img
                src="/assets/images/home__features__card-image.png"
                alt="League Trainer Registry certificate displayed with a Poké Ball"
                loading="eager"
                decoding="sync"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
