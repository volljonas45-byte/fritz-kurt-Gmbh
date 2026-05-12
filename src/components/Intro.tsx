"use client";

import { useRef, useEffect, useState } from "react";

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } },
      { threshold: 0.08 }
    );
    obs.observe(el); return () => obs.disconnect();
  }, [ref]);
  return v;
}

const pillars = [
  {
    title: "Termintreu",
    desc:  "Liefertermine sind bei uns Versprechen, keine Empfehlungen.",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Präzise",
    desc:  "Engste Toleranzen, sorgfältig geprüft – jedes Mal, ohne Ausnahme.",
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Skalierbar",
    desc:  "Einzelstück oder Serie – unsere Prozesse passen sich Ihnen an.",
    icon: "M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4",
  },
  {
    title: "Verlässlich",
    desc:  "Über 40 Jahre Industrie-Erfahrung. Kunden, die seit Jahrzehnten wiederkommen.",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
];

const checks = [
  "Zufriedenheitsgarantie",
  "Professionell & qualifiziert",
  "Präzise Testprozesse",
  "Kompromisslose Qualität",
];

export default function Intro() {
  const ref = useRef<HTMLElement>(null);
  const v   = useInView(ref as React.RefObject<HTMLElement>);

  return (
    <section ref={ref} className="bg-white py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">

        {/* ── Top two-column ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-16 lg:mb-20 items-start">

          {/* Left */}
          <div style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(24px)", transition: "opacity .7s, transform .7s cubic-bezier(.16,1,.3,1)" }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 bg-[#D0021B] shrink-0" />
              <span className="text-[11px] font-bold tracking-[0.35em] uppercase text-[#D0021B]">Was wir liefern</span>
            </div>
            <h2 className="font-black text-[#0D0D0D] leading-[1.1] tracking-[-0.02em]" style={{ fontSize: "clamp(26px,3.2vw,44px)" }}>
              Führendes Präzisionsunternehmen aus Pforzheim – seit über 40 Jahren.
            </h2>
          </div>

          {/* Right */}
          <div style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(24px)", transition: "opacity .7s .1s, transform .7s .1s cubic-bezier(.16,1,.3,1)" }}>
            <p className="text-[#888885] text-[15px] leading-[1.8] mb-6">
              CAD/CAM-Entwicklung, Vorrichtungsbau und Sondermaschinen aus einem Haus –
              abgestimmt auf Ihre Anforderungen, entwickelt von Ingenieuren mit
              jahrzehntelanger Erfahrung.
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              {checks.map(c => (
                <div key={c} className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#D0021B] flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
                      <path d="M2 6l2.5 2.5L10 3.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="text-[13px] text-[#444441] font-medium">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── 4 Pillars ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: "#EFEFED" }}>
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className="bg-white py-10 px-8 group hover:bg-[#0D0D0D] transition-colors duration-300"
              style={{
                opacity: v ? 1 : 0,
                transform: v ? "none" : "translateY(20px)",
                transition: `opacity .6s ${.15 + i * .08}s, transform .6s ${.15 + i * .08}s cubic-bezier(.16,1,.3,1), background-color .3s`,
              }}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-full bg-[#D0021B]/10 group-hover:bg-[#D0021B] flex items-center justify-center mb-6 transition-colors duration-300">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 text-[#D0021B] group-hover:text-white transition-colors duration-300"
                >
                  <path d={p.icon} />
                </svg>
              </div>
              <h3 className="font-black text-[#0D0D0D] group-hover:text-white text-[17px] mb-2 transition-colors duration-300">{p.title}</h3>
              <p className="text-[#888885] group-hover:text-white/60 text-[13px] leading-[1.65] transition-colors duration-300">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
