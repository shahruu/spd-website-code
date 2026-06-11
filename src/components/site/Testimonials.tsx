import { useEffect, useState } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const items = [
  {
    quote: "SPD has been our go-to partner for institutional supplies for the last six years. Their consistency and reach across the country are unmatched.",
    name: "Dr. Rahman A.",
    role: "Procurement Lead, National University",
  },
  {
    quote: "From scientific journals to bulk educational materials, the SPD team delivered on every commitment with absolute professionalism.",
    name: "Mahmuda I.",
    role: "Director, Public Library Network",
  },
  {
    quote: "Reliable, transparent and detail-oriented. SPD made our nationwide rollout feel effortless.",
    name: "Tanvir H.",
    role: "Operations Manager, EdTech NGO",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % items.length), 6000);
    return () => clearInterval(t);
  }, []);
  const it = items[i];

  return (
    <section className="py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="reveal text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-deep">Testimonials</div>
          <h2 className="mt-3 font-display text-4xl font-bold text-charcoal sm:text-5xl">
            What our partners say
          </h2>
        </div>

        <div className="reveal relative mt-14 overflow-hidden rounded-3xl bg-gradient-teal p-10 shadow-elegant sm:p-16">
          <Quote className="absolute right-8 top-8 h-24 w-24 text-white/10" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="relative">
            <div className="flex gap-1 text-teal-emerald">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} className="h-5 w-5 fill-white text-white" />
              ))}
            </div>
            <blockquote key={i} className="mt-6 font-display text-2xl font-medium leading-snug text-white animate-in fade-in slide-in-from-bottom-2 duration-700 sm:text-3xl">
              "{it.quote}"
            </blockquote>
            <div className="mt-8 flex items-center justify-between">
              <div>
                <div className="font-display text-lg font-bold text-white">{it.name}</div>
                <div className="text-sm text-white/70">{it.role}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setI((v) => (v - 1 + items.length) % items.length)}
                  aria-label="Previous"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/20"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setI((v) => (v + 1) % items.length)}
                  aria-label="Next"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/20"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="mt-6 flex gap-1.5">
              {items.map((_, k) => (
                <button
                  key={k}
                  onClick={() => setI(k)}
                  aria-label={`Slide ${k + 1}`}
                  className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-white" : "w-1.5 bg-white/40"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
