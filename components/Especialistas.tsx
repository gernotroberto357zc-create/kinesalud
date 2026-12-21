"use client";

import React from "react";

interface SpecialistInfo {
  id: string;
  name: string;
  role: string;
  clinic: string;
  reviewsSummary: string;
  summary: string;
  specialties: string[];
  highlights: string[];
  image?: string;
  doctoraliaUrl: string;
}

const WHATSAPP_NUMBER = "34608765492";

const specialists: SpecialistInfo[] = [
  {
    id: "edna-lizbeth-zarate-cantoral",
    name: "Edna Lizbeth Zárate Cantoral",
    role: "Fisioterapeuta",
    clinic: "KineSalud · Calle Serracines, 2, Alcalá de Henares",
    reviewsSummary: "127 opiniones en Doctoralia",
    summary:
      "Fisioterapeuta de referencia en KineSalud con enfoque práctico, cercano y orientado a la recuperación funcional. Destaca especialmente en el abordaje de dolor de espalda, contracturas y drenaje linfático postoperatorio.",
    specialties: [
      "Fisioterapia y contracturas",
      "Drenaje linfático postoperatorio",
      "Terapia manual y recuperación",
    ],
    highlights: [
      "Valoración individualizada desde la primera sesión",
      "Seguimiento en procesos postquirúrgicos y estéticos",
      "Atención presencial en clínica (solo pacientes privados)",
    ],
    image: undefined, // Ej.: "/images/edna-zarate.jpg"
    doctoraliaUrl: "https://www.doctoralia.es/clinicas/kine-salud-2",
  },
];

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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
        <div>
          <span className="text-primary font-semibold text-xs mb-3 block uppercase tracking-[0.18em]">
            Especialistas
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Equipo clínico de KineSalud.
          </h2>
        </div>

        <a
          href="https://www.doctoralia.es/clinicas/kine-salud-2"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-primary hover:text-primary-hover transition-colors whitespace-nowrap"
        >
          Ver perfil en Doctoralia →
        </a>
      </div>

      <div className="space-y-6">
        {specialists.map((person) => (
          <article
            key={person.id}
            className="bg-surface border border-border rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-[0_10px_28px_rgba(15,23,42,0.04)]"
          >
            {/* Columna visual */}
            <div className="md:col-span-4 min-h-[260px] bg-primary-soft/60 flex flex-col items-center justify-center p-8 border-b md:border-b-0 md:border-r border-border/70 text-center">
              {person.image ? (
                <img
                  src={person.image}
                  alt={`${person.name} — ${person.role}`}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <>
                  <div className="w-24 h-24 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold tracking-tight mb-4">
                    EL
                  </div>
                  <p className="text-sm font-semibold text-foreground">
                    {person.name}
                  </p>
                  <p className="text-xs text-muted mt-1">{person.reviewsSummary}</p>
                </>
              )}
            </div>

            {/* Columna de información */}
            <div className="md:col-span-8 p-7 md:p-10 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary-soft border border-primary/15 px-3 py-1 rounded-full">
                    {person.role}
                  </span>
                  <span className="text-xs font-medium text-muted">
                    {person.reviewsSummary}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                  {person.name}
                </h3>
                <p className="text-xs font-medium text-muted mt-1 mb-4">
                  {person.clinic}
                </p>

                <p className="text-foreground/90 text-[15px] md:text-base leading-relaxed mb-5">
                  {person.summary}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {person.specialties.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-medium text-foreground bg-background border border-border px-3 py-1.5 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <ul className="space-y-2 text-sm text-muted border-t border-border/70 pt-4">
                  {person.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-border/70 flex flex-wrap items-center gap-3">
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
          </article>
        ))}
      </div>
    </section>
  );
};
