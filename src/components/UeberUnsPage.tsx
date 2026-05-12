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

const timeline = [
  { year: "1980", title: "Gründung", body: "Kurt Fritz gründet das Unternehmen in Pforzheim mit Fokus auf manuelle Fertigungspräzision." },
  { year: "1992", title: "CAD/CAM-Einstieg", body: "Investition in die ersten CAD-Systeme und CNC-gestützte Programmierung – damals noch Pionierarbeit." },
  { year: "2005", title: "Sondermaschinen", body: "Erweiterung um den Bereich Sondermaschinenbau – von der ersten Anlage bis heute über 80 realisierte Projekte." },
  { year: "2015", title: "5-Achs-Technik", body: "Modernste 5-Achsbearbeitung zieht ein – Komplexteile in einer Aufspannung, maximale Genauigkeit." },
  { year: "Heute", title: "Weltklasse-Präzision", body: "Über 40 Jahre Erfahrung, drei Kernkompetenzen, ein gemeinsames Ziel: Ihre Anforderungen übertreffen." },
];

const values = [
  { n: "01", title: "Persönliche Verantwortung", body: "Als familiengeführtes Unternehmen steht hinter jedem Auftrag ein Name – nicht eine anonyme Abteilung." },
  { n: "02", title: "Keine Kompromisse", body: "Toleranzen sind kein Verhandlungsgegenstand. Wenn wir ein Maß zusagen, halten wir es – oder wir sagen es vorher." },
  { n: "03", title: "Transparenz", body: "Klare Angebote, ehrliche Zeitplanung, direkter Draht zum Ansprechpartner. Keine Überraschungen auf der Rechnung." },
  { n: "04", title: "Partnerschaft", body: "Unsere besten Kunden sind die, die seit 20 Jahren wiederkommen. Dafür arbeiten wir täglich." },
];

const stats = [
  { v: "40+", l: "Jahre Erfahrung" },
  { v: "80+", l: "Sondermaschinen" },
  { v: "100%", l: "Made in Germany" },
  { v: "24h", l: "Reaktionszeit" },
];

function Timeline() {
  const ref = useRef<HTMLElement>(null);
  const v = useInView(ref as React.RefObject<HTMLElement>);
  return (
    <section ref={ref} className="bg-[#0D0D0D] py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div
          className="mb-14"
          style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(20px)", transition: "opacity .7s, transform .7s cubic-bezier(.16,1,.3,1)" }}
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 bg-[#D0021B] shrink-0" />
            <span className="text-[11px] font-bold tracking-[0.35em] uppercase text-[#D0021B]">Geschichte</span>
          </div>
          <h2 className="font-black text-white leading-[1.1] tracking-[-0.02em]" style={{ fontSize: "clamp(28px,3.5vw,46px)" }}>
            Über 40 Jahre.<br />Ein Weg.
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-[72px] top-0 bottom-0 w-px bg-white/10 hidden lg:block" />
          <div className="space-y-10">
            {timeline.map((t, i) => (
              <div
                key={t.year}
                className="flex gap-8 items-start"
                style={{
                  opacity: v ? 1 : 0,
                  transform: v ? "none" : "translateX(-20px)",
                  transition: `opacity .6s ${.1 + i * .1}s, transform .6s ${.1 + i * .1}s cubic-bezier(.16,1,.3,1)`,
                }}
              >
                <div className="w-[72px] shrink-0 pt-1">
                  <span className="text-[13px] font-black text-[#D0021B] tabular-nums">{t.year}</span>
                </div>
                <div className="relative lg:pl-8 flex-1 pb-10 border-b border-white/[0.06] last:border-0 last:pb-0">
                  <div className="absolute left-[-4px] top-1.5 w-2 h-2 bg-[#D0021B] hidden lg:block" />
                  <h3 className="font-black text-white text-[16px] mb-2">{t.title}</h3>
                  <p className="text-[#888885] text-[14px] leading-[1.7]">{t.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Values() {
  const ref = useRef<HTMLElement>(null);
  const v = useInView(ref as React.RefObject<HTMLElement>);
  return (
    <section ref={ref} className="bg-white py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div
          className="mb-14"
          style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(20px)", transition: "opacity .7s, transform .7s cubic-bezier(.16,1,.3,1)" }}
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 bg-[#D0021B] shrink-0" />
            <span className="text-[11px] font-bold tracking-[0.35em] uppercase text-[#D0021B]">Werte</span>
          </div>
          <h2 className="font-black text-[#0D0D0D] leading-[1.1] tracking-[-0.02em]" style={{ fontSize: "clamp(28px,3.5vw,46px)" }}>
            Was uns antreibt.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ background: "#EFEFED" }}>
          {values.map((val, i) => (
            <div
              key={val.n}
              className="bg-white p-10 group hover:bg-[#0D0D0D] transition-colors duration-300"
              style={{
                opacity: v ? 1 : 0,
                transform: v ? "none" : "translateY(20px)",
                transition: `opacity .6s ${.12 + i * .1}s, transform .6s ${.12 + i * .1}s cubic-bezier(.16,1,.3,1), background-color .3s`,
              }}
            >
              <div className="text-[52px] font-black text-[#EFEFED] group-hover:text-white/10 leading-none mb-6 transition-colors duration-300">{val.n}</div>
              <h3 className="font-black text-[#0D0D0D] group-hover:text-white text-[20px] mb-3 transition-colors duration-300">{val.title}</h3>
              <p className="text-[#888885] group-hover:text-white/60 text-[14px] leading-[1.7] transition-colors duration-300">{val.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsStrip() {
  const ref = useRef<HTMLElement>(null);
  const v = useInView(ref as React.RefObject<HTMLElement>);
  return (
    <section ref={ref} className="bg-[#D0021B] py-14">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-px"
          style={{ background: "rgba(255,255,255,0.15)", opacity: v ? 1 : 0, transition: "opacity .7s" }}
        >
          {stats.map(s => (
            <div key={s.l} className="bg-[#D0021B] py-10 px-8 text-center">
              <div className="font-black text-white leading-none mb-2" style={{ fontSize: "clamp(36px,4vw,54px)" }}>{s.v}</div>
              <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/60">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  const ref = useRef<HTMLElement>(null);
  const v = useInView(ref as React.RefObject<HTMLElement>);
  return (
    <section ref={ref} className="bg-[#F7F7F5] py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateX(-24px)", transition: "opacity .8s, transform .8s cubic-bezier(.16,1,.3,1)" }}>
            <div className="relative overflow-hidden" style={{ aspectRatio: "4/5" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=900&q=80&auto=format&fit=crop"
                alt="Fertigung Kurt Fritz"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-8 right-0 translate-x-4 bg-[#D0021B] text-white p-6 shadow-2xl" style={{ minWidth: 120 }}>
                <div className="text-[40px] font-black leading-none">40<span className="text-[28px]">+</span></div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] mt-1 opacity-80 leading-tight">Jahre<br />Erfahrung</div>
              </div>
            </div>
          </div>
          <div style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateX(24px)", transition: "opacity .8s .12s, transform .8s .12s cubic-bezier(.16,1,.3,1)" }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 bg-[#D0021B] shrink-0" />
              <span className="text-[11px] font-bold tracking-[0.35em] uppercase text-[#D0021B]">Unser Team</span>
            </div>
            <h2 className="font-black text-[#0D0D0D] leading-[1.1] tracking-[-0.02em] mb-5" style={{ fontSize: "clamp(26px,3vw,42px)" }}>
              Erfahrung, die man spürt. Qualität, die bleibt.
            </h2>
            <p className="text-[#888885] text-[15px] leading-[1.8] mb-4">
              Unsere Mitarbeiter sind keine Lohnfertiger – sie sind Spezialisten, die für Ihr Fach brennen. Jahrelange Erfahrung in Konstruktion, Programmierung und Maschinenbau macht den Unterschied, den unsere Kunden kennen.
            </p>
            <p className="text-[#888885] text-[15px] leading-[1.8] mb-8">
              Kurze Entscheidungswege, direkte Kommunikation, persönliche Verantwortung – das ist Kurt Fritz.
            </p>
            <Link
              href="/kontakt"
              className="inline-flex items-center gap-3 bg-[#0D0D0D] hover:bg-[#D0021B] text-white font-black text-[12px] uppercase tracking-[0.15em] px-7 py-4 transition-colors duration-200"
            >
              Kontakt aufnehmen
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

export default function UeberUnsPage() {
  return (
    <>
      <PageHero
        label="Über uns"
        title="Präzision seit"
        titleRed="1980."
        sub="Ein familiengeführtes Unternehmen aus Pforzheim. Über 40 Jahre Erfahrung, drei Kernkompetenzen, ein Versprechen: Qualität ohne Kompromiss."
        img="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1800&q=80&auto=format&fit=crop"
        breadcrumb="Über uns"
      />
      <StatsStrip />
      <TeamSection />
      <Timeline />
      <Values />
    </>
  );
}
