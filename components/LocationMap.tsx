"use client";

import React from "react";

const WHATSAPP_NUMBER = "34608765492";
const WHATSAPP_INFO_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hola KineSalud, me gustaría pedir información sobre vuestros tratamientos y disponibilidad."
)}`;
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
                href={WHATSAPP_INFO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-semibold text-primary hover:text-primary-hover transition-colors"
              >
                +34 608 765 492
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-4 border-t border-border/70">
            <a
              href="https://www.doctoralia.es/clinicas/kine-salud-2"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-5 py-3 rounded-full text-sm font-semibold bg-primary text-white hover:bg-primary-hover transition-colors"
            >
              Pedir cita online
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={WHATSAPP_INFO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-sm font-semibold border border-[#25D366]/40 text-[#128C7E] bg-[#25D366]/10 hover:bg-[#25D366]/20 transition-colors"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.21-1.63a11.9 11.9 0 0 0 5.85 1.5h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.2-3.52-8.42ZM12.06 21.85h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.69.97.98-3.6-.23-.37a9.87 9.87 0 0 1-1.51-5.29c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.88-9.93 9.88Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                </svg>
                <span>Pedir info</span>
              </a>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-3 rounded-full text-sm font-semibold border border-border text-foreground hover:bg-background transition-colors"
              >
                Cómo llegar
              </a>
            </div>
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
