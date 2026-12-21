"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";

interface PillarService {
  id: string;
  title: string;
  subtitle: string;
  startingPrice?: string;
  highlights: string[];
  featured?: boolean;
}

const pillars: PillarService[] = [
  {
    id: "fisioterapia",
    title: "Fisioterapia y Rehabilitación",
    subtitle: "Terapia manual, recuperación funcional y readaptación clínica.",
    startingPrice: "Desde 44 €",
    featured: true,
    highlights: [
      "Visita Fisioterapia (44 €)",
      "Rehabilitación (44 €)",
      "Terapia manual de la ATM (44 €)",
      "Fisioterapia a domicilio",
    ],
  },
  {
    id: "drenaje-linfatico",
    title: "Drenaje Linfático y Postoperatorio",
    subtitle: "Cuidados específicos para inflamación, edemas y recuperación.",
    startingPrice: "Desde 50 €",
    highlights: [
      "Drenaje linfático (50 €)",
      "Tratamiento para linfedema (60 €)",
      "Fisioestética",
    ],
  },
  {
    id: "osteopatia",
    title: "Osteopatía",
    subtitle: "Valoración y abordaje estructural para el equilibrio corporal.",
    startingPrice: "44 €",
    highlights: [
      "Primera visita Osteopatía (44 €)",
      "Osteopatía (44 €)",
      "Fisioterapia y osteopatía combinada (44 €)",
    ],
  },
  {
    id: "psicologia",
    title: "Psicología",
    subtitle: "Acompañamiento emocional presencial y online.",
    startingPrice: "Desde 65 €",
    highlights: [
      "Visita Psicología (65 €)",
      "Psicología online (65 €)",
      "Psiconeuroinmunología",
    ],
  },
  {
    id: "medicina-estetica",
    title: "Medicina Estética",
    subtitle: "Valoración médica inicial y tratamientos de consulta.",
    startingPrice: "1ª visita gratuita",
    highlights: [
      "Primera visita Medicina Estética y Cirugía Cosmética",
      "Infiltraciones con PRP (120 €)",
      "Tratamientos anticelulíticos",
    ],
  },
  {
    id: "infantil-enfermeria",
    title: "Infantil y Enfermería",
    subtitle: "Atención pediátrica y cuidados de enfermería en clínica.",
    startingPrice: "Desde 50 €",
    highlights: [
      "Fisioterapia pediátrica (50 €)",
      "Tratamiento cólico del lactante (50 €)",
      "Visita Enfermería y Acupuntura",
    ],
  },
];

const extraServices = [
  { name: "Pilates terapéutico", price: "44 €" },
  { name: "Fisioterapia integrativa (sucesivas)", price: "44 €" },
  { name: "Primera visita Psicología", price: "Desde 65 €" },
  { name: "Consulta psicológica online", price: "65 €" },
  { name: "Consulta online", price: "Consultar" },
];

const WHATSAPP_NUMBER = "34608765492";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export const Services = () => {
  const [showFullList, setShowFullList] = useState(false);

  const openWhatsApp = (topic: string) => {
    const message = encodeURIComponent(
      `Hola KineSalud, me gustaría pedir información sobre ${topic}.`
    );
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="servicios"
      className="max-w-6xl mx-auto px-6 py-20 md:py-28 scroll-mt-24"
    >
      {/* Cabecera editorial */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
        <div className="max-w-2xl">
          <span className="text-primary font-semibold text-xs mb-3 block uppercase tracking-[0.18em]">
            Especialidades
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Unidades clínicas pensadas para tu recuperación.
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowFullList((prev) => !prev)}
          className="self-start md:self-auto px-5 py-2.5 rounded-full text-sm font-semibold border border-border bg-surface text-foreground hover:border-primary/40 hover:text-primary transition-colors cursor-pointer"
        >
          {showFullList ? "Ocultar listado completo" : "Ver todos los servicios"}
        </button>
      </div>

      {/* Grid principal: 6 unidades limpias */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        transition={{ staggerChildren: 0.08 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {pillars.map((item) => (
          <motion.article
            key={item.id}
            variants={cardVariants}
            className={`${
              item.featured
                ? "bg-primary-soft/50 border-primary/25"
                : "bg-surface border-border"
            } rounded-3xl p-7 md:p-8 border flex flex-col justify-between gap-6 hover:border-primary/40 hover:shadow-[0_14px_34px_rgb(15,23,42,0.06)] transition-all`}
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-xs font-semibold text-primary">
                  {item.startingPrice ?? "Consultar"}
                </span>
              </div>

              <h3 className="text-xl md:text-2xl font-bold tracking-tight text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed mb-5">
                {item.subtitle}
              </p>

              <ul className="space-y-2 border-t border-border/70 pt-4 text-sm text-foreground/85">
                {item.highlights.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="text-primary font-bold leading-5"
                    >
                      ·
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => openWhatsApp(item.title)}
              className="w-full py-2.5 px-4 rounded-full text-sm font-semibold border border-border bg-background text-foreground hover:bg-primary hover:text-white hover:border-primary transition-colors cursor-pointer"
            >
              Consultar por WhatsApp
            </button>
          </motion.article>
        ))}
      </motion.div>

      {/* Desplegable opcional con el resto de servicios de Doctoralia */}
      <AnimatePresence initial={false}>
        {showFullList && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-8 bg-surface border border-border rounded-3xl p-6 md:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <h3 className="text-base font-bold text-foreground">
                  Otros servicios publicados en Doctoralia
                </h3>
                <a
                  href="https://www.doctoralia.es/clinicas/kine-salud-2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-primary hover:text-primary-hover"
                >
                  Abrir ficha oficial →
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                {extraServices.map((srv) => (
                  <button
                    key={srv.name}
                    type="button"
                    onClick={() => openWhatsApp(`${srv.name} (${srv.price})`)}
                    className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-background border border-border/80 hover:border-primary/40 text-left transition-colors cursor-pointer"
                  >
                    <span className="text-foreground font-medium">
                      {srv.name}
                    </span>
                    <span className="text-xs font-semibold text-primary whitespace-nowrap">
                      {srv.price}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="mt-8 text-xs text-muted">
        Tarifas orientativas según ficha pública de Doctoralia (pacientes privados · Registro sanitario CS12594).
      </p>
    </section>
  );
};
