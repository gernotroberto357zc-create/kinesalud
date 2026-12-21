"use client";

import React, { useState } from "react";
import { motion, type Variants } from "framer-motion";

type AreaFilter =
  | "todas"
  | "fisioterapia"
  | "osteopatia"
  | "psicologia"
  | "enfermeria"
  | "medicina-estetica";

interface ServiceItem {
  id: string;
  title: string;
  area: Exclude<AreaFilter, "todas">;
  areaLabel: string;
  price?: string;
  desc: string;
  featured?: boolean;
}

const services: ServiceItem[] = [
  {
    id: "visita-fisioterapia",
    title: "Visita Fisioterapia",
    area: "fisioterapia",
    areaLabel: "Fisioterapia",
    price: "44 €",
    desc: "Valoración y tratamiento de fisioterapia adaptado a cada paciente.",
    featured: true,
  },
  {
    id: "drenaje-linfatico",
    title: "Drenaje linfático",
    area: "fisioterapia",
    areaLabel: "Fisioterapia",
    price: "50 €",
    desc: "Técnica manual orientada a la retención de líquidos y recuperación postoperatoria.",
  },
  {
    id: "pilates-terapeutico",
    title: "Pilates terapéutico",
    area: "fisioterapia",
    areaLabel: "Fisioterapia",
    price: "44 €",
    desc: "Trabajo controlado de postura, estabilidad y movilidad.",
  },
  {
    id: "terapia-manual-atm",
    title: "Terapia manual de la ATM",
    area: "fisioterapia",
    areaLabel: "Fisioterapia",
    price: "44 €",
    desc: "Abordaje específico de la articulación temporomandibular.",
  },
  {
    id: "tratamiento-linfedema",
    title: "Tratamiento para linfedema",
    area: "fisioterapia",
    areaLabel: "Fisioterapia",
    price: "60 €",
    desc: "Manejo clínico especializado para el control del edema.",
  },
  {
    id: "colico-lactante",
    title: "Tratamiento cólico del lactante",
    area: "fisioterapia",
    areaLabel: "Fisioterapia",
    price: "50 €",
    desc: "Atención suave y especializada para bebés.",
  },
  {
    id: "rehabilitacion",
    title: "Rehabilitación",
    area: "fisioterapia",
    areaLabel: "Fisioterapia",
    price: "44 €",
    desc: "Recuperación funcional tras lesiones o intervenciones.",
  },
  {
    id: "fisioterapia-domicilio",
    title: "Fisioterapia a domicilio",
    area: "fisioterapia",
    areaLabel: "Fisioterapia",
    desc: "Sesiones en casa cuando el desplazamiento es complejo.",
  },
  {
    id: "fisioestetica",
    title: "Fisioestética",
    area: "fisioterapia",
    areaLabel: "Fisioterapia",
    desc: "Tratamientos corporales y faciales desde la fisioterapia.",
  },
  {
    id: "fisioterapia-pediatrica",
    title: "Fisioterapia pediátrica",
    area: "fisioterapia",
    areaLabel: "Fisioterapia",
    price: "50 €",
    desc: "Valoración y seguimiento del desarrollo motor infantil.",
  },
  {
    id: "fisioterapia-integrativa",
    title: "Fisioterapia integrativa",
    area: "fisioterapia",
    areaLabel: "Fisioterapia",
    price: "44 €",
    desc: "Visitas sucesivas con enfoque global.",
  },
  {
    id: "primera-visita-osteopatia",
    title: "Primera visita Osteopatía",
    area: "osteopatia",
    areaLabel: "Osteopatía",
    price: "44 €",
    desc: "Evaluación inicial osteopática y plan de tratamiento.",
  },
  {
    id: "osteopatia",
    title: "Osteopatía",
    area: "osteopatia",
    areaLabel: "Osteopatía",
    price: "44 €",
    desc: "Tratamiento osteopático para el equilibrio musculoesquelético.",
  },
  {
    id: "fisio-osteopatia-combinada",
    title: "Fisioterapia y osteopatía combinada",
    area: "osteopatia",
    areaLabel: "Osteopatía",
    price: "44 €",
    desc: "Sesión conjunta de fisioterapia y osteopatía.",
  },
  {
    id: "visita-psicologia",
    title: "Visita Psicología",
    area: "psicologia",
    areaLabel: "Psicología",
    price: "65 €",
    desc: "Sesión psicológica individual presencial.",
  },
  {
    id: "psicologia-online",
    title: "Psicología online",
    area: "psicologia",
    areaLabel: "Psicología",
    price: "65 €",
    desc: "Acompañamiento psicológico por videoconsulta.",
  },
  {
    id: "primera-visita-psicologia",
    title: "Primera visita Psicología",
    area: "psicologia",
    areaLabel: "Psicología",
    price: "Desde 65 €",
    desc: "Entrevista y valoración inicial con el equipo de psicología.",
  },
  {
    id: "psiconeuroinmunologia",
    title: "Psiconeuroinmunología",
    area: "psicologia",
    areaLabel: "Psicología",
    desc: "Abordaje integrativo entre sistema nervioso, inmune y hábitos.",
  },
  {
    id: "visita-enfermeria",
    title: "Visita Enfermería",
    area: "enfermeria",
    areaLabel: "Enfermería",
    desc: "Cuidados y procedimientos de enfermería en clínica.",
  },
  {
    id: "acupuntura",
    title: "Acupuntura",
    area: "enfermeria",
    areaLabel: "Enfermería",
    desc: "Aplicación complementaria según criterio clínico.",
  },
  {
    id: "primera-visita-medicina-estetica",
    title: "Primera visita Medicina Estética y Cirugía Cosmética",
    area: "medicina-estetica",
    areaLabel: "Medicina Estética",
    price: "Servicio gratuito",
    desc: "Valoración médica inicial sin coste.",
  },
  {
    id: "tratamientos-anticeluliticos",
    title: "Tratamientos anticelulíticos",
    area: "medicina-estetica",
    areaLabel: "Medicina Estética",
    desc: "Opciones orientadas a mejorar textura y circulación local.",
  },
  {
    id: "infiltraciones-prp",
    title: "Infiltraciones con PRP",
    area: "medicina-estetica",
    areaLabel: "Medicina Estética",
    price: "120 €",
    desc: "Plasma rico en plaquetas bajo indicación médica.",
  },
];

const WHATSAPP_NUMBER = "34608765492";

const filters: { key: AreaFilter; label: string }[] = [
  { key: "todas", label: "Todos" },
  { key: "fisioterapia", label: "Fisioterapia" },
  { key: "osteopatia", label: "Osteopatía" },
  { key: "psicologia", label: "Psicología" },
  { key: "enfermeria", label: "Enfermería" },
  { key: "medicina-estetica", label: "Medicina Estética" },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export const Services = () => {
  const [selectedArea, setSelectedArea] = useState<AreaFilter>("todas");

  const visibleServices =
    selectedArea === "todas"
      ? services
      : services.filter((s) => s.area === selectedArea);

  const handleServiceClick = (service: ServiceItem) => {
    const pricePart = service.price ? ` (${service.price})` : "";
    const message = encodeURIComponent(
      `Hola KineSalud, me gustaría pedir información o cita para ${service.title}${pricePart}.`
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
            Servicios · Doctoralia
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground max-w-2xl">
            Cartera asistencial de Kine Salud.
          </h2>
        </div>

        <a
          href="https://www.doctoralia.es/clinicas/kine-salud-2"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-primary hover:text-primary-hover transition-colors whitespace-nowrap"
        >
          Ver ficha completa en Doctoralia →
        </a>
      </div>

      <div className="flex flex-wrap gap-2 mb-10">
        {filters.map((tab) => {
          const active = selectedArea === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setSelectedArea(tab.key)}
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

      <motion.div
        key={selectedArea}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {visibleServices.map((service) => (
          <motion.div
            key={service.id}
            variants={cardVariants}
            onClick={() => handleServiceClick(service)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleServiceClick(service);
              }
            }}
            className={`${
              service.featured
                ? "bg-primary-soft/60 border-primary/25"
                : "bg-surface border-border"
            } p-6 md:p-7 rounded-3xl flex flex-col justify-between border transition-all duration-200 hover:border-primary/40 hover:shadow-[0_12px_28px_rgb(15,23,42,0.06)] group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-primary bg-primary-soft border border-primary/15 px-3 py-1 rounded-full">
                  {service.areaLabel}
                </span>
                {service.price && (
                  <span className="text-sm font-bold text-foreground">
                    {service.price}
                  </span>
                )}
              </div>

              <h3 className="text-xl font-bold tracking-tight text-foreground mb-2 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>

            <div className="flex items-center justify-between pt-5 mt-5 border-t border-border/70">
              <span className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                Consultar por WhatsApp
              </span>
              <span
                aria-hidden="true"
                className="text-sm text-muted group-hover:text-primary group-hover:translate-x-0.5 transition-all"
              >
                →
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <p className="mt-8 text-xs text-muted">
        Precios orientativos según la ficha pública de Doctoralia (solo pacientes privados; registro sanitario CS12594). Sujetos a confirmación en agenda.
      </p>
    </section>
  );
};
