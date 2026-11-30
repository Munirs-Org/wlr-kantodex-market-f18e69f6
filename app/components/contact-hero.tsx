"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const companions = [
  "Pikachu",
  "Charmander",
  "Bulbasaur",
  "Squirtle",
  "Eevee",
  "Gengar",
  "Gyarados",
  "Dragonite",
];

export default function ContactHero() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("Pikachu");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") || params.get("model") || params.get("order") || params.get("subject");
    if (item) {
      const match = companions.find((c) => c.toLowerCase() === item.toLowerCase());
      setInterest(match || item);
    }
  }, []);

  return (
    <section id="contact-hero" className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-8">
          {/* Left: editorial headline + inquiry form card */}
          <div>
            <h1
              className="text-[#1a1917] font-medium leading-[1.05] tracking-tight text-5xl md:text-6xl"
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            >
              Talk to the market
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#55524c]">
              Questions about a companion, certification, or delivery? Send a note and our Kanto Region team will reply.
            </p>

            <form
              className="mt-8 rounded-xl border border-[#e2d9c9] bg-white p-6 md:p-8"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-[#1a1917]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-2 w-full rounded-md border border-[#dcd6ca] bg-[#faf8f4] px-3 py-2.5 text-sm text-[#1a1917] outline-none focus:border-[#9a3412] focus:ring-2 focus:ring-[#9a3412]/20"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold text-[#1a1917]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 w-full rounded-md border border-[#dcd6ca] bg-[#faf8f4] px-3 py-2.5 text-sm text-[#1a1917] outline-none focus:border-[#9a3412] focus:ring-2 focus:ring-[#9a3412]/20"
                  />
                </div>
                <div>
                  <label htmlFor="contact-interest" className="block text-sm font-semibold text-[#1a1917]">
                    Companion Interest
                  </label>
                  <select
                    id="contact-interest"
                    name="interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="mt-2 w-full rounded-md border border-[#dcd6ca] bg-[#faf8f4] px-3 py-2.5 text-sm text-[#1a1917] outline-none focus:border-[#9a3412] focus:ring-2 focus:ring-[#9a3412]/20"
                  >
                    {companions.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </form>

            <div className="mt-8 flex">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
              >
                Shop Pokémon
              </Link>
            </div>
          </div>

          {/* Right: full-height habitat still-life photo with concierge promise caption below */}
          <div className="flex flex-col">
            <div className="relative w-full overflow-hidden rounded-xl border border-[#e2d9c9] bg-[#f2efe8] aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px]">
              <img
                src="/assets/images/contact__hero__background.png"
                alt="Poké Ball resting on a mossy glass habitat tray beside KantoDex Market letterhead and pen, warm terracotta backdrop"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <p className="mt-6 max-w-md text-base leading-relaxed font-medium text-[#1a1917]">
              We read every message and aim to respond within 1 business day. Your journey as a Trainer is important to us.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
