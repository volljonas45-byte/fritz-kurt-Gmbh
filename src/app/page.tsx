import Navbar     from "@/components/Navbar";
import Hero       from "@/components/Hero";
import Ticker     from "@/components/Ticker";
import Intro      from "@/components/Intro";
import Leistungen from "@/components/Leistungen";
import UeberUns   from "@/components/UeberUns";
import Prozess    from "@/components/Prozess";
import Kontakt    from "@/components/Kontakt";
import Footer     from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Intro />
        <Leistungen />
        <UeberUns />
        <Prozess />
        <Kontakt />
      </main>
      <Footer />
    </>
  );
}
