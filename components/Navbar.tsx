"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Tratamientos", href: "#servicios" },
  { label: "Especialistas", href: "#especialistas" },
  { label: "Ofertas", href: "#ofertas" },
  { label: "La Clínica", href: "#clinica" },
  { label: "Contacto", href: "#contacto" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3">
      <nav
        aria-label="Navegación principal"
        className="max-w-6xl mx-auto rounded-full bg-surface/95 backdrop-blur border border-border px-5 py-2.5 flex items-center justify-between gap-3 shadow-sm"
      >
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="font-editorial text-xl text-foreground whitespace-nowrap"
        >
          KineSalud<span className="text-primary">.</span>
        </Link>

        {/* Enlaces en escritorio */}
        <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-muted">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="https://www.doctoralia.es/clinicas/kine-salud-2"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-primary px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-primary-hover transition-colors whitespace-nowrap"
          >
            Cita online
          </a>

          {/* Botón hamburguesa solo en móvil */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-border text-foreground hover:border-primary/40 hover:text-primary transition-colors cursor-pointer"
          >
            <span aria-hidden="true" className="text-base leading-none">
              {menuOpen ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </nav>

      {/* Menú desplegable en móvil */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden max-w-6xl mx-auto mt-2 rounded-3xl bg-surface border border-border p-4 shadow-lg"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-sm font-medium text-foreground hover:bg-primary-soft hover:text-primary transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
