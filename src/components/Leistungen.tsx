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
    desc:  "Von der Konstruktion bis zum fertigen CNC-Programm – wir übersetzen Ihre Anforderungen in präzise Fertigungsstrategien, die Toleranzen einhalten, die andere nicht für möglich halten.",
    img:   "https://images.unsplash.com/photo-1769149068959-b11392164add?w=900&q=75&auto=format&fit=crop",
    icon:  "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    href:  "/leistungen",
  },
  {
    index: "02",
    title: "Vorrichtungen",
    sub:   "Spann- & Prüfmittel",
    desc:  "Individuelle Spann-, Bohr- und Prüfvorrichtungen, exakt auf Ihre Fertigungsanforderungen abgestimmt – für reproduzierbar hohe Qualität in Serie und Einzelteil.",
    img:   "https://images.unsplash.com/photo-1562045289-8e02d9a3a61f?w=900&q=75&auto=format&fit=crop",
    icon:  "M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085",
    href:  "/leistungen",
  },
  {
    index: "03",
    title: "Sondermaschinen",
    sub:   "Maßgeschneiderte Anlagen",
    desc:  "Wenn Standard-Lösungen nicht reichen, entwickeln wir Ihre Sondermaschine – von der ersten Skizze bis zur Inbetriebnahme. Komplex, zuverlässig, auf den Punkt.",
    img:   "https://images.unsplash.com/photo-1711199694531-e982a79ea381?w=900&q=75&auto=format&fit=crop",
    icon:  "M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z",
    href:  "/leistungen",
  },
];

export default function Leistungen() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref as React.RefObject<HTMLElement>);

  return (
    <section id="leistungen" ref={ref} className="bg-[#F5F5F3] py-24 lg:py-32">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-end mb-14 lg:mb-20">
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "none" : "translateY(26px)",
              transition: "opacity .8s, transform .8s cubic-bezier(.16,1,.3,1)",
            }}
          >
            <div className="eyebrow mb-6" style={{ color: "#C41230" }}>Kernkompetenzen</div>
            <h2 className="display text-[#0A0A0A]" style={{ fontSize: "clamp(34px,5vw,68px)" }}>
              Drei Leistungen.<br />Ein Partner.
            </h2>
          </div>
          <div
            className="lg:pb-3 flex lg:justify-end"
            style={{ opacity: inView ? 1 : 0, transition: "opacity .8s .15s" }}
          >
            <Link href="/leistungen" className="btn-pill btn-ghost-dark">
              Alle Leistungen
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>

        {/* White cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Link
              key={s.index}
              href={s.href}
              className="group bg-white rounded-2xl overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1.5"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? undefined : "translateY(30px)",
                transition: `opacity .7s ${0.1 + i * 0.12}s, transform 0.3s cubic-bezier(0.16,1,0.3,1)`,
              }}
            >
              {/* Photo */}
              <div className="relative h-52 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute top-4 left-5 text-[12px] font-black text-white bg-[#C41230] rounded-full px-3 py-1">{s.index}</span>
                <div className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <path d={s.icon} />
                  </svg>
                </div>
              </div>

              {/* Body */}
              <div className="p-7 flex flex-col flex-1">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C41230] mb-2">{s.sub}</span>
                <h3 className="text-[24px] font-black text-[#0A0A0A] mb-3 tracking-[-0.02em] uppercase leading-none">{s.title}</h3>
                <p className="text-[#666] text-[14px] leading-[1.7] mb-6 flex-1">{s.desc}</p>
                <span className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#0A0A0A] group-hover:gap-3.5 group-hover:text-[#C41230] transition-all duration-200">
                  Mehr erfahren
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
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
