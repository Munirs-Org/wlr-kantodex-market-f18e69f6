import Link from "next/link";
import { Check, Leaf, Flame, Droplets, Zap, Sparkles, Crown, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const tierLegend = [
  { label: "Starter", icon: Leaf, tint: "bg-[#e8e3d9] text-[#9a3412]" },
  { label: "Field", icon: Sparkles, tint: "bg-[#e8e3d9] text-[#9a3412]" },
  { label: "Urban", icon: Zap, tint: "bg-[#e8e3d9] text-[#9a3412]" },
  { label: "Mystic", icon: Flame, tint: "bg-[#e8e3d9] text-[#9a3412]" },
  { label: "Aquatic", icon: Droplets, tint: "bg-[#e8e3d9] text-[#9a3412]" },
  { label: "Legendary", icon: Crown, tint: "bg-[#e8e3d9] text-[#9a3412]" },
];

const trustPoints = [
  "League Trainer Registry certification with every companion",
  "Insured regional delivery and habitat-ready Poké Ball kits",
];

export default function ShopHero() {
  return (
    <section className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9a3412]">
            Shop Pokémon Companion
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight tracking-tight text-[#1a1917] md:text-6xl">
            Shop KantoDex Market
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#55524c] md:text-lg">
            Every companion priced plainly, from Pikachu to Dragonite, with
            certification, care guides, and insured delivery included.
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg" className="rounded-lg bg-[#9a3412] text-white hover:bg-[#7c2a0e]">
              <Link href="/shop">Browse the registry</Link>
            </Button>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-8 items-start">
          <div className="col-span-12 md:col-span-7">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1a1917]">
              Tier Legend
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
              {tierLegend.map(({ label, icon: Icon, tint }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${tint}`}
                    aria-hidden="true"
                  >
                    <Icon className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                  <span className="text-sm font-medium text-[#1a1917]">{label}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-6 space-y-2.5 border-t border-[#dcd6ca] pt-6">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9a3412]" strokeWidth={2.5} aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-[#55524c]">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 md:col-span-5">
            <div className="rounded-xl border border-[#dcd6ca] bg-[#f2efe8] p-6">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-[#9a3412]" strokeWidth={2} aria-hidden="true" />
                <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1a1917]">
                  Registry Certified
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#55524c]">
                Each companion ships with its League Trainer Registry papers,
                an elemental care guide, and a custom Poké Ball habitat kit.
                Sort and filter the full catalog below to find your match.
              </p>
              <div className="mt-5">
                <Button asChild variant="outline" className="w-full rounded-lg border-[#9a3412] text-[#9a3412] hover:bg-[#9a3412] hover:text-white">
                  <Link href="/shop">Browse the registry</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
