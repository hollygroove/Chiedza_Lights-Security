import { Plus } from "lucide-react";
import { addToCart } from "../lib/cart-store";
import type { Product } from "../lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow duration-300 hover:shadow-lg">
      <div className="relative aspect-square bg-muted">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="size-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
        />
        {product.popular && (
          <span className="absolute left-3 top-3 rounded-sm bg-gold px-2 py-0.5 font-display text-sm tracking-wider text-gold-foreground">
            Popular
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {product.category}
        </p>
        <h3 className="mt-1 text-lg font-semibold leading-snug text-foreground">{product.name}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="font-display text-3xl tracking-wide text-foreground">
            ${product.price}
          </span>
          <button
            type="button"
            onClick={() => addToCart(product.id)}
            className="inline-flex items-center gap-1.5 rounded-md bg-ink px-3.5 py-2 text-sm font-semibold text-ink-foreground transition-colors hover:bg-ink/85"
          >
            <Plus className="size-4" aria-hidden="true" />
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
