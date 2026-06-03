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
    img: "https://images.unsplash.com/photo-1769149068959-b11392164add?w=1000&q=80&auto=format&fit=crop",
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
    img: "https://images.unsplash.com/photo-1562045289-8e02d9a3a61f?w=1000&q=80&auto=format&fit=crop",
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
    img: "https://images.unsplash.com/photo-1711199694531-e982a79ea381?w=1000&q=80&auto=format&fit=crop",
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
    <section ref={ref} className={`py-20 lg:py-28 ${i % 2 === 0 ? "bg-white" : "bg-[#F5F5F3]"}`}>
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${flip ? "lg:[direction:rtl]" : ""}`}>

          {/* Image */}
          <div
            className="overflow-hidden rounded-2xl [direction:ltr]"
            style={{
              opacity: v ? 1 : 0,
              transform: v ? "none" : `translateX(${flip ? "24px" : "-24px"})`,
              transition: "opacity .8s, transform .8s cubic-bezier(.16,1,.3,1)",
              aspectRatio: "4/3",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.img} alt={s.title} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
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
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[12px] font-black text-white bg-[#C41230] rounded-full px-3 py-1">{s.index}</span>
              <span className="text-[11px] font-bold tracking-[0.28em] uppercase text-[#0A0A0A]/45">{s.sub}</span>
            </div>

            <h2 className="display text-[#0A0A0A] mb-6" style={{ fontSize: "clamp(36px,5vw,72px)" }}>{s.title}</h2>

            <p className="text-[#0A0A0A]/60 text-[15px] leading-[1.85] mb-9 max-w-[520px]">{s.intro}</p>

            <div className="space-y-5 mb-9">
              {s.details.map(d => (
                <div key={d.label} className="flex gap-4 items-start border-b border-[#0A0A0A]/10 pb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] shrink-0 mt-2" />
                  <div>
                    <div className="text-[14px] font-black text-[#0A0A0A] mb-1 uppercase tracking-tight">{d.label}</div>
                    <div className="text-[13px] text-[#0A0A0A]/55 leading-[1.7]">{d.body}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mb-9">
              {s.industries.map(ind => (
                <span key={ind} className="border border-[#0A0A0A]/15 text-[#0A0A0A]/60 text-[11px] font-bold uppercase tracking-[0.14em] rounded-full px-4 py-1.5">
                  {ind}
                </span>
              ))}
            </div>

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

function CTABand() {
  const ref = useRef<HTMLElement>(null);
  const v = useInView(ref as React.RefObject<HTMLElement>);
  return (
    <section ref={ref} className="bg-[#C41230] py-20">
      <div
        className="max-w-[1320px] mx-auto px-6 lg:px-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10"
        style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(20px)", transition: "opacity .7s, transform .7s cubic-bezier(.16,1,.3,1)" }}
      >
        <div>
          <div className="text-[11px] font-bold tracking-[0.28em] uppercase text-white/70 mb-4">Bereit anzufangen?</div>
          <h2 className="display text-white" style={{ fontSize: "clamp(30px,4vw,56px)" }}>
            Schildern Sie uns<br />Ihr Projekt.
          </h2>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
          <Link href="/kontakt" className="btn-pill bg-white text-[#C41230] hover:bg-[#0A0A0A] hover:text-white">
            Anfrage stellen
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
          <a href="tel:072318399" className="btn-pill border border-white/40 text-white hover:border-white hover:bg-white/10">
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
        breadcrumb="Leistungen"
      />
      {services.map((s, i) => <ServiceBlock key={s.index} s={s} i={i} />)}
      <CTABand />
    </>
  );
}
