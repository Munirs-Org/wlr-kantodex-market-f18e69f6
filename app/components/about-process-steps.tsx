import Link from "next/link";
import { ClipboardCheck, ShieldCheck, PackageOpen } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Order Placed",
    body: "Choose your companion at a transparent tiered price. Your order is logged with the League Trainer Registry the moment it is confirmed.",
    icon: ClipboardCheck,
  },
  {
    step: "02",
    title: "Insured Transit",
    body: "Every companion travels in a climate-controlled carrier under full insurance coverage, with status updates sent at each checkpoint.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Arrival with Habitat Kit",
    body: "Your companion arrives with its custom Poké Ball habitat kit, elemental care guide, and LTR certification documents in hand.",
    icon: PackageOpen,
  },
];

export default function AboutProcessSteps() {
  return (
    <section className="w-full bg-[var(--surface)] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-tight text-[var(--foreground)] text-balance">
            From registry to your door
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Three insured steps stand between the registry and your home, so you
            always know exactly where your companion is and what arrives with it.
          </p>
        </div>

        <div className="relative mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-8 hidden border-t border-[var(--border)] md:block"
          />
          {steps.map(({ step, title, body, icon: Icon }) => (
            <article
              key={step}
              className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)] p-6"
            >
              <span className="mb-1.5 inline-flex max-w-full items-center gap-2 truncate rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 text-xs font-semibold tracking-wide text-[var(--primary)]">
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                Step {step}
              </span>
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--foreground)]">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#55524c]">{body}</p>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
          >
            Browse the shop
          </Link>
        </div>
      </div>
    </section>
  );
}
