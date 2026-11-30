"use client";

import { useCallback, useEffect, useState } from "react";

export interface GlobalCartItem {
  slug: string;
  title: string;
  price: number;
  currency: string;
  image?: string | null;
  quantity: number;
}

const CART_STORAGE_KEY = "wlr_store_cart_v1";

function readCart(): GlobalCartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCart(items: GlobalCartItem[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    const totalCount = items.reduce((sum, it) => sum + (it.quantity || 1), 0);
    const subtotal = items.reduce((sum, it) => sum + (Number(it.price) || 0) * (it.quantity || 1), 0);
    window.dispatchEvent(
      new CustomEvent("wlr:cart-updated", { detail: { items, totalCount, subtotal } }),
    );
  } catch {
    // ignore storage errors
  }
}

export function GlobalCartDrawer() {
  const [items, setItems] = useState<GlobalCartItem[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = () => {
      const current = readCart();
      setItems(current);
      const totalCount = current.reduce((sum, it) => sum + (it.quantity || 1), 0);
      const subtotal = current.reduce((sum, it) => sum + (Number(it.price) || 0) * (it.quantity || 1), 0);
      window.dispatchEvent(
        new CustomEvent("wlr:cart-updated", { detail: { items: current, totalCount, subtotal } }),
      );
    };
    sync();

    const onAdd = (e: Event) => {
      e.preventDefault();
      const detail = (e as CustomEvent<Partial<Omit<GlobalCartItem, "price">> & { name?: string; item?: string; price?: number | string }>).detail;
      const itemTitle = String(detail?.title || detail?.name || detail?.item || "").trim();
      if (!itemTitle) return;
      const slug = detail.slug || itemTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const qty = typeof detail.quantity === "number" && detail.quantity > 0 ? Math.min(99, Math.round(detail.quantity)) : 1;
      const rawPriceVal: unknown = detail?.price;
      const rawPrice =
        typeof rawPriceVal === "string"
          ? Number(rawPriceVal.replace(/[^0-9.]/g, ""))
          : Number(rawPriceVal);
      const price = Number.isFinite(rawPrice) ? rawPrice : 0;
      const currency = detail.currency || "USD";
      const current = readCart();
      const existing = current.find((it) => it.slug === slug);
      const next = existing
        ? current.map((it) =>
            it.slug === slug
              ? { ...it, quantity: it.quantity + qty, price: price > 0 ? price : it.price, title: itemTitle || it.title, image: detail.image ?? it.image }
              : it,
          )
        : [...current, { slug, title: itemTitle, price, currency, image: detail.image ?? null, quantity: qty }];
      writeCart(next);
      setItems(next);
      setOpen(true);
    };

    const onOpen = (e: Event) => {
      e.preventDefault();
      setItems(readCart());
      setOpen(true);
    };

    const onClear = () => {
      writeCart([]);
      setItems([]);
      setOpen(false);
    };

    const onQuoteOpen = () => {
      setOpen(false);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("wlr:cart-add", onAdd);
    window.addEventListener("wlr:cart-open", onOpen);
    window.addEventListener("wlr:cart-clear", onClear);
    window.addEventListener("wlr:open-quote", onQuoteOpen);
    window.addEventListener("storage", sync);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wlr:cart-add", onAdd);
      window.removeEventListener("wlr:cart-open", onOpen);
      window.removeEventListener("wlr:cart-clear", onClear);
      window.removeEventListener("wlr:open-quote", onQuoteOpen);
      window.removeEventListener("storage", sync);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const updateQty = useCallback((slug: string, delta: number) => {
    const next = readCart()
      .map((it) => (it.slug === slug ? { ...it, quantity: it.quantity + delta } : it))
      .filter((it) => it.quantity > 0);
    writeCart(next);
    setItems(next);
  }, []);

  const removeItem = useCallback((slug: string) => {
    const next = readCart().filter((it) => it.slug !== slug);
    writeCart(next);
    setItems(next);
  }, []);

  const totalCount = items.reduce((sum, it) => sum + (it.quantity || 1), 0);
  const subtotal = items.reduce((sum, it) => sum + (Number(it.price) || 0) * (it.quantity || 1), 0);
  const currency = items[0]?.currency || "USD";
  const fmt = (amt: number, cur = currency) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: cur || "USD" }).format(amt);

  return (
    <>
      {totalCount > 0 && !open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Open shopping cart (${totalCount} items)`}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] shadow-lg transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--primary)]"
        >
          <span>Cart</span>
          <span className="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-white/20 px-1.5 text-xs font-bold tabular-nums">
            {totalCount}
          </span>
        </button>
      ) : null}

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart"
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="relative flex h-full w-full max-w-md flex-col border-l border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">
              <div>
                <h2 className="text-lg font-bold tracking-tight">Your Cart ({totalCount})</h2>
                <p className="text-xs opacity-70">KantoDex Market</p>
              </div>
              <button
                type="button"
                aria-label="Close shopping cart"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              >
                Close
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <p className="py-12 text-center text-sm opacity-75">
                  Your cart is empty. Add an item from the catalog to reserve or checkout.
                </p>
              ) : (
                items.map((item) => (
                  <div
                    key={item.slug}
                    className="flex items-start gap-3.5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-3 text-[var(--card-foreground)]"
                  >
                    {item.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="eager"
                        decoding="sync"
                        className="h-16 w-16 shrink-0 rounded-lg border border-[var(--border)] object-cover"
                      />
                    ) : null}
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="truncate text-sm font-semibold">{item.title}</p>
                      <p className="text-sm font-bold tabular-nums opacity-85">
                        {item.price > 0 ? fmt(item.price, item.currency) : "Price on inquiry"}
                      </p>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          aria-label={`Decrease ${item.title} quantity`}
                          onClick={() => updateQty(item.slug, -1)}
                          className="h-7 w-7 rounded border border-[var(--border)] text-xs font-semibold hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                        >
                          −
                        </button>
                        <span className="min-w-[1.25rem] text-center text-xs font-semibold tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.title} quantity`}
                          onClick={() => updateQty(item.slug, 1)}
                          className="h-7 w-7 rounded border border-[var(--border)] text-xs font-semibold hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(item.slug)}
                          className="ml-auto text-xs underline opacity-75 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 ? (
              <div className="space-y-4 border-t border-[var(--border)] bg-[var(--card)] px-6 py-5 text-[var(--card-foreground)]">
                <div className="flex items-center justify-between text-base font-bold">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{fmt(subtotal)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    window.dispatchEvent(
                      new CustomEvent("wlr:open-quote", {
                        detail: {
                          mode: "checkout",
                          items,
                          subtotal,
                          currency,
                        },
                      }),
                    );
                  }}
                  className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-[var(--primary)] px-6 text-sm font-semibold text-[var(--primary-foreground)] shadow-md transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--primary)]"
                >
                  Proceed to Checkout
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
