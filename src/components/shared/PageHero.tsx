"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Props {
  label: string;
  title: string;
  titleRed?: string;
  sub: string;
  breadcrumb: string;
}

export default function PageHero({ label, title, titleRed, sub, breadcrumb }: Props) {
  const [ready, setReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setReady(true), 60); return () => clearTimeout(t); }, []);

  const r = (delay: number) => ({
    opacity: ready ? 1 : 0,
    transform: ready ? "none" : "translateY(20px)",
    transition: `opacity .7s ${delay}s cubic-bezier(.16,1,.3,1), transform .7s ${delay}s cubic-bezier(.16,1,.3,1)`,
  });

  return (
    <section className="relative overflow-hidden border-b border-[#0A0A0A]/[0.07]" style={{ background: "#F5F5F3" }}>
      {/* subtle red glow */}
      <div
        className="pointer-events-none absolute -right-[12%] top-0 w-[55vw] h-[55vw] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(196,18,48,0.10) 0%, transparent 60%)" }}
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 lg:px-10 pt-40 lg:pt-48 pb-20 lg:pb-28">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8" style={r(0.1)}>
          <Link href="/" className="text-[11px] font-bold tracking-[0.28em] uppercase text-[#0A0A0A]/40 hover:text-[#0A0A0A]/70 transition-colors">
            Home
          </Link>
          <span className="text-[#0A0A0A]/25 text-[11px]">/</span>
          <span className="text-[11px] font-bold tracking-[0.28em] uppercase text-[#C41230]">{breadcrumb}</span>
        </div>

        <div className="eyebrow mb-7" style={{ color: "#C41230", ...r(0.18) }}>{label}</div>

        <h1 className="display text-[#0A0A0A] mb-7" style={{ fontSize: "clamp(46px,8vw,112px)", ...r(0.26) }}>
          {title}
          {titleRed && <><br /><span className="text-[#C41230]">{titleRed}</span></>}
        </h1>

        <p className="text-[#0A0A0A]/60 leading-[1.8] max-w-[560px]" style={{ fontSize: "clamp(15px,1.3vw,18px)", ...r(0.4) }}>
          {sub}
        </p>
      </div>
    </section>
  );
}
