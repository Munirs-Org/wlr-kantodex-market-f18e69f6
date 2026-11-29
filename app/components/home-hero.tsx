import Link from "next/link";

export default function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative overflow-hidden bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 md:grid-cols-12 md:px-12">
        <div className="col-span-1 md:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
            KantoDex Market — Licensed Pokémon Companion Store
          </p>
          <h1
            id="home-hero-heading"
            className="mt-4 font-serif text-4xl tracking-tight text-stone-900 md:text-6xl"
            style={{ textWrap: "balance" }}
          >
            Pokémon Companion E&nbsp;Commerce Store — KantoDex Market
          </h1>
          <p className="mt-6 max-w-prose text-base text-stone-600 md:text-lg">
            Choose your companion. Certified Pokémon companions at transparent
            tiered prices — each delivered with a League Trainer Registry
            certificate, custom Poké Ball habitat kit, elemental care guide,
            and insured regional delivery.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-stone-700">
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#9a3412]" />
              Transparent tiered pricing from $490 to $2,450
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#9a3412]" />
              League Trainer Registry certification with every companion
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#9a3412]" />
              Insured regional delivery on all orders
            </li>
          </ul>
          <div className="mt-8">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-amber-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800 focus-visible:ring-offset-2 active:scale-[0.98]"
            >
              Shop Pokémon
            </Link>
          </div>
        </div>
        <div className="col-span-1 md:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#f2efe8]">
            <img
              src="/assets/images/home__hero__background.png"
              alt="Pikachu and Eevee companions displayed in a glass habitat kit with a Poké Ball"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
