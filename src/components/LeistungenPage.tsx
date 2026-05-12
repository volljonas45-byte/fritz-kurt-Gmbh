"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import PageHero from "./shared/PageHero";

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } }, { threshold: 0.06 });
    obs.observe(el); return () => obs.disconnect();
  }, [ref]);
  return v;
}

const services = [
  {
    index: "01",
    title: "CAD/CAM",
    sub: "Digitale Fertigung",
    color: "#D0021B",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1000&q=80&auto=format&fit=crop",
    intro: "Von der ersten Konstruktionsidee bis zum fertigen CNC-Programm – wir übersetzen Ihre technischen Anforderungen in präzise Fertigungsstrategien. Mit modernster CAD/CAM-Software und CNC-Technologie erreichen wir Toleranzen, die andere für unmöglich halten.",
    details: [
      { label: "3D-Konstruktion", body: "Vollständige Bauteilentwicklung mit Solidworks und Mastercam – von der Skizze bis zum freigegebenen Modell." },
      { label: "CNC-Programmierung", body: "Simulationsgestützte Programmerstellung für 3- bis 5-Achsbearbeitung. Kollisionsfrei, optimiert, sofort fertigungsreif." },
      { label: "Werkzeugoptimierung", body: "Wir wählen Schnittdaten und Werkzeuge so, dass Standzeiten maximiert und Kosten minimiert werden." },
      { label: "Reverse Engineering", body: "Einmessen von Bauteilen und Rückführung in parametrische CAD-Modelle – für Ersatzteile ohne Originalzeichnung." },
    ],
    industries: ["Automotive", "Medizintechnik", "Maschinenbau", "Luft- & Raumfahrt"],
  },
  {
    index: "02",
    title: "Vorrichtungen",
    sub: "Spann- & Prüfmittel",
    color: "#D0021B",
    img: "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=1000&q=80&auto=format&fit=crop",
    intro: "Individuelle Spann-, Bohr- und Prüfvorrichtungen, exakt auf Ihre Fertigungsanforderungen abgestimmt. Für reproduzierbar hohe Qualität – ob Einzelteil oder Großserie.",
    details: [
      { label: "Spannvorrichtungen", body: "3- bis 5-Achs-Spanner, nullpunktgespannt oder palettiert – für maximale Wiederholgenauigkeit in der CNC-Fertigung." },
      { label: "Bohr- & Fräsvorrichtungen", body: "Führungsbohrungen, Anschläge und Gegenhalter – exakt auf Ihre Bearbeitungsstation abgestimmt." },
      { label: "Prüfmittel", body: "Lehren, Tastvorrichtungen und Prüflehren für 100 %-Kontrolle direkt am Arbeitsplatz – ohne teure Messmaschinen." },
      { label: "Montagevorrichtungen", body: "Schweiss- und Montagevorrichtungen, die Lagetoleranz sichern und Taktzeitvorgaben einhalten." },
    ],
    industries: ["Serienproduktion", "Einzelteilfertigung", "Prototypenbau", "Qualitätssicherung"],
  },
  {
    index: "03",
    title: "Sondermaschinen",
    sub: "Maßgeschneiderte Anlagen",
    color: "#D0021B",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&q=80&auto=format&fit=crop",
    intro: "Wenn Standard-Lösungen an ihre Grenzen stoßen, entwickeln wir Ihre Sondermaschine – von der Konzeptskizze bis zur CE-konformen Inbetriebnahme. Komplex, zuverlässig, auf den Punkt.",
    details: [
      { label: "Konzept & Engineering", body: "Technische Machbarkeitsstudie, Risikoanalyse und Lastenheft – bevor eine einzige Schraube gedreht wird." },
      { label: "Mechanische Fertigung", body: "Rahmen, Gehäuse, Achsen und Führungen in-house gefertigt – kurze Wege, volle Kontrolle über Qualität und Lieferzeit." },
      { label: "Automatisierung", body: "SPS-Programmierung (Siemens, Beckhoff), CNC-Steuerungen und Roboterintegration für vollautomatische Abläufe." },
      { label: "Inbetriebnahme & Service", body: "Aufbau, Einfahren und Schulung beim Kunden – plus Wartungsvertrag für dauerhaft sicheren Betrieb." },
    ],
    industries: ["Produktionsautomatisierung", "Montagetechnik", "Prüftechnik", "Handhabungstechnik"],
  },
];

function ServiceBlock({ s, i }: { s: typeof services[0]; i: number }) {
  const ref = useRef<HTMLElement>(null);
  const v = useInView(ref as React.RefObject<HTMLElement>);
  const flip = i % 2 === 1;

  return (
    <section ref={ref} className={`py-20 lg:py-28 ${i % 2 === 0 ? "bg-white" : "bg-[#F7F7F5]"}`}>
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${flip ? "lg:[direction:rtl]" : ""}`}>

          {/* Image */}
          <div
            className="overflow-hidden [direction:ltr]"
            style={{
              opacity: v ? 1 : 0,
              transform: v ? "none" : `translateX(${flip ? "24px" : "-24px"})`,
              transition: "opacity .8s, transform .8s cubic-bezier(.16,1,.3,1)",
              aspectRatio: "4/3",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
          </div>

          {/* Content */}
          <div
            className="[direction:ltr]"
            style={{
              opacity: v ? 1 : 0,
              transform: v ? "none" : `translateX(${flip ? "-24px" : "24px"})`,
              transition: "opacity .8s .1s, transform .8s .1s cubic-bezier(.16,1,.3,1)",
            }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="text-[11px] font-black text-white bg-[#D0021B] px-2.5 py-1 tracking-[0.1em]">{s.index}</span>
              <span className="text-[11px] font-bold tracking-[0.35em] uppercase text-[#888885]">{s.sub}</span>
            </div>

            <h2 className="font-black text-[#0D0D0D] leading-[1.05] tracking-[-0.025em] mb-5" style={{ fontSize: "clamp(34px,4vw,56px)" }}>
              {s.title}
            </h2>

            <p className="text-[#888885] text-[15px] leading-[1.8] mb-8 max-w-[500px]">{s.intro}</p>

            <div className="space-y-4 mb-8">
              {s.details.map(d => (
                <div key={d.label} className="flex gap-4 items-start">
                  <span className="w-1.5 h-1.5 bg-[#D0021B] shrink-0 mt-2" />
                  <div>
                    <div className="text-[13px] font-black text-[#0D0D0D] mb-0.5">{d.label}</div>
                    <div className="text-[13px] text-[#888885] leading-[1.65]">{d.body}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {s.industries.map(ind => (
                <span key={ind} className="border border-[#EFEFED] text-[#444441] text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5">
                  {ind}
                </span>
              ))}
            </div>

            <Link
              href="/kontakt"
              className="inline-flex items-center gap-3 bg-[#0D0D0D] hover:bg-[#D0021B] text-white font-black text-[12px] uppercase tracking-[0.15em] px-7 py-4 transition-colors duration-200"
            >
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

function CTABand() {
  const ref = useRef<HTMLElement>(null);
  const v = useInView(ref as React.RefObject<HTMLElement>);
  return (
    <section ref={ref} className="bg-[#D0021B] py-16">
      <div
        className="max-w-[1320px] mx-auto px-6 lg:px-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
        style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(20px)", transition: "opacity .7s, transform .7s cubic-bezier(.16,1,.3,1)" }}
      >
        <div>
          <div className="text-[11px] font-bold tracking-[0.35em] uppercase text-white/60 mb-3">Bereit anzufangen?</div>
          <h2 className="font-black text-white leading-[1.1] tracking-[-0.02em]" style={{ fontSize: "clamp(26px,3vw,42px)" }}>
            Schildern Sie uns Ihr Projekt.<br />Wir antworten innerhalb von 24h.
          </h2>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
          <Link
            href="/kontakt"
            className="inline-flex items-center gap-3 bg-white text-[#D0021B] hover:bg-[#0D0D0D] hover:text-white font-black text-[12px] uppercase tracking-[0.15em] px-8 py-4 transition-colors duration-200"
          >
            Anfrage stellen
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
          <a
            href="tel:072318399"
            className="inline-flex items-center gap-3 border-2 border-white/40 hover:border-white text-white font-black text-[12px] uppercase tracking-[0.15em] px-8 py-4 transition-colors duration-200"
          >
            07231-8399
          </a>
        </div>
      </div>
    </section>
  );
}

export default function LeistungenPage() {
  return (
    <>
      <PageHero
        label="Kernkompetenzen"
        title="Drei Leistungen."
        titleRed="Ein Partner."
        sub="CAD/CAM-Entwicklung, Vorrichtungsbau und Sondermaschinen – aus einem Haus, mit über 40 Jahren Erfahrung. Alles auf Ihre Anforderungen zugeschnitten."
        img="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1800&q=80&auto=format&fit=crop"
        breadcrumb="Leistungen"
      />
      {services.map((s, i) => <ServiceBlock key={s.index} s={s} i={i} />)}
      <CTABand />
    </>
  );
}
