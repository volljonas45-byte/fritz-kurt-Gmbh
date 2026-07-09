const items = [
  "CAD/CAM",
  "Vorrichtungsbau",
  "Sondermaschinen",
  "5-Achs-Bearbeitung",
  "CNC-Technologie",
  "± Engste Toleranzen",
  "Made in Germany",
  "Pforzheim",
  "Seit 1980",
  "Familiengeführt",
];

export default function Ticker() {
  const repeated = [...items, ...items];
  return (
    <div className="relative border-y border-[#0A0A0A]/[0.08] bg-[#0A0A0A] py-6 overflow-hidden">
      <div className="flex animate-ticker whitespace-nowrap" style={{ width: "max-content" }}>
        {repeated.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-8 px-8 text-[20px] lg:text-[26px] font-black uppercase tracking-[-0.01em] text-white/30"
          >
            {item}
            <span className="w-1.5 h-1.5 bg-[#C41230] rounded-full shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}
