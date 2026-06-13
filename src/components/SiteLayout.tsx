import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { BUSINESS, AREAS } from "@/lib/business";
import logoAsset from "@/assets/perth-elite-logo.png.asset.json";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Header />
      <main>{children}</main>
      <Footer />
      <MobileCallButton />
    </div>
  );
}

function TopBar() {
  return (
    <div style={{ background: "var(--primary)" }} className="text-white text-xs sm:text-sm">
      <div className="container-x flex items-center justify-between py-2 gap-3">
        <span className="opacity-90 truncate">Serving {BUSINESS.area} & Surrounding Areas</span>
        <a href={`tel:${BUSINESS.phoneTel}`} className="font-semibold hover:underline shrink-0">
          📞 {BUSINESS.phone}
        </a>
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
    setAreasOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="container-x grid grid-cols-[minmax(0,1fr)_auto] items-center h-16 gap-3">
        <Link to="/" className="flex min-w-0 items-center">
          <Logo />
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          <Link to="/" className="hover:text-accent" activeOptions={{ exact: true }} activeProps={{ className: "text-accent" }}>Home</Link>
          <Link to="/services" className="hover:text-accent" activeProps={{ className: "text-accent" }}>Services</Link>
          <div
            className="relative"
            onMouseEnter={() => setAreasOpen(true)}
            onMouseLeave={() => setAreasOpen(false)}
          >
            <Link to="/areas" className="hover:text-accent inline-flex items-center gap-1" activeProps={{ className: "text-accent" }}>
              Areas <span className="text-[10px]">▾</span>
            </Link>
            {areasOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-72">
                <div className="rounded-xl border bg-card shadow-xl p-2 grid grid-cols-2 gap-1">
                  {AREAS.map((a) => (
                    <Link
                      key={a.slug}
                      to="/areas/$slug"
                      params={{ slug: a.slug }}
                      className="px-3 py-2 rounded-lg text-sm text-primary hover:bg-accent/10 hover:text-accent"
                    >
                      {a.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link to="/contact" className="hover:text-accent" activeProps={{ className: "text-accent" }}>Contact</Link>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <Link to="/contact" className="btn btn-primary hidden sm:inline-flex">
            Free Quote
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center h-11 w-11 rounded-lg border text-primary hover:bg-accent/10"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t bg-background">
          <nav className="container-x py-4 flex flex-col gap-1 text-base font-medium">
            <Link to="/" className="py-2 text-primary hover:text-accent" activeOptions={{ exact: true }} activeProps={{ className: "text-accent" }}>Home</Link>
            <Link to="/services" className="py-2 text-primary hover:text-accent" activeProps={{ className: "text-accent" }}>Services</Link>
            <Link to="/areas" className="py-2 text-primary hover:text-accent" activeProps={{ className: "text-accent" }}>Areas</Link>
            <div className="pl-3 mb-2 grid grid-cols-2 gap-x-3 gap-y-1">
              {AREAS.map((a) => (
                <Link
                  key={a.slug}
                  to="/areas/$slug"
                  params={{ slug: a.slug }}
                  className="py-1.5 text-sm text-muted-foreground hover:text-accent"
                >
                  · {a.name}
                </Link>
              ))}
            </div>
            <Link to="/contact" className="py-2 text-primary hover:text-accent" activeProps={{ className: "text-accent" }}>Contact</Link>
            <Link to="/contact" className="btn btn-primary mt-3 w-full justify-center">
              Get a Free Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Logo() {
  return (
    <img
      src={logoAsset.url}
      alt="Perth Elite Cleaning logo"
      width={220}
      height={88}
      className="h-20 sm:h-24 w-auto max-w-[180px] sm:max-w-none object-contain"
    />
  );
}

function Footer() {
  return (
    <footer style={{ background: "var(--surface)", color: "var(--surface-foreground)" }} className="pt-14 pb-8">
      <div className="container-x grid md:grid-cols-4 gap-10 text-sm">
        <div className="md:col-span-2">
          <div className="bg-white inline-block rounded-xl p-3">
            <Logo />
          </div>
          <p className="mt-4 text-white/70 max-w-sm">
            Professional, fully insured cleaning services across Perth & Kinross. Reliable Cleaning. Professional Results.
          </p>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3">Contact</h3>
          <ul className="space-y-2 text-white/75">
            <li><a className="hover:text-accent" href={`tel:${BUSINESS.phoneTel}`}>📞 {BUSINESS.phone}</a></li>
            <li className="break-all"><a className="hover:text-accent" href={`mailto:${BUSINESS.email}`}>✉ {BUSINESS.email}</a></li>
            <li>📍 Perth, Scotland</li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3">Areas</h3>
          <ul className="space-y-1.5 text-white/75 grid grid-cols-2 gap-x-3">
            {AREAS.slice(0, 8).map((a) => (
              <li key={a.slug}>
                <Link to="/areas/$slug" params={{ slug: a.slug }} className="hover:text-accent">
                  {a.name}
                </Link>
              </li>
            ))}
            <li className="col-span-2 pt-1">
              <Link to="/areas" className="font-semibold text-accent hover:underline">View all areas →</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-x mt-10 pt-6 border-t border-white/10 text-xs text-white/60 flex flex-wrap justify-between gap-2">
        <span>© {new Date().getFullYear()} Perth Elite Cleaning. All rights reserved.</span>
        <span>Serving Perth, Kinross & Surrounding Areas.</span>
      </div>
    </footer>
  );
}

function MobileCallButton() {
  return (
    <a
      href={`tel:${BUSINESS.phoneTel}`}
      className="md:hidden fixed bottom-5 right-5 z-50 rounded-full shadow-lg btn btn-gold px-5 py-4"
      aria-label="Call Perth Elite Cleaning"
    >
      📞 Call Now
    </a>
  );
}
