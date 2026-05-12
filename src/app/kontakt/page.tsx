import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import KontaktPage from "@/components/KontaktPage";

export const metadata = {
  title: "Kontakt – Kurt Fritz GmbH & Co. KG",
  description: "Sprechen Sie direkt mit uns. Telefon, E-Mail und Anfragen an Kurt Fritz GmbH & Co. KG, Ulmer Str. 5, 75179 Pforzheim.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <KontaktPage />
      </main>
      <Footer />
    </>
  );
}
