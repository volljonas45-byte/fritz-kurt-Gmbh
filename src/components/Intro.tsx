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

export default function Intro() {
  const ref = useRef<HTMLElement>(null);
  const v   = useInView(ref as React.RefObject<HTMLElement>);

  return (
    <section ref={ref} className="bg-white py-24 lg:py-32">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">

        {/* Top */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 mb-16 lg:mb-24 items-end">
          <div style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(26px)", transition: "opacity .8s, transform .8s cubic-bezier(.16,1,.3,1)" }}>
            <div className="eyebrow mb-6" style={{ color: "#C41230" }}>Was wir liefern</div>
            <h2 className="display text-[#0A0A0A]" style={{ fontSize: "clamp(34px,5vw,68px)" }}>
              Präzision bis<br />ins Detail.
            </h2>
          </div>
          <div style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(26px)", transition: "opacity .8s .12s, transform .8s .12s cubic-bezier(.16,1,.3,1)" }}>
            <p className="text-[#0A0A0A]/60 text-[16px] leading-[1.85] max-w-[460px]">
              CAD/CAM-Entwicklung, Vorrichtungsbau und Sondermaschinen aus einem Haus –
              abgestimmt auf Ihre Anforderungen, entwickelt von Ingenieuren mit
              jahrzehntelanger Erfahrung. Qualität, die sich nicht erklärt, sondern zeigt.
            </p>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: "rgba(10,10,10,0.10)" }}>
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className="bg-white p-9 lg:p-10 group hover:bg-[#C41230] transition-colors duration-300"
              style={{
                opacity: v ? 1 : 0,
                transform: v ? "none" : "translateY(22px)",
                transition: `opacity .6s ${.15 + i * .08}s, transform .6s ${.15 + i * .08}s cubic-bezier(.16,1,.3,1), background-color .3s`,
              }}
            >
              <svg
                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}
                strokeLinecap="round" strokeLinejoin="round"
                className="w-8 h-8 text-[#C41230] group-hover:text-white mb-8 transition-colors duration-300"
              >
                <path d={p.icon} />
              </svg>
              <h3 className="font-black text-[#0A0A0A] group-hover:text-white text-[19px] mb-3 uppercase tracking-tight transition-colors duration-300">{p.title}</h3>
              <p className="text-[#0A0A0A]/55 group-hover:text-white/85 text-[13px] leading-[1.7] transition-colors duration-300">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
