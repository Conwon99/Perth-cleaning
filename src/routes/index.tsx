import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { BUSINESS, SERVICES, AREAS, FAQS } from "@/lib/business";
import heroImage from "@/assets/hero-cleaning.jpg";

const ldJson = {
  "@context": "https://schema.org",
  "@type": "CleaningService",
  name: BUSINESS.name,
  telephone: BUSINESS.phoneTel,
  email: BUSINESS.email,
  url: "/",
  priceRange: "££",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Perth",
    addressRegion: "Perth and Kinross",
    addressCountry: "GB",
  },
  areaServed: AREAS.map((a) => ({ "@type": "City", name: a.name })),
  description:
    "Professional cleaning services in Perth & Kinross — Airbnb turnovers, holiday lets, offices, end of tenancy, after builders and carpet deep cleaning.",
};

const faqJson = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Perth Elite Cleaning | Professional Cleaners in Perth & Kinross" },
      {
        name: "description",
        content:
          "Reliable, fully insured cleaning across Perth & Kinross — Airbnb turnovers, holiday lets, offices, end of tenancy, after builders and carpet deep cleans. Free quote today.",
      },
      { name: "keywords", content: "cleaning Perth, Airbnb cleaning Perth, end of tenancy Perth, office cleaning Perth, holiday let cleaning Kinross, after builders cleaning Perthshire" },
      { property: "og:title", content: "Perth Elite Cleaning | Professional Cleaners in Perth & Kinross" },
      { property: "og:description", content: "Reliable Cleaning. Professional Results. Airbnb, holiday lets, offices, end of tenancy & more across Perth & Kinross." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:locale", content: "en_GB" },
      { name: "twitter:title", content: "Perth Elite Cleaning" },
      { name: "twitter:description", content: "Reliable cleaning across Perth & Kinross — get your free quote today." },
      { name: "robots", content: "index,follow" },
      { name: "geo.region", content: "GB-PKN" },
      { name: "geo.placename", content: "Perth, Scotland" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(ldJson) },
      { type: "application/ld+json", children: JSON.stringify(faqJson) },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <WhyUs />
      <AreasPreview />
      <Faq />
      <Cta />
    </SiteLayout>
  );
}

function Hero() {
  return (
    <section id="top" className="hero-bg text-white">
      <div className="container-x py-16 sm:py-24 grid lg:grid-cols-5 gap-10 items-center">
        <div className="lg:col-span-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]">
            {BUSINESS.area} • Fully Insured
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05]">
            Professional Cleaning Services <span className="text-accent">across Perth & Kinross</span>
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-xl">
            Reliable Airbnb turnovers, holiday-let changeovers, office cleans, end-of-tenancy and after-builders work — delivered with discretion and high standards, every time.
          </p>

          <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[15px] text-white/90">
            <li className="flex items-center check">Airbnb & lodge turnovers</li>
            <li className="flex items-center check">Holiday-let changeovers</li>
            <li className="flex items-center check">Offices & commercial</li>
            <li className="flex items-center check">End of tenancy</li>
            <li className="flex items-center check">After builders</li>
            <li className="flex items-center check">Carpet deep clean</li>
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-gold">Get a Free Quote</Link>
            <Link to="/services" className="btn btn-outline">See Services</Link>
          </div>
        </div>

        <aside className="lg:col-span-2">
          <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
            <img
              src={heroImage}
              alt="Perth Elite Cleaning team cleaning a bright Scottish home"
              width={1600}
              height={1100}
              className="w-full h-full object-cover aspect-[4/5]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-semibold uppercase tracking-wide text-white">
                <Badge label="Fully Insured" />
                <Badge label="Reliable & Trusted" />
                <Badge label="Flexible Schedule" />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Badge({ label }: { label: string }) {
  return (
    <div className="rounded-lg border border-white/15 bg-white/5 px-2 py-3">
      <div className="text-accent text-lg leading-none">✓</div>
      <div className="mt-1 leading-tight">{label}</div>
    </div>
  );
}

function TrustBar() {
  const items = ["Reliable", "Professional", "Discreet", "Quality You Can Trust"];
  return (
    <section aria-label="Promise" className="border-b">
      <div className="container-x py-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-semibold text-primary">
        {items.map((i, idx) => (
          <span key={i} className="flex items-center gap-2">
            <span className="text-accent">●</span> {i}
            {idx < items.length - 1 && <span className="hidden sm:inline text-muted-foreground/40 ml-6">|</span>}
          </span>
        ))}
      </div>
    </section>
  );
}

function ServicesGrid() {
  return (
    <section id="services" className="py-20 sm:py-24">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Our Services</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary">
            Cleaning that meets high standards — every time
          </h2>
          <p className="mt-4 text-muted-foreground">
            From five-star Airbnb turnovers to deposit-back end-of-tenancy cleans, we tailor every visit to the property and your schedule.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s) => (
            <article key={s.slug} className="card-svc flex flex-col overflow-hidden p-0">
              <Link to="/services/$slug" params={{ slug: s.slug }} className="block aspect-[4/3] overflow-hidden">
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </Link>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-accent/10 text-xl flex items-center justify-center" aria-hidden>{s.icon}</div>
                  <h3 className="text-lg font-bold text-primary">{s.title}</h3>
                </div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{s.shortDesc}</p>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="mt-4 inline-flex items-center text-sm font-semibold text-accent hover:underline">
                  Learn more →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    { t: "Fully insured", d: "Comprehensive insurance on every job — residential, commercial and short-let." },
    { t: "Reliable & trusted", d: "Vetted cleaners, the same friendly faces, and consistent results you can plan around." },
    { t: "Flexible scheduling", d: "Same-day turnovers, evening offices, one-offs or recurring contracts — we work to you." },
    { t: "Local to Perthshire", d: "Based in Perth, we know the area, the lodges, the lets and the businesses we serve." },
  ];
  return (
    <section id="why" style={{ background: "var(--muted)" }} className="py-20 sm:py-24">
      <div className="container-x grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Why Perth Elite Cleaning</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary">
            High standards. Every clean. Every time.
          </h2>
          <p className="mt-4 text-muted-foreground">
            We built Perth Elite Cleaning around one idea: that local hosts, landlords and businesses deserve a cleaning team they can genuinely rely on. No missed turnovers. No corners cut. Just consistent, professional results.
          </p>
          <Link to="/contact" className="btn btn-primary mt-6">Get a Free Quote</Link>
        </div>
        <ul className="grid sm:grid-cols-2 gap-4">
          {items.map((i) => (
            <li key={i.t} className="rounded-2xl bg-card border p-5">
              <div className="text-accent text-xl">✓</div>
              <h3 className="mt-2 font-bold text-primary">{i.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{i.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function AreasPreview() {
  return (
    <section id="areas" className="py-20 sm:py-24">
      <div className="container-x">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Service Areas</span>
        <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary">Cleaning across Perth & Kinross</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          We cover Perth city and the surrounding towns and villages throughout Perthshire. Tap a location to see how we serve it.
        </p>
        <ul className="mt-8 flex flex-wrap gap-2">
          {AREAS.map((a) => (
            <li key={a.slug}>
              <Link
                to="/areas/$slug"
                params={{ slug: a.slug }}
                className="inline-block rounded-full border bg-card px-4 py-2 text-sm font-medium text-primary hover:border-accent hover:text-accent transition"
              >
                {a.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Link to="/areas" className="text-sm font-semibold text-accent hover:underline">View all service areas →</Link>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" style={{ background: "var(--muted)" }} className="py-20 sm:py-24">
      <div className="container-x max-w-3xl">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">FAQ</span>
        <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary">Common questions</h2>
        <div className="mt-8 divide-y border rounded-2xl bg-card">
          {FAQS.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="cursor-pointer list-none flex items-center justify-between font-semibold text-primary">
                {f.q}
                <span className="ml-4 text-accent transition-transform group-open:rotate-45">＋</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section id="contact" className="hero-bg text-white">
      <div className="container-x py-20 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold">Ready for a spotless property?</h2>
        <p className="mt-3 text-white/80 max-w-xl mx-auto">
          One-off cleans or regular contracts — we've got you covered. Request your free quote today.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/contact" className="btn btn-gold">Get a Free Quote</Link>
          <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn-outline">Call {BUSINESS.phone}</a>
        </div>
      </div>
    </section>
  );
}
