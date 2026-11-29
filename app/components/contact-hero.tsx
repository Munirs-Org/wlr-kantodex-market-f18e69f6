"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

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
  const [interest, setInterest] = useState(companions[0]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item =
      params.get("item") ?? params.get("model") ?? params.get("subject");
    if (item) {
      const match = companions.find(
        (c) => c.toLowerCase() === item.toLowerCase()
      );
      if (match) setInterest(match);
      else setName(item);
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
            <h1
              id="contact-hero-heading"
              className="font-[family-name:var(--font-display)] text-4xl leading-[1.05] tracking-tight text-[#1a1917] sm:text-5xl md:text-6xl"
            >
              Contact KantoDex Market
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#55524c]">
              Tell us which companion you have in mind and our Kanto Region
              team will guide you from selection to arrival.
            </p>

            <Card className="mt-8 rounded-xl border border-[#e2d9c9] bg-[#f2efe8]">
              <CardHeader>
                <CardTitle className="font-[family-name:var(--font-display)] text-xl text-[#1a1917]">
                  Send an inquiry
                </CardTitle>
                <CardDescription className="text-sm text-[#55524c]">
                  Every message reaches a real trainer-care specialist.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form
                  action="/contact"
                  method="get"
                  className="space-y-5"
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
                      className="w-full rounded-md border border-[#dcd6ca] bg-white px-3 py-2.5 text-sm text-[#1a1917] outline-none focus:border-[#9a3412] focus:ring-2 focus:ring-[#9a3412]/30"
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
                      className="w-full rounded-md border border-[#dcd6ca] bg-white px-3 py-2.5 text-sm text-[#1a1917] outline-none focus:border-[#9a3412] focus:ring-2 focus:ring-[#9a3412]/30"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="mb-1.5 block text-sm font-medium text-[#1a1917]"
                    >
                      Companion Interest
                    </label>
                    <select
                      id="contact-interest"
                      name="interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full rounded-md border border-[#dcd6ca] bg-white px-3 py-2.5 text-sm text-[#1a1917] outline-none focus:border-[#9a3412] focus:ring-2 focus:ring-[#9a3412]/30"
                    >
                      {companions.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#9a3412] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
                  >
                    Send Inquiry
                  </button>
                </form>
              </CardContent>
            </Card>

            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
              >
                Shop Pokémon
              </Link>
            </div>
          </div>

          {/* Right: full-height habitat still-life photo with concierge promise caption */}
          <div className="lg:col-span-6">
            <div className="relative min-h-[320px] w-full overflow-hidden rounded-xl border border-[#e2d9c9] md:min-h-[480px]">
              <img
                src="/assets/images/contact__hero__background.png"
                alt="Poké Ball resting on a mossy glass habitat tray beside KantoDex Market letterhead and pen, warm terracotta backdrop"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="mt-6 space-y-3">
              <p className="max-w-md text-base leading-relaxed text-[#1a1917]">
                We read every message and aim to respond within 1 business
                day. Your journey as a Trainer is important to us.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-[#55524c]">
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9a3412]"
                  />
                  League Trainer Registry certification with every companion
                </li>
                <li className="flex items-start gap-2 text-sm text-[#55524c]">
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9a3412]"
                  />
                  Insured regional delivery with habitat-ready packaging
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
