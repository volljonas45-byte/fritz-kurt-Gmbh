import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UeberUnsPage from "@/components/UeberUnsPage";

export const metadata = {
  title: "Über uns – Kurt Fritz GmbH & Co. KG",
  description: "Seit 1980 steht Kurt Fritz GmbH für Präzision aus Pforzheim. Erfahren Sie mehr über unser Unternehmen, unsere Geschichte und unsere Werte.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <UeberUnsPage />
      </main>
      <Footer />
    </>
  );
}
