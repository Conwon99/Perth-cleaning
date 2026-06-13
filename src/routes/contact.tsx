import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { SiteLayout } from "@/components/SiteLayout";
import { BUSINESS, SERVICES } from "@/lib/business";

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Please enter a valid email").max(120),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  service: z.string().max(80).optional().or(z.literal("")),
  postcode: z.string().trim().max(20).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please add a few details (10+ characters)").max(1500),
});

type FieldErrors = Partial<Record<keyof z.infer<typeof ContactSchema>, string>>;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Free Quote | Perth Elite Cleaning" },
      { name: "description", content: "Get a free, no-obligation cleaning quote in Perth & Kinross. Call, email or send a message — we reply the same day." },
      { property: "og:title", content: "Contact & Free Quote | Perth Elite Cleaning" },
      { property: "og:description", content: "Request your free cleaning quote across Perth & Kinross — same-day reply." },
      { property: "og:url", content: "/contact" },
      { name: "robots", content: "index,follow" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const raw = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      service: String(fd.get("service") ?? ""),
      postcode: String(fd.get("postcode") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    const result = ContactSchema.safeParse(raw);
    if (!result.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const k = issue.path[0] as keyof FieldErrors;
        if (k && !fieldErrors[k]) fieldErrors[k] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    const d = result.data;
    const subject = `Free quote request — ${d.service || "Cleaning enquiry"}`;
    const body = [
      `Name: ${d.name}`,
      `Email: ${d.email}`,
      d.phone ? `Phone: ${d.phone}` : null,
      d.service ? `Service: ${d.service}` : null,
      d.postcode ? `Postcode: ${d.postcode}` : null,
      "",
      "Message:",
      d.message,
    ].filter(Boolean).join("\n");
    const href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSubmitted(true);
    form.reset();
  }

  return (
    <SiteLayout>
      <section className="hero-bg text-white">
        <div className="container-x py-14 sm:py-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--gold)]">Free Quote</span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold max-w-3xl">Get your free, no-obligation cleaning quote</h1>
          <p className="mt-4 max-w-2xl text-white/80">
            Tell us a bit about your property and the clean you need. We reply the same day with a tailored price — no pushy sales, no obligation.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <div className="rounded-2xl border bg-card p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-primary">Request a quote</h2>
              <p className="mt-1 text-sm text-muted-foreground">All fields marked with * are required.</p>

              {submitted && (
                <div className="mt-5 rounded-lg border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-primary">
                  Thanks! Your email app should have opened with your message — just hit send and we'll be in touch the same day.
                </div>
              )}

              <form onSubmit={onSubmit} noValidate className="mt-6 grid sm:grid-cols-2 gap-4">
                <Field label="Your name *" name="name" error={errors.name} />
                <Field label="Email *" name="email" type="email" error={errors.email} />
                <Field label="Phone" name="phone" type="tel" error={errors.phone} />
                <Field label="Postcode" name="postcode" error={errors.postcode} />
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-primary">Service</label>
                  <select
                    name="service"
                    defaultValue=""
                    className="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm focus:outline-none focus:border-accent"
                  >
                    <option value="">Select a service (optional)</option>
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.title}>{s.title}</option>
                    ))}
                    <option value="Other / not sure">Other / not sure</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-primary">Tell us about your job *</label>
                  <textarea
                    name="message"
                    rows={5}
                    maxLength={1500}
                    placeholder="e.g. 2-bed Airbnb in Perth, weekly turnovers, linen included…"
                    className="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm focus:outline-none focus:border-accent"
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-600 font-medium">{errors.message}</p>}
                </div>
                <div className="sm:col-span-2 flex flex-wrap gap-3 items-center">
                  <button type="submit" className="btn btn-primary">Send my request</button>
                  <span className="text-xs text-muted-foreground">We reply the same day during working hours.</span>
                </div>
              </form>
            </div>
          </div>

          <aside className="lg:col-span-1 space-y-4">
            <div className="rounded-2xl border bg-card p-6">
              <h3 className="font-bold text-primary">Prefer to call?</h3>
              <p className="mt-2 text-sm text-muted-foreground">We're happy to chat through your clean over the phone.</p>
              <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn-primary w-full mt-4">📞 {BUSINESS.phone}</a>
              <a href={`mailto:${BUSINESS.email}`} className="btn w-full mt-2 border text-primary break-all text-[13px]">✉ Email us</a>
            </div>
            <div className="rounded-2xl border bg-card p-6">
              <h3 className="font-bold text-primary">Our promise</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>✓ Free, no-obligation quote</li>
                <li>✓ Same-day reply</li>
                <li>✓ Fully insured cleaners</li>
                <li>✓ Flexible scheduling</li>
              </ul>
              <Link to="/services" className="mt-4 inline-block text-sm font-semibold text-accent hover:underline">Browse services →</Link>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({
  label, name, type = "text", error,
}: { label: string; name: string; type?: string; error?: string }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-primary">{label}</label>
      <input
        name={name}
        type={type}
        maxLength={200}
        className="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm focus:outline-none focus:border-accent"
      />
      {error && <p className="mt-1 text-xs text-red-600 font-medium">{error}</p>}
    </div>
  );
}
