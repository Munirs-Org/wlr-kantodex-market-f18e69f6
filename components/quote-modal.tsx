"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export const QUOTE_MODAL_EVENT = "wlr:open-quote";

interface QuoteFieldSpec {
  name: string;
  label: string;
  type: string;
  required?: boolean;
}

interface ModalLineItem {
  title: string;
  price?: number;
  currency?: string;
  quantity?: number;
}

interface QuoteModalDetail {
  cartModel?: string;
  model?: string;
  item?: string;
  name?: string;
  title?: string;
  price?: number | string;
  currency?: string;
  mode?: "reserve" | "quote" | "checkout" | "inquiry";
  items?: ModalLineItem[];
  subtotal?: number;
}

const FIELDS: QuoteFieldSpec[] = [
  {
    "name": "name",
    "label": "Full Name",
    "type": "text",
    "required": true
  },
  {
    "name": "email",
    "label": "Email Address",
    "type": "email",
    "required": true
  },
  {
    "name": "phone",
    "label": "Phone (optional)",
    "type": "tel",
    "required": false
  },
  {
    "name": "message",
    "label": "Notes or Special Requests",
    "type": "textarea",
    "required": false
  }
];

export function GlobalQuoteModal() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const [mode, setMode] = useState<"reserve" | "quote" | "checkout" | "inquiry">("quote");
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [selectedPrice, setSelectedPrice] = useState<{ price: number; currency: string } | null>(null);
  const [lineItems, setLineItems] = useState<ModalLineItem[]>([]);
  const dialogRef = useRef<HTMLDivElement>(null);

  const openModal = useCallback((detail?: string | QuoteModalDetail) => {
    setSubmitted(false);
    const d: QuoteModalDetail =
      typeof detail === "string" ? { model: detail } : detail ?? {};
    const itemName = (d.item || d.cartModel || d.model || d.name || d.title || "").trim() || null;
    const nextMode =
      d.mode ||
      (Array.isArray(d.items) && d.items.length > 0 ? "checkout" : itemName ? "reserve" : "quote");
    setMode(nextMode);
    setSelectedItem(itemName);
    const rawPriceVal: unknown = d.price;
    const rawPrice =
      typeof rawPriceVal === "string"
        ? Number(rawPriceVal.replace(/[^0-9.]/g, ""))
        : Number(rawPriceVal);
    setSelectedPrice(
      Number.isFinite(rawPrice) && rawPrice > 0
        ? { price: rawPrice, currency: d.currency || "USD" }
        : null,
    );
    setLineItems(Array.isArray(d.items) ? d.items : []);

    if (itemName) {
      setValues((prev) => ({
        ...prev,
        ...(FIELDS.some((f) => f.name === "golf_cart_of_interest") ? { golf_cart_of_interest: itemName } : {}),
        model: itemName,
        item: itemName,
      }));
    } else {
      setValues((prev) => {
        if (!prev.golf_cart_of_interest && !prev.model && !prev.item) return prev;
        const next = { ...prev };
        delete next.golf_cart_of_interest;
        delete next.model;
        delete next.item;
        return next;
      });
    }
    setOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      openModal((e as CustomEvent<QuoteModalDetail>).detail);
    };
    window.addEventListener("wlr:open-quote", onOpen);
    window.addEventListener("open-quote-modal", onOpen);
    const onDocClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target instanceof Element ? e.target : null;
      const trigger = target?.closest<HTMLElement>(
        '[data-open-quote]:not([data-open-quote="false"]):not([data-open-quote="0"]), [data-reserve-item], a[href="#popup-get-a-quote"], a[href$="#popup-get-a-quote"], a[href="#quote"], a[href="#reserve"]',
      );
      if (!trigger) return;
      e.preventDefault();
      const rawAttr = trigger.getAttribute("data-open-quote");
      const cleanRawAttr = rawAttr && !/^(true|1|false|0)$/i.test(rawAttr.trim()) ? rawAttr.trim() : undefined;
      const itemAttr =
        trigger.getAttribute("data-reserve-item") ||
        trigger.getAttribute("data-quote-model") ||
        trigger.getAttribute("data-open-quote-model") ||
        trigger.getAttribute("data-model") ||
        cleanRawAttr ||
        undefined;
      const priceAttr = Number(trigger.getAttribute("data-reserve-price") || "");
      openModal({
        item: itemAttr,
        price: Number.isFinite(priceAttr) && priceAttr > 0 ? priceAttr : undefined,
        currency: trigger.getAttribute("data-reserve-currency") || "USD",
        mode: trigger.hasAttribute("data-reserve-item") || trigger.getAttribute("href") === "#reserve" ? "reserve" : "quote",
      });
    };
    document.addEventListener("click", onDocClick);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wlr:open-quote", onOpen);
      window.removeEventListener("open-quote-modal", onOpen);
      document.removeEventListener("click", onDocClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [openModal, closeModal]);

  if (!open) return null;

  const fmt = (amt: number, cur = "USD") =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: cur }).format(amt);

  const headingText =
    mode === "checkout"
      ? "Complete Reservation Checkout"
      : mode === "reserve" && selectedItem
        ? `Reserve ${selectedItem}`
        : "Reserve or Request Quote";

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={headingText}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === dialogRef.current) closeModal();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 text-[var(--card-foreground)] shadow-2xl sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{headingText}</h2>
            <p className="mt-1 text-sm opacity-75">
              {mode === "checkout"
                ? "Your cart items are pre-filled below. Enter your details to lock in your reservation."
                : mode === "reserve" && selectedItem
                  ? "Your selection is pre-filled below. Complete your details to finish reserving."
                  : "Share your contact details below and KantoDex Market will confirm right away."}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={closeModal}
            className="rounded-lg border border-[var(--border)] px-3 py-1 text-xs font-medium hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            Close
          </button>
        </div>

        {(selectedItem || lineItems.length > 0) && !submitted ? (
          <div className="mb-5 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 text-sm text-[var(--foreground)]">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider opacity-70">
              {lineItems.length > 0 ? "Order Summary" : "Selected Item"}
            </p>
            {lineItems.length > 0 ? (
              <div className="space-y-1.5">
                {lineItems.map((it, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-2">
                    <span className="font-medium">
                      {it.title} × {it.quantity || 1}
                    </span>
                    <span className="font-semibold tabular-nums">
                      {typeof it.price === "number" && it.price > 0
                        ? fmt(it.price * (it.quantity || 1), it.currency || "USD")
                        : "On request"}
                    </span>
                  </div>
                ))}
                <div className="mt-2 flex items-center justify-between border-t border-[var(--border)] pt-2 font-bold">
                  <span>Total</span>
                  <span className="tabular-nums">
                    {fmt(
                      lineItems.reduce((s, it) => s + (Number(it.price) || 0) * (it.quantity || 1), 0),
                      lineItems[0]?.currency || "USD",
                    )}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-2 font-medium">
                <span>{selectedItem}</span>
                {selectedPrice ? (
                  <span className="font-bold tabular-nums">{fmt(selectedPrice.price, selectedPrice.currency)}</span>
                ) : null}
              </div>
            )}
          </div>
        ) : null}

        {submitted ? (
          <div className="space-y-4 rounded-xl border border-[var(--primary)]/40 bg-[var(--background)] p-5 text-sm text-[var(--foreground)]">
            <p className="font-semibold">
              {mode === "checkout" || mode === "reserve" ? "Reservation request received." : "Request received."}
            </p>
            <p className="opacity-80">
              We have your request{selectedItem ? ` for ${selectedItem}` : ""} and will follow up shortly with confirmation details.
            </p>
            <button
              type="button"
              onClick={closeModal}
              className="rounded-full bg-[var(--primary)] px-6 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] hover:opacity-90"
            >
              Done
            </button>
          </div>
        ) : (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
              if (mode === "checkout") {
                window.dispatchEvent(new CustomEvent("wlr:cart-clear"));
              }
            }}
          >
            {FIELDS.map((field) => (
              <div key={field.name}>
                <label htmlFor={`quote-${field.name}`} className="mb-1.5 block text-xs font-medium uppercase tracking-wide opacity-80">
                  {field.label}{field.required ? " *" : ""}
                </label>
                {field.type === "textarea" ? (
                  <textarea
                    id={`quote-${field.name}`}
                    name={field.name}
                    required={field.required}
                    rows={3}
                    value={values[field.name] ?? ""}
                    onChange={(e) => setValues((prev) => ({ ...prev, [field.name]: e.target.value }))}
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  />
                ) : (
                  <input
                    id={`quote-${field.name}`}
                    name={field.name}
                    type={field.type || "text"}
                    required={field.required}
                    value={values[field.name] ?? ""}
                    onChange={(e) => setValues((prev) => ({ ...prev, [field.name]: e.target.value }))}
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  />
                )}
              </div>
            ))}
            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--primary)]"
              >
                <span>{mode === "checkout" || mode === "reserve" ? "Confirm Reservation" : "Submit Request"}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
