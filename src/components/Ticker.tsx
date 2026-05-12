const items = [
  "CAD/CAM",
  "Vorrichtungsbau",
  "Sondermaschinen",
  "Präzision",
  "Made in Germany",
  "Pforzheim",
  "Seit 1980",
  "CNC-Technologie",
  "5-Achs-Bearbeitung",
  "Qualität",
];

export default function Ticker() {
  const repeated = [...items, ...items];
  return (
    <div className="bg-[#D0021B] py-3.5 overflow-hidden">
      <div className="flex animate-ticker whitespace-nowrap" style={{ width: "max-content" }}>
        {repeated.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 px-6 text-[11px] font-black uppercase tracking-[0.28em] text-white/90">
            {item}
            <span className="w-1 h-1 bg-white/40 rounded-full shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}
