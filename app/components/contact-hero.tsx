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
  const [interest, setInterest] = useState("Pikachu");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const prefill =
      params.get("item") || params.get("model") || params.get("subject");
    if (prefill) {
      const match = COMPANIONS.find(
        (c) => c.toLowerCase() === prefill.toLowerCase(),
      );
      if (match) setInterest(match);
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
              className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-5xl"
            >
              Contact KantoDex Market
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              Tell us which companion you have in mind and our Kanto Region
              care team will guide you from selection to arrival.
            </p>

            <Card className="mt-8 rounded-xl border border-border bg-card">
              <CardHeader>
                <CardTitle className="font-display text-xl text-foreground">
                  Send an inquiry
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  Every message reaches a real trainer care specialist.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form
                  className="space-y-5"
                  action="/contact"
                  method="get"
                  aria-label="Contact inquiry form"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-medium text-foreground"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      className="h-11 w-full rounded-md border border-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-medium text-foreground"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      className="h-11 w-full rounded-md border border-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="mb-1.5 block text-sm font-medium text-foreground"
                    >
                      Companion Interest
                    </label>
                    <select
                      id="contact-interest"
                      name="interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="h-11 w-full rounded-md border border-border bg-input px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {COMPANIONS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex h-11 w-full items-center justify-center whitespace-nowrap rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    Send Inquiry
                  </button>
                </form>
              </CardContent>
            </Card>

            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Shop Pokémon
              </Link>
            </div>
          </div>

          {/* Right: full-height habitat still-life photo with concierge promise caption */}
          <div className="lg:col-span-6">
            <div className="relative min-h-[320px] w-full overflow-hidden rounded-xl border border-border md:min-h-[480px] lg:h-full">
              <img
                src="/assets/images/contact__hero__background.png"
                alt="Poké Ball resting on a mossy glass habitat tray beside KantoDex Market letterhead and pen, warm terracotta backdrop"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <p className="mt-5 max-w-md text-base leading-relaxed text-foreground">
              We read every message and aim to respond within 1 business day.
              Your journey as a Trainer is important to us.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
