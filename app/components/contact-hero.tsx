"use client";

import { useState } from "react";
import Link from "next/link";

const COMPANIONS = [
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
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 600);
  }

  return (
    <section
      id="contact-hero"
      aria-labelledby="contact-hero-heading"
      className="bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: editorial headline + inquiry form card */}
          <div className="col-span-1 min-w-0 lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-800">
              Contact Kantodex Market
            </p>
            <h1
              id="contact-hero-heading"
              className="mt-4 font-serif text-5xl tracking-tight text-stone-900 md:text-6xl"
              style={{ fontFamily: "var(--font-display, Fraunces), serif" }}
            >
              Contact KantoDex Market
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-700 md:text-lg">
              Talk to the market. Our Kanto Region concierge reads every
              message and responds within 1 business day.
            </p>

            <div className="mt-8 rounded-xl border border-[#dcd6ca] bg-white p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-stone-900"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    className="mt-2 min-w-0 w-full rounded-md border border-[#dcd6ca] bg-[#faf8f4] px-3 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-stone-900"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="mt-2 min-w-0 w-full rounded-md border border-[#dcd6ca] bg-[#faf8f4] px-3 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="companion-interest"
                    className="block text-sm font-medium text-stone-900"
                  >
                    Companion Interest
                  </label>
                  <select
                    id="companion-interest"
                    name="companion-interest"
                    className="mt-2 min-w-0 w-full rounded-md border border-[#dcd6ca] bg-[#faf8f4] px-3 py-2.5 text-sm text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Choose a companion
                    </option>
                    {COMPANIONS.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  disabled={status !== "idle"}
                  className="w-full rounded-lg bg-[#9a3412] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "sending" ? "Sending…" : "Send inquiry"}
                </button>
                <p aria-live="polite" className="min-h-[1.25rem] text-sm text-stone-700">
                  {status === "sent"
                    ? "Thank you — your inquiry is in. Our concierge will respond within 1 business day."
                    : ""}
                </p>
              </form>
            </div>

            <p className="mt-6 text-sm text-stone-700">
              Prefer email? Write to us directly at{" "}
              <a
                href="mailto:concierge@kantodexmarket.com"
                className="font-medium text-[#9a3412] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
              >
                concierge@kantodexmarket.com
              </a>
            </p>
          </div>

          {/* Right: full-height habitat still-life photo + concierge promise caption */}
          <div className="col-span-1 min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#f2efe8]">
              <img
                src="/assets/images/contact__hero__background.png"
                alt="Poké Ball habitat kit beside KantoDex Market letterhead on a warm terracotta desk"
                loading="eager"
                decoding="sync"
                className="h-[420px] w-full object-cover md:h-[520px] lg:h-[560px]"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-stone-700">
              Every companion ships with its custom Poké Ball habitat kit,
              elemental care guide, and League Trainer Registry certification —
              insured regional delivery included.
            </p>
            <Link
              href="/shop"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#9a3412] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800 focus-visible:ring-offset-2"
            >
              Shop Pokémon
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
