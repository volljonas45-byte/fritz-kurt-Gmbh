"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { asset } from "@/lib/asset";

export default function Hero() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 60);
    return () => clearTimeout(t);
  }, []);

  const r = (delay: number) => ({
    opacity: ready ? 1 : 0,
    transform: ready ? "none" : "translateY(26px)",
    transition: `opacity .9s ${delay}s cubic-bezier(.16,1,.3,1), transform .9s ${delay}s cubic-bezier(.16,1,.3,1)`,
  });

  return (
    <section id="hero" className="relative overflow-hidden bg-[#F5F5F3]" style={{ minHeight: "100svh" }}>
      {/* soft red glow, top-right */}
      <div
        className="pointer-events-none absolute -right-[8%] -top-[12%] w-[55vw] h-[55vw] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(196,18,48,0.10) 0%, transparent 62%)" }}
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 lg:px-10 min-h-[100svh] grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-14 items-center pt-32 lg:pt-28 pb-16">

        {/* Left: copy */}
        <div>
          <div className="eyebrow mb-8" style={r(0.15)}>
            Pforzheim · Made in Germany · Seit 1980
          </div>

          <h1
            className="display text-[#0A0A0A]"
            style={{ fontSize: "clamp(50px, 8.5vw, 118px)", ...r(0.25) }}
          >
            Präzision<br />
            aus gutem<br />
            <span className="text-[#C41230]">Haus.</span>
          </h1>

          <p
            className="mt-8 text-[16px] lg:text-[18px] text-[#0A0A0A]/60 leading-[1.8] max-w-[440px]"
            style={r(0.42)}
          >
            Die Kurt Fritz GmbH entwickelt und fertigt CAD/CAM-Lösungen,
            individuelle Vorrichtungen und komplexe Sondermaschinen.
            Über 40 Jahre Ingenieurskunst — gefertigt in Pforzheim.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4" style={r(0.55)}>
            <Link href="/kontakt" className="btn-pill btn-red">
              Projekt anfragen
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link href="/leistungen" className="btn-pill btn-ghost-dark">
              Leistungen
            </Link>
          </div>
        </div>

        {/* Right: real workshop photo */}
        <div className="relative lg:-mr-2 xl:-mr-12" style={r(0.35)}>
          <div className="relative overflow-hidden rounded-[28px] shadow-[0_34px_90px_-28px_rgba(10,10,10,0.42)]" style={{ aspectRatio: "4/3.35" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/images/sondermaschinen.jpg")}
              alt="Präzisions-Sondermaschine der Kurt Fritz GmbH – Montage- und Prüfanlage"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[28px]" />
          </div>

          {/* Floating stat badge */}
          <div className="absolute -bottom-6 -left-3 lg:-left-7 bg-[#C41230] text-white rounded-2xl px-7 py-6 shadow-[0_20px_40px_-15px_rgba(196,18,48,0.6)]">
            <div className="display leading-none" style={{ fontSize: "46px" }}>
              40<span style={{ fontSize: "30px" }}>+</span>
            </div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] mt-1 opacity-90 leading-tight">
              Jahre<br />Präzision
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
