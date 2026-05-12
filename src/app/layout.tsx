import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kurt Fritz GmbH & Co. KG – Präzision aus gutem Haus",
  description:
    "CAD/CAM, Vorrichtungen und Sondermaschinen aus Pforzheim. Über 40 Jahre Erfahrung in höchster Fertigungspräzision – Made in Germany.",
  keywords: "CAD/CAM Pforzheim, Vorrichtungsbau, Sondermaschinen, Präzisionstechnik, Maschinenbau Baden-Württemberg",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${geist.variable}`}>
      <body>{children}</body>
    </html>
  );
}
