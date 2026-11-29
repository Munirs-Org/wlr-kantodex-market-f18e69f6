"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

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

const keyPoints = [
  "Direct email: concierge@kantodexmarket.com",
  "1-business-day response promise",
];

export default function ContactHero() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") || params.get("model") || params.get("order") || params.get("subject");
    if (item) {
      const match = COMPANIONS.find((c) => c.toLowerCase() === item.toLowerCase());
      if (match) setInterest(match);
      else setMessage(item);
    }
  }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 600);
  }

  return (
    <section id="contact-hero" className="bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: editorial headline + inquiry form card */}
          <div className="min-w-0 lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-800">
              Contact Kantodex Market
            </p>
            <h1 className="mt-4 font-serif text-5xl tracking-tight text-stone-900 md:text-6xl">
              Contact KantoDex Market
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-stone-700 md:text-lg">
              Talk to the market. Our Kanto Region concierge reads every message
              and responds within 1 business day.
            </p>

            <div className="mt-8 rounded-xl border border-[#dcd6ca] bg-[#f2efe8] p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label htmlFor="name" className="block text-sm font-medium text-stone-900">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-2 w-full min-w-0 rounded-md border border-[#dcd6ca] bg-white px-3 py-2 text-sm text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
                    />
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="email" className="block text-sm font-medium text-stone-900">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-2 w-full min-w-0 rounded-md border border-[#dcd6ca] bg-white px-3 py-2 text-sm text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
                    />
                  </div>
                </div>

                <div className="min-w-0">
                  <label htmlFor="companion-interest" className="block text-sm font-medium text-stone-900">
                    Companion Interest
                  </label>
                  <select
                    id="companion-interest"
                    name="companion-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="mt-2 w-full min-w-0 rounded-md border border-[#dcd6ca] bg-white px-3 py-2 text-sm text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
                  >
                    <option value="">Select a companion</option>
                    {COMPANIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="min-w-0">
                  <label htmlFor="message" className="block text-sm font-medium text-stone-900">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-2 w-full min-w-0 rounded-md border border-[#dcd6ca] bg-white px-3 py-2 text-sm text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800 focus-visible:ring-offset-2 disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending…" : "Send Inquiry"}
                  </button>
                  <Link
                    href="/shop"
                    className="text-sm font-semibold text-[#9a3412] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
                  >
                    Shop Pokémon
                  </Link>
                </div>

                <p aria-live="polite" className="text-sm text-stone-700">
                  {status === "sent"
                    ? "Thank you. Your inquiry has been received and our concierge will respond within 1 business day."
                    : ""}
                </p>
              </form>
            </div>

            <ul className="mt-6 space-y-2">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm text-stone-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9a3412]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: full-height habitat still-life photo + concierge promise caption */}
          <div className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#e8e3d9]">
              <img
                src="/assets/images/contact__hero__background.png"
                alt="Poké Ball habitat kit beside KantoDex Market letterhead on a warm terracotta desk"
                loading="eager"
                decoding="sync"
                className="h-full min-h-[320px] w-full object-cover md:min-h-[480px]"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-stone-700">
              Every companion leaves the market with its custom Poké Ball habitat
              kit, elemental care guide, and League Trainer Registry
              certification. Our concierge promise: a personal reply within one
              business day, every time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
