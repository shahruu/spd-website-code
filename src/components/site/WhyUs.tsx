import { useRef } from "react";
import { ShieldCheck, BadgeCheck, MapPinned, Sparkles } from "lucide-react";
import { useCountUp, useInView } from "@/lib/anim";

const items = [
  { icon: ShieldCheck, title: "Trusted Distribution Network", text: "Decade-strong partnerships with logistics and last-mile carriers nationwide.", value: 99, suffix: "%", caption: "On-time dispatch" },
  { icon: BadgeCheck, title: "Quality Publications", text: "Every title vetted for editorial accuracy, binding quality and print finish.", value: 1000, suffix: "+", caption: "Titles distributed" },
  { icon: MapPinned, title: "Nationwide Delivery", text: "Coverage from metropolitan hubs to remote districts across Bangladesh.", value: 64, suffix: "", caption: "Districts served" },
  { icon: Sparkles, title: "Professional Service", text: "Dedicated account managers, transparent reporting and SLA-backed delivery.", value: 500, suffix: "+", caption: "Active clients" },
];

function Card({ it, start, delay }: { it: typeof items[number]; start: boolean; delay: number }) {
  const v = useCountUp(it.value, 1800, start);
  return (
    <div
      className="reveal group relative overflow-hidden rounded-3xl bg-white p-8 shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-teal opacity-10 transition-opacity group-hover:opacity-20" />
      <div className="relative grid h-12 w-12 place-items-center rounded-xl bg-gradient-teal text-white shadow-card">
        <it.icon className="h-5 w-5" />
      </div>
      <h3 className="relative mt-5 font-display text-lg font-bold text-charcoal">{it.title}</h3>
      <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{it.text}</p>
      <div className="relative mt-6 flex items-end justify-between border-t border-border pt-4">
        <div>
          <div className="font-display text-3xl font-bold text-teal-deep">{v}{it.suffix}</div>
          <div className="text-[11px] uppercase tracking-widest text-muted-foreground">{it.caption}</div>
        </div>
        <ShieldCheck className="h-5 w-5 text-teal-emerald/60" />
      </div>
    </div>
  );
}

export function WhyUs() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  return (
    <section className="relative overflow-hidden py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-teal-deep to-teal-emerald" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.15),transparent_50%)]" />
      <div className="pointer-events-none absolute left-[5%] top-[20%] h-72 w-72 rounded-full bg-white/10 blur-3xl animate-float" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-white/80">Why choose us</div>
          <h2 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Built on reliability, precision and partnership
          </h2>
        </div>
        <div ref={ref} className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Card key={it.title} it={it} start={seen} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}
