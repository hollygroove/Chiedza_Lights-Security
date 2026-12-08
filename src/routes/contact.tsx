import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { CATEGORIES } from "../lib/products";
import { SITE, whatsappLink } from "../lib/site";
import { trackQuoteSubmission } from "../lib/form-tracking";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Chiedza Security | Harare Showroom & WhatsApp" },
      {
        name: "description",
        content:
          "Visit our Stanley Mall showroom in Harare, call or WhatsApp, or request a quote for solar lighting, safes, CCTV and installation.",
      },
      { property: "og:title", content: "Contact Chiedza Security | Harare Showroom & WhatsApp" },
      {
        property: "og:description",
        content: "Get a quote for security lighting, safes, CCTV and installation in Harare.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState<string>(CATEGORIES[0]);
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const [firstName = "", ...rest] = name.trim().split(/\s+/);
    trackQuoteSubmission({
      firstName,
      lastName: rest.join(" "),
      phone,
      interest,
      interestFieldId: "hcFJPeDLjCAfhtSX7JEH",
      details: message,
      detailsFieldId: "TjWUZQDvdjexr9Ar7L2s",
    });
    const text = `Hello ${SITE.name}, I'd like a quote.\nName: ${name}\nPhone: ${phone}\nInterested in: ${interest}\n\n${message}`;
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/40";

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Talk to us
        </p>
        <h1 className="mt-2 font-display text-6xl tracking-wide text-foreground sm:text-7xl">
          Get a quote
        </h1>
        <p className="mt-3 text-muted-foreground">
          Not sure what you need? Tell us what you're protecting and we'll quote.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          <a
            href={`tel:${SITE.whatsapp}`}
            className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-gold"
          >
            <Phone className="mt-0.5 size-5 text-foreground" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-foreground">Call or WhatsApp</p>
              <p className="text-sm text-muted-foreground">{SITE.phoneDisplay}</p>
              <p className="text-sm text-muted-foreground">{SITE.phoneAlt}</p>
            </div>
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-gold"
          >
            <Mail className="mt-0.5 size-5 text-foreground" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-foreground">Email</p>
              <p className="text-sm text-muted-foreground">{SITE.email}</p>
            </div>
          </a>
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-gold"
          >
            <MapPin className="mt-0.5 size-5 text-foreground" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-foreground">Showroom</p>
              <p className="text-sm text-muted-foreground">{SITE.address}</p>
            </div>
          </a>
          <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
            <Clock className="mt-0.5 size-5 text-foreground" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-foreground">Opening hours</p>
              <p className="text-sm text-muted-foreground">{SITE.hours}</p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-3"
        >
          <h2 className="font-display text-3xl tracking-wide text-foreground">Request a quote</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Your details go to our team, then WhatsApp opens with them filled in.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
              Full name
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
                placeholder="Tendai Moyo"
                autoComplete="name"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
              Phone
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClass}
                placeholder="+263 7X XXX XXXX"
                autoComplete="tel"
              />
            </label>
          </div>

          <label className="mt-4 flex flex-col gap-1.5 text-sm font-medium text-foreground">
            What are you interested in?
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className={inputClass}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="mt-4 flex flex-col gap-1.5 text-sm font-medium text-foreground">
            Tell us what you're protecting
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={inputClass}
              placeholder="e.g. A 3-bedroom house with a long driveway that needs lighting and cameras"
            />
          </label>

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Send on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
