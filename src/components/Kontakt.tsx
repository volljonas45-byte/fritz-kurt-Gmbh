"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el); return () => obs.disconnect();
  }, [ref]);
  return v;
}

export default function Kontakt() {
  const ref = useRef<HTMLElement>(null);
  const v   = useInView(ref as React.RefObject<HTMLElement>);

  return (
    <section id="kontakt" ref={ref} className="bg-white py-28 lg:py-40">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left: big email */}
          <div
            className="text-center lg:text-left"
            style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(26px)", transition: "opacity .8s, transform .8s cubic-bezier(.16,1,.3,1)" }}
          >
            <div className="eyebrow mb-7 lg:!inline-flex" style={{ color: "#C41230" }}>Kontakt</div>
            <a
              href="mailto:info@fritztech.de"
              className="block font-black text-[#0A0A0A] hover:text-[#C41230] transition-colors duration-200 tracking-[-0.03em] break-words leading-none mb-5"
              style={{ fontSize: "clamp(28px,4.4vw,58px)" }}
            >
              info@fritztech.de
            </a>
            <a href="tel:072318399" className="text-[#0A0A0A]/50 hover:text-[#0A0A0A] text-[18px] font-semibold transition-colors">
              07231-8399
            </a>
          </div>

          {/* Right: copy + CTA */}
          <div
            className="lg:text-right"
            style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(26px)", transition: "opacity .8s .14s, transform .8s .14s cubic-bezier(.16,1,.3,1)" }}
          >
            <p className="text-[#0A0A0A]/60 text-[16px] leading-[1.85] mb-9 lg:ml-auto lg:max-w-[420px]">
              Schildern Sie uns Ihr Projekt und erfahren Sie, wie wir Ihre nächste
              Fertigungsaufgabe realisieren – persönlich, schnell und verbindlich.
              Wir antworten innerhalb von 24 Stunden.
            </p>
            <Link href="/kontakt" className="btn-pill btn-red">
              Anfrage stellen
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
