import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Camera,
  Flashlight,
  KeyRound,
  Lock,
  ShieldCheck,
  Sun,
  Truck,
  Wrench,
  Zap,
} from "lucide-react";
import { products } from "../lib/products";
import { ProductCard } from "../components/product-card";
import { SITE } from "../lib/site";

const HERO_IMAGE =
  "https://vibe.filesafe.space/1796757947080027040/assets/a64e2159-b78f-4767-af86-f8a66f737ece.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chiedza Security | Safes, CCTV & Solar Lighting in Harare" },
      {
        name: "description",
        content:
          "Solar lighting, digital safes, CCTV, personal defence and access-control gear in Harare. Order online, collect at our showroom or ask about installation.",
      },
      {
        property: "og:title",
        content: "Chiedza Security | Safes, CCTV & Solar Lighting in Harare",
      },
      {
        property: "og:description",
        content:
          "Security gear for homes, shops and warehouses in Zimbabwe. Solar lighting, safes, CCTV and more.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: HERO_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO_IMAGE },
    ],
  }),
  component: HomePage,
});

const CATEGORY_TILES = [
  { title: "Solar & security lighting", blurb: "Keeps working when the grid is down", icon: Sun },
  { title: "Personal defence", blurb: "Compact electric shockers and sprays", icon: Zap },
  { title: "Safes, CCTV & alarms", blurb: "Watch and protect what matters", icon: Camera },
  { title: "Access control & tactical", blurb: "Gear built for security teams", icon: Lock },
];

const REASONS = [
  {
    title: "Matched to local conditions",
    body: "Every item is picked to hold up through Zimbabwe's load-shedding, heat and unpredictable security landscape.",
    icon: ShieldCheck,
  },
  {
    title: "Installed by people who know the gear",
    body: "Our technicians fit what we sell, so nothing is guessed on site.",
    icon: Wrench,
  },
  {
    title: "Backed after the sale",
    body: "Warranty support and spare parts, not a one-time transaction.",
    icon: KeyRound,
  },
];

function HomePage() {
  const featured = products.filter((p) => p.popular).slice(0, 8);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-ink-border px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gold">
              <Flashlight className="size-3.5" aria-hidden="true" />
              Harare showroom · Online orders
            </p>
            <h1 className="mt-6 font-display text-6xl leading-[0.95] tracking-wide sm:text-7xl lg:text-8xl">
              Your safety, <span className="text-gold">our concern.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Solar lighting, safes, CCTV, personal defence and access-control gear for Zimbabwean
              homes, shops and warehouses. Order online, collect in Harare, or ask about
              installation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90"
              >
                Shop the range
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-ink-border px-6 py-3 text-sm font-semibold text-ink-foreground transition-colors hover:bg-ink-border"
              >
                Get a quote
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gold/10 blur-2xl" aria-hidden="true" />
            <img
              src={HERO_IMAGE}
              alt="A family home at dusk lit by a solar security floodlight and a CCTV camera"
              className="relative aspect-video w-full rounded-2xl object-cover shadow-2xl ring-1 ring-ink-border"
            />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label="Our promises" className="bg-gold text-gold-foreground">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-4 text-sm font-semibold uppercase tracking-wider sm:px-6 md:grid-cols-4">
          <li className="flex items-center gap-2">
            <Zap className="size-4" aria-hidden="true" />
            Works through load-shedding
          </li>
          <li className="flex items-center gap-2">
            <Wrench className="size-4" aria-hidden="true" />
            Installation available
          </li>
          <li className="flex items-center gap-2">
            <ShieldCheck className="size-4" aria-hidden="true" />
            Warranty and spare parts
          </li>
          <li className="flex items-center gap-2">
            <Truck className="size-4" aria-hidden="true" />
            Showroom in Harare
          </li>
        </ul>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            What we supply
          </p>
          <h2 className="mt-2 font-display text-5xl tracking-wide text-foreground sm:text-6xl">
            One shield around your property
          </h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_TILES.map(({ title, blurb, icon: Icon }, i) => (
            <Link
              key={title}
              to="/shop"
              className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <span className="font-display text-2xl text-muted-foreground">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{blurb}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
                Browse
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-secondary/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                Best sellers
              </p>
              <h2 className="mt-2 font-display text-5xl tracking-wide text-foreground sm:text-6xl">
                Popular right now
              </h2>
              <p className="mt-3 text-muted-foreground">
                Prices are in USD. Add items to your cart and send the order to us on WhatsApp.
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-md border border-input bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
            >
              View all {products.length} products
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Why Chiedza
        </p>
        <h2 className="mt-2 font-display text-5xl tracking-wide text-foreground sm:text-6xl">
          Gear chosen for the conditions here
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {REASONS.map(({ title, body, icon: Icon }) => (
            <div key={title} className="rounded-xl border border-border bg-card p-7">
              <span className="flex size-11 items-center justify-center rounded-lg bg-gold text-gold-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-ink p-8 text-ink-foreground sm:p-12 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-4xl tracking-wide sm:text-5xl">
              Not sure what you need?
            </h2>
            <p className="mt-2 max-w-lg text-ink-muted">
              Tell us what you're protecting and we'll quote. Call or WhatsApp {SITE.phoneDisplay}.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90"
          >
            Get a quote
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
