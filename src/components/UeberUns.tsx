"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } },
      { threshold: 0.07 }
    );
    obs.observe(el); return () => obs.disconnect();
  }, [ref]);
  return v;
}

const checks = [
  "Über 40 Jahre Erfahrung in der Präzisionstechnik",
  "Familiengeführt – persönliche Verantwortung",
  "100 % Fertigung in Deutschland, Standort Pforzheim",
  "Kunden aus Automotive, Medizintechnik, Maschinenbau",
  "Kürzeste Reaktionszeiten – direkte Ansprechpartner",
  "Modernste CAD/CAM-Software und CNC-Technologie",
];

export default function UeberUns() {
  const ref = useRef<HTMLElement>(null);
  const v   = useInView(ref as React.RefObject<HTMLElement>);

  return (
    <section id="ueber-uns" ref={ref} className="bg-white py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left photo */}
          <div
            className="relative"
            style={{
              opacity: v ? 1 : 0,
              transform: v ? "none" : "translateX(-24px)",
              transition: "opacity .8s, transform .8s cubic-bezier(.16,1,.3,1)",
            }}
          >
            <div className="overflow-hidden" style={{ aspectRatio: "4/5" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=900&q=80&auto=format&fit=crop"
                alt="Präzisionsfertigung bei Kurt Fritz"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Red badge */}
            <div
              className="absolute bottom-8 right-0 translate-x-4 bg-[#D0021B] text-white p-6 shadow-2xl"
              style={{ minWidth: 120 }}
            >
              <div className="text-[40px] font-black leading-none">40<span className="text-[28px]">+</span></div>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] mt-1 opacity-80 leading-tight">
                Jahre<br />Erfahrung
              </div>
            </div>
          </div>

          {/* Right content */}
          <div
            style={{
              opacity: v ? 1 : 0,
              transform: v ? "none" : "translateX(24px)",
              transition: "opacity .8s .14s, transform .8s .14s cubic-bezier(.16,1,.3,1)",
            }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 bg-[#D0021B] shrink-0" />
              <span className="text-[11px] font-bold tracking-[0.35em] uppercase text-[#D0021B]">Über uns</span>
            </div>

            <h2 className="font-black text-[#0D0D0D] leading-[1.15] tracking-[-0.02em] mb-5" style={{ fontSize: "clamp(26px,3vw,40px)" }}>
              Führendes Unternehmen für Präzisionstechnik im Herzen Baden-Württembergs.
            </h2>

            <p className="text-[#888885] text-[15px] leading-[1.8] mb-4">
              Die Kurt Fritz GmbH & Co. KG ist seit 1980 Ihr verlässlicher Partner für anspruchsvolle
              Fertigungsaufgaben. Wir stehen für Qualität, die sich nicht erklärt – sie zeigt sich.
              In jedem Bauteil, das unser Haus verlässt.
            </p>
            <p className="text-[#888885] text-[15px] leading-[1.8] mb-8">
              Unser familiengeführtes Unternehmen verbindet Jahrzehnte handwerklicher Erfahrung mit
              modernster Technologie – für Lösungen, die präzise, wirtschaftlich und dauerhaft sind.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {checks.map(c => (
                <li key={c} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#D0021B] flex items-center justify-center shrink-0 mt-0.5">
                    <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
                      <path d="M2 6l2.5 2.5L10 3.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="text-[13px] text-[#444441] font-medium leading-snug">{c}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => document.querySelector("#kontakt")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-3 bg-[#0D0D0D] hover:bg-[#D0021B] text-white font-bold text-[12px] uppercase tracking-[0.15em] px-7 py-3.5 transition-colors duration-300"
              >
                Anfrage stellen
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
              <Link
                href="/ueber-uns"
                className="inline-flex items-center gap-3 border border-[#0D0D0D] hover:border-[#D0021B] hover:text-[#D0021B] text-[#0D0D0D] font-bold text-[12px] uppercase tracking-[0.15em] px-7 py-3.5 transition-colors duration-300"
              >
                Mehr über uns
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
