"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } }, { threshold: 0.05 });
    obs.observe(el); return () => obs.disconnect();
  }, [ref]);
  return v;
}

const services = [
  {
    index: "01",
    title: "CAD/CAM",
    sub:   "Digitale Fertigung",
    desc:  "Von der Konstruktion bis zum fertigen CNC-Programm – wir übersetzen Ihre Anforderungen in präzise Fertigungsstrategien, die Zeit sparen und Toleranzen einhalten, die andere nicht für möglich halten.",
    img:   "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=75&auto=format&fit=crop",
    points: ["3D-Konstruktion & Bauteilentwicklung", "CNC-Programmerstellung", "Simulationsgestützte Prüfung", "Werkzeugoptimierung"],
    href: "/leistungen",
  },
  {
    index: "02",
    title: "Vorrichtungen",
    sub:   "Spann- & Prüfmittel",
    desc:  "Individuelle Spann-, Bohr- und Prüfvorrichtungen, exakt auf Ihre Fertigungsanforderungen abgestimmt – für reproduzierbar hohe Qualität in Serie und Einzelteil.",
    img:   "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&q=75&auto=format&fit=crop",
    points: ["Spannvorrichtungen (3- bis 5-Achs)", "Bohr- & Fräsvorrichtungen", "Prüf- & Messvorrichtungen", "Montage- und Schweißvorrichtungen"],
    href: "/leistungen",
  },
  {
    index: "03",
    title: "Sondermaschinen",
    sub:   "Maßgeschneiderte Anlagen",
    desc:  "Wenn Standard-Lösungen nicht reichen, entwickeln wir Ihre Sondermaschine – von der ersten Skizze bis zur Inbetriebnahme. Komplex, zuverlässig, auf den Punkt.",
    img:   "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=75&auto=format&fit=crop",
    points: ["Konzeption & Engineering", "Mechanische Fertigung in-house", "SPS/CNC-Automatisierung", "Inbetriebnahme & Service"],
    href: "/leistungen",
  },
];

export default function Leistungen() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref as React.RefObject<HTMLElement>);

  return (
    <section id="leistungen" ref={ref} className="bg-[#F7F7F5] py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.7s, transform 0.7s cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-block w-2 h-2 bg-[#D0021B]" />
              <span className="text-[11px] font-bold tracking-[0.35em] uppercase text-[#D0021B]">Kernkompetenzen</span>
            </div>
            <h2 className="font-black text-[#0D0D0D] leading-[1.1] tracking-[-0.02em]" style={{ fontSize: "clamp(28px,3.5vw,46px)" }}>
              Drei Leistungen. Ein Partner.
            </h2>
          </div>
          <Link
            href="/leistungen"
            className="hidden lg:flex items-center gap-2 text-[13px] font-bold uppercase tracking-wide text-[#D0021B] hover:gap-4 transition-all duration-200"
            style={{ opacity: inView ? 1 : 0, transition: "opacity 0.7s 0.15s, gap 0.2s" }}
          >
            Alle Leistungen
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Link
              key={s.index}
              href={s.href}
              className="group bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(28px)",
                transition: `opacity 0.7s ${0.1 + i * 0.12}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${0.1 + i * 0.12}s`,
              }}
            >
              {/* Photo */}
              <div className="relative h-56 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute top-4 left-5">
                  <span className="text-[11px] font-black text-white bg-[#D0021B] px-2.5 py-1">{s.index}</span>
                </div>
                <div className="absolute bottom-4 left-5">
                  <span className="text-white text-[11px] font-bold uppercase tracking-[0.2em] opacity-70">{s.sub}</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-[22px] font-black text-[#0D0D0D] mb-3 tracking-[-0.01em] group-hover:text-[#D0021B] transition-colors duration-300">{s.title}</h3>
                <p className="text-[#888885] text-[14px] leading-[1.7] mb-5 flex-1">{s.desc}</p>
                <ul className="space-y-2 border-t border-gray-100 pt-4 mb-4">
                  {s.points.map(p => (
                    <li key={p} className="flex items-center gap-2 text-[13px] text-[#444441] font-medium">
                      <span className="w-1 h-1 bg-[#D0021B] rounded-full shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA row */}
              <div className="border-t border-gray-100 px-6 py-4 flex items-center justify-between">
                <span className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wide text-[#D0021B] group-hover:gap-3 transition-all duration-200">
                  Mehr erfahren
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
