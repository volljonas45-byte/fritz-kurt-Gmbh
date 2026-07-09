import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Impressum – Kurt Fritz GmbH & Co. KG",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="bg-white pt-[78px]">
        <div className="max-w-[820px] mx-auto px-6 lg:px-10 pt-24 pb-24">
          <div className="eyebrow mb-6" style={{ color: "#C41230" }}>Rechtliches</div>
          <h1 className="display text-[#0A0A0A] mb-12" style={{ fontSize: "clamp(40px,6vw,84px)" }}>
            Impressum
          </h1>

          <div className="space-y-8 text-[15px] text-[#0A0A0A]/60 leading-[1.85]">
            <div>
              <h2 className="font-black text-[#0A0A0A] text-[18px] mb-3 uppercase tracking-tight">Angaben gemäß § 5 TMG</h2>
              <p>
                Kurt Fritz GmbH & Co. KG<br />
                Ulmer Str. 5<br />
                75179 Pforzheim<br />
                Deutschland
              </p>
            </div>
            <div>
              <h2 className="font-black text-[#0A0A0A] text-[18px] mb-3 uppercase tracking-tight">Kontakt</h2>
              <p>
                Telefon: <a href="tel:072318399" className="text-[#C41230] hover:underline">07231-8399</a><br />
                E-Mail: <a href="mailto:info@fritztech.de" className="text-[#C41230] hover:underline">info@fritztech.de</a>
              </p>
            </div>
            <div>
              <h2 className="font-black text-[#0A0A0A] text-[18px] mb-3 uppercase tracking-tight">Vertretungsberechtigte Person</h2>
              <p>Kurt Fritz (Geschäftsführer)</p>
            </div>
            <div>
              <h2 className="font-black text-[#0A0A0A] text-[18px] mb-3 uppercase tracking-tight">Handelsregister</h2>
              <p>
                Registergericht: Amtsgericht Pforzheim<br />
                Registernummer: HRA XXXXX
              </p>
            </div>
            <div>
              <h2 className="font-black text-[#0A0A0A] text-[18px] mb-3 uppercase tracking-tight">Umsatzsteuer-ID</h2>
              <p>Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />DE XXXXXXXXX</p>
            </div>
            <div>
              <h2 className="font-black text-[#0A0A0A] text-[18px] mb-3 uppercase tracking-tight">Haftung für Inhalte</h2>
              <p>
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten
                nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter
                jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder
                nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
