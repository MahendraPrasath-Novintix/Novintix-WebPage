import type { Metadata } from "next";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageShell from "@/components/PageShell";
import { Motion } from "@/components/Motion";
import { Interactions } from "@/components/Interactions";

const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"] });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});
const mono = JetBrains_Mono({ variable: "--font-mono-jb", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "NovintiX", template: "%s · NovintiX" },
  description: "Accelerate Transformation To Shape Your Future.",
  icons: { icon: "/assets/favicon.ico", shortcut: "/assets/favicon.ico", apple: "/assets/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${interTight.variable} ${instrument.variable} ${mono.variable}`}>
      <body>
        <Motion />
        <Interactions />
        <Header />
        <main><PageShell>{children}</PageShell></main>
        <Footer />
      </body>
    </html>
  );
}
