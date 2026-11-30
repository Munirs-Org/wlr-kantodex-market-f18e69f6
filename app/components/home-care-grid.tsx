import { Flame, Droplets, Leaf } from "lucide-react";

const guides = [
  {
    element: "Fire",
    icon: Flame,
    badgeClass: "bg-[#fde8dd] text-[#9a3412]",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Warm fire flames representing Fire element care",
    copy: "Fire companions thrive on warmth and routine. Each care guide covers habitat temperature, feeding rhythm, and safe handling.",
  },
  {
    element: "Water",
    icon: Droplets,
    badgeClass: "bg-[#e3edf5] text-[#1a1917]",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Water droplet rippling across a clear surface representing Water element care",
    copy: "Water companions need clean, calm surroundings. Each care guide covers humidity, hydration, and tank setup.",
  },
  {
    element: "Grass",
    icon: Leaf,
    badgeClass: "bg-[#e6f0e2] text-[#1a1917]",
    image: "/assets/images/home__features-2__card-image-3.png",
    alt: "Bulbasaur resting in green grass representing Grass element care",
    copy: "Grass companions flourish with light and greenery. Each care guide covers daylight cycles, planting, and grooming.",
  },
];

export default function HomeCareGrid() {
  return (
    <section
      id="care-guides"
      className="w-full bg-[var(--background)] py-20 md:py-28"
      style={{ scrollMarginTop: "96px" }}
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a3412]">
            Elemental Care
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight tracking-tight text-[#1a1917] md:text-4xl">
            Care guides by element
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Every companion arrives with an elemental care guide written for
            its type, so day one at home feels settled.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {guides.map((guide) => {
            const Icon = guide.icon;
            return (
              <article
                key={guide.element}
                className="overflow-hidden rounded-xl border border-[#e2d9c9] bg-[#faf8f4]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#f1ece2]">
                  <img
                    src={guide.image}
                    alt={guide.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2">
                    <Icon
                      className="h-4 w-4 text-[#9a3412]"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#1a1917]">
                      {guide.element}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#55524c]">
                    {guide.copy}
                  </p>
                  <span
                    className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${guide.badgeClass}`}
                  >
                    {guide.element}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
