"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";

interface TestimonialItem {
  id: string;
  author: string;
  date: string;
  specialist: string;
  treatment: string;
  quote: string;
}

const testimonials: TestimonialItem[] = [
  {
    id: "maite-2026-12-18",
    author: "Maite",
    date: "18 de diciembre de 2026",
    specialist: "Edna Lizbeth Zárate Cantoral",
    treatment: "Drenaje linfático",
    quote:
      "Hoy fui, por primera vez, a tratarme mi postoperatorio, después de una intervención de cirujía estética. La veo muy PROFESIONAL",
  },
  {
    id: "jaa-2026-12-04",
    author: "J.A.A",
    date: "4 de diciembre de 2026",
    specialist: "Edna Lizbeth Zárate Cantoral",
    treatment: "Visita Fisioterapia",
    quote:
      "Llevo yendo varios años y no puedo estar más encantada. Liz es una gran profesional y súper amable y atenta. La recomiendo 100%",
  },
  {
    id: "sc-2026-11-26",
    author: "S.C.",
    date: "26 de noviembre de 2026",
    specialist: "Edna Lizbeth Zárate Cantoral",
    treatment: "Visita Fisioterapia",
    quote:
      "Gracias a su eficacia, profesionalidad y cercanía mis dolores de espalda están desapareciendo desde la segunda semana. Sin duda, la mejor fisioterapeuta que he conocido.",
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
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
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
            Opiniones Verificadas · Doctoralia
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Lo que dicen nuestros pacientes.
          </h2>
        </div>

        <a
          href="https://www.doctoralia.es/clinicas/kine-salud-2"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-primary hover:text-primary-hover transition-colors whitespace-nowrap"
        >
          Ver todas en Doctoralia →
        </a>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {testimonials.map((item) => (
          <motion.article
            key={item.id}
            variants={cardVariants}
            className="bg-surface border border-border rounded-3xl p-7 flex flex-col justify-between gap-6 hover:border-primary/35 hover:shadow-[0_12px_32px_rgb(15,23,42,0.05)] transition-all"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span
                  aria-label="5 de 5 estrellas"
                  className="text-primary text-sm tracking-tight"
                >
                  ★★★★★
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-primary-soft text-primary border border-primary/15">
                  Cita verificada
                </span>
              </div>

              <p className="text-foreground/90 text-[15px] leading-relaxed">
                “{item.quote}”
              </p>
            </div>

            <div className="pt-4 border-t border-border/70 flex items-end justify-between gap-3 text-xs">
              <div>
                <p className="font-semibold text-foreground text-sm">
                  {item.author}
                </p>
                <p className
