import type { Metadata } from "next";
import type { JSX, ReactNode } from "react";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin-ext"],
});

export const metadata: Metadata = {
  title: "Wrivo — KI-Texter für Ihr Unternehmen",
  description:
    "Wrivo schreibt Blog-Artikel, Captions und E-Mails, die wirklich nach Ihrem Unternehmen klingen. Trainiert auf fünf Sätzen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>): JSX.Element {
  return (
    <html
      lang="de"
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
