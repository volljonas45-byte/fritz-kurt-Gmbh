const branchen = [
  "Maschinenbau",
  "Automobilindustrie",
  "Medizintechnik",
  "Elektrotechnik",
  "Luft- & Raumfahrt",
  "Werkzeugbau",
  "Optik & Feinmechanik",
  "Kunststofftechnik",
];

const aussagen = [
  {
    text: "Präzise Vorrichtungen, pünktliche Lieferung und kompetente Beratung – Kurt Fritz ist ein Partner, auf den wir uns verlassen können.",
    name: "Produktionsleiter",
    firma: "Maschinenbau-Unternehmen, Region Stuttgart",
  },
  {
    text: "Die CAD/CAM-Lösungen haben unsere Fertigungszeiten deutlich reduziert. Klare Empfehlung für alle, die Qualität und Effizienz schätzen.",
    name: "Technischer Leiter",
    firma: "Automobilzulieferer, Pforzheim",
  },
  {
    text: "Beim Sondermaschinenbauprojekt hat das Team von Kurt Fritz unsere Erwartungen übertroffen – sowohl technisch als auch terminlich.",
    name: "Geschäftsführer",
    firma: "Mittelständisches Fertigungsunternehmen, Karlsruhe",
  },
];

export default function Referenzen() {
  return (
    <section id="referenzen" className="py-24 bg-[#f4f4f4]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-0.5 bg-[#cc0000]" />
              <span className="text-[#cc0000] text-xs font-bold tracking-[0.3em] uppercase">
                Kundenstimmen
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#111111] leading-tight">
              Referenzen
            </h2>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5 mb-16">
          {aussagen.map((a, i) => (
            <div key={i} className="bg-white p-8 flex flex-col justify-between gap-8">
              <div>
                {/* Quote icon */}
                <div className="text-[#cc0000] mb-4">
                  <svg width="32" height="24" viewBox="0 0 32 24" fill="currentColor">
                    <path d="M0 24V14.4C0 10.4 .8 7.067 2.4 4.4 4 1.733 6.667 0 10.4 0L12 2.4C9.6 3.467 7.867 4.933 6.8 6.8 5.733 8.667 5.2 10.8 5.2 13.2H9.6V24H0ZM19.2 24V14.4C19.2 10.4 20 7.067 21.6 4.4 23.2 1.733 25.867 0 29.6 0L32 2.4C29.6 3.467 27.867 4.933 26.8 6.8 25.733 8.667 25.2 10.8 25.2 13.2H29.6V24H19.2Z" />
                  </svg>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm italic">{a.text}</p>
              </div>
              <div className="border-t border-gray-100 pt-6">
                <div className="font-black text-[#111111] text-sm">{a.name}</div>
                <div className="text-xs text-gray-400 mt-0.5">{a.firma}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Branchen */}
        <div className="bg-[#111111] p-10">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.3em] mb-6 text-center">
            Branchen & Einsatzbereiche
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {branchen.map((b) => (
              <span
                key={b}
                className="border border-white/20 text-white text-sm font-semibold px-5 py-2 hover:border-[#cc0000] hover:text-[#cc0000] transition-colors duration-200 cursor-default"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
