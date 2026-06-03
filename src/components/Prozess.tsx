"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } },
      { threshold: 0.06 }
    );
    obs.observe(el); return () => obs.disconnect();
  }, [ref]);
  return v;
}

const steps = [
  { n: "01", title: "Anfrage & Analyse",             body: "Sie schildern uns Ihr Vorhaben – mit Zeichnung, Skizze oder Idee. Wir analysieren Machbarkeit und Anforderungen mit ehrlichem Blick." },
  { n: "02", title: "Konzept & Angebot",             body: "Wir erarbeiten ein technisches Konzept und legen ein vollständig transparentes Angebot vor. Keine versteckten Kosten." },
  { n: "03", title: "Konstruktion & Programmierung", body: "Unsere Ingenieure konstruieren in CAD, erstellen CNC-Programme mit Simulation – bis jedes Detail auf den Punkt sitzt." },
  { n: "04", title: "Fertigung & Qualitätsprüfung",  body: "In Pforzheim wird gefertigt und vermessen. Erst wenn alle Toleranzen stimmen, verlässt das Teil unser Haus." },
  { n: "05", title: "Lieferung & Support",           body: "Pünktliche Lieferung, vollständige Dokumentation und ein Ansprechpartner, der auch danach für Sie da ist." },
];

export default function Prozess() {
  const ref = useRef<HTMLElement>(null);
  const v   = useInView(ref as React.RefObject<HTMLElement>);

  return (
    <section id="prozess" ref={ref} className="bg-white py-24 lg:py-32">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-end mb-14 lg:mb-20">
          <div style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(26px)", transition: "opacity .8s, transform .8s cubic-bezier(.16,1,.3,1)" }}>
            <div className="eyebrow mb-6" style={{ color: "#C41230" }}>Unser Prozess</div>
            <h2 className="display text-[#0A0A0A]" style={{ fontSize: "clamp(34px,5vw,68px)" }}>
              Wie wir<br />arbeiten.
            </h2>
          </div>
          <div className="lg:pb-3" style={{ opacity: v ? 1 : 0, transition: "opacity .8s .12s" }}>
            <p className="text-[#0A0A0A]/60 text-[16px] leading-[1.85] max-w-[460px]">
              Von der ersten Anfrage bis zur Lieferung begleiten wir Sie persönlich.
              Klare Kommunikation, keine Überraschungen, kein Qualitätskompromiss.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "rgba(10,10,10,0.10)" }}>
          {steps.map((s, i) => (
            <div
              key={s.n}
              className="bg-white p-9 lg:p-10 group hover:bg-[#C41230] transition-colors duration-300"
              style={{
                opacity: v ? 1 : 0,
                transform: v ? "none" : "translateY(24px)",
                transition: `opacity .6s ${.08 + i * .09}s, transform .6s ${.08 + i * .09}s cubic-bezier(.16,1,.3,1), background-color .3s`,
              }}
            >
              <div className="display leading-none mb-6 transition-colors duration-300" style={{ fontSize: "56px", color: "rgba(10,10,10,0.12)" }}>
                <span className="group-hover:text-white/40 transition-colors duration-300">{s.n}</span>
              </div>
              <h3 className="font-black text-[#0A0A0A] group-hover:text-white text-[17px] mb-3 leading-snug uppercase tracking-tight transition-colors duration-300">{s.title}</h3>
              <p className="text-[#0A0A0A]/55 group-hover:text-white/85 text-[13px] leading-[1.7] transition-colors duration-300">{s.body}</p>
            </div>
          ))}

          {/* CTA card */}
          <div
            className="bg-[#C41230] p-9 lg:p-10 flex flex-col justify-between"
            style={{ opacity: v ? 1 : 0, transition: "opacity .6s .55s" }}
          >
            <div>
              <div className="display text-white/25 leading-none mb-6" style={{ fontSize: "56px" }}>→</div>
              <h3 className="font-black text-white text-[20px] mb-3 leading-snug uppercase tracking-tight">Bereit für Ihr Projekt?</h3>
              <p className="text-white/75 text-[13px] leading-[1.7]">
                Wir antworten innerhalb von 24 Stunden und besprechen alles persönlich mit Ihnen.
              </p>
            </div>
            <Link
              href="/kontakt"
              className="mt-8 btn-pill bg-white text-[#C41230] hover:bg-[#0A0A0A] hover:text-white w-full justify-center"
            >
              Jetzt anfragen
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
