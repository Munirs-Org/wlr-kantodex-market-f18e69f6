import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const railItems = [
  {
    name: "Squirtle",
    price: "$560",
    href: "/shop",
    img: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion, $560",
  },
  {
    name: "Eevee",
    price: "$680",
    href: "/shop",
    img: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion, $680",
  },
  {
    name: "Gengar",
    price: "$1,380",
    href: "/shop",
    img: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion, $1,380",
  },
  {
    name: "Gyarados",
    price: "$1,890",
    href: "/shop",
    img: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion, $1,890",
  },
  {
    name: "Dragonite",
    price: "$2,450",
    href: "/shop",
    img: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion, $2,450",
  },
];

export default function HomePriceRail() {
  return (
    <section
      id="price-rail"
      aria-labelledby="price-rail-heading"
      className="w-full bg-[#f2efe8] py-10 md:py-14"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="sr-only">Full roster</p>
            <h2
              id="price-rail-heading"
              className="font-display text-2xl font-semibold text-[#1a1917] md:text-3xl"
              style={{ fontFamily: "var(--font-display, Fraunces), serif" }}
            >
              Squirtle to Dragonite
            </h2>
            <p className="mt-1 text-sm text-[#55524c]">
              Five more companions, same transparent pricing.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#9a3412] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe8]"
          >
            View all companions
          </Link>
        </div>

        <ul className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {railItems.map((item) => (
            <li key={item.name} className="min-w-0">
              <Card className="h-full overflow-hidden rounded-[12px] border border-[#dcd6ca] bg-white transition-colors hover:bg-[#f5f2ec] focus-within:bg-[#f5f2ec]">
                <Link
                  href={item.href}
                  className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe8]"
                >
                  <CardContent className="p-3">
                    <div className="mb-3 aspect-square w-full overflow-hidden rounded-[10px] bg-[#e8e3d9]">
                      <img
                        src={item.img}
                        alt={item.alt}
                        loading="eager"
                        decoding="sync"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <CardHeader className="p-0">
                      <CardTitle className="truncate text-lg font-semibold text-[#1a1917]">
                        {item.name}
                      </CardTitle>
                      <CardDescription className="tabular-nums text-sm text-[#55524c]">
                        {item.price}
                      </CardDescription>
                    </CardHeader>
                  </CardContent>
                </Link>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
