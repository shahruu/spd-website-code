import { useState } from "react";
import { z } from "zod";
import { Phone, Mail, Globe, MapPin, Send, MessageCircle } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  subject: z.string().trim().min(2).max(150),
  message: z.string().trim().min(5, "Message is too short").max(1000),
});

export function Contact() {
  const [state, setState] = useState({ name: "", email: "", subject: "", message: "" });
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setOk(false);
    const r = schema.safeParse(state);
    if (!r.success) {
      setErr(r.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setOk(true);
    setState({ name: "", email: "", subject: "", message: "" });
  };

  const info = [
    { icon: Phone, label: "Phone", value: "+880 193 322 1333", href: "tel:+8801933221333" },
    { icon: Mail, label: "Email", value: "info@spdbd.net", href: "mailto:info@spdbd.net" },
    { icon: Globe, label: "Website", value: "www.spdbd.net", href: "https://www.spdbd.net" },
    { icon: MapPin, label: "Address", value: "House 23, Block-Kha, Road-12, Shekhertek, Adabor, Dhaka-1207" },
  ];

  return (
    <section id="contact" className="relative py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background to-muted/40" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-deep">Contact</div>
          <h2 className="mt-3 font-display text-4xl font-bold text-charcoal sm:text-5xl">
            Let's build something <span className="text-gradient-teal">together</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Tell us about your publishing, distribution or procurement needs — we'll get back within one business day.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="reveal space-y-5">
            <div className="rounded-3xl bg-gradient-teal p-8 text-white shadow-elegant">
              <h3 className="font-display text-2xl font-bold">Saurav Publishers</h3>
              <p className="mt-1 text-sm text-white/80">and Distribution</p>
              <div className="mt-6 space-y-5">
                {info.map((it) => (
                  <div key={it.label} className="flex items-start gap-4">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15 backdrop-blur-md">
                      <it.icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] uppercase tracking-widest text-white/70">{it.label}</div>
                      {it.href ? (
                        <a href={it.href} className="block break-words text-sm font-medium text-white hover:underline">{it.value}</a>
                      ) : (
                        <div className="text-sm font-medium text-white">{it.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-card">
              <iframe
                title="SPD Office Location"
                src="https://www.google.com/maps?q=Shekhertek+Adabor+Dhaka+1207&output=embed"
                loading="lazy"
                className="h-64 w-full"
              />
            </div>
          </div>

          <form onSubmit={submit} className="reveal rounded-3xl border border-border bg-white p-8 shadow-card sm:p-10">
            <h3 className="font-display text-2xl font-bold text-charcoal">Send us a message</h3>
            <p className="mt-1 text-sm text-muted-foreground">Fill in the form and our team will reach out.</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Name" value={state.name} onChange={(v) => setState({ ...state, name: v })} />
              <Field label="Email" type="email" value={state.email} onChange={(v) => setState({ ...state, email: v })} />
              <div className="sm:col-span-2">
                <Field label="Subject" value={state.subject} onChange={(v) => setState({ ...state, subject: v })} />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-charcoal/70">Message</label>
                <textarea
                  rows={5}
                  value={state.message}
                  onChange={(e) => setState({ ...state, message: e.target.value })}
                  className="mt-2 w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-teal-deep focus:ring-2 focus:ring-teal-deep/20"
                />
              </div>
            </div>
            {err && <div className="mt-4 rounded-lg bg-destructive/10 px-4 py-2 text-sm text-destructive">{err}</div>}
            {ok && <div className="mt-4 rounded-lg bg-teal-deep/10 px-4 py-2 text-sm text-teal-deep">Thanks! We'll be in touch shortly.</div>}
            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-teal px-7 py-3.5 text-sm font-semibold text-white shadow-card transition-transform hover:scale-[1.03]"
            >
              Send Message <Send className="h-4 w-4" />
            </button>
            <a
              href="https://wa.me/8801933221333"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 mt-6 inline-flex items-center gap-2 rounded-full border border-teal-deep/30 px-6 py-3.5 text-sm font-semibold text-teal-deep transition-colors hover:bg-teal-deep hover:text-white"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-widest text-charcoal/70">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-teal-deep focus:ring-2 focus:ring-teal-deep/20"
      />
    </div>
  );
}
