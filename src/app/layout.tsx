import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Kurt Fritz GmbH & Co. KG – Präzision aus gutem Haus",
  description:
    "CAD/CAM, Vorrichtungen und Sondermaschinen aus Pforzheim. Über 40 Jahre Erfahrung in höchster Fertigungspräzision – Made in Germany.",
  keywords: "CAD/CAM Pforzheim, Vorrichtungsbau, Sondermaschinen, Präzisionstechnik, Maschinenbau Baden-Württemberg",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${inter.variable}`}>
      <body>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
