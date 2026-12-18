import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Instrument_Serif, Lato } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Lost Acres Vineyard + Mercato | North Granby, Connecticut",
  description:
    "Rooted in New England. Inspired by the Mediterranean. Wine tastings, a curated Mercato and a seasonal flower farm in North Granby, Connecticut.",
};

export const viewport: Viewport = {
  themeColor: "#F7F4EE",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${lato.variable} bg-surface`}
    >
      <body className="font-body flex min-h-screen flex-col">{children}</body>
    </html>
  );
}
