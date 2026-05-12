"use client";

import { useEffect, useState } from "react";

function useCounter(target: number, duration = 1800, active = false) {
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

export default function Hero() {
  const [ready, setReady] = useState(false);
  const [count, setCount] = useState(false);

  const c0 = useCounter(40,  1800, count);
  const c1 = useCounter(100, 1600, count);
  const c2 = useCounter(3,   1200, count);

  useEffect(() => {
    const t1 = setTimeout(() => setReady(true), 80);
    const t2 = setTimeout(() => setCount(true), 700);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const go = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="relative flex flex-col" style={{ minHeight: "100svh", background: "#0D0D0D" }}>

      {/* Background photo */}
      <div className="absolute inset-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&q=80&auto=format&fit=crop"
          alt=""
          aria-hidden
          className="w-full h-full object-cover"
          style={{ opacity: 0.38 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg,rgba(13,13,13,0.93) 0%,rgba(13,13,13,0.60) 55%,rgba(13,13,13,0.25) 100%)",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0D0D0D] to-transparent" />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-[1320px] mx-auto px-6 lg:px-10 py-32 lg:py-40">
          <div className="max-w-[680px]">

            {/* Eyebrow */}
            <div
              className="flex items-center gap-3 mb-7"
              style={{
                opacity: ready ? 1 : 0,
                transform: ready ? "none" : "translateY(12px)",
                transition: "opacity .6s .2s, transform .6s .2s",
              }}
            >
              <span className="w-2 h-2 bg-[#D0021B] shrink-0" />
              <span className="text-[11px] font-bold tracking-[0.32em] uppercase text-white/55">
                CAD/CAM · Vorrichtungen · Sondermaschinen
              </span>
            </div>

            {/* H1 */}
            <h1
              className="font-black text-white leading-[1.02] tracking-[-0.025em] mb-7"
              style={{
                fontSize: "clamp(44px, 5.8vw, 88px)",
                opacity: ready ? 1 : 0,
                transform: ready ? "none" : "translateY(24px)",
                transition: "opacity .8s .35s, transform .8s .35s",
              }}
            >
              Weltklasse-<br />Präzision.<br />
              <span className="text-[#D0021B]">Made in Germany.</span>
            </h1>

            {/* Body */}
            <p
              className="text-white/60 leading-[1.75] mb-10"
              style={{
                fontSize: "clamp(15px, 1.4vw, 18px)",
                maxWidth: 480,
                opacity: ready ? 1 : 0,
                transform: ready ? "none" : "translateY(16px)",
                transition: "opacity .7s .55s, transform .7s .55s",
              }}
            >
              Seit über 40 Jahren sind wir der Partner der Industrie für
              CAD/CAM-Entwicklung, individuelle Vorrichtungen und komplexe
              Sondermaschinen – auf Pforzheimer Boden, mit Weltklasse-Qualität.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-wrap gap-4"
              style={{
                opacity: ready ? 1 : 0,
                transform: ready ? "none" : "translateY(12px)",
                transition: "opacity .7s .7s, transform .7s .7s",
              }}
            >
              <button
                onClick={() => go("#leistungen")}
                className="inline-flex items-center gap-2.5 bg-[#D0021B] hover:bg-[#a80016] text-white font-bold text-[13px] uppercase tracking-[0.14em] px-7 py-3.5 transition-colors duration-200"
              >
                Unsere Leistungen
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
              <button
                onClick={() => go("#kontakt")}
                className="inline-flex items-center gap-2.5 border border-white/30 hover:border-white text-white font-bold text-[13px] uppercase tracking-[0.14em] px-7 py-3.5 transition-colors duration-200 hover:bg-white/5"
              >
                Anfrage stellen
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats bar ── */}
      <div
        className="relative z-10"
        style={{ opacity: ready ? 1 : 0, transition: "opacity .8s 1s", borderTop: "1px solid rgba(255,255,255,0.10)" }}
      >
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-3" style={{ borderLeft: "1px solid rgba(255,255,255,0.0)" }}>
            {[
              { n: c0, s: "+",  label: "Jahre Erfahrung",  sub: "Gegründet 1980" },
              { n: c1, s: "%",  label: "Made in Germany",  sub: "Fertigung in Pforzheim" },
              { n: c2, s: "×",  label: "Kernkompetenzen",  sub: "CAD · Vorrichtungen · Sondermaschinen" },
            ].map((st, i) => (
              <div
                key={st.label}
                className="py-7 px-6 first:pl-0"
                style={{ borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.10)" : "none" }}
              >
                <div className="font-black text-white leading-none tabular-nums mb-1.5" style={{ fontSize: "clamp(28px,3.5vw,44px)" }}>
                  {st.n}<span className="text-[#D0021B]">{st.s}</span>
                </div>
                <div className="text-[12px] font-bold text-white/75 uppercase tracking-wide">{st.label}</div>
                <div className="text-[11px] text-white/30 mt-0.5">{st.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
