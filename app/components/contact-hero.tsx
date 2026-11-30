"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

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
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [companion, setCompanion] = useState("Pikachu");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") || params.get("model") || params.get("subject");
    if (item) {
      const match = COMPANIONS.find(
        (c) => c.toLowerCase() === item.toLowerCase()
      );
      if (match) setCompanion(match);
      else setMessage((m) => m || `I'm interested in ${item}.`);
    }
  }, []);

  return (
    <section
      id="contact-hero"
      className="w-full bg-[#faf8f4] py-20 md:py-28"
      aria-labelledby="contact-hero-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: editorial headline + inquiry form card */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9a3412]">
              KantoDex Market
            </p>
            <h1
              id="contact-hero-heading"
              className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.08] tracking-tight text-[#1a1917] md:text-5xl"
            >
              Contact KantoDex Market
            </h1>
            <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-[#55524c]">
              Tell us which companion you have in mind and our Kanto Region
              team will guide you from selection to certified arrival.
            </p>

            <Card className="mt-8 rounded-xl border border-[#e2d9c9] bg-white">
              <CardHeader>
                <CardTitle className="font-[family-name:var(--font-display)] text-xl text-[#1a1917]">
                  Send an inquiry
                </CardTitle>
                <CardDescription className="text-sm text-[#55524c]">
                  We read every message and aim to respond within 1 business day.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form
                  className="space-y-5"
                  onSubmit={(e) => e.preventDefault()}
                  aria-label="Contact KantoDex Market inquiry form"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-medium text-[#1a1917]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-md border border-[#e2d9c9] bg-[#faf8f4] px-3 py-2.5 text-sm text-[#1a1917] outline-none transition focus:border-[#9a3412] focus:ring-2 focus:ring-[#9a3412]/25"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-medium text-[#1a1917]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-md border border-[#e2d9c9] bg-[#faf8f4] px-3 py-2.5 text-sm text-[#1a1917] outline-none transition focus:border-[#9a3412] focus:ring-2 focus:ring-[#9a3412]/25"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-companion"
                      className="mb-1.5 block text-sm font-medium text-[#1a1917]"
                    >
                      Companion Interest
                    </label>
                    <select
                      id="contact-companion"
                      name="companion"
                      value={companion}
                      onChange={(e) => setCompanion(e.target.value)}
                      className="w-full rounded-md border border-[#e2d9c9] bg-[#faf8f4] px-3 py-2.5 text-sm text-[#1a1917] outline-none transition focus:border-[#9a3412] focus:ring-2 focus:ring-[#9a3412]/25"
                    >
                      {COMPANIONS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-sm font-medium text-[#1a1917]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full resize-y rounded-md border border-[#e2d9c9] bg-[#faf8f4] px-3 py-2.5 text-sm text-[#1a1917] outline-none transition focus:border-[#9a3412] focus:ring-2 focus:ring-[#9a3412]/25"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#9a3412] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
                  >
                    Send Inquiry
                  </button>
                </form>
              </CardContent>
            </Card>

            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
              >
                Shop Pokémon
              </Link>
            </div>
          </div>

          {/* Right: full-height habitat still-life photo with concierge promise caption */}
          <div className="lg:col-span-6">
            <div className="relative min-h-[320px] w-full overflow-hidden rounded-xl border border-[#e2d9c9] md:min-h-[480px] lg:h-full">
              <img
                src="/assets/images/contact__hero__background.png"
                alt="Poké Ball resting on a mossy glass habitat tray beside KantoDex Market letterhead and pen, warm terracotta backdrop"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#1a1917]">
              We read every message and aim to respond within 1 business day.
              Your journey as a Trainer is important to us.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
