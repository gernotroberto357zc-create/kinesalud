"use client";

import React, { useState } from "react";
import { motion, type Variants } from "framer-motion";

type FilterKey = "todas" | "fisio" | "medicina";

interface TestimonialItem {
  id: string;
  author: string;
  date: string;
  specialist: string;
  treatment: string;
  category: Exclude<FilterKey, "todas">;
  quote: string;
}

const testimonials: TestimonialItem[] = [
  {
    id: "maite-2026-12-18",
    author: "Maite",
    date: "18 de diciembre de 2026",
    specialist: "Edna Lizbeth Zárate Cantoral",
    treatment: "Drenaje linfático",
    category: "fisio",
    quote:
      "Hoy fui, por primera vez, a tratarme mi postoperatorio, después de una intervención de cirujía estética. La veo muy PROFESIONAL",
  },
  {
    id: "jaa-2026-12-04",
    author: "J.A.A",
    date: "4 de diciembre de 2026",
    specialist: "Edna Lizbeth Zárate Cantoral",
    treatment: "Visita Fisioterapia",
    category: "fisio",
    quote:
      "Llevo yendo varios años y no puedo estar más encantada. Liz es una gran profesional y súper amable y atenta. La recomiendo 100%",
  },
  {
    id: "carlos-2026-12-03",
    author: "Carlos M.",
    date: "3 de diciembre de 2026",
    specialist: "Edna Lizbeth Zárate Cantoral",
    treatment: "Visita Fisioterapia",
    category: "fisio",
    quote:
      "Muy recomendable, tratamiento de las contracturas muy efectivo",
  },
  {
    id: "sc-2026-11-26",
    author: "S.C.",
    date: "26 de noviembre de 2026",
    specialist: "Edna Lizbeth Zárate Cantoral",
    treatment: "Visita Fisioterapia",
    category: "fisio",
    quote:
      "Gracias a su eficacia, profesionalidad y cercanía mis dolores de espalda están desapareciendo desde la segunda semana. Sin duda, la mejor fisioterapeuta que he conocido.",
  },
  {
    id: "miguel-2026-11-26",
    author: "Miguel Valera",
    date: "26 de noviembre de 2026",
    specialist: "Edna Lizbeth Zárate Cantoral",
    treatment: "Visita Fisioterapia",
    category: "fisio",
    quote:
      "Excelente trato, entendió mis síntomas a la primera y me dio buenos consejos para hacer en casa además de un fuerte masaje para tratar mi tendinitis. Muy contento!",
  },
  {
    id: "dcl-2026-11-25",
    author: "Dcl",
    date: "25 de noviembre de 2026",
    specialist: "Dra. Cristina Paz Romero",
    treatment: "Valoración inicial",
    category: "medicina",
    quote:
      "Fui hacerme una revisión en la cara y la Doctora me inyectó Nctf, me gustó como me lo aplicó y la forma de explicarme las cosas, muy buena atención, volveré pronto",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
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
  const [filter, setFilter] = useState<FilterKey>("todas");

  const filtered =
    filter === "todas"
      ? testimonials
      : testimonials.filter((item) => item.category === filter);

  return (
    <section
      id="opiniones"
      className="max-w-6xl mx-auto px-6 py-20 md:py-28 scroll-mt-24 border-t border-border/60"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
        <div>
          <span className="text-primary font-semibold text-xs mb-3 block uppercase tracking-[0.18em]">
            Opiniones Verificadas · Doctoralia
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Lo que dicen nuestros pacientes.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { key: "todas", label: "Todas" },
              { key: "fisio", label: "Fisioterapia y drenaje" },
              { key: "medicina", label: "Valoración médica" },
            ] as const
          ).map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-primary text-white shadow-sm"
                    : "bg-surface text-muted border border-border hover:text-foreground hover:border-primary/30"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        key={filter}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filtered.map((item) => (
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
                <p className="text-muted mt-0.5">
                  {item.specialist} · {item.treatment}
                </p>
              </div>
              <span className="text-muted whitespace-nowrap">{item.date}</span>
            </div>
          </motion.article>
        ))}
      </motion.div>

      <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-border/60 text-sm text-muted">
        <p>
          Reseñas recientes publicadas en Doctoralia (noviembre–diciembre de 2026).
        </p>
        <a
          href="https://www.doctoralia.es/clinicas/kine-salud-2"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-primary hover:text-primary-hover transition-colors whitespace-nowrap"
        >
          Ver todas las reseñas en Doctoralia →
        </a>
      </div>
    </section>
  );
};
