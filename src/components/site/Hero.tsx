import { ArrowRight, BookOpen, Truck, Globe2, Building2 } from "lucide-react";
import { useEffect, useRef } from "react";
import heroImg from "@/assets/hero-library.jpg";
import { useCountUp, useInView } from "@/lib/anim";

const stats = [
  { value: 10, suffix: "+", label: "Years Experience" },
  { value: 1000, suffix: "+", label: "Publications Distributed" },
  { value: 500, suffix: "+", label: "Institutional Clients" },
  { value: 64, suffix: "", label: "Districts Covered", display: "Nationwide" },
];

function Stat({ s, start }: { s: typeof stats[number]; start: boolean }) {
  const v = useCountUp(s.value, 2000, start);
  return (
    <div className="text-center">
      <div className="font-display text-3xl font-bold text-white sm:text-4xl">
        {s.display && !start ? s.display : `${v}${s.suffix}`}
        {s.display && start && v === s.value && s.label === "Districts Covered" ? "" : ""}
      </div>
      <div className="mt-1 text-xs uppercase tracking-widest text-white/70">{s.label}</div>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("hero-bg");
      if (el) el.style.transform = `translateY(${window.scrollY * 0.25}px) scale(1.05)`;
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="home" className="relative isolate min-h-screen overflow-hidden pt-24">
      <div className="absolute inset-0 -z-10">
        <img
          id="hero-bg"
          src={heroImg}
          alt="Modern library"
          className="h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-teal-deep/85 via-teal-deep/70 to-charcoal/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(90,153,138,0.4),transparent_50%)]" />
      </div>

      {/* Floating shapes */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-[20%] h-64 w-64 rounded-full bg-teal-emerald/20 blur-3xl animate-float" />
        <div className="absolute right-[5%] top-[40%] h-72 w-72 rounded-full bg-white/10 blur-3xl animate-float" style={{ animationDelay: "-4s" }} />
      </div>

      <div className="mx-auto grid max-w-7xl gap-16 px-6 pb-24 pt-12 lg:grid-cols-[1.4fr_1fr] lg:gap-10 lg:pt-20">
        <div className="reveal">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-white/90 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-emerald" />
            Publishing • Distribution • Supply
          </div>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
            Connecting <span className="text-gradient-teal bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg, #b4e8db 0%, #ffffff 100%)", WebkitBackgroundClip: "text", color: "transparent" }}>Knowledge</span> Through Publishing and Distribution
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            Saurav Publishers and Distribution delivers books, educational resources, scientific publications, and supply solutions across institutions, businesses, and organizations.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#services"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-teal-deep shadow-elegant transition-all hover:scale-[1.03]"
            >
              Explore Services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20"
            >
              Contact Us
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
            {[
              { icon: BookOpen, t: "Publications" },
              { icon: Truck, t: "Distribution" },
              { icon: Globe2, t: "Import & Export" },
              { icon: Building2, t: "Institutional" },
            ].map((i) => (
              <div key={i.t} className="flex items-center gap-2">
                <i.icon className="h-4 w-4 text-teal-emerald" />
                <span>{i.t}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal hidden self-end lg:block">
          <div className="glass rounded-3xl p-8 shadow-elegant">
            <div className="text-xs uppercase tracking-[0.2em] text-teal-deep">Since 2014</div>
            <div className="mt-3 font-display text-2xl font-bold text-charcoal">
              A trusted name in nationwide knowledge distribution.
            </div>
            <div className="mt-6 h-px bg-gradient-to-r from-transparent via-teal-deep/30 to-transparent" />
            <div className="mt-6 space-y-3 text-sm text-charcoal/80">
              <p>• ISO-aligned procurement workflows</p>
              <p>• Government & corporate empanelment</p>
              <p>• Pan-Bangladesh logistics partners</p>
            </div>
          </div>
        </div>
      </div>

      <div ref={ref} className="relative border-t border-white/15 bg-charcoal/30 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 sm:grid-cols-4">
          {stats.map((s) => (
            <Stat key={s.label} s={s} start={seen} />
          ))}
        </div>
      </div>
    </section>
  );
}
