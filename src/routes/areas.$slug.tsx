import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { AREAS, BUSINESS, SERVICES } from "@/lib/business";

export const Route = createFileRoute("/areas/$slug")({
  loader: ({ params }) => {
    const area = AREAS.find((a) => a.slug === params.slug);
    if (!area) throw notFound();
    return { area };
  },
  head: ({ params, loaderData }) => {
    const area = loaderData?.area ?? AREAS.find((a) => a.slug === params.slug);
    const title = area
      ? `Cleaners in ${area.name} | Perth Elite Cleaning`
      : "Service Area | Perth Elite Cleaning";
    const desc = area
      ? `Professional cleaning services in ${area.name} — Airbnb turnovers, end of tenancy, office and holiday-let cleans. ${area.blurb}`
      : "Perth Elite Cleaning service area.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: `/areas/${params.slug}` },
        { property: "og:type", content: "website" },
        { name: "robots", content: "index,follow" },
        { name: "geo.region", content: "GB-PKN" },
        { name: "geo.placename", content: `${area?.name ?? "Perth"}, Scotland` },
      ],
      links: [{ rel: "canonical", href: `/areas/${params.slug}` }],
      scripts: area
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "CleaningService",
                name: `${BUSINESS.name} — ${area.name}`,
                telephone: BUSINESS.phoneTel,
                email: BUSINESS.email,
                url: `/areas/${area.slug}`,
                areaServed: { "@type": "City", name: area.name },
                description: desc,
                address: {
                  "@type": "PostalAddress",
                  addressLocality: area.name,
                  addressRegion: "Perth and Kinross",
                  addressCountry: "GB",
                },
              }),
            },
          ]
        : [],
    };
  },
  component: AreaPage,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="container-x py-24 text-center">
        <h1 className="text-3xl font-bold text-primary">Area not found</h1>
        <p className="mt-3 text-muted-foreground">We couldn't find that location.</p>
        <Link to="/areas" className="btn btn-primary mt-6">View all areas</Link>
      </div>
    </SiteLayout>
  ),
  errorComponent: ({ error }) => (
    <SiteLayout>
      <div className="container-x py-24 text-center">
        <h1 className="text-3xl font-bold text-primary">Something went wrong</h1>
        <p className="mt-3 text-muted-foreground">{error.message}</p>
        <Link to="/areas" className="btn btn-primary mt-6">View all areas</Link>
      </div>
    </SiteLayout>
  ),
});

function AreaPage() {
  const { area } = Route.useLoaderData();
  const others = AREAS.filter((a) => a.slug !== area.slug).slice(0, 6);

  return (
    <SiteLayout>
      <section className="hero-bg text-white">
        <div className="container-x py-16 sm:py-20">
          <nav className="text-xs text-white/70 mb-4 flex items-center gap-2">
            <Link to="/" className="hover:text-accent">Home</Link>
            <span>›</span>
            <Link to="/areas" className="hover:text-accent">Areas</Link>
            <span>›</span>
            <span className="text-white">{area.name}</span>
          </nav>
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]">
            Service Area
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold">
            Professional Cleaners in {area.name}
          </h1>
          <p className="mt-5 max-w-2xl text-white/85 text-lg">{area.blurb}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-gold">Get a Free Quote</Link>
            <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn-outline">Call {BUSINESS.phone}</a>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">
              Cleaning across {area.name}
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{area.description}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Whether you need a one-off deep clean or a recurring contract, our local, fully insured team is ready. We work to high standards on every visit — discreet cleaners, consistent results, and flexible scheduling around your day.
            </p>

            <h3 className="mt-10 text-xl font-bold text-primary">Services we provide in {area.name}</h3>
            <ul className="mt-5 grid sm:grid-cols-2 gap-3">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="flex items-start gap-3 rounded-xl border bg-card p-4 hover:border-accent hover:shadow-sm transition"
                  >
                    <span className="text-xl" aria-hidden>{s.icon}</span>
                    <div>
                      <div className="font-semibold text-primary">{s.title}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{s.shortDesc.slice(0, 70)}…</div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border bg-card p-6">
              <h3 className="font-bold text-primary">Book a clean in {area.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">Get a free, no-obligation quote — usually back to you the same day.</p>
              <Link to="/contact" className="btn btn-primary mt-4 w-full justify-center">Get a Free Quote</Link>
              <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn-outline mt-2 w-full justify-center border text-primary">
                📞 {BUSINESS.phone}
              </a>
            </div>

            <div className="rounded-2xl border bg-card p-6">
              <h3 className="font-bold text-primary">Other nearby areas</h3>
              <ul className="mt-3 space-y-1.5">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link to="/areas/$slug" params={{ slug: o.slug }} className="text-accent hover:underline text-sm font-medium">
                      → Cleaners in {o.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/areas" className="mt-3 inline-block text-sm font-semibold text-primary hover:text-accent">
                View all service areas →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}
