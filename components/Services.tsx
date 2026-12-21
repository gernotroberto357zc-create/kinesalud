"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";

interface ServiceItem {
  title: string;
  desc: string;
  tag: string;
  size: string;
  featured?: boolean;
}

const services: ServiceItem[] = [
  {
    title: "Fisioterapia",
    tag: "Terapia Manual & Avanzada",
    desc: "Recuperación funcional personalizada para lesiones deportivas, contracturas y dolores crónicos de espalda o articulaciones.",
    size: "md:col-span-2",
    featured: true,
  },
  {
    title: "Osteopatía",
    tag: "Enfoque Integral",
    desc: "Tratamiento estructural, visceral y craneal para devolver el equilibrio natural a tu cuerpo.",
    size: "md:col-span-1",
  },
  {
    title: "Suelo Pélvico",
    tag: "Salud Íntima",
    desc: "Valoración especializada, prevención y recuperación postparto en un entorno cercano y confidencial.",
    size: "md:col-span-1",
  },
  {
    title: "Rehabilitación",
    tag: "Readaptación Activa",
    desc: "Programas de ejercicio terapéutico guiado para recuperar movilidad, fuerza y volver a tu mejor nivel con seguridad.",
    size: "md:col-span-2",
  },
];

// Número real de la clínica (con prefijo 34, sin + ni espacios)
const WHATSAPP_NUMBER = "34608765492";

export const Services = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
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

  const handleServiceClick = (serviceTitle: string) => {
    const message = encodeURIComponent(
      `Hola KineSalud, me gustaría pedir información o cita para ${serviceTitle}.`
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
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.5 }}
        className="flex flex-col mb-12 md:mb-14"
      >
        <span className="text-primary font-semibold text-xs mb-3 uppercase tracking-[0.18em]">
          Nuestras Especialidades
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground max-w-2xl">
          Cuidado profesional para tu bienestar integral.
        </h2>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            onClick={() => handleServiceClick(service.title)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleServiceClick(service.title);
              }
            }}
            whileHover={{ y: -4 }}
            className={`${service.size} ${
              service.featured
                ? "bg-primary-soft/60 border-primary/20"
                : "bg-surface border-border"
            } p-8 md:p-10 rounded-3xl flex flex-col justify-between min-h-[290px] border transition-all duration-300 hover:border-primary/40 hover:shadow-[0_12px_32px_rgb(15,23,42,0.06)] group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
          >
            <div>
              <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-primary bg-primary-soft border border-primary/15 px-3 py-1 rounded-full mb-5">
                {service.tag}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-3 transition-colors group-hover:text-primary">
                {service.title}
              </h3>
              <p className="text-muted text-base md:text-[17px] leading-relaxed max-w-md">
                {service.desc}
              </p>
            </div>

            <div className="flex items-center justify-between pt-6 mt-6 border-t border-border/70">
              <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                Consultar tratamiento
              </span>
              <div className="bg-background text-foreground rounded-full p-3 border border-border group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14m-7-7 7 7-7 7" />
                </svg>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
