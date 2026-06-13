import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { AREAS, BUSINESS } from "@/lib/business";

export const Route = createFileRoute("/areas")({
  head: () => ({
    meta: [
      { title: "Service Areas | Perth Elite Cleaning — Perth & Kinross" },
      { name: "description", content: "Perth Elite Cleaning covers Perth, Kinross and surrounding towns and villages — Scone, Crieff, Auchterarder, Blairgowrie, Stanley and more." },
      { property: "og:title", content: "Service Areas | Perth Elite Cleaning" },
      { property: "og:description", content: "Cleaning across Perth, Kinross and Perthshire — see all the towns and villages we cover." },
      { property: "og:url", content: "/areas" },
      { name: "robots", content: "index,follow" },
    ],
    links: [{ rel: "canonical", href: "/areas" }],
  }),
  component: AreasPage,
});

function AreasPage() {
  return (
    <SiteLayout>
      <section className="hero-bg text-white">
        <div className="container-x py-16 sm:py-20">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]">Service Areas</span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold">Cleaning across Perth & Kinross</h1>
          <p className="mt-5 max-w-2xl text-white/80">
            We cover Perth city and the surrounding towns and villages throughout Perthshire. Not sure if we reach you? Just ask — we travel further than you might think.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {AREAS.map((a) => (
              <li key={a.slug}>
                <Link
                  to="/areas/$slug"
                  params={{ slug: a.slug }}
                  className="block h-full rounded-xl border bg-card p-5 hover:border-accent hover:shadow-md transition"
                >
                  <div className="flex items-center gap-2 text-primary font-bold text-lg">
                    📍 {a.name}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{a.blurb}</p>
                  <span className="mt-3 inline-block text-sm font-semibold text-accent">Learn more →</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl bg-card border p-8 text-center">
            <h2 className="text-2xl font-bold text-primary">Not in the list?</h2>
            <p className="mt-2 text-muted-foreground">We regularly travel beyond these towns — get in touch and we'll let you know.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="btn btn-primary">Get a Free Quote</Link>
              <a href={`tel:${BUSINESS.phoneTel}`} className="btn border text-primary">Call {BUSINESS.phone}</a>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
