"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";

interface SpecialtyItem {
  id: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  subservices?: string[];
}

const WHATSAPP_NUMBER = "34608765492";

const FISIOTERAPIA_SUBSERVICES: string[] = [
  "Fisioterapia deportiva",
  "Fisioterapia del ATM",
  "Fisioterapia para cólico de Lactante",
  "Fisioterapia para embarazadas",
  "Drenaje linfático",
  "Tratamiento anticelulitico",
  "Fisioterapia dermofuncional",
  "Fisioterapia Linfedema",
];

const specialties: SpecialtyItem[] = [
  {
    id: "fisioterapia",
    title: "Fisioterapia",
    desc: "Nuestros tratamientos de fisioterapia mejorarán tus dolencias, restaurarán tu movimiento y optimizarán la funcionalidad de tu cuerpo.",
    subservices: FISIOTERAPIA_SUBSERVICES,
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 11V6a2 2 0 0 0-4 0v5" />
        <path d="M14 10V4a2 2 0 0 0-4 0v6" />
        <path d="M10 10.5V6a2 2 0 0 0-4 0v8" />
        <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
      </svg>
    ),
  },
  {
    id: "enfermeria",
    title: "Enfermería",
    desc: "Cuidados sanitarios y procedimientos en clínica con un trato cercano, seguro y totalmente personalizado para ti.",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11 2v2" />
        <path d="M5 2v2" />
        <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
        <path d="M8 15a6 6 0 0 0 12 0v-3" />
        <circle cx="20" cy="10" r="2" />
      </svg>
    ),
  },
  {
    id: "osteopatia",
    title: "Osteopatía",
    desc: "Abordaje integral y manual orientado a devolver el equilibrio natural de tu cuerpo y aliviar tensiones persistentes.",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="5" r="2" />
        <path d="m5 9 7 1 7-1" />
        <path d="M12 10v5" />
        <path d="m8 21 4-6 4 6" />
      </svg>
    ),
  },
  {
    id: "psicologia",
    title: "Psicología",
    desc: "Atención psicológica para superar tus desafíos emocionales, mejorar tu bienestar mental y vivir una vida plena y significativa.",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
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
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export const Services = () => {
  const [physioOpen, setPhysioOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const syncFromHash = () => {
      if (window.location.hash === "#servicios-fisioterapia") {
        setPhysioOpen(true);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const getWhatsAppUrl = (title: string, isSubservice = false) => {
    const text = isSubservice
      ? `Hola KineSalud, me gustaría informarme sobre ${title} en Alcalá de Henares.`
      : `Hola KineSalud, me gustaría informarme sobre ${title}.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      id="servicios"
      className="max-w-7xl mx-auto px-6 py-20 md:py-28 scroll-mt-24"
    >
      <div id="servicios-fisioterapia" className="sr-only" />

      <div className="text-center mb-14 md:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1e5f5f]">
          Nuestros servicios y tratamientos
        </h2>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7 items-start"
      >
        {specialties.map((item) => {
          const isPhysio = item.id === "fisioterapia";

          return (
            <motion.article
              key={item.id}
              variants={cardVariants}
              className="group relative bg-white rounded-2xl p-7 md:p-8 flex flex-col justify-between shadow-[0_10px_30px_rgba(15,23,42,0.05)] hover:shadow-[0_16px_38px_rgba(15,23,42,0.09)] border-t-[3px] border-t-transparent hover:border-t-[#2cb1ad] transition-all duration-300"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#1e5f5f]/10 text-[#1e5f5f] flex items-center justify-center mb-5">
                  {item.icon}
                </div>

                {isPhysio ? (
                  <button
                    type="button"
                    onClick={() => setPhysioOpen((prev) => !prev)}
                    aria-expanded={physioOpen}
                    aria-controls="subservicios-fisioterapia"
                    className="w-full text-left flex items-center justify-between gap-2 cursor-pointer mb-3"
                  >
                    <h3 className="text-xl font-bold text-[#1e5f5f] group-hover:text-[#2cb1ad] transition-colors">
                      {item.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className={`text-sm font-semibold text-[#1e5f5f] transition-transform duration-200 ${
                        physioOpen ? "rotate-180" : ""
                      }`}
                    >
                      ▾
                    </span>
                  </button>
                ) : (
                  <h3 className="text-xl font-bold text-[#1e5f5f] mb-3">
                    {item.title}
                  </h3>
                )}

                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>

                {isPhysio && item.subservices && (
                  <AnimatePresence initial={false}>
                    {physioOpen && (
                      <motion.ul
                        id="subservicios-fisioterapia"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-4 pt-4 border-t border-slate-200 space-y-2 overflow-hidden"
                      >
                        {item.subservices.map((sub) => (
                          <li key={sub}>
                            <a
                              href={getWhatsAppUrl(sub, true)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-[#1e5f5f]/10 hover:text-[#1e5f5f] transition-colors"
                            >
                              <span>{sub}</span>
                              <span className="text-[#1e5f5f] font-semibold shrink-0">
                                Infórmate aquí →
                              </span>
                            </a>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                {isPhysio ? (
                  <button
                    type="button"
                    onClick={() => setPhysioOpen((prev) => !prev)}
                    className="text-sm font-semibold text-[#1e5f5f] hover:text-[#2cb1ad] transition-colors cursor-pointer"
                  >
                    {physioOpen ? "Ocultar tratamientos" : "Ver tratamientos"}
                  </button>
                ) : (
                  <a
                    href={getWhatsAppUrl(item.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#1e5f5f] hover:text-[#2cb1ad] transition-colors"
                  >
                    Infórmate aquí →
                  </a>
                )}

                <a
                  href={getWhatsAppUrl(item.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-slate-500 hover:text-[#1e5f5f] transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
};
