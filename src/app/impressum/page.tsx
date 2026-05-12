import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Impressum – Kurt Fritz GmbH & Co. KG",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px]">
        <div className="max-w-[800px] mx-auto px-6 lg:px-10 py-20">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-2 h-2 bg-[#D0021B] shrink-0" />
            <span className="text-[11px] font-bold tracking-[0.35em] uppercase text-[#D0021B]">Rechtliches</span>
          </div>
          <h1 className="font-black text-[#0D0D0D] leading-[1.1] tracking-[-0.025em] mb-10" style={{ fontSize: "clamp(36px,4.5vw,60px)" }}>
            Impressum
          </h1>

          <div className="space-y-8 text-[15px] text-[#444441] leading-[1.8]">
            <div>
              <h2 className="font-black text-[#0D0D0D] text-[18px] mb-3">Angaben gemäß § 5 TMG</h2>
              <p>
                Kurt Fritz GmbH & Co. KG<br />
                Ulmer Str. 5<br />
                75179 Pforzheim<br />
                Deutschland
              </p>
            </div>
            <div>
              <h2 className="font-black text-[#0D0D0D] text-[18px] mb-3">Kontakt</h2>
              <p>
                Telefon: <a href="tel:072318399" className="text-[#D0021B] hover:underline">07231-8399</a><br />
                E-Mail: <a href="mailto:info@fritztech.de" className="text-[#D0021B] hover:underline">info@fritztech.de</a>
              </p>
            </div>
            <div>
              <h2 className="font-black text-[#0D0D0D] text-[18px] mb-3">Vertretungsberechtigte Person</h2>
              <p>Kurt Fritz (Geschäftsführer)</p>
            </div>
            <div>
              <h2 className="font-black text-[#0D0D0D] text-[18px] mb-3">Handelsregister</h2>
              <p>
                Registergericht: Amtsgericht Pforzheim<br />
                Registernummer: HRA XXXXX
              </p>
            </div>
            <div>
              <h2 className="font-black text-[#0D0D0D] text-[18px] mb-3">Umsatzsteuer-ID</h2>
              <p>Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />DE XXXXXXXXX</p>
            </div>
            <div>
              <h2 className="font-black text-[#0D0D0D] text-[18px] mb-3">Haftung für Inhalte</h2>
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
