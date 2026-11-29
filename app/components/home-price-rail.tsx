import Link from "next/link";

const railItems = [
  {
    name: "Squirtle",
    price: "$560",
    src: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion, $560",
  },
  {
    name: "Eevee",
    price: "$680",
    src: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion, $680",
  },
  {
    name: "Gengar",
    price: "$1,380",
    src: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion, $1,380",
  },
  {
    name: "Gyarados",
    price: "$1,890",
    src: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion, $1,890",
  },
  {
    name: "Dragonite",
    price: "$2,450",
    src: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion, $2,450",
  },
];

export default function HomePriceRail() {
  return (
    <section
      id="price-rail"
      aria-labelledby="price-rail-heading"
      className="bg-[#f2efe8] py-10 md:py-14"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="sr-only">Full roster</p>
            <h2
              id="price-rail-heading"
              className="font-display text-2xl font-semibold text-stone-900 md:text-3xl"
            >
              Squirtle to Dragonite
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Five more companions, same transparent pricing.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#9a3412] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe8]"
          >
            View all companions
          </Link>
        </div>

        <ul className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {railItems.map((item) => (
            <li key={item.name} className="min-w-0">
              <Link
                href="/shop"
                className="group block h-full overflow-hidden rounded-xl border border-[#dcd6ca] bg-white transition-colors hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe8]"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#e8e3d9]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                </div>
                <div className="p-3">
                  <h3 className="truncate text-lg font-semibold text-stone-900">
                    {item.name}
                  </h3>
                  <p className="mt-0.5 text-sm tabular-nums text-stone-600">
                    {item.price}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
