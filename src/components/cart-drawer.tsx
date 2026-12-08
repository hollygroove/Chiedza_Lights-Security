import { Minus, Plus, Trash2, X } from "lucide-react";
import {
  getCartDetails,
  removeFromCart,
  setCartOpen,
  setQuantity,
  useCart,
} from "../lib/cart-store";
import { SITE, whatsappLink } from "../lib/site";

export function CartDrawer() {
  const { lines, open } = useCart();
  const { items, count, total } = getCartDetails(lines);

  const orderLines = items.map(
    ({ product, qty }) => `• ${product.name} x${qty} — $${product.price * qty}`,
  );
  const message = `Hello ${SITE.name}, I'd like to place this order:\n${orderLines.join("\n")}\n\nTotal: $${total}`;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close cart"
        className="absolute inset-0 bg-ink/60"
        onClick={() => setCartOpen(false)}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        className="relative flex h-full w-full max-w-md flex-col bg-background shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h2 className="font-display text-3xl tracking-wide text-foreground">
            Your cart ({count})
          </h2>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <p className="text-base font-medium text-foreground">Your cart is empty.</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Add something from the shop to get started.
            </p>
            <button
              type="button"
              onClick={() => setCartOpen(false)}
              className="mt-6 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Keep browsing
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {items.map(({ product, qty }) => (
                <li key={product.id} className="flex gap-4 py-5">
                  <img
                    src={product.image}
                    alt=""
                    loading="lazy"
                    className="size-20 flex-none rounded-md bg-muted object-contain p-2"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="truncate text-sm font-semibold text-foreground">{product.name}</p>
                    <p className="text-sm text-muted-foreground">${product.price} each</p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-md border border-input">
                        <button
                          type="button"
                          onClick={() => setQuantity(product.id, qty - 1)}
                          className="p-1.5 text-foreground hover:bg-muted"
                          aria-label={`Decrease ${product.name}`}
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{qty}</span>
                        <button
                          type="button"
                          onClick={() => setQuantity(product.id, qty + 1)}
                          className="p-1.5 text-foreground hover:bg-muted"
                          aria-label={`Increase ${product.name}`}
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="p-1.5 text-muted-foreground transition-colors hover:text-destructive"
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-border px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">Total (USD)</span>
                <span className="font-display text-4xl tracking-wide text-foreground">
                  ${total}
                </span>
              </div>
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex w-full items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Send order on WhatsApp
              </a>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Collect in Harare or ask us about installation. Prices are in USD.
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
