"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Props {
  label: string;
  title: string;
  titleRed?: string;
  sub: string;
  img: string;
  breadcrumb: string;
}

export default function PageHero({ label, title, titleRed, sub, img, breadcrumb }: Props) {
  const [ready, setReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setReady(true), 60); return () => clearTimeout(t); }, []);

  return (
    <section className="relative flex flex-col" style={{ minHeight: "60vh", background: "#0D0D0D" }}>
      <div className="absolute inset-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt="" aria-hidden className="w-full h-full object-cover" style={{ opacity: 0.32 }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(110deg,rgba(13,13,13,0.95) 0%,rgba(13,13,13,0.65) 60%,rgba(13,13,13,0.3) 100%)" }} />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0D0D0D] to-transparent" />
      </div>

      <div className="relative z-10 flex-1 flex items-end">
        <div className="w-full max-w-[1320px] mx-auto px-6 lg:px-10 pt-40 pb-20">
          {/* Breadcrumb */}
          <div
            className="flex items-center gap-2 mb-8"
            style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(10px)", transition: "opacity .5s .1s, transform .5s .1s" }}
          >
            <Link href="/" className="text-[11px] font-bold tracking-[0.3em] uppercase text-white/35 hover:text-white/60 transition-colors">
              Home
            </Link>
            <span className="text-white/20 text-[11px]">/</span>
            <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-[#D0021B]">{breadcrumb}</span>
          </div>

          <div className="flex items-center gap-2 mb-5" style={{ opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(12px)", transition: "opacity .5s .2s, transform .5s .2s" }}>
            <span className="w-2 h-2 bg-[#D0021B] shrink-0" />
            <span className="text-[11px] font-bold tracking-[0.35em] uppercase text-white/50">{label}</span>
          </div>

          <h1
            className="font-black text-white leading-[1.04] tracking-[-0.025em] mb-6"
            style={{ fontSize: "clamp(40px,5.5vw,80px)", opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(20px)", transition: "opacity .7s .3s, transform .7s .3s" }}
          >
            {title}
            {titleRed && <><br /><span className="text-[#D0021B]">{titleRed}</span></>}
          </h1>

          <p
            className="text-white/55 leading-[1.75] max-w-[520px]"
            style={{ fontSize: "clamp(15px,1.3vw,18px)", opacity: ready ? 1 : 0, transform: ready ? "none" : "translateY(12px)", transition: "opacity .6s .45s, transform .6s .45s" }}
          >
            {sub}
          </p>
        </div>
      </div>

      {/* Red accent line */}
      <div className="relative z-10 h-1 bg-[#D0021B]" style={{ width: "80px", marginLeft: "max(24px, calc((100vw - 1320px)/2 + 40px))" }} />
    </section>
  );
}
