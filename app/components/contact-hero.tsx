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
    const params = new URLSearchParams(window.location.search);
    const prefill =
      params.get("item") ??
      params.get("model") ??
      params.get("order") ??
      params.get("subject");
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
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: editorial headline + inquiry form card */}
          <div className="col-span-1 lg:col-span-6">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              KantoDex Market Concierge
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-5xl">
              Contact KantoDex Market
            </h1>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-muted-foreground">
              Tell us which companion you have in mind and our Kanto Region
              team will guide you from selection to certified arrival.
            </p>

            <Card className="mt-8 rounded-xl border border-border bg-surface">
              <CardHeader>
                <CardTitle className="font-display text-xl text-foreground">
                  Start an inquiry
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  Every message is read by a real trainer advisor.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form
                  className="space-y-5"
                  action="/contact"
                  method="get"
                >
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-foreground"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      placeholder="Your trainer name"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-foreground"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-interest"
                      className="block text-sm font-medium text-foreground"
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
                      {COMPANIONS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-foreground"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      placeholder="Tell us about your goals as a Trainer"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    Send Inquiry
                  </button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Right: full-height habitat still-life photo + concierge promise caption */}
          <div className="col-span-1 lg:col-span-6">
            <div className="relative min-h-[320px] w-full overflow-hidden rounded-xl border border-border md:min-h-[480px] lg:h-full">
              <img
                src="/assets/images/contact__hero__background.png"
                alt="Poké Ball resting on a mossy glass habitat tray beside KantoDex Market letterhead and pen, warm terracotta backdrop"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-foreground">
              We read every message and aim to respond within 1 business day.
              Your journey as a Trainer is important to us.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Shop Pokémon
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
