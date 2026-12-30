// app/layout.tsx
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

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
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased flex flex-col pb-20 md:pb-0">
        <Navbar />
        <main className="flex-1">{children}</main>
        <WhatsAppButton />
      </body>
    </html>
  );
}
