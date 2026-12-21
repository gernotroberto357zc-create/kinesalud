"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";

interface TestimonialItem {
  author: string;
  source: string;
  treatment: string;
  quote: string;
}

const testimonials: TestimonialItem[] = [
  {
    author: "Paciente verificado",
    source: "Google / Doctoralia",
    treatment: "Fisioterapia",
    quote:
      "Trato muy cercano y diagnóstico claro desde la primera sesión. Noté mejoría real en la movilidad y el dolor.",
  },
  {
    author: "Paciente verificado",
    source: "Google / Doctoralia",
    treatment: "Suelo Pélvico",
    quote:
      "Espacio tranquilo, confidencial y muy profesional. Me dieron pautas sencillas para seguir progresando en casa.",
  },
  {
    author: "Paciente verificado",
    source: "Google / Doctoralia",
    treatment: "Osteopatía",
    quote:
      "Puntualidad, explicación detallada de cada maniobra y seguimiento sin prisas. Muy recomendable en Alcalá.",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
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

export const Testimonials = () => {
  return (
    <section
      id="opiniones"
      className="max-w-6xl mx-auto px-6 py-20 md:py-28 scroll-mt-24 border-t border-border/60"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
        <div>
          <span className="text-primary font-semibold text-xs mb-3 block uppercase tracking-[0.18em]">
            Opiniones de Pacientes
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Confianza construida sesión a sesión.
          </h2>
        </div>

        <a
          href="https://www.doctoralia.es/clinicas/kine-salud-2"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-primary hover:text-primary-hover transition-colors whitespace-nowrap"
        >
          Leer reseñas en Doctoralia →
        </a>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {testimonials.map((item, idx) => (
          <motion.article
            key={idx}
            variants={cardVariants}
            className="bg-surface border border-border rounded-3xl p-7 flex flex-col justify-between gap-6 hover:border-primary/30 transition-colors"
          >
            <div>
              <div
                aria-label="5 de 5 estrellas"
                className="flex items-center gap-1 text-primary text-sm mb-4"
              >
                <span>★★★★★</span>
              </div>
              <p className="text-foreground/90 text-[15px] leading-relaxed">
                “{item.quote}”
              </p>
            </div>

            <div className="pt-4 border-t border-border/70 flex items-center justify-between text-xs text-muted">
              <div>
                <p className="font-semibold text-foreground">{item.author}</p>
                <p>{item.treatment}</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-primary-soft text-primary font-medium">
                {item.source}
              </span>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
};
