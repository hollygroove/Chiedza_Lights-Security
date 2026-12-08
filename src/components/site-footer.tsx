import { Link } from "@tanstack/react-router";
import { SITE } from "../lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl tracking-wide">Chiedza Security</p>
          <p className="mt-3 max-w-xs text-sm text-ink-muted">
            Solar lighting, safes, CCTV and personal defence gear for homes, shops and warehouses
            across Zimbabwe.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
          <Link to="/" className="text-ink-muted transition-colors hover:text-ink-foreground">
            Home
          </Link>
          <Link to="/shop" className="text-ink-muted transition-colors hover:text-ink-foreground">
            Shop
          </Link>
          <Link
            to="/contact"
            className="text-ink-muted transition-colors hover:text-ink-foreground"
          >
            Contact
          </Link>
        </nav>
        <div className="text-sm text-ink-muted">
          <p>{SITE.address}</p>
          <p className="mt-1">{SITE.hours}</p>
          <p className="mt-4 text-xs">
            © {new Date().getFullYear()} {SITE.legalName}. Harare, Zimbabwe.
          </p>
        </div>
      </div>
    </footer>
  );
}
