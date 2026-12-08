import { Link } from "@tanstack/react-router";
import { ShieldCheck, ShoppingBag } from "lucide-react";
import { setCartOpen, useCart, getCartDetails } from "../lib/cart-store";

export function SiteHeader() {
  const { lines } = useCart();
  const { count } = getCartDetails(lines);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-border bg-ink text-ink-foreground">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-md bg-gold text-gold-foreground">
            <ShieldCheck className="size-5" aria-hidden="true" />
          </span>
          <span className="font-display text-2xl tracking-wide">Chiedza Security</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          <Link
            to="/shop"
            className="text-sm font-medium text-ink-muted transition-colors hover:text-ink-foreground"
            activeProps={{ className: "text-gold" }}
          >
            Shop
          </Link>
          <Link
            to="/contact"
            className="text-sm font-medium text-ink-muted transition-colors hover:text-ink-foreground"
            activeProps={{ className: "text-gold" }}
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/shop"
            className="text-sm font-medium text-ink-muted transition-colors hover:text-ink-foreground md:hidden"
          >
            Shop
          </Link>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 rounded-md bg-gold px-3.5 py-2 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90"
            aria-label={`Open cart, ${count} items`}
          >
            <ShoppingBag className="size-4" aria-hidden="true" />
            <span>Cart ({count})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
