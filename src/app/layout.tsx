import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400"],
  style: ["normal", "italic"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Srijan Jha — Data & Full-Stack Engineer",
  description:
    "B.Tech CSE '27 at VIT Bhopal & Incoming Associate Data Engineer at v4c.ai. Building reliable backend systems, immutable financial ledgers, and full-stack web apps.",
  openGraph: {
    title: "Srijan Jha — Data & Full-Stack Engineer",
    description:
      "Building reliable backend systems, immutable financial ledgers, and full-stack web apps.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${mono.variable} scroll-smooth`}
    >
      <body className="bg-[#141210] text-[#F5F2EB] font-sans antialiased selection:bg-[#D99B52]/30 selection:text-[#F5F2EB]">
        {children}
      </body>
    </html>
  );
}
