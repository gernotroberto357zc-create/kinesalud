import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-slate-300 border-t border-border/20">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-2 space-y-3">
            <p className="text-white font-bold text-2xl tracking-tight">
              KineSalud<span className="text-teal-400">.</span>
            </p>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Clínica de fisioterapia, osteopatía, suelo pélvico y
              rehabilitación funcional en Alcalá de Henares.
            </p>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="text-white font-semibold mb-3">Navegación</p>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#clinica" className="hover:text-white transition-colors">
                  La Clínica
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-white transition-colors">
                  Tratamientos
                </a>
              </li>
              <li>
                <a
                  href="#especialistas"
                  className="hover:text-white transition-colors"
                >
                  Especialistas
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-white transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="text-white font-semibold mb-3">Agenda y Legal</p>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a
                  href="https://www.doctoralia.es/clinicas/kine-salud-2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Doctoralia
                </a>
              </li>
              <li>
                <a href="/aviso-legal" className="hover:text-white transition-colors">
                  Aviso legal
                </a>
              </li>
              <li>
                <a href="/privacidad" className="hover:text-white transition-colors">
                  Política de privacidad
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {year} KineSalud. Todos los derechos reservados.</p>
          <p>Calle Serracines, 2 · Alcalá de Henares, Madrid</p>
        </div>
      </div>
    </footer>
  );
}
