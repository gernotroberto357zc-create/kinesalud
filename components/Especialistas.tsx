"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";

interface SpecialistItem {
  name: string;
  role: string;
  collegiate?: string;
  bio: string;
  image?: string;
}

const specialists: SpecialistItem[] = [
  {
    name: "Edna Zárate Cantoral",
    role: "Fisioterapeuta y Osteópata",
    collegiate: "Col. por confirmar",
    bio: "Enfoque clínico centrado en terapia manual, recuperación funcional y salud del suelo pélvico en Alcalá de Henares.",
    // Coloca la imagen en public/images/edna.jpg o deja undefined para mostrar inicial
    image: undefined,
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export const Especialistas = () => {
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
            Equipo Clínico
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Especialistas dedicados a tu recuperación.
          </h2>
        </div>

        <a
          href="https://www.doctoralia.es/clinicas/kine-salud-2"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover transition-colors whitespace-nowrap"
        >
          <span>Ver disponibilidad en Doctoralia</span>
          <span aria-hidden="true">→</span>
        </a>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {specialists.map((person) => (
          <motion.article
            key={person.name}
            variants={cardVariants}
            className="bg-surface border border-border rounded-3xl overflow-hidden flex flex-col transition-all duration-300 hover:border-primary/35 hover:shadow-[0_12px_32px_rgb(15,23,42,0.06)]"
          >
            <div className="aspect-[4/5] w-full bg-primary-soft/50 flex items-center justify-center overflow-hidden border-b border-border/60">
              {person.image ? (
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-primary/10 text-primary flex items-center justify-center text-3xl font-bold">
                  {person.name
                    .split(" ")
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join("")}
                </div>
              )}
            </div>

            <div className="p-7 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1.5">
                  {person.role}
                </p>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {person.name}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {person.bio}
                </p>
              </div>

              {person.collegiate && (
                <p className="mt-5 pt-4 border-t border-border/70 text-xs text-muted">
                  {person.collegiate}
                </p>
              )}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
};
