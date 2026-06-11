import { School, GraduationCap, Building2, Library, Landmark, Briefcase, FlaskConical, HeartHandshake } from "lucide-react";

const industries = [
  { icon: School, label: "Schools" },
  { icon: GraduationCap, label: "Colleges" },
  { icon: Building2, label: "Universities" },
  { icon: Library, label: "Libraries" },
  { icon: Landmark, label: "Government" },
  { icon: Briefcase, label: "Corporates" },
  { icon: FlaskConical, label: "Research Centers" },
  { icon: HeartHandshake, label: "NGOs" },
];

export function Industries() {
  return (
    <section id="industries" className="relative py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-muted/40 to-background" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-deep">Industries</div>
          <h2 className="mt-3 font-display text-4xl font-bold text-charcoal sm:text-5xl">
            Trusted across <span className="text-gradient-teal">every sector</span> of knowledge
          </h2>
          <p className="mt-5 text-muted-foreground">
            From classrooms to ministries — we serve the institutions that power learning and research.
          </p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-3 md:grid-cols-4">
          {industries.map((i, idx) => (
            <div
              key={i.label}
              className="reveal group flex flex-col items-center gap-4 rounded-2xl border border-border bg-white p-7 text-center transition-all hover:-translate-y-1 hover:border-teal-deep/40 hover:shadow-card"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-muted to-white text-teal-deep transition-all group-hover:bg-gradient-teal group-hover:text-white group-hover:shadow-card">
                <i.icon className="h-6 w-6" />
              </div>
              <div className="font-display text-sm font-bold uppercase tracking-wider text-charcoal">{i.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
