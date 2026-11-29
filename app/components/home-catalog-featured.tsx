const FEATURED = [
  {
    name: "Pikachu",
    tier: "Electric",
    price: "$490",
    image: "/assets/images/home__product-grid__product.png",
  },
  {
    name: "Charmander",
    tier: "Fire",
    price: "$620",
    image: "/assets/images/home__product-grid__product-2.png",
  },
  {
    name: "Bulbasaur",
    tier: "Grass",
    price: "$540",
    image: "/assets/images/home__product-grid__product-3.png",
  },
] as const;

export default function HomeCatalogFeatured() {
  return (
    <section
      id="featured-companions"
      aria-labelledby="featured-companions-heading"
      className="bg-[#faf8f4] py-20 md:py-28"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium text-[#55524c]">The Companions</p>
          <h2
            id="featured-companions-heading"
            className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#1a1917] [text-wrap:balance] md:text-4xl"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            Every companion, priced plainly
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((companion) => (
            <article
              key={companion.name}
              className="overflow-hidden rounded-xl border border-[#e2d9c9] bg-white"
            >
              <div className="bg-[#f2efe8]">
                <img
                  src={companion.image}
                  alt={`${companion.name} companion figure`}
                  loading="eager"
                  decoding="sync"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold text-[#1a1917]">
                      {companion.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#55524c]">{companion.tier}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block rounded-full bg-[#1a1917] px-2.5 py-0.5 text-xs font-medium text-white">
                      Certified
                    </span>
                    <p className="mt-1.5 text-xl font-semibold tabular-nums text-[#1a1917]">
                      {companion.price}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
