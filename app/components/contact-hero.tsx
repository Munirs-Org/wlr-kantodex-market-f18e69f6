"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const COMPANIONS = [
  "Pikachu",
  "Charmander",
  "Bulbasaur",
  "Squirtle",
  "Eevee",
  "Gengar",
  "Gyarados",
  "Dragonite",
] as const;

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
          <div className="min-w-0 lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-800">
              Contact Kantodex Market
            </p>
            <h1
              id="contact-hero-heading"
              className="mt-4 font-serif text-5xl tracking-tight text-stone-900 md:text-6xl"
              style={{ fontFamily: "Fraunces, serif" }}
            >
              Contact KantoDex Market
            </h1>
            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-stone-700 md:text-lg">
              Talk to the market. Our Kanto Region concierge reads every message
              and responds within 1 business day.
            </p>

            <Card className="mt-8 rounded-xl border border-[#dcd6ca] bg-white shadow-none">
              <CardContent className="p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
                  <div className="min-w-0">
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-stone-900"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className="mt-2 w-full min-w-0 rounded-md border border-[#dcd6ca] bg-[#faf8f4] px-3 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
                    />
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-stone-900"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className="mt-2 w-full min-w-0 rounded-md border border-[#dcd6ca] bg-[#faf8f4] px-3 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
                    />
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="companion-interest"
                      className="block text-sm font-medium text-stone-900"
                    >
                      Companion Interest
                    </label>
                    <select
                      id="companion-interest"
                      name="companion-interest"
                      className="mt-2 w-full min-w-0 rounded-md border border-[#dcd6ca] bg-[#faf8f4] px-3 py-2.5 text-sm text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
                    >
                      {COMPANIONS.map((companion) => (
                        <option key={companion} value={companion}>
                          {companion}
                        </option>
                      ))}
                    </select>
                  </div>

                  <Button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full rounded-lg bg-[#9a3412] text-white hover:bg-[#7c2a0e] focus-visible:ring-2 focus-visible:ring-amber-800 focus-visible:ring-offset-2"
                  >
                    {status === "sending" ? "Sending…" : "Send Inquiry"}
                  </Button>

                  <p aria-live="polite" className="min-h-[1.25rem] text-sm text-stone-700">
                    {status === "sent"
                      ? "Thank you — your inquiry is with our concierge. We respond within 1 business day."
                      : ""}
                  </p>
                </form>
              </CardContent>
            </Card>

            <p className="mt-6 text-sm text-stone-700">
              Prefer email? Write to us directly at{" "}
              <a
                href="mailto:concierge@kantodexmarket.com"
                className="font-medium text-[#9a3412] underline decoration-[#dcd6ca] underline-offset-4 hover:decoration-[#9a3412]"
              >
                concierge@kantodexmarket.com
              </a>
              .
            </p>
          </div>

          {/* Right: full-height habitat still-life photo + concierge promise caption */}
          <div className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#f2efe8]">
              <img
                src="/assets/images/contact__hero__background.png"
                alt="Poké Ball habitat kit beside KantoDex Market letterhead on a warm terracotta desk"
                loading="eager"
                decoding="sync"
                className="h-[420px] w-full object-cover md:h-[560px] lg:h-full lg:min-h-[640px]"
              />
            </div>
            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-stone-700 md:text-lg">
              We read every message and aim to respond within{" "}
              <span className="tabular-nums">1</span> business day. Your journey
              as a Trainer is important to us.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800 focus-visible:ring-offset-2"
            >
              Shop Pokémon
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
