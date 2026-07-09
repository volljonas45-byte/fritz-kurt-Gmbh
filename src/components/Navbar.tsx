"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { asset } from "@/lib/asset";

const links = [
  { label: "Leistungen", href: "/leistungen" },
  { label: "Über uns",   href: "/ueber-uns"  },
  { label: "Kontakt",    href: "/kontakt"    },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          solid ? "bg-white/90 backdrop-blur-md border-b border-[#0A0A0A]/[0.08] shadow-[0_1px_20px_rgba(0,0,0,0.04)]" : "bg-transparent"
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 flex items-center justify-between h-[78px]">

          {/* Logo */}
          <Link href="/" className="flex items-center group" aria-label="Kurt Fritz GmbH & Co. KG – Startseite">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/images/logo-mark.png")}
              alt="Kurt Fritz GmbH & Co. KG – Präzision"
              className="h-[52px] w-auto transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-9">
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-[13px] font-bold uppercase tracking-[0.14em] transition-colors duration-200 hover:text-[#C41230] ${
                  pathname === l.href ? "text-[#C41230]" : "text-[#0A0A0A]/80"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-5">
            <a
              href="tel:072318399"
              className="text-[13px] font-semibold text-[#0A0A0A]/70 hover:text-[#0A0A0A] transition-colors duration-200"
            >
              07231-8399
            </a>
            <Link href="/kontakt" className="btn-pill btn-red !py-2.5 !px-6 !text-[12px]">
              Kontakt
            </Link>
          </div>

          {/* Burger */}
          <button
            className="md:hidden p-2 flex flex-col gap-1.5"
            onClick={() => setOpen(!open)}
            aria-label="Menü"
          >
            <span className={`block w-6 h-0.5 bg-[#0A0A0A] transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 bg-[#0A0A0A] transition-all duration-300 ${open ? "w-0 opacity-0" : "w-4"}`} />
            <span className={`block w-6 h-0.5 bg-[#0A0A0A] transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-40 bg-white flex flex-col pt-[78px] transition-all duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <nav className="flex flex-col divide-y divide-[#0A0A0A]/[0.08]">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`text-left px-6 py-6 text-[22px] font-black uppercase tracking-tight transition-colors ${
                pathname === l.href ? "text-[#C41230]" : "text-[#0A0A0A] hover:text-[#C41230]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="px-6 pt-8">
          <Link
            href="/kontakt"
            onClick={() => setOpen(false)}
            className="btn-pill btn-red w-full justify-center"
          >
            Anfrage stellen
          </Link>
          <a href="tel:072318399" className="block text-center mt-6 text-[#0A0A0A]/55 text-[14px] font-semibold">
            07231-8399
          </a>
        </div>
      </div>
    </>
  );
}
