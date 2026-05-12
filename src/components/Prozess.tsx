"use client";

import { useRef, useEffect, useState } from "react";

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

const steps = [
  { n: "01", title: "Anfrage & Analyse",                body: "Sie schildern uns Ihr Vorhaben – mit Zeichnung, Skizze oder Idee. Wir analysieren Machbarkeit und Anforderungen mit ehrlichem Blick." },
  { n: "02", title: "Konzept & Angebot",                body: "Wir erarbeiten ein technisches Konzept und legen ein vollständig transparentes Angebot vor. Keine versteckten Kosten." },
  { n: "03", title: "Konstruktion & Programmierung",    body: "Unsere Ingenieure konstruieren in CAD, erstellen CNC-Programme mit Simulation – bis jedes Detail auf Punkt sitzt." },
  { n: "04", title: "Fertigung & Qualitätsprüfung",     body: "In Pforzheim wird gefertigt und vermessen. Erst wenn alle Toleranzen stimmen, verlässt das Teil unser Haus." },
  { n: "05", title: "Lieferung & Support",              body: "Pünktliche Lieferung, vollständige Dokumentation und ein Ansprechpartner, der auch danach für Sie da ist." },
];

export default function Prozess() {
  const ref = useRef<HTMLElement>(null);
  const v   = useInView(ref as React.RefObject<HTMLElement>);

  return (
    <section id="prozess" ref={ref} className="bg-[#0D0D0D] py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-14">
          <div style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(24px)", transition: "opacity .7s, transform .7s cubic-bezier(.16,1,.3,1)" }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 bg-[#D0021B] shrink-0" />
              <span className="text-[11px] font-bold tracking-[0.35em] uppercase text-[#D0021B]">Unser Prozess</span>
            </div>
            <h2 className="font-black text-white leading-[1.1] tracking-[-0.02em]" style={{ fontSize: "clamp(28px,3.5vw,46px)" }}>
              Wie wir arbeiten –<br />Schritt für Schritt.
            </h2>
          </div>
          <div className="flex items-end" style={{ opacity: v ? 1 : 0, transition: "opacity .7s .12s" }}>
            <p className="text-[#888885] text-[15px] leading-[1.75]">
              Von der ersten Anfrage bis zur Lieferung begleiten wir Sie persönlich.
              Klare Kommunikation, keine Überraschungen, kein Qualitätskompromiss.
            </p>
          </div>
        </div>

        {/* Steps grid: 3 + 2 + CTA */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "rgba(255,255,255,0.07)" }}>
          {steps.map((s, i) => (
            <div
              key={s.n}
              className="bg-[#0D0D0D] p-8 group hover:bg-[#D0021B] transition-colors duration-300"
              style={{
                opacity: v ? 1 : 0,
                transform: v ? "none" : "translateY(24px)",
                transition: `opacity .6s ${.08 + i * .09}s, transform .6s ${.08 + i * .09}s cubic-bezier(.16,1,.3,1), background-color .3s`,
              }}
            >
              <div className="text-[48px] font-black leading-none mb-5 transition-colors duration-300"
                style={{ color: "rgba(255,255,255,0.07)" }}
              >
                {s.n}
              </div>
              <h3 className="font-black text-white text-[16px] mb-3 leading-snug">{s.title}</h3>
              <p className="text-[#888885] group-hover:text-white/75 text-[13px] leading-[1.7] transition-colors duration-300">{s.body}</p>
            </div>
          ))}

          {/* CTA card */}
          <div
            className="bg-[#D0021B] p-8 flex flex-col justify-between"
            style={{ opacity: v ? 1 : 0, transition: "opacity .6s .55s" }}
          >
            <div>
              <div className="text-[48px] font-black text-white/20 leading-none mb-5">→</div>
              <h3 className="font-black text-white text-[18px] mb-3 leading-snug">Bereit für Ihr Projekt?</h3>
              <p className="text-white/70 text-[13px] leading-[1.7]">
                Wir antworten innerhalb von 24 Stunden und besprechen alles persönlich mit Ihnen.
              </p>
            </div>
            <button
              onClick={() => document.querySelector("#kontakt")?.scrollIntoView({ behavior: "smooth" })}
              className="mt-8 w-full bg-white text-[#D0021B] hover:bg-[#0D0D0D] hover:text-white font-black text-[12px] uppercase tracking-[0.15em] py-3.5 transition-colors duration-200"
            >
              Jetzt anfragen
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
