// components/Navbar.tsx
import React from "react";

export const Navbar = () => {
  return (
    <header className="fixed top-4 md:top-6 inset-x-0 z-50 flex justify-center px-4 md:px-6">
      <nav
        aria-label="Navegación principal"
        className="w-full max-w-5xl h-14 md:h-16 px-5 md:px-7 flex items-center justify-between bg-white/85 backdrop-blur-xl border border-border/80 shadow-[0_8px_30px_rgb(15,23,42,0.06)] rounded-full transition-all duration-300"
      >
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-1 group focus:outline-none"
        >
          <span className="text-foreground font-bold text-lg md:text-xl tracking-tight">
            KineSalud<span className="text-primary">.</span>
          </span>
        </a>

        {/* Menú de navegación */}
        <div className="hidden md:flex items-center gap-8 text-sm text-muted font-medium">
          <a
            href="#servicios"
            className="hover:text-primary transition-colors duration-200"
          >
            Tratamientos
          </a>
          <a
            href="#especialistas"
            className="hover:text-primary transition-colors duration-200"
          >
            Especialistas
          </a>
          <a
            href="#clinica"
            className="hover:text-primary transition-colors duration-200"
          >
            La Clínica
          </a>
          <a
            href="#contacto"
            className="hover:text-primary transition-colors duration-200"
          >
            Contacto
          </a>
        </div>

        {/* CTA principal a Doctoralia */}
        <a
          href="https://www.doctoralia.es/clinicas/kine-salud-2"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 md:px-6 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-semibold bg-primary text-white hover:bg-primary-hover shadow-sm hover:shadow transition-all duration-200 active:scale-95 whitespace-nowrap"
        >
          Cita online
        </a>
      </nav>
    </header>
  );
};
