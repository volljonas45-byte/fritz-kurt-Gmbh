"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { l: "Leistungen",    h: "/leistungen" },
  { l: "Über uns",      h: "/ueber-uns"  },
  { l: "Kontakt",       h: "/kontakt"    },
];

const legalLinks = [
  { l: "Impressum",    h: "/impressum"   },
  { l: "Datenschutz",  h: "/datenschutz" },
];

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-[#0D0D0D] border-t border-white/[0.06]">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr] gap-12 py-14">

          {/* Brand */}
          <div>
            <Link href="/" className="flex flex-col leading-none mb-5 w-fit">
              <span className="text-[22px] font-black text-white tracking-[-0.02em]">
                KURT<span className="text-[#D0021B]"> FRITZ</span>
              </span>
              <span className="text-[8px] font-bold tracking-[0.38em] text-white/40 uppercase">Präzision · Pforzheim</span>
            </Link>
            <p className="text-[#888885] text-[13px] leading-[1.75] max-w-[280px] mb-6">
              CAD/CAM, Vorrichtungen und Sondermaschinen – seit über 40 Jahren Ihr
              Partner für Präzision, die überzeugt.
            </p>
            <div className="flex items-center gap-4">
              <span className="inline-block border border-[#D0021B] text-[#D0021B] text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5">
                Made in Germany
              </span>
              <span className="inline-block border border-white/10 text-white/40 text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5">
                Seit 1980
              </span>
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="text-[10px] font-bold tracking-[0.35em] uppercase text-white/40 mb-5">Navigation</p>
            <ul className="space-y-3">
              {isHome && (
                <>
                  <li>
                    <button onClick={() => scrollTo("#leistungen")} className="text-[#888885] hover:text-white text-[14px] font-medium transition-colors duration-200">
                      Leistungen
                    </button>
                  </li>
                  <li>
                    <button onClick={() => scrollTo("#ueber-uns")} className="text-[#888885] hover:text-white text-[14px] font-medium transition-colors duration-200">
                      Über uns
                    </button>
                  </li>
                  <li>
                    <button onClick={() => scrollTo("#prozess")} className="text-[#888885] hover:text-white text-[14px] font-medium transition-colors duration-200">
                      Prozess
                    </button>
                  </li>
                  <li>
                    <button onClick={() => scrollTo("#kontakt")} className="text-[#888885] hover:text-white text-[14px] font-medium transition-colors duration-200">
                      Kontakt
                    </button>
                  </li>
                </>
              )}
              {!isHome && navLinks.map(item => (
                <li key={item.h}>
                  <Link href={item.h} className="text-[#888885] hover:text-white text-[14px] font-medium transition-colors duration-200">
                    {item.l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] font-bold tracking-[0.35em] uppercase text-white/40 mb-5">Kontakt</p>
            <div className="space-y-4">
              <div>
                <div className="text-[10px] text-white/30 uppercase tracking-widest mb-1">Telefon</div>
                <a href="tel:072318399" className="text-[#888885] hover:text-white text-[14px] font-medium transition-colors">07231-8399</a>
              </div>
              <div>
                <div className="text-[10px] text-white/30 uppercase tracking-widest mb-1">E-Mail</div>
                <a href="mailto:info@fritztech.de" className="text-[#888885] hover:text-white text-[14px] font-medium transition-colors">info@fritztech.de</a>
              </div>
              <div>
                <div className="text-[10px] text-white/30 uppercase tracking-widest mb-1">Adresse</div>
                <span className="text-[#888885] text-[14px] font-medium">Ulmer Str. 5<br />75179 Pforzheim</span>
              </div>
              <div>
                <div className="text-[10px] text-white/30 uppercase tracking-widest mb-1">Öffnungszeiten</div>
                <span className="text-[#888885] text-[13px]">Mo – Fr: 07:00 – 17:00</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.06] py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-[#444441] text-[12px]">
            © {new Date().getFullYear()} Kurt Fritz GmbH & Co. KG – Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-5">
            {legalLinks.map(l => (
              <Link key={l.h} href={l.h} className="text-[#444441] hover:text-[#888885] text-[12px] transition-colors">
                {l.l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
