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
  const [interest, setInterest] = useState(companions[0]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") ?? params.get("model") ?? params.get("subject");
    if (item) {
      const match = companions.find(
        (c) => c.toLowerCase() === item.toLowerCase()
      );
      if (match) setInterest(match);
      else setMessage(`I'd like to ask about ${item}.`);
    }
  }, []);

  return (
    <section
      id="contact-hero"
      className="w-full bg-background py-20 md:py-28"
      aria-labelledby="contact-hero-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: editorial headline + inquiry form card */}
          <div className="lg:col-span-6">
            <h1
              id="contact-hero-heading"
              className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl"
            >
              Talk to the market
            </h1>

            <form
              className="mt-8 rounded-xl border border-border bg-card p-6 sm:p-8"
              action="/contact"
              method="get"
            >
              <div className="flex flex-col gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-semibold text-foreground"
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
                    className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-semibold text-foreground"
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
                    className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-interest"
                    className="mb-1.5 block text-sm font-semibold text-foreground"
                  >
                    Companion Interest
                  </label>
                  <select
                    id="contact-interest"
                    name="interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
                    className="mb-1.5 block text-sm font-semibold text-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full resize-y rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    placeholder="Tell us about your journey so far"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-1 w-full rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  Send Inquiry
                </button>
              </div>
            </form>
          </div>

          {/* Right: full-height habitat still-life photo + concierge promise caption */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border lg:aspect-auto lg:h-full lg:min-h-[520px]">
              <img
                src="/assets/images/contact__hero__background.png"
                alt="Poké Ball resting on a mossy glass habitat tray beside KantoDex Market letterhead and pen, warm terracotta backdrop"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/80">
              We read every message and aim to respond within 1 business day.
              Your journey as a Trainer is important to us.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Shop Pokémon
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
