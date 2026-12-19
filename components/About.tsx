"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PROFILE_LEDGER = [
  {
    heading: 'Registro & Base',
    items: [
      'Psicólogo Clínico',
      'CRP 06/181948',
      'São Paulo — SP',
      'Código de Ética CFP',
    ],
  },
  {
    heading: 'Prática Clínica',
    items: [
      'Escuta Ética & Sigilosa',
      'Sessões de 50 Minutos',
      'Objetivos Estruturados',
      'Autonomia & Alta Gradual',
    ],
  },
  {
    heading: 'Modalidade',
    items: [
      'Atendimento Online',
      'Brasil & Exterior',
      'Língua Portuguesa',
      'Seg a Sex · 08h às 20h',
    ],
  },
];

const About: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      const items = containerRef.current?.querySelectorAll('.about-reveal-item');
      if (items && items.length > 0) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        if (portraitRef.current) {
          gsap.fromTo(
            portraitRef.current,
            { yPercent: -3, scale: 1.05 },
            {
              yPercent: 3,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.2,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="about"
      aria-labelledby="about-heading"
      className="py-8 sm:py-10 md:py-12 2xl:py-16 3xl:py-20 bg-transparent relative z-10 overflow-hidden"
    >
      <div className="w-full max-w-[2560px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* LEFT COLUMN: Single Dedicated Editorial Portrait of Luiz Felipe */}
          <div className="lg:col-span-6 px-5 sm:px-6 md:px-10 lg:px-0 mb-6 lg:mb-0 flex items-stretch">
            <div className="relative w-full aspect-[4/4.35] sm:aspect-[4/3.6] lg:aspect-auto lg:min-h-[580px] 2xl:min-h-[680px] 3xl:min-h-[760px] overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] lg:rounded-none bg-stone-200 border border-stone-200/70 lg:border-0 lg:border-r lg:border-stone-200/80">
              <figure
                ref={portraitRef}
                className="relative w-full h-full lg:h-[108%] lg:-top-[4%] m-0 will-change-transform"
              >
                <Image
                  src="/images/about.webp"
                  alt="Psicólogo Luiz Felipe Braziliano De Oliveira em seu consultório"
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover object-[50%_18%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-stone-950/15 via-transparent to-transparent pointer-events-none"
                />
              </figure>
            </div>
          </div>

          {/* RIGHT COLUMN: Editorial Monograph Dossier */}
          <div className="lg:col-span-6 px-5 sm:px-6 md:px-10 lg:pl-12 lg:pr-12 xl:pl-16 xl:pr-16 2xl:pl-20 2xl:pr-20 3xl:pl-24 3xl:pr-24 4xl:pl-28 4xl:pr-32 py-2 sm:py-4 lg:py-6 2xl:py-8 flex flex-col justify-between min-w-0">
            <div className="max-w-lg 2xl:max-w-xl w-full">
              {/* Top Kicker & Title */}
              <div className="about-reveal-item border-t border-stone-200 pt-3.5 sm:pt-4 pb-4 sm:pb-5">
                <span className="block font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] text-stone-400 mb-1.5">
                  Psicólogo Clínico
                </span>
                <h2
                  id="about-heading"
                  className="font-serif text-[1.75rem] sm:text-[2rem] lg:text-[2.2rem] 2xl:text-[2.55rem] font-medium text-stone-900 leading-[1.08] tracking-tight"
                >
                  Luiz Felipe
                  <span className="block font-normal text-stone-700">
                    Braziliano De Oliveira
                  </span>
                </h2>
                <p className="mt-2 text-[11.5px] sm:text-xs font-serif italic text-stone-500">
                  Consultório de Psicologia Clínica · São Paulo, Brasil
                </p>
              </div>

              {/* Editorial Registration Block */}
              <div className="about-reveal-item border-t border-stone-200 py-3.5 sm:py-4">
                <p className="font-serif text-xl sm:text-2xl lg:text-[1.65rem] 2xl:text-[1.95rem] font-normal text-stone-900 leading-[1.12] tracking-tight tabular-nums m-0">
                  CRP 06/
                  <span className="block">181948</span>
                </p>
              </div>

              {/* Biographical Text strictly about Luiz Felipe */}
              <div className="about-reveal-item border-t border-stone-200 py-3.5 sm:py-4 space-y-2.5 text-[13px] sm:text-[13.5px] 2xl:text-[14.5px] text-stone-600 leading-[1.65] font-light max-w-prose">
                <p className="m-0">
                  Graduado em Psicologia e registrado junto ao Conselho Regional de Psicologia de
                  São Paulo (6ª Região), Luiz Felipe conduz um consultório clínico dedicado à
                  escuta ética, reservada e livre de julgamentos.
                </p>
                <p className="m-0">
                  Sua prática é orientada pelo vínculo humano e pelo desenvolvimento gradual da
                  autonomia emocional, atendendo pacientes brasileiros no país e no exterior em
                  ambiente virtual seguro e acolhedor.
                </p>
              </div>

              {/* Structured Details Rows */}
              <div className="about-reveal-item border-t border-stone-200 py-3.5 sm:py-4 space-y-2 text-[11.5px] sm:text-xs text-stone-700 leading-relaxed">
                <div>
                  <p className="font-medium text-stone-900 m-0">
                    Atendimento Clínico Online · Segunda a Sexta, 08h às 20h
                  </p>
                  <p className="text-stone-500 m-0">
                    Sessões individuais de 50 minutos via videochamada criptografada
                  </p>
                </div>
                <div className="pt-0.5">
                  <p className="font-medium text-stone-900 m-0">
                    São Paulo — SP · Atendimento Nacional e Internacional
                  </p>
                  <p className="text-stone-500 m-0">
                    Sigilo absoluto resguardado pelo Código de Ética Profissional
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom 3-Column Editorial Index Ledger (matches reference layout) */}
            <div className="about-reveal-item max-w-lg 2xl:max-w-xl w-full mt-1">
              <div className="border-t border-stone-200 pt-3.5 sm:pt-4">
                <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-stone-400 mb-2.5">
                  Ficha Clínica
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-5 gap-y-3.5">
                  {PROFILE_LEDGER.map((col) => (
                    <div key={col.heading}>
                      <h3 className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-stone-500 font-semibold mb-1">
                        {col.heading}
                      </h3>
                      <ul className="space-y-0.5 text-[11px] text-stone-700 font-light leading-snug">
                        {col.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
