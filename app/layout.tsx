// app/layout.tsx
import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KineSalud | Clínica de Fisioterapia en Alcalá de Henares",
  description:
    "Clínica de fisioterapia, osteopatía, enfermería y psicología en Alcalá de Henares. Atención personalizada basada en evidencia clínica.",
  icons: {
    icon: "/images/favicon-64.png",
    apple: "/images/logo-kinesalud-192.png",
  },
  openGraph: {
    title: "KineSalud | Clínica de Fisioterapia en Alcalá de Henares",
    images: ["/images/og.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased flex flex-col pb-20 md:pb-0">
        <Navbar />
        <main className="flex-1">{children}</main>
        <WhatsAppButton />
      </body>
    </html>
  );
}
