"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Leistungen", href: "/leistungen" },
  { label: "Über uns",   href: "/ueber-uns"  },
  { label: "Kontakt",    href: "/kontakt"    },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const dark = scrolled || open || !isHome;

  const go = (href: string) => {
    setOpen(false);
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          dark ? "bg-white shadow-sm border-b border-gray-100" : "bg-transparent"
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 flex items-center justify-between h-[72px]">

          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span className={`text-[21px] font-black tracking-[-0.02em] leading-none transition-colors duration-300 ${dark ? "text-[#0D0D0D]" : "text-white"}`}>
              KURT<span className="text-[#D0021B]"> FRITZ</span>
            </span>
            <span className={`text-[8px] font-bold tracking-[0.38em] uppercase transition-colors duration-300 ${dark ? "text-[#888885]" : "text-white/60"}`}>
              Präzision · Pforzheim
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-[13px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 hover:text-[#D0021B] ${
                  pathname === l.href ? "text-[#D0021B]" : dark ? "text-[#444441]" : "text-white/80"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:072318399"
              className={`text-[13px] font-semibold transition-colors duration-200 ${dark ? "text-[#444441] hover:text-[#D0021B]" : "text-white/80 hover:text-white"}`}
            >
              07231-8399
            </a>
            <Link
              href="/kontakt"
              className="bg-[#D0021B] hover:bg-[#a80016] text-white text-[12px] font-black uppercase tracking-[0.15em] px-5 py-2.5 transition-colors duration-200"
            >
              Anfrage stellen
            </Link>
          </div>

          {/* Burger */}
          <button
            className="md:hidden p-2 flex flex-col gap-1.5"
            onClick={() => setOpen(!open)}
            aria-label="Menü"
          >
            <span className={`block w-5 h-0.5 transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""} ${dark ? "bg-[#0D0D0D]" : "bg-white"}`} />
            <span className={`block h-0.5 transition-all duration-300 ${open ? "w-0 opacity-0" : "w-3.5"} ${dark ? "bg-[#0D0D0D]" : "bg-white"}`} />
            <span className={`block w-5 h-0.5 transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""} ${dark ? "bg-[#0D0D0D]" : "bg-white"}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-40 bg-white flex flex-col pt-[72px] transition-all duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <nav className="flex flex-col divide-y divide-gray-100">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => go(l.href)}
              className={`text-left px-6 py-5 text-[15px] font-bold uppercase tracking-wide transition-colors ${
                pathname === l.href ? "text-[#D0021B]" : "text-[#0D0D0D] hover:text-[#D0021B]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="px-6 pt-6">
          <Link
            href="/kontakt"
            onClick={() => setOpen(false)}
            className="block w-full bg-[#D0021B] text-white font-black text-sm uppercase tracking-widest py-4 text-center"
          >
            Anfrage stellen
          </Link>
        </div>
      </div>
    </>
  );
}
