import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { SERVICES, BUSINESS } from "@/lib/business";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Cleaning Services in Perth & Kinross | Perth Elite Cleaning" },
      { name: "description", content: "Full range of professional cleaning services across Perth & Kinross — Airbnb, holiday lets, offices, end of tenancy, after builders and carpet cleaning." },
      { property: "og:title", content: "Cleaning Services in Perth & Kinross | Perth Elite Cleaning" },
      { property: "og:description", content: "Airbnb, holiday let, office, end of tenancy, after builders and carpet cleaning across Perth & Kinross." },
      { property: "og:url", content: "/services" },
      { name: "robots", content: "index,follow" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesIndex,
});

function ServicesIndex() {
  return (
    <SiteLayout>
      <section className="hero-bg text-white">
        <div className="container-x py-16 sm:py-20">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]">Our Services</span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold">Professional cleaning, tailored to your property</h1>
          <p className="mt-5 max-w-2xl text-white/80">
            Choose the service that fits — from five-star Airbnb turnovers to deposit-back end-of-tenancy deep cleans. Every job comes with a free, no-obligation quote.
          </p>
          <div className="mt-7">
            <Link to="/contact" className="btn btn-gold">Get a Free Quote</Link>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-x grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
                  <h2 className="text-lg font-bold text-primary">{s.title}</h2>
                </div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{s.shortDesc}</p>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="mt-4 inline-flex items-center text-sm font-semibold text-accent hover:underline">
                  Learn more →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="hero-bg text-white">
        <div className="container-x py-16 text-center">
          <h2 className="text-3xl font-bold">Not sure which service you need?</h2>
          <p className="mt-3 text-white/80">Tell us about your property and we'll recommend the right clean.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn btn-gold">Request a Free Quote</Link>
            <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn-outline">Call {BUSINESS.phone}</a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
