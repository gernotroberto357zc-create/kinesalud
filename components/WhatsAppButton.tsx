"use client";

import React from "react";

const WHATSAPP_URL =
  "https://wa.me/34608765492?text=" +
  encodeURIComponent("Hola KineSalud, me gustaría consultar disponibilidad.");

export const WhatsAppButton = () => {
  return (
    <>
      {/* Escritorio */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:inline-flex fixed right-6 bottom-6 z-40 items-center gap-3 rounded-full bg-primary hover:bg-primary-hover text-white px-5 py-3 shadow-[0_14px_32px_rgba(15,23,42,0.22)] transition-all"
      >
        <span className="flex flex-col leading-tight text-left">
          <span className="text-sm font-semibold">WhatsApp</span>
          <span className="text-[11px] text-white/85">+34 608 765 492</span>
        </span>
      </a>

      {/* Barra fija inferior en móvil */}
      <div className="md:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 p-2.5 bg-surface/95 backdrop-blur border-t border-border">
        <a
          href="tel:+34918838775"
          className="inline-flex items-center justify-center rounded-full border border-border bg-background text-foreground text-sm font-semibold py-3"
        >
          Llamar
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-primary text-white text-sm font-semibold py-3"
        >
          WhatsApp
        </a>
      </div>
    </>
  );
};
