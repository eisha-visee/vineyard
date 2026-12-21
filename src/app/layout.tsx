import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Allura, Bodoni_Moda, Montserrat } from "next/font/google";
import "./globals.css";

// Bodoni Moda stands in for Bodoni FLF and Allura for Halimum, since neither brand font is on Google Fonts.
const bodoniModa = Bodoni_Moda({
  variable: "--font-bodoni-moda",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const allura = Allura({
  variable: "--font-allura",
  subsets: ["latin"],
  weight: "400",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Lost Acres Vineyard + Mercato | North Granby, Connecticut",
  description:
    "Rooted in New England. Inspired by the Mediterranean. Wine tastings, a curated Mercato and a seasonal flower farm in North Granby, Connecticut.",
};

export const viewport: Viewport = {
  themeColor: "#F5F0E5",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bodoniModa.variable} ${allura.variable} ${montserrat.variable} bg-surface`}
    >
      <body className="font-body flex min-h-screen flex-col">{children}</body>
    </html>
  );
}
