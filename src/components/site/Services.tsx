import { BookOpen, Truck, GraduationCap, Microscope, Globe2, Building2, ArrowUpRight } from "lucide-react";

const services = [
  { icon: BookOpen, title: "Publishing Services", text: "Book publishing, educational content, journals, manuals, and research publications crafted for accuracy and longevity." },
  { icon: Truck, title: "Distribution Services", text: "Nationwide distribution network ensuring on-time delivery of books and publications to every corner." },
  { icon: GraduationCap, title: "Educational Supplies", text: "Supply of educational materials and institutional resources tailored for schools, colleges and universities." },
  { icon: Microscope, title: "Scientific Publications", text: "Research journals, technical manuals, and scientific resources for labs, hospitals and research centers." },
  { icon: Globe2, title: "Import & Export", text: "International sourcing and supply chain solutions for global publications and reference works." },
  { icon: Building2, title: "Corporate Procurement", text: "Bulk procurement and supply services for organizations, ministries and large institutions." },
];

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-muted/40 via-background to-background" />
      <div className="absolute right-0 top-20 -z-10 h-96 w-96 rounded-full bg-teal-emerald/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-deep">What we do</div>
          <h2 className="mt-3 font-display text-4xl font-bold text-charcoal sm:text-5xl">
            Services built for the <span className="text-gradient-teal">knowledge economy</span>
          </h2>
          <p className="mt-5 text-base text-muted-foreground">
            Six core capabilities, one integrated partner — from manuscript to last-mile delivery.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="reveal group relative overflow-hidden rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-elegant"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-teal transition-transform duration-500 group-hover:scale-x-100" />
              <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-teal opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20" />

              <div className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-teal text-white shadow-card transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="relative mt-6 font-display text-xl font-bold text-charcoal">{s.title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              <div className="relative mt-6 flex items-center gap-1.5 text-sm font-semibold text-teal-deep">
                Learn more
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
