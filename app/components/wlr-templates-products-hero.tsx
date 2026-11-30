import Link from "next/link";
import { Home, ShieldCheck, BookOpen, Check, type LucideIcon} from "lucide-react";

const specs: { label: string; value: string }[] = [
  { label: "Species", value: "Pikachu" },
  { label: "Type", value: "Electric" },
  { label: "Status", value: "League Trainer Registry Certified" },
  { label: "Weight", value: "6.0 kg" },
  { label: "Habitat Kit", value: "Custom Poké Ball Display Case" },
  { label: "Care Guide", value: "Elemental & Social" },
];

const galleryTiles: { icon: LucideIcon; label: string; caption: string }[] = [
  {
    icon: Home,
    label: "Habitat Kit",
    caption: "Custom Poké Ball display case",
  },
  {
    icon: ShieldCheck,
    label: "Certification",
    caption: "League Trainer Registry papers",
  },
  {
    icon: BookOpen,
    label: "Care Guide",
    caption: "Elemental & social handbook",
  },
];

export default function WlrTemplatesProductsHero() {
  return (
    <section
      className="w-full bg-[#faf8f4] py-20 md:py-28"
      aria-labelledby="pikachu-companion-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left gallery column */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {galleryTiles.map((tile) => {
                const Icon = tile.icon;
                return (
                  <div
                    key={tile.label}
                    className="flex min-h-[160px] flex-col justify-between rounded-xl border border-[#e2d9c9] bg-[#f2efe8] p-5"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#9a3412] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="mt-4">
                      <p className="font-semibold text-[#1a1917]">{tile.label}</p>
                      <p className="mt-1 text-sm text-[#55524c]">{tile.caption}</p>
                    </div>
                  </div>
                );
              })}
              <div className="flex min-h-[160px] flex-col justify-center rounded-xl border border-[#e2d9c9] bg-[#e8e3d9] p-5">
                <p className="text-sm font-medium uppercase tracking-wide text-[#55524c]">
                  Included with every companion
                </p>
                <ul className="mt-3 space-y-2">
                  {["Certified before it ships", "Insured regional delivery"].map(
                    (item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm font-medium text-[#1a1917]"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 text-[#9a3412]"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </div>
          </div>

          {/* Right product dossier */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#9a3412]">
              KantoDex Market
            </p>
            <h1
              id="pikachu-companion-heading"
              className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight text-[#1a1917] md:text-5xl"
            >
              Pikachu Companion
            </h1>
            <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-[#55524c]">
              An iconic electric-type companion, certified and priced plainly at
              $490 with habitat kit, care guide, and insured delivery included.
            </p>

            <p className="mt-6 flex items-baseline gap-2">
              <span className="text-sm font-medium uppercase tracking-wide text-[#55524c]">
                Price
              </span>
              <span className="font-[family-name:var(--font-display)] text-3xl font-semibold tabular-nums text-[#1a1917]">
                $490
              </span>
            </p>

            <dl className="mt-6 divide-y divide-[#e2d9c9] rounded-xl border border-[#e2d9c9] bg-white">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <dt className="text-sm font-semibold text-[#1a1917]">
                    {spec.label}
                  </dt>
                  <dd className="text-sm text-[#55524c] sm:text-right">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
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
