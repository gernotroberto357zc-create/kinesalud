"use client";

import Image from "next/image";
import Link from "next/link";

const WHATSAPP_URL =
  "https://wa.me/34608765492?text=" +
  encodeURIComponent(
    "Hola KineSalud, me gustaría pedir cita en Alcalá de Henares."
  );

interface ShowcaseCard {
  title: string;
  specialist: string;
  description: string;
  image: string;
  objectPosition?: string;
  href: string;
}

const cards: ShowcaseCard[] = [
  {
    title: "Fisioterapia",
    specialist: "Edna Lizbeth Zárate Cantoral",
    description:
      "Recupera tu movilidad, alivia el dolor y mejora tu calidad de vida.",
    image: "/Liz.JPEG",
    objectPosition: "50% 65%",
    href: "#servicios-fisioterapia",
  },
  {
    title: "Medicina estética",
    specialist: "Dra. Cristina Paz",
    description:
      "Tratamientos orientados al cuidado cutáneo y la recuperación tisular.",
    image: "/Cristina.jpeg",
    objectPosition: "50% 20%",
    href: "#servicios",
  },
  {
    title: "Psicología",
    specialist: "Nuria Castillo Célix",
    description:
      "Cuida tu salud emocional, gestiona el estrés y mejora tu bienestar.",
    image: "/Nuria.jpeg",
    objectPosition: "50% 25%",
    href: "#servicios",
  },
];

export function EditorialHeroShowcase() {
  return (
    <section id="clinica" className="bg-surface border-b border-border/60">
      <div className="relative min-h-[480px] md:min-h-[540px] flex items-center overflow-hidden">
        <Image
          src="/Clinica.jpeg"
          alt="Recepción y espacios de KineSalud en Alcalá de Henares"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-surface/95 via-surface/80 to-surface/20"
        />

        <div className="relative z-10 max-w-6xl w-full mx-auto px-6 py-16 md:pb-36">
          <div className="max-w-xl">
            <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-normal text-foreground leading-[1.06]">
              Cuidamos de ti, por dentro y por fuera.
            </h1>

            <p className="mt-4 text-base sm:text-lg text-muted max-w-md">
              Fisioterapia, medicina estética y psicología en un mismo espacio.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover transition-colors"
              >
                Pedir cita
              </a>

              <a
                href="#especialistas"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-surface/90 border border-border px-6 py-3 text-sm font-semibold text-foreground hover:border-primary/40 hover:text-primary transition-colors"
              >
                <span>Conócenos</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 -mt-12 md:-mt-24 relative z-20 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group bg-surface border border-border rounded-3xl overflow-hidden shadow-[0_14px_34px_rgba(15,23,42,0.06)] hover:border-primary/40 transition-all flex flex-col"
            >
              <div className="relative aspect-[5/4] w-full bg-primary-soft overflow-hidden">
                <Image
                  src={card.image}
                  alt={`${card.title} — ${card.specialist}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ objectPosition: card.objectPosition ?? "50% 25%" }}
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>

              <div className="px-6 py-7 md:px-7 md:py-8 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <h2 className="font-editorial text-2xl text-foreground">
                    {card.title}
                  </h2>
                  <p className="text-xs font-semibold text-primary mt-1">
                    {card.specialist}
                  </p>
                  <p className="text-sm text-muted mt-3 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="pt-2 flex justify-end text-foreground group-hover:text-primary transition-colors">
                  <span aria-hidden="true">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex items-center gap-4 text-center">
          <div className="h-px flex-1 bg-border" />
          <p className="font-editorial italic text-lg sm:text-xl text-foreground/90">
            Tu bienestar es nuestra prioridad
          </p>
          <div className="h-px flex-1 bg-border" />
        </div>
      </div>
    </section>
  );
}
