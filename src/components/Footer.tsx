"use client";

import Link from "next/link";

const cols = [
  {
    head: "Unternehmen",
    links: [
      { l: "Leistungen", h: "/leistungen" },
      { l: "Über uns",   h: "/ueber-uns"  },
      { l: "Kontakt",    h: "/kontakt"    },
    ],
  },
  {
    head: "Leistungen",
    links: [
      { l: "CAD/CAM",         h: "/leistungen" },
      { l: "Vorrichtungen",   h: "/leistungen" },
      { l: "Sondermaschinen", h: "/leistungen" },
    ],
  },
];

export default function Footer() {
  const openCookies = () => window.dispatchEvent(new CustomEvent("kf-consent-open"));

  return (
    <footer className="relative bg-[#0A0A0A] border-t border-white/[0.07] overflow-hidden">

      {/* Full-width faded wordmark behind everything */}
      <div className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-0">
        <svg viewBox="0 0 1200 300" className="w-full block" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs>
            <linearGradient id="fritzFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.10" />
              <stop offset="55%"  stopColor="#ffffff" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <text
            x="600" y="234" textAnchor="middle"
            textLength="1180" lengthAdjust="spacingAndGlyphs"
            fontWeight="900" fontSize="300" fill="url(#fritzFill)"
            style={{ fontFamily: "inherit", letterSpacing: "-0.02em" }}
          >
            FRITZ
          </text>
        </svg>
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 lg:px-10">

        {/* Columns */}
        <div className="pt-16 lg:pt-20 pb-20 lg:pb-24">

        <div className="grid grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.3fr] gap-y-12 gap-x-8 lg:gap-x-12">

          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <p className="text-[10px] font-bold tracking-[0.32em] uppercase text-white/35 mb-5">Kurt Fritz GmbH</p>
            <p className="text-white/45 text-[14px] leading-[1.8] max-w-[290px] mb-6">
              CAD/CAM, Vorrichtungen und Sondermaschinen – seit über 40 Jahren Ihr
              Partner für Präzision, die überzeugt.
            </p>
            <span className="inline-block border border-[#C41230] text-[#C41230] text-[10px] font-black uppercase tracking-[0.2em] rounded-full px-4 py-1.5">
              Made in Germany · Seit 1980
            </span>
          </div>

          {/* Link columns */}
          {cols.map(col => (
            <div key={col.head}>
              <p className="text-[10px] font-bold tracking-[0.32em] uppercase text-white/35 mb-5">{col.head}</p>
              <ul className="space-y-3">
                {col.links.map(item => (
                  <li key={item.l}>
                    <Link href={item.h} className="text-white/55 hover:text-white text-[14px] font-medium transition-colors duration-200">
                      {item.l}
                    </Link>
                  </li>
                ))}
              </ul>
              {col.head === "Leistungen" && (
                <>
                  <p className="text-[10px] font-bold tracking-[0.32em] uppercase text-white/35 mt-8 mb-5">Rechtliches</p>
                  <ul className="space-y-3">
                    <li><Link href="/impressum" className="text-white/55 hover:text-white text-[14px] font-medium transition-colors">Impressum</Link></li>
                    <li><Link href="/datenschutz" className="text-white/55 hover:text-white text-[14px] font-medium transition-colors">Datenschutz</Link></li>
                  </ul>
                </>
              )}
            </div>
          ))}

          {/* Contact */}
          <div className="col-span-2 lg:col-span-1">
            <p className="text-[10px] font-bold tracking-[0.32em] uppercase text-white/35 mb-5">Kontakt</p>
            <div className="space-y-4">
              <a href="mailto:info@fritztech.de" className="block text-white/55 hover:text-white text-[14px] font-medium transition-colors">info@fritztech.de</a>
              <a href="tel:072318399" className="block text-white/55 hover:text-white text-[14px] font-medium transition-colors">07231-8399</a>
              <p className="text-white/45 text-[13px] leading-relaxed">
                Ulmer Str. 5<br />75179 Pforzheim
              </p>
              <p className="text-white/35 text-[13px]">Mo – Fr: 07:00 – 17:00</p>
            </div>
          </div>
        </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.07] py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/35 text-[12px] text-center sm:text-left">
            © {new Date().getFullYear()} Kurt Fritz GmbH & Co. KG · Webdesign:{" "}
            <a
              href="https://www.jragencyservices.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/55 hover:text-[#C41230] font-semibold transition-colors"
            >
              JR Agency Services
            </a>
          </p>
          <div className="flex items-center gap-5">
            <button
              onClick={openCookies}
              className="text-white/35 hover:text-white/70 text-[11px] font-medium transition-colors"
            >
              Cookie-Einstellungen
            </button>
            <p className="text-white/35 text-[11px] font-bold uppercase tracking-[0.2em]">
              Pforzheim · Made in Germany
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
