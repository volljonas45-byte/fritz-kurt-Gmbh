"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el); return () => obs.disconnect();
  }, [ref]);
  return v;
}

function useCounter(target: number, duration = 1600, active = false) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    let t0: number | null = null;
    const tick = (ts: number) => {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / duration, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration, active]);
  return n;
}

const checks = [
  "Über 40 Jahre Erfahrung in der Präzisionstechnik",
  "Familiengeführt – persönliche Verantwortung",
  "100 % Fertigung in Deutschland, Standort Pforzheim",
  "Kunden aus Automotive, Medizintechnik & Maschinenbau",
];

export default function UeberUns() {
  const ref = useRef<HTMLElement>(null);
  const v   = useInView(ref as React.RefObject<HTMLElement>);

  const c0 = useCounter(40, 1600, v);
  const c1 = useCounter(80, 1700, v);
  const c2 = useCounter(100, 1800, v);

  return (
    <section id="ueber-uns" ref={ref} className="relative bg-[#F5F5F3] py-24 lg:py-32 overflow-hidden">

      {/* Ghost word */}
      <div className="pointer-events-none absolute -top-4 lg:-top-10 right-0 select-none">
        <span className="ghost display block leading-none" style={{ fontSize: "clamp(80px,18vw,300px)" }}>
          1980
        </span>
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">

          {/* Left */}
          <div style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(26px)", transition: "opacity .8s, transform .8s cubic-bezier(.16,1,.3,1)" }}>
            <div className="eyebrow mb-6" style={{ color: "#C41230" }}>Über das Unternehmen</div>
            <h2 className="display text-[#0A0A0A] mb-8" style={{ fontSize: "clamp(34px,4.6vw,64px)" }}>
              Über 40 Jahre<br />Präzision:<br /><span className="text-[#C41230]">aus gutem Haus.</span>
            </h2>
            <p className="text-[#0A0A0A]/60 text-[16px] leading-[1.85] max-w-[480px]">
              Die Kurt Fritz GmbH & Co. KG ist seit 1980 Ihr verlässlicher Partner für
              anspruchsvolle Fertigungsaufgaben. Unser familiengeführtes Unternehmen verbindet
              Jahrzehnte handwerklicher Erfahrung mit modernster Technologie – für Lösungen,
              die präzise, wirtschaftlich und dauerhaft sind.
            </p>
          </div>

          {/* Right */}
          <div
            className="lg:pt-4"
            style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(26px)", transition: "opacity .8s .14s, transform .8s .14s cubic-bezier(.16,1,.3,1)" }}
          >
            <ul className="space-y-4 mb-12">
              {checks.map(c => (
                <li key={c} className="flex items-start gap-4 border-b border-[#0A0A0A]/[0.10] pb-4">
                  <span className="w-5 h-5 rounded-full bg-[#C41230] flex items-center justify-center shrink-0 mt-0.5">
                    <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
                      <path d="M2 6l2.5 2.5L10 3.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="text-[14px] text-[#0A0A0A]/75 font-medium leading-snug">{c}</span>
                </li>
              ))}
            </ul>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-10">
              {[
                { n: c0, s: "+",  l: "Jahre Erfahrung" },
                { n: c1, s: "+",  l: "Sondermaschinen" },
                { n: c2, s: "%",  l: "Made in Germany" },
              ].map(st => (
                <div key={st.l}>
                  <div className="display text-[#0A0A0A] leading-none mb-2 tabular-nums" style={{ fontSize: "clamp(34px,4vw,52px)" }}>
                    {st.n}<span className="text-[#C41230]">{st.s}</span>
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0A0A0A]/45">{st.l}</div>
                </div>
              ))}
            </div>

            <Link href="/ueber-uns" className="btn-pill btn-red">
              Mehr über uns
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
