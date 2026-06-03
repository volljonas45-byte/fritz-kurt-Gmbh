"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "kf-cookie-consent";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const read = () => setShow(!localStorage.getItem(KEY));
    read();
    const open = () => setShow(true);
    window.addEventListener("kf-consent-open", open);
    return () => window.removeEventListener("kf-consent-open", open);
  }, []);

  const choose = (v: "all" | "necessary") => {
    localStorage.setItem(KEY, v);
    window.dispatchEvent(new CustomEvent("kf-consent-change", { detail: v }));
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] p-4 sm:p-6">
      <div className="max-w-[1320px] mx-auto bg-[#111111] border border-white/10 rounded-2xl shadow-2xl p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center gap-6">
        <div className="flex-1">
          <div className="text-[11px] font-bold tracking-[0.28em] uppercase text-[#C41230] mb-2">Datenschutz-Einstellungen</div>
          <p className="text-white/60 text-[14px] leading-[1.7] max-w-[720px]">
            Wir verwenden technisch notwendige Cookies. Für die Google-Maps-Karte auf der
            Kontaktseite werden Daten an Google übertragen – nur mit Ihrer Zustimmung. Mehr
            dazu in unserer{" "}
            <Link href="/datenschutz" className="text-white/80 underline hover:text-[#C41230] transition-colors">
              Datenschutzerklärung
            </Link>.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <button
            onClick={() => choose("necessary")}
            className="btn-pill btn-ghost justify-center !py-3 !px-7"
          >
            Nur notwendige
          </button>
          <button
            onClick={() => choose("all")}
            className="btn-pill btn-red justify-center !py-3 !px-7"
          >
            Alle akzeptieren
          </button>
        </div>
      </div>
    </div>
  );
}
