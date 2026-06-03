"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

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
    <section id="hero" className="relative overflow-hidden" style={{ background: "#0A0A0A", minHeight: "100svh" }}>
      {/* Background photo */}
      <div className="absolute inset-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1711199694531-e982a79ea381?q=80&w=1600&auto=format&fit=crop"
          alt=""
          aria-hidden
          className="w-full h-full object-cover"
          style={{ opacity: 0.5 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(10,10,10,0.96) 0%, rgba(10,10,10,0.78) 45%, rgba(10,10,10,0.45) 100%)",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-[45%] bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0A0A0A]/70 to-transparent" />
      </div>

      {/* subtle red glow */}
      <div
        className="pointer-events-none absolute -right-[10%] top-[10%] w-[60vw] h-[60vw] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(196,18,48,0.16) 0%, transparent 60%)" }}
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 lg:px-10 min-h-[100svh] flex flex-col justify-center pt-32 pb-16">

        {/* Eyebrow */}
        <div className="eyebrow mb-8" style={r(0.15)}>
          Pforzheim · Made in Germany · Seit 1980
        </div>

        {/* Headline */}
        <h1
          className="display text-white"
          style={{ fontSize: "clamp(54px, 11vw, 150px)", ...r(0.25) }}
        >
          Präzision<br />
          aus gutem<br />
          <span className="text-[#C41230]">Haus.</span>
        </h1>

        {/* CTA */}
        <div className="mt-10" style={r(0.45)}>
          <Link href="/kontakt" className="btn-pill btn-red">
            Projekt anfragen
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>

        {/* Supporting text, lower-right */}
        <div className="mt-16 lg:mt-24 lg:ml-auto lg:max-w-[420px]" style={r(0.6)}>
          <p className="text-[20px] lg:text-[24px] font-bold text-white leading-[1.3] mb-4 tracking-[-0.01em]">
            Maßgeschneiderte Fertigung,<br />kompromisslose Qualität.
          </p>
          <p className="text-[14px] text-white/50 leading-[1.8]">
            Die Kurt Fritz GmbH entwickelt und fertigt CAD/CAM-Lösungen,
            individuelle Vorrichtungen und komplexe Sondermaschinen.
            Über 40 Jahre Ingenieurskunst — gefertigt in Pforzheim.
          </p>
        </div>
      </div>
    </section>
  );
}
