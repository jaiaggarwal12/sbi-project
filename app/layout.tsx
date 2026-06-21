import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteNav } from "@/components/SiteNav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CounterPilot — Agentic Digital Adoption Engine | SBI Hackathon @ GFF 2026",
  description:
    "CounterPilot turns the branch counter into the on-ramp to YONO 2.0 — built on India's new mandate-delegation payment rails. SBI Hackathon @ GFF 2026.",
  keywords: [
    "SBI",
    "YONO",
    "CounterPilot",
    "UPI mandate",
    "agentic payments",
    "digital adoption",
    "GFF 2026",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen font-sans antialiased">
        <SiteNav />
        <main className="mx-auto w-full">{children}</main>
      </body>
    </html>
  );
}
