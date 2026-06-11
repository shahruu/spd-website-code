import { ArrowUpRight } from "lucide-react";
import p1 from "@/assets/pub-1.jpg";
import p2 from "@/assets/pub-2.jpg";
import p3 from "@/assets/pub-3.jpg";
import p4 from "@/assets/pub-4.jpg";

const pubs = [
  { img: p1, title: "Advanced Studies in Applied Sciences", cat: "Scientific Series" },
  { img: p2, title: "Pathways to Modern Education", cat: "Educational" },
  { img: p3, title: "Journal of Contemporary Research", cat: "Research Journal" },
  { img: p4, title: "Comprehensive Reference Manual", cat: "Reference" },
];

export function Publications() {
  return (
    <section id="publications" className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-deep">Featured Publications</div>
            <h2 className="mt-3 font-display text-4xl font-bold text-charcoal sm:text-5xl">
              A curated <span className="text-gradient-teal">catalogue</span> of trusted titles
            </h2>
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-teal-deep/30 px-5 py-2.5 text-sm font-semibold text-teal-deep transition-colors hover:bg-teal-deep hover:text-white">
            Request full catalogue <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pubs.map((p, i) => (
            <article
              key={p.title}
              className="reveal group relative overflow-hidden rounded-3xl bg-white shadow-card transition-all hover:-translate-y-2 hover:shadow-elegant"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={800}
                  height={1000}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/95 via-charcoal/60 to-transparent p-6 pt-20 text-white">
                <div className="text-[10px] uppercase tracking-[0.18em] text-teal-emerald">{p.cat}</div>
                <h3 className="mt-1 font-display text-lg font-bold leading-tight">{p.title}</h3>
                <button className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-white/90 transition-colors hover:text-teal-emerald">
                  View Details <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
