import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeistungenPage from "@/components/LeistungenPage";

export const metadata = {
  title: "Leistungen – Kurt Fritz GmbH & Co. KG",
  description: "CAD/CAM, Vorrichtungsbau und Sondermaschinen aus Pforzheim. Erfahren Sie mehr über unsere drei Kernleistungsbereiche.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <LeistungenPage />
      </main>
      <Footer />
    </>
  );
}
