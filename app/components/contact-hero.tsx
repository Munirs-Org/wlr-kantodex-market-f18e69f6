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
    const item = params.get("item") || params.get("model") || params.get("subject");
    if (item) {
      const match = companions.find(
        (c) => c.toLowerCase() === item.toLowerCase()
      );
      if (match) setInterest(match);
      else setName(item);
    }
  }, []);

  return (
    <section className="w-full bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: editorial headline + inquiry form card */}
          <div className="lg:col-span-6">
            <h1 className="font-display text-4xl leading-[1.05] tracking-tight text-foreground md:text-6xl">
              Contact KantoDex Market
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              Questions about a companion, certification, or delivery? Send a
              message and our Kanto Region team will help you find your perfect
              partner.
            </p>

            <form
              className="mt-8 rounded-xl border border-border bg-surface p-6"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Contact KantoDex Market inquiry form"
            >
              <div className="mb-4">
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
                  className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </div>
              <div className="mb-4">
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
                  className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
                  className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
                className="mt-6 w-full rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Send Inquiry
              </button>
            </form>
          </div>

          {/* Right: full-height habitat still-life photo with concierge promise caption */}
          <div className="lg:col-span-6">
            <div className="relative min-h-[320px] w-full overflow-hidden rounded-xl border border-border md:min-h-[480px]">
              <img
                src="/assets/images/contact__hero__background.png"
                alt="Poké Ball resting on a mossy glass habitat tray beside KantoDex Market letterhead and pen, warm terracotta backdrop"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <p className="mt-6 max-w-md text-base leading-relaxed text-foreground">
              We read every message and aim to respond within 1 business day.
              Your journey as a Trainer is important to us.
            </p>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Shop Pokémon
          </Link>
        </div>
      </div>
    </section>
  );
}