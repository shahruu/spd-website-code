import { BookOpen, Facebook, Linkedin, Twitter, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-charcoal text-white">
      <div className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-teal-deep/30 blur-3xl" />
      <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-teal-emerald/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-teal shadow-card">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-lg font-bold tracking-wide">SPD</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-white/60">Saurav Publishers</div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              Saurav Publishers and Distribution — publishing, distribution, import, export and institutional supply across Bangladesh and beyond.
            </p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Linkedin, Twitter].map((I, k) => (
                <a key={k} href="#" aria-label="social" className="grid h-9 w-9 place-items-center rounded-full border border-white/15 transition-colors hover:bg-gradient-teal hover:border-transparent">
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="About" links={[["Our Story", "#about"], ["Why Choose Us", "#about"], ["Industries", "#industries"]]} />
          <FooterCol title="Services" links={[["Publishing", "#services"], ["Distribution", "#services"], ["Import & Export", "#services"], ["Procurement", "#services"]]} />

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">Contact</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-emerald" /><a href="tel:+8801933221333" className="hover:text-white">+880 193 322 1333</a></li>
              <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-emerald" /><a href="mailto:info@spdbd.net" className="hover:text-white">info@spdbd.net</a></li>
              <li className="leading-relaxed">House 23, Block-Kha, Road-12, Shekhertek, Adabor, Dhaka-1207</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row">
          <div>© 2026 Saurav Publishers and Distribution. All Rights Reserved.</div>
          <div>www.spdbd.net</div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">{title}</h4>
      <ul className="mt-5 space-y-3 text-sm text-white/70">
        {links.map(([l, h]) => (
          <li key={l}><a href={h} className="transition-colors hover:text-teal-emerald">{l}</a></li>
        ))}
      </ul>
    </div>
  );
}
