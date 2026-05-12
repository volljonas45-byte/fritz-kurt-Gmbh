"use client";

import { useState, useRef, useEffect } from "react";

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

export default function Kontakt() {
  const ref  = useRef<HTMLElement>(null);
  const v    = useInView(ref as React.RefObject<HTMLElement>);
  const [f, setF] = useState({ name: "", email: "", telefon: "", leistung: "", nachricht: "" });
  const [sent, setSent] = useState(false);

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF(p => ({ ...p, [e.target.name]: e.target.value }));
  const submit = (e: React.FormEvent) => { e.preventDefault(); setSent(true); };

  return (
    <section id="kontakt" ref={ref} className="bg-white py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">

        {/* Header */}
        <div
          className="mb-12 text-center"
          style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(24px)", transition: "opacity .7s, transform .7s cubic-bezier(.16,1,.3,1)" }}
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-2 h-2 bg-[#D0021B] shrink-0" />
            <span className="text-[11px] font-bold tracking-[0.35em] uppercase text-[#D0021B]">Kontakt</span>
          </div>
          <h2 className="font-black text-[#0D0D0D] leading-[1.1] tracking-[-0.02em] mb-4" style={{ fontSize: "clamp(28px,3.8vw,52px)" }}>
            Sprechen wir über Ihr Projekt.
          </h2>
          <p className="text-[#888885] text-[15px] leading-[1.75] max-w-[440px] mx-auto">
            Füllen Sie das Formular aus oder rufen Sie uns direkt an –
            wir antworten innerhalb von 24 Stunden.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8">

          {/* Left: dark info card */}
          <div
            className="bg-[#0D0D0D] text-white p-8 flex flex-col"
            style={{
              opacity: v ? 1 : 0,
              transform: v ? "none" : "translateX(-20px)",
              transition: "opacity .7s .1s, transform .7s .1s cubic-bezier(.16,1,.3,1)",
            }}
          >
            <h3 className="text-[20px] font-black mb-2 leading-tight">
              Direkter Kontakt.
            </h3>
            <p className="text-[#D0021B] font-black text-[18px] mb-8">Persönliche Beratung.</p>

            <div className="space-y-7 flex-1">
              {[
                {
                  href: "tel:072318399",
                  label: "TELEFON",
                  value: "07231-8399",
                  icon: "M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z",
                },
                {
                  href: "mailto:info@fritztech.de",
                  label: "E-MAIL",
                  value: "info@fritztech.de",
                  icon: "M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884zM18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z",
                },
              ].map(item => (
                <a key={item.label} href={item.href} className="group flex items-start gap-4 hover:opacity-80 transition-opacity">
                  <div className="w-10 h-10 bg-[#D0021B] flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-white">
                      <path d={item.icon} />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-[0.3em] text-white/35 mb-1">{item.label}</div>
                    <div className="text-[16px] font-black text-white group-hover:text-[#D0021B] transition-colors">{item.value}</div>
                  </div>
                </a>
              ))}

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#D0021B] flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-white">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <div className="text-[10px] font-bold tracking-[0.3em] text-white/35 mb-1">ADRESSE</div>
                  <div className="text-[14px] font-semibold text-white leading-relaxed">
                    Kurt Fritz GmbH & Co. KG<br />
                    Ulmer Str. 5, 75179 Pforzheim
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 gap-6">
              {[{ v: "24h", l: "Antwortzeit" }, { v: "40+", l: "Jahre Erfahrung" }].map(s => (
                <div key={s.l}>
                  <div className="text-[30px] font-black text-[#D0021B] leading-none">{s.v}</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div
            style={{
              opacity: v ? 1 : 0,
              transform: v ? "none" : "translateX(20px)",
              transition: "opacity .7s .18s, transform .7s .18s cubic-bezier(.16,1,.3,1)",
            }}
          >
            {sent ? (
              <div className="border border-gray-100 h-full flex flex-col items-center justify-center text-center p-12">
                <div className="w-16 h-16 bg-[#D0021B] flex items-center justify-center mb-6">
                  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} className="w-7 h-7">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="text-[26px] font-black text-[#0D0D0D] mb-3">Nachricht erhalten.</h3>
                <p className="text-[#888885] text-[14px] leading-[1.7] max-w-[300px]">
                  Wir melden uns innerhalb von 24 Stunden. Danke für Ihr Vertrauen.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="border border-gray-100 p-8 lg:p-10 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#444441]">Name *</span>
                    <input name="name" type="text" required value={f.name} onChange={set} placeholder="Max Mustermann"
                      className="border border-gray-200 px-4 py-3 text-[14px] text-[#0D0D0D] placeholder-gray-300 outline-none focus:border-[#D0021B] transition-colors rounded-none" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#444441]">E-Mail *</span>
                    <input name="email" type="email" required value={f.email} onChange={set} placeholder="max@muster.de"
                      className="border border-gray-200 px-4 py-3 text-[14px] text-[#0D0D0D] placeholder-gray-300 outline-none focus:border-[#D0021B] transition-colors rounded-none" />
                  </label>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#444441]">Telefon</span>
                    <input name="telefon" type="tel" value={f.telefon} onChange={set} placeholder="+49 711 000000"
                      className="border border-gray-200 px-4 py-3 text-[14px] text-[#0D0D0D] placeholder-gray-300 outline-none focus:border-[#D0021B] transition-colors rounded-none" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#444441]">Leistung</span>
                    <select name="leistung" value={f.leistung} onChange={set}
                      className="border border-gray-200 px-4 py-3 text-[14px] text-[#0D0D0D] outline-none focus:border-[#D0021B] transition-colors appearance-none bg-white rounded-none">
                      <option value="">Bitte wählen...</option>
                      <option>CAD/CAM</option>
                      <option>Vorrichtungen</option>
                      <option>Sondermaschinen</option>
                      <option>Sonstiges</option>
                    </select>
                  </label>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#444441]">Nachricht *</span>
                  <textarea name="nachricht" required rows={5} value={f.nachricht} onChange={set}
                    placeholder="Beschreiben Sie Ihr Projekt oder Ihre Anfrage..."
                    className="border border-gray-200 px-4 py-3 text-[14px] text-[#0D0D0D] placeholder-gray-300 outline-none focus:border-[#D0021B] transition-colors resize-none rounded-none" />
                </label>
                <button type="submit"
                  className="w-full bg-[#D0021B] hover:bg-[#a80016] text-white font-black text-[12px] uppercase tracking-[0.18em] py-4 flex items-center justify-center gap-3 transition-colors duration-200"
                >
                  Anfrage absenden
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
