import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const companions = [
  {
    name: "Squirtle",
    price: "$560",
    element: "Water",
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion thumbnail on cream backdrop",
  },
  {
    name: "Eevee",
    price: "$680",
    element: "Normal",
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion thumbnail on cream backdrop",
  },
  {
    name: "Gengar",
    price: "$1,380",
    element: "Ghost",
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion thumbnail on cream backdrop",
  },
  {
    name: "Gyarados",
    price: "$1,890",
    element: "Water",
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion thumbnail on cream backdrop",
  },
  {
    name: "Dragonite",
    price: "$2,450",
    element: "Dragon",
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion thumbnail on cream backdrop",
  },
];

export default function HomePriceRail() {
  return (
    <section className="w-full bg-[#faf8f4] py-10 md:py-14">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl">
              Squirtle to Dragonite
            </h2>
            <p className="mt-2 max-w-xl text-base text-[#55524c]">
              The rest of the roster, priced plainly. Every companion ships
              League Trainer Registry certified with its habitat kit.
            </p>
          </div>
          <Link
            href="/shop"
            className="relative z-10 inline-flex items-center gap-2 rounded-[8px] bg-[#9a3412] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            View all companions
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {companions.map((c) => (
            <Card
              key={c.name}
              className="relative overflow-hidden rounded-[10px] border border-[#e2d9c9] bg-white transition-shadow hover:shadow-sm"
            >
              <Link
                href="/shop"
                aria-label={`View ${c.name} companion`}
                className="after:absolute after:inset-0"
              />
              <CardHeader className="pb-2">
                <CardTitle className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#1a1917]">
                  {c.name}
                </CardTitle>
                <CardDescription className="text-sm text-[#55524c]">
                  {c.element} companion
                </CardDescription>
              </CardHeader>
              <CardContent className="pb-4">
                <div className="mb-3 aspect-square w-full overflow-hidden rounded-[6px] border border-[#e2d9c9] bg-[#f2efe8]">
                  <img
                    src={c.image}
                    alt={c.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="text-base font-semibold tabular-nums text-[#1a1917]">
                  {c.price}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
