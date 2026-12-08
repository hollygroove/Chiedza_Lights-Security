import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { CATEGORIES, products, type Category } from "../lib/products";
import { ProductCard } from "../components/product-card";

const SHOP_IMAGE =
  "https://vibe.filesafe.space/1796757947080027040/assets/a64e2159-b78f-4767-af86-f8a66f737ece.png";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop Security Gear | Chiedza Security Harare" },
      {
        name: "description",
        content:
          "Browse solar lighting, digital safes, CCTV, personal defence and access-control gear. Prices in USD, order on WhatsApp.",
      },
      { property: "og:title", content: "Shop Security Gear | Chiedza Security Harare" },
      {
        property: "og:description",
        content: "Solar lights, safes, CCTV, personal defence and tactical gear, priced in USD.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

type Filter = "All" | Category;

function ShopPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory = filter === "All" || p.category === filter;
      const matchesQuery =
        q === "" || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [filter, query]);

  const filters: Filter[] = ["All", ...CATEGORIES];

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Online store
          </p>
          <h1 className="mt-2 font-display text-6xl tracking-wide text-foreground sm:text-7xl">
            Shop the range
          </h1>
          <p className="mt-3 text-muted-foreground">
            Prices are in USD. Add items to your cart and send the order to us on WhatsApp.
          </p>
        </div>

        <label className="relative w-full md:w-72">
          <span className="sr-only">Search products</span>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products"
            className="h-11 w-full rounded-md border border-input bg-card pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
        </label>
      </header>

      <div role="tablist" aria-label="Filter by category" className="mt-8 flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              className={
                active
                  ? "rounded-full bg-ink px-4 py-2 text-sm font-semibold text-ink-foreground"
                  : "rounded-full border border-input bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              }
            >
              {f}
            </button>
          );
        })}
      </div>

      {visible.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-16 rounded-xl border border-dashed border-border p-12 text-center">
          <p className="font-semibold text-foreground">No products match your search.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try a different word or clear the filters.
          </p>
        </div>
      )}
    </section>
  );
}
