"use client";

import React from "react";

const WHATSAPP_NUMBER = "34608765492";
const MAPS_QUERY = encodeURIComponent(
  "KineSalud Calle Serracines 2 Alcala de Henares Madrid"
);

export const LocationMap = () => {
  return (
    <section
      id="contacto"
      className="max-w-6xl mx-auto px-6 py-20 md:py-28 scroll-mt-24 border-t border-border/60"
    >
      <div className="mb-12 md:mb-14">
        <span className="text-primary font-semibold text-xs mb-3 block uppercase tracking-[0.18em]">
          Ubicación y Contacto
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Visítanos en Alcalá de Henares.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Tarjeta de información */}
        <div className="lg:col-span-5 bg-surface border border-border rounded-3xl p-8 md:p-10 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                Dirección
              </p>
              <p className="text-lg font-semibold text-foreground">
                Calle Serracines, 2
              </p>
              <p className="text-sm text-muted">
                28805 Alcalá de Henares, Madrid
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                Horario habitual
              </p>
              <p className="text-sm text-foreground">
                Lunes a Viernes · Cita previa
              </p>
              <p className="text-xs text-muted mt-0.5">
                Consulta tramos disponibles en agenda online
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                Teléfono / WhatsApp
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-semibold text-primary hover:text-primary-hover transition-colors"
              >
                +34 608 765 492
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border/70">
            <a
              href="https://www.doctoralia.es/clinicas/kine-salud-2"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center px-5 py-3 rounded-full text-sm font-semibold bg-primary text-white hover:bg-primary-hover transition-colors"
            >
              Pedir cita online
            </a>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-full text-sm font-semibold border border-border text-foreground hover:bg-background text-center transition-colors"
            >
              Cómo llegar
            </a>
          </div>
        </div>

        {/* Mapa embebido */}
        <div className="lg:col-span-7 min-h-[360px] rounded-3xl overflow-hidden border border-border bg-surface">
          <iframe
            title="Mapa de ubicación de KineSalud en Alcalá de Henares"
            src={`https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`}
            className="w-full h-full min-h-[360px] border-0 grayscale-[25%] contrast-[1.02]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
};
