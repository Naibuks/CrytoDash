import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Markets", href: "#markets" },
  { label: "Watchlist", href: "#watchlist" },
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-background/50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-semibold tracking-tight text-foreground">
              Crypto<span className="text-accent">Dash</span>
            </p>
            <p className="mt-1 max-w-sm text-sm text-muted">
              Premium cryptocurrency market intelligence. Built for traders and
              investors.
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} CryptoDash. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Data shown is placeholder only — not financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
