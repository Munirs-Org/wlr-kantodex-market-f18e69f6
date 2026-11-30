"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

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
  const [interest, setInterest] = useState("Pikachu");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const prefill =
      params.get("item") ?? params.get("model") ?? params.get("subject");
    if (prefill && companions.includes(prefill)) {
      setInterest(prefill);
    }
  }, []);

  return (
    <section
      id="contact-hero"
      className="w-full bg-[#faf8f4] py-20 md:py-28"
      aria-labelledby="contact-hero-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: editorial headline + inquiry form card */}
          <div className="lg:col-span-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#9a3412]">
              Concierge Inquiry
            </p>
            <h1
              id="contact-hero-heading"
              className="font-display text-4xl leading-[1.05] tracking-tight text-[#1a1917] md:text-6xl"
            >
              Contact KantoDex Market
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#55524c]">
              Tell us which companion you have in mind and our Kanto Region
              team will guide you from selection to certified arrival.
            </p>

            <form
              className="mt-8 rounded-xl border border-[#e2d9c9] bg-white p-6"
              action="/contact"
              method="get"
            >
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-semibold text-[#1a1917]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className="w-full rounded-md border border-[#e2d9c9] bg-[#faf8f4] px-3 py-2.5 text-sm text-[#1a1917] outline-none focus:border-[#9a3412] focus:ring-2 focus:ring-[#9a3412]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-semibold text-[#1a1917]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="w-full rounded-md border border-[#e2d9c9] bg-[#faf8f4] px-3 py-2.5 text-sm text-[#1a1917] outline-none focus:border-[#9a3412] focus:ring-2 focus:ring-[#9a3412]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-interest"
                    className="mb-1.5 block text-sm font-semibold text-[#1a1917]"
                  >
                    Companion Interest
                  </label>
                  <select
                    id="contact-interest"
                    name="interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full rounded-md border border-[#e2d9c9] bg-[#faf8f4] px-3 py-2.5 text-sm text-[#1a1917] outline-none focus:border-[#9a3412] focus:ring-2 focus:ring-[#9a3412]/20"
                  >
                    {companions.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-semibold text-[#1a1917]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    className="w-full rounded-md border border-[#e2d9c9] bg-[#faf8f4] px-3 py-2.5 text-sm text-[#1a1917] outline-none focus:border-[#9a3412] focus:ring-2 focus:ring-[#9a3412]/20"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
                >
                  Send Inquiry
                </button>
              </div>
            </form>

            <ul className="mt-6 space-y-2">
              {[
                "League Trainer Registry certification with every companion",
                "Insured regional delivery and habitat kits included",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-sm text-[#55524c]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9a3412]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: full-height habitat still-life photo + concierge promise caption */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-[#e2d9c9]">
              <img
                src="/assets/images/contact__hero__background.png"
                alt="Poké Ball resting on a mossy glass habitat tray beside KantoDex Market letterhead and pen, warm terracotta backdrop"
                loading="eager"
                decoding="sync"
                className="h-[420px] w-full object-cover md:h-[560px] lg:h-full lg:min-h-[640px]"
              />
            </div>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#1a1917]">
              We read every message and aim to respond within 1 business day.
              Your journey as a Trainer is important to us.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
            >
              Shop Pokémon
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
