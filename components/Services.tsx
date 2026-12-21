"use client";

import React, { useState } from "react";
import { motion, type Variants } from "framer-motion";

type SpecialtyKey = "todas" | "fisioterapia" | "enfermeria" | "osteopatia" | "psicologia";

interface SpecialtyItem {
  id: Exclude<SpecialtyKey, "todas">;
  title: string;
  desc: string;
  featured?: boolean;
}

const specialties: SpecialtyItem[] = [
  {
    id: "fisioterapia",
    title: "Fisioterapia",
    desc: "Recuperación funcional, terapia manual, drenaje linfático y rehabilitación adaptada a cada paciente.",
    featured: true,
  },
  {
    id: "enfermeria",
    title: "Enfermería",
    desc: "Cuidados sanitarios y procedimientos en consulta con un trato cercano y protocolizado.",
  },
  {
    id: "osteopatia",
    title: "Osteopatía",
    desc: "Abordaje estructural y valoración integral para recuperar el equilibrio musculoesquelético.",
  },
  {
    id: "psicologia",
    title: "Psicología",
    desc: "Acompañamiento psicológico presencial y online con enfoque profesional y confidencial.",
  },
];

const tabs: { key: SpecialtyKey; label: string }[] = [
  { key: "todas", label: "Mostrar todos" },
  { key: "fisioterapia", label: "Fisioterapia" },
  { key: "enfermeria", label: "Enfermería" },
  { key: "osteopatia", label: "Osteopatía" },
  { key: "psicologia", label: "Psicología" },
];

const WHATSAPP_NUMBER = "34608765492";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export const Services = () => {
  const [selected, setSelected] = useState<SpecialtyKey>("todas");

  const visibleItems =
    selected === "todas"
      ? specialties
      : specialties.filter((item) => item.id === selected);

  const openWhatsApp = (title: string) => {
    const message = encodeURIComponent(
      `Hola KineSalud, me gustaría pedir información sobre la especialidad de ${title}.`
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
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
        <div>
          <span className="text-primary font-semibold text-xs mb-3 block uppercase tracking-[0.18em]">
            Nuestras especialidades
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Atención clínica en Alcalá de Henares.
          </h2>
        </div>

        <a
          href="https://www.doctoralia.es/clinicas/kine-salud-2"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-primary hover:text-primary-hover transition-colors whitespace-nowrap"
        >
          Ver ficha en Doctoralia →
        </a>
      </div>

      {/* Pestañas de filtro */}
      <div className="flex flex-wrap gap-2 mb-10">
        {tabs.map((tab) => {
          const active = selected === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setSelected(tab.key)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                active
                  ? "bg-primary text-white shadow-sm"
                  : "bg-surface text-muted border border-border hover:text-foreground hover:border-primary/35"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Grid limpio */}
      <motion.div
        key={selected}
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.08 }}
        className={`grid grid-cols-1 gap-6 ${
          visibleItems.length === 1 ? "max-w-xl" : "md:grid-cols-2"
        }`}
      >
        {visibleItems.map((item) => (
          <motion.article
            key={item.id}
            variants={cardVariants}
            className={`${
              item.featured
                ? "bg-primary-soft/55 border-primary/25"
                : "bg-surface border-border"
            } rounded-3xl p-8 border flex flex-col justify-between gap-6 hover:border-primary/40 hover:shadow-[0_14px_34px_rgb(15,23,42,0.06)] transition-all`}
          >
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-foreground mb-2.5">
                {item.title}
              </h3>
              <p className="text-sm md:text-[15px] text-muted leading-relaxed">
                {item.desc}
              </p>
            </div>

            <div className="pt-4 border-t border-border/70 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => openWhatsApp(item.title)}
                className="text-sm font-semibold text-primary hover:text-primary-hover transition-colors cursor-pointer"
              >
                Consultar por WhatsApp →
              </button>
              <a
                href="https://www.doctoralia.es/clinicas/kine-salud-2"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-muted hover:text-foreground transition-colors"
              >
                Cita online
              </a>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
};
