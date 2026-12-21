"use client";

import { motion, type Variants } from "framer-motion";
import { Services } from "@/components/Services";
import { Especialistas } from "@/components/Especialistas";
import { Testimonials } from "@/components/Testimonials";
import { LocationMap } from "@/components/LocationMap";
import Footer from "@/components/Footer";

const revealVariant: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const WHATSAPP_URL =
  "https://wa.me/34608765492?text=" +
  encodeURIComponent(
    "Hola KineSalud, me gustaría pedir cita o información en Alcalá de Henares."
  );

export default function Home() {
  return (
    <div className="relative overflow-x-clip">
      {/* Hero Section */}
      <section
        id="clinica"
        className="relative pt-36 md:pt-44 pb-20 md:pb-28 px-6 bg-surface border-b border-border/60"
      >
        {/* Halo ambiental clínico muy sutil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-24 h-80 bg-[radial-gradient(ellipse_at_top,rgba(15,118,110,0.09),transparent_70%)]"
        />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={revealVariant}
          className="relative max-w-5xl mx-auto text-center"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-7 text-xs font-semibold tracking-[0.18em] uppercase bg-primary-soft text-primary border border-primary/15 rounded-full">
            Alcalá de Henares · Clínica Multidisciplinar
          </span>

          <h1 className="font-editorial text-5xl sm:text-6xl md:text-7xl font-normal tracking-tight text-foreground mb-7 leading-[1.06]">
            Clínica multidisciplinar en{" "}
            <span className="block sm:inline text-primary font-semibold">
              Alcalá de Henares.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            Fisioterapia, drenaje linfático, osteopatía y psicología con trato
            privado y seguimiento real. Escríbenos por WhatsApp y te orientamos
            sobre tu primera consulta.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-base bg-primary text-white hover:bg-primary-hover shadow-sm hover:shadow transition-all duration-200 active:scale-[0.98]"
            >
              Consultar por WhatsApp
            </a>
            <a
              href="https://www.doctoralia.es/clinicas/kine-salud-2"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-3 font-semibold text-base text-foreground hover:text-primary transition-colors"
            >
              <span>Agenda en Doctoralia</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>

          {/* Barra de confianza discreta */}
          <div className="mt-14 pt-8 border-t border-border/70 max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-muted">
            <div className="flex flex-col items-center">
              <span className="font-semibold text-foreground">
                Atención privada 1 a 1
              </span>
              <span>Valoración y seguimiento adaptado</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-semibold text-foreground">
                4 especialidades
              </span>
              <span>Fisioterapia, enfermería, osteopatía y psicología</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-semibold text-foreground">
                Contacto directo
              </span>
              <span>WhatsApp y cita online en Doctoralia</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Secciones de la página */}
      <Services />
      <Especialistas />
      <Testimonials />
      <LocationMap />
      <Footer />
    </div>
  );
}
