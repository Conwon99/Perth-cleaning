import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { SERVICES, BUSINESS, AREAS } from "@/lib/business";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = SERVICES.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    if (!s) return {};
    const ld = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.title,
      provider: { "@type": "LocalBusiness", name: BUSINESS.name, telephone: BUSINESS.phoneTel },
      areaServed: AREAS.map((a) => ({ "@type": "City", name: a })),
      description: s.seoDesc,
    };
    return {
      meta: [
        { title: s.seoTitle },
        { name: "description", content: s.seoDesc },
        { property: "og:title", content: s.seoTitle },
        { property: "og:description", content: s.seoDesc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/services/${s.slug}` },
        { property: "og:image", content: s.image },
        { name: "twitter:image", content: s.image },
        { name: "robots", content: "index,follow" },
      ],
      links: [{ rel: "canonical", href: `/services/${s.slug}` }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(ld) }],
    };
  },
  notFoundComponent: () => (
    <SiteLayout>
      <div className="container-x py-24 text-center">
        <h1 className="text-3xl font-bold text-primary">Service not found</h1>
        <p className="mt-3 text-muted-foreground">The service you were looking for doesn't exist.</p>
        <Link to="/services" className="btn btn-primary mt-6">View all services</Link>
      </div>
    </SiteLayout>
  ),
  errorComponent: ({ error }) => (
    <SiteLayout>
      <div className="container-x py-24 text-center">
        <h1 className="text-3xl font-bold text-primary">Something went wrong</h1>
        <p className="mt-3 text-muted-foreground">{error.message}</p>
      </div>
    </SiteLayout>
  ),
  component: ServicePage,
});

function ServicePage() {
  const { service } = Route.useLoaderData();
  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <SiteLayout>
      <section className="hero-bg text-white">
        <div className="container-x py-14 sm:py-20 grid lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-3">
            <nav className="text-xs text-white/70 mb-4">
              <Link to="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <Link to="/services" className="hover:text-white">Services</Link>
              <span className="mx-2">/</span>
              <span className="text-white">{service.title}</span>
            </nav>
            <div className="text-4xl" aria-hidden>{service.icon}</div>
            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold">{service.title}</h1>
            <p className="mt-5 text-white/80 text-lg">{service.shortDesc}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/contact" className="btn btn-gold">Get a Free Quote</Link>
              <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn-outline">Call {BUSINESS.phone}</a>
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="rounded-2xl overflow-hidden border border-white/15 shadow-2xl aspect-[4/3]">
              <img
                src={service.image}
                alt={service.title}
                width={1024}
                height={768}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">What's included</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{service.longDesc}</p>

            <ul className="mt-8 space-y-3">
              {service.bullets.map((b: string) => (
                <li key={b} className="flex items-start gap-3 rounded-xl border bg-card p-4">
                  <span className="text-accent text-lg leading-none mt-0.5">✓</span>
                  <span className="text-sm text-primary font-medium">{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-2xl border bg-card p-6">
              <h3 className="font-bold text-primary">Serving Perth & Kinross</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                We cover {AREAS.slice(0, 6).join(", ")} and the surrounding villages. Not sure if we reach you? Just ask.
              </p>
            </div>
          </div>

          <aside className="lg:col-span-1">
            <div className="sticky top-20 rounded-2xl border bg-card p-6">
              <div className="text-[color:var(--gold)] text-xs font-semibold tracking-widest uppercase">Free Quote</div>
              <h3 className="mt-2 text-xl font-bold text-primary">Get a price today</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Tell us about your {service.title.toLowerCase()} job and we'll come back the same day.
              </p>
              <Link to="/contact" className="btn btn-primary w-full mt-4">Request Free Quote</Link>
              <a href={`tel:${BUSINESS.phoneTel}`} className="btn w-full mt-2 border text-primary">📞 {BUSINESS.phone}</a>
            </div>
          </aside>
        </div>
      </section>

      <section style={{ background: "var(--muted)" }} className="py-16">
        <div className="container-x">
          <h2 className="text-2xl font-bold text-primary">Other services</h2>
          <div className="mt-6 grid sm:grid-cols-3 gap-5">
            {others.map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="card-svc block"
              >
                <div className="text-2xl" aria-hidden>{s.icon}</div>
                <h3 className="mt-3 font-bold text-primary">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{s.shortDesc}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-accent">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
