import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Datenschutz – Kurt Fritz GmbH & Co. KG",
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
            Datenschutz&shy;erklärung
          </h1>

          <div className="space-y-8 text-[15px] text-[#444441] leading-[1.8]">
            <div>
              <h2 className="font-black text-[#0D0D0D] text-[18px] mb-3">1. Datenschutz auf einen Blick</h2>
              <p>
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen
                Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen
                Sie persönlich identifiziert werden können.
              </p>
            </div>
            <div>
              <h2 className="font-black text-[#0D0D0D] text-[18px] mb-3">2. Verantwortliche Stelle</h2>
              <p>
                Kurt Fritz GmbH & Co. KG<br />
                Ulmer Str. 5, 75179 Pforzheim<br />
                Telefon: <a href="tel:072318399" className="text-[#D0021B] hover:underline">07231-8399</a><br />
                E-Mail: <a href="mailto:info@fritztech.de" className="text-[#D0021B] hover:underline">info@fritztech.de</a>
              </p>
            </div>
            <div>
              <h2 className="font-black text-[#0D0D0D] text-[18px] mb-3">3. Datenerfassung auf dieser Website</h2>
              <p>
                <strong className="text-[#0D0D0D]">Kontaktformular:</strong> Wenn Sie uns per Kontaktformular Anfragen zukommen lassen,
                werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks
                Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben
                wir nicht ohne Ihre Einwilligung weiter. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO.
              </p>
            </div>
            <div>
              <h2 className="font-black text-[#0D0D0D] text-[18px] mb-3">4. Ihre Rechte</h2>
              <p>
                Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck
                Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die
                Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur
                Datenverarbeitung erteilt haben, können Sie diese Einwilligung jederzeit für die Zukunft
                widerrufen. Wenden Sie sich hierfür an: <a href="mailto:info@fritztech.de" className="text-[#D0021B] hover:underline">info@fritztech.de</a>
              </p>
            </div>
            <div>
              <h2 className="font-black text-[#0D0D0D] text-[18px] mb-3">5. Hosting</h2>
              <p>
                Diese Website wird extern gehostet. Die personenbezogenen Daten, die auf dieser Website erfasst
                werden, werden auf den Servern des Hosters gespeichert. Der Einsatz des Hosters erfolgt zum Zwecke
                der Vertragserfüllung gegenüber unseren potenziellen und bestehenden Kunden (Art. 6 Abs. 1 lit. b DSGVO).
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
