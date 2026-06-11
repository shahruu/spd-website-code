import { Award, Globe, HeartHandshake, Target } from "lucide-react";
import aboutImg from "@/assets/about-distribution.jpg";

const cards = [
  { icon: Target, title: "Our Mission", text: "Empower institutions with reliable access to quality publications and educational resources." },
  { icon: Award, title: "Our Vision", text: "Be South Asia's most trusted publishing and distribution partner for knowledge-led organizations." },
  { icon: HeartHandshake, title: "Our Values", text: "Integrity, precision, and lasting partnerships with every client we serve." },
  { icon: Globe, title: "Our Reach", text: "Nationwide network with international import & export capabilities." },
];

export function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="reveal relative">
            <div className="absolute -left-6 -top-6 h-32 w-32 rounded-2xl bg-gradient-teal opacity-20 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl shadow-elegant">
              <img src={aboutImg} alt="Distribution facility" loading="lazy" width={1200} height={900} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-deep/40 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden rounded-2xl bg-white p-6 shadow-elegant sm:block">
              <div className="font-display text-4xl font-bold text-teal-deep">12<span className="text-xl">yrs</span></div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Industry expertise</div>
            </div>
          </div>

          <div className="reveal">
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-deep">About Us</div>
            <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-charcoal sm:text-5xl">
              About <span className="text-gradient-teal">Saurav Publishers</span> and Distribution
            </h2>
            <p className="mt-6 text-base leading-relaxed text-foreground/75">
              Saurav Publishers and Distribution is a trusted publishing and distribution company specializing in educational materials, scientific publications, institutional supplies, import-export services, and nationwide distribution solutions.
            </p>
            <p className="mt-4 text-base leading-relaxed text-foreground/75">
              From classroom essentials to research-grade scientific titles, we partner with publishers, government bodies, universities, and corporates to move knowledge to where it's needed — reliably, at scale, and on schedule.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {cards.map((c) => (
                <div
                  key={c.title}
                  className="group rounded-2xl border border-border bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-card"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-teal text-white shadow-card transition-transform group-hover:scale-110">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div className="mt-4 font-display text-lg font-bold text-charcoal">{c.title}</div>
                  <div className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
