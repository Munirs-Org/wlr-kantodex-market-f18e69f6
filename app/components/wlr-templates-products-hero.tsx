import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  ShieldCheck,
  Home,
  BookOpen,
  Check,
  Zap,
} from "lucide-react";

const specs: { label: string; value: string }[] = [
  { label: "Species", value: "Pikachu" },
  { label: "Type", value: "Electric" },
  { label: "Status", value: "LTR Certified" },
  { label: "Weight", value: "6.0 kg" },
  { label: "Habitat Kit", value: "Custom Poké Ball Display Case" },
  { label: "Care Guide", value: "Elemental & Social" },
];

const keyPoints: string[] = [
  "League Trainer Registry certified",
  "Custom Poké Ball habitat kit included",
  "Elemental care guide included",
  "Insured regional delivery",
];

const galleryTiles: {
  icon: React.ReactNode;
  title: string;
  caption: string;
}[] = [
  {
    icon: <Home className="h-6 w-6" aria-hidden="true" />,
    title: "Habitat Kit",
    caption: "Custom Poké Ball display case",
  },
  {
    icon: <ShieldCheck className="h-6 w-6" aria-hidden="true" />,
    title: "Certification",
    caption: "League Trainer Registry papers",
  },
  {
    icon: <BookOpen className="h-6 w-6" aria-hidden="true" />,
    title: "Care Guide",
    caption: "Elemental & social handbook",
  },
];

export default function WlrTemplatesProductsHero() {
  return (
    <section className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left gallery column */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#e2d9c9] bg-[#f2efe8] p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#9a3412] text-white">
                  <Zap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <Badge variant="secondary">Electric Type</Badge>
                  <p className="mt-1 text-sm text-[#55524c]">
                    Companion No. 025
                  </p>
                </div>
              </div>
              <ul className="mt-6 space-y-4">
                {galleryTiles.map((tile) => (
                  <li
                    key={tile.title}
                    className="flex items-center gap-4 rounded-lg border border-[#e2d9c9] bg-[#faf8f4] p-4"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#e8e3d9] text-[#9a3412]">
                      {tile.icon}
                    </span>
                    <div>
                      <p className="font-semibold text-[#1a1917]">
                        {tile.title}
                      </p>
                      <p className="text-sm text-[#55524c]">{tile.caption}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right product dossier */}
          <div className="lg:col-span-7">
            <Badge variant="outline">Available Now</Badge>
            <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight tracking-tight text-[#1a1917] md:text-5xl">
              Pikachu Companion
            </h1>
            <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-[#55524c]">
              An iconic electric-type companion, certified by the League
              Trainer Registry and priced plainly at $490, complete with a
              habitat kit and care guide.
            </p>

            <p className="mt-6 text-3xl font-semibold tabular-nums text-[#1a1917]">
              $490
              <span className="ml-2 align-middle text-sm font-normal text-[#55524c]">
                transparent tiered price
              </span>
            </p>

            <dl className="mt-6 divide-y divide-[#e2d9c9] rounded-xl border border-[#e2d9c9] bg-white">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-4 px-5 py-3"
                >
                  <dt className="text-sm font-medium text-[#55524c]">
                    {spec.label}
                  </dt>
                  <dd className="text-right text-sm font-semibold text-[#1a1917]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm text-[#1a1917]">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9a3412]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
              >
                Shop Pokémon
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
