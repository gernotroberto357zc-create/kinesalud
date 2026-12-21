"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";

interface SpecialistItem {
  id: string;
  name: string;
  role: string;
  reviewsLabel: string;
  bio: string;
  focus: string[];
  image?: string;
  doctoraliaUrl: string;
}

const WHATSAPP_NUMBER = "34608765492";

const specialists: SpecialistItem[] = [
  {
    id: "edna-zarate",
    name: "Edna Lizbeth Zárate Cantoral",
    role: "Fisioterapeuta",
    reviewsLabel: "127 opiniones en Doctoralia",
    bio: "Especialista en terapia manual, recuperación funcional y seguimiento de pacientes en Alcalá de Henares, con experiencia destacada en dolor de espalda, contracturas y drenaje linfático postoperatorio.",
    focus: [
      "Fisioterapia y contracturas",
      "Drenaje linfático y postoperatorio",
      "Recuperación funcional",
    ],
    image: undefined, // Coloca aquí la ruta en public/, p. ej. "/images/edna-zarate.jpg"
    doctoraliaUrl: "https://www.doctoralia.es/clinicas/kine-salud-2",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export const Especialistas = () => {
  const getWhatsAppUrl = (name: string) => {
    const message = encodeURIComponent(
      `Hola KineSalud, me gustaría pedir cita o información con ${name}.`
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  };

  return (
    <section
      id="especialistas"
      className="max-w-6xl mx-auto px-6 py-20 md:py-28 scroll-mt-24 border-t border-border/60"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14"
      >
        <div>
          <span className="text-primary font-semibold text-xs mb-3 block uppercase tracking-[0.18em]">
            Especialistas
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Conoce a tu fisioterapeuta.
          </h2>
        </div>

        <a
          href="https://www.doctoralia.es/clinicas/kine-salud-2"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover transition-colors whitespace-nowrap"
        >
          <span>Ver perfil en Doctoralia</span>
          <span aria-hidden="true">→</span>
        </a>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6"
      >
        {specialists.map((person) => (
          <motion.article
            key={person.id}
            variants={cardVariants}
            className="lg:col-span-12 bg-surface border border-border rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 transition-all duration-300 hover:border-primary/35 hover:shadow-[0_12px_32px_rgb(15,23,42,0.06)]"
          >
            <div className="md:col-span-4 min-h-[280px] bg-primary-soft/50 flex items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-border/60">
              {person.image ? (
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-28 h-28 rounded-full bg-primary/12 text-primary flex items-center justify-center text-3xl font-bold tracking-tight">
                  EZ
                </div>
              )}
            </div>

            <div className="md:col-span-8 p-8 md:p-10 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary-soft border border-primary/15 px-3 py-1 rounded-full">
                    {person.role}
                  </span>
                  <span className="text-xs font-medium text-muted">
                    {person.reviewsLabel}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-3">
                  {person.name}
                </h3>

                <p className="text-muted text-base leading-relaxed max-w-2xl mb-6">
                  {person.bio}
                </p>

                <div className="flex flex-wrap gap-2">
                  {person.focus.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-medium text-foreground/85 bg-background border border-border px-3 py-1.5 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-border/70 flex flex-wrap items-center gap-3">
                <a
                  href={getWhatsAppUrl(person.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold bg-primary text-white hover:bg-primary-hover transition-colors"
                >
                  Pedir cita por WhatsApp
                </a>
                <a
                  href={person.doctoraliaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold border border-border text-foreground hover:bg-background transition-colors"
                >
                  Ver en Doctoralia
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
};
