"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import TextReveal from './TextReveal';
import { useModal } from '../src/context/ModalContext';
import Reveal from './ui/Reveal';
import Magnetic from './ui/Magnetic';

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLElement>(null);
  const { openModal } = useModal();

  useGSAP(
    () => {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) return;

      const mm = gsap.matchMedia();

      // Desktop >= 768px Multi-Layer Parallax with scrub
      mm.add('(min-width: 768px)', () => {
        if (textRef.current) {
          gsap.fromTo(
            textRef.current,
            { yPercent: 0, opacity: 1 },
            {
              yPercent: -12,
              opacity: 0.45,
              ease: 'none',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 1.2,
              },
            }
          );
        }

        if (imageRef.current) {
          gsap.fromTo(
            imageRef.current,
            { yPercent: 0, scale: 1 },
            {
              yPercent: 8,
              scale: 1.05,
              ease: 'none',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 1.4,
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
      id="home"
      aria-labelledby="hero-heading"
      className="relative w-full min-h-[100dvh] lg:h-[100dvh] bg-transparent overflow-hidden"
    >
      <div className="w-full max-w-[2560px] mx-auto min-h-[100dvh] lg:h-full flex flex-col md:flex-row pt-[64px] sm:pt-[70px] md:pt-[64px] lg:pt-0">
        {/* LEFT COLUMN: Editorial Typography */}
        <div className="w-full md:w-[54%] lg:w-[50%] flex-1 md:h-auto lg:h-full flex flex-col justify-between px-5 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 3xl:px-24 4xl:px-32 relative z-20 order-2 md:order-1 pt-5 sm:pt-7 md:pt-7 lg:pt-24 2xl:pt-28 3xl:pt-32 pb-9 sm:pb-11 md:pb-8 lg:pb-12 2xl:pb-16 3xl:pb-20 bg-transparent min-w-0">
          <header ref={textRef} className="flex flex-col items-start w-full mt-0 lg:mt-4">
            <Reveal variant="clip" className="mb-2.5 sm:mb-3.5 lg:mb-5 w-full">
              <h1
                id="hero-heading"
                className="font-serif text-[clamp(2.55rem,8vw+0.3rem,3.6rem)] md:text-[clamp(2.85rem,5.4vw,4.5rem)] lg:text-[clamp(3.85rem,6.1vw,7.75rem)] 2xl:text-[clamp(4.5rem,6vw,9.5rem)] font-medium text-stone-900 tracking-tighter leading-[1.03] pb-1.5 break-words"
              >
                <span className="block text-[11px] sm:text-xs md:text-[11px] lg:text-sm font-mono tracking-[0.24em] uppercase mb-2 sm:mb-2.5 lg:mb-3 text-stone-500 font-normal">
                  Psicólogo Clínico · CRP 06/181948
                </span>
                Luiz Felipe
              </h1>
            </Reveal>

            <TextReveal
              elementType="h2"
              className="font-serif text-[clamp(1.18rem,2.4vw+0.4rem,1.5rem)] md:text-[clamp(1.2rem,2.1vw+0.2rem,1.9rem)] lg:text-fluid-subtitle font-medium leading-[1.2] text-stone-700 tracking-tight mb-5 sm:mb-6 lg:mb-7 pb-0.5 max-w-[26ch] md:max-w-[28ch] lg:max-w-[30ch]"
            >
              Acolhimento e ciência: um espaço seguro para a sua mente.
            </TextReveal>

            {/* Primary CTA with Magnetic attraction & refined mobile touch width */}
            <Reveal variant="translate" delay={150} className="w-full sm:w-auto mt-0.5">
              <Magnetic strength={0.3} className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={openModal}
                  aria-label="Agendar sessão de psicoterapia com o Psicólogo Luiz Felipe"
                  className="group w-full sm:w-auto inline-flex items-center justify-between sm:justify-center min-h-[50px] sm:min-h-[48px] gap-3 px-6 sm:px-7 py-3.5 rounded-full bg-stone-950 text-white hover:bg-stone-800 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_12px_30px_rgba(28,25,23,0.16)] focus:outline-none focus:ring-2 focus:ring-stone-900"
                >
                  <span>Agendar Sessão</span>
                  <span
                    aria-hidden="true"
                    className="w-7 h-7 sm:w-auto sm:h-auto rounded-full bg-white/15 sm:bg-transparent flex items-center justify-center"
                  >
                    <ArrowUpRight
                      size={16}
                      className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"
                    />
                  </span>
                </button>
              </Magnetic>
            </Reveal>
          </header>

          {/* Bottom Block: Clinical Description with subtle editorial divider on mobile */}
          <Reveal
            variant="translate"
            delay={220}
            className="text-[0.9375rem] md:text-[0.9375rem] lg:text-base 2xl:text-lg text-stone-600 lg:text-stone-800 max-w-prose leading-[1.6] lg:leading-[1.65] font-light lg:font-medium mt-6 sm:mt-8 md:mt-6 lg:mt-0 pt-4 md:pt-4 lg:pt-0 border-t border-stone-200/80 lg:border-t-0 tracking-tight"
          >
            <p>
              Com foco na Terapia Cognitivo-Comportamental (TCC), Luiz Felipe Braziliano De Oliveira
              ajuda você a compreender seus padrões de pensamento e construir estratégias práticas
              para uma vida com mais autonomia e bem-estar.
            </p>
          </Reveal>
        </div>

        {/* RIGHT COLUMN: Proportioned Portrait Frame on Mobile (<md), Editorial Split Card on Tablet (md), Full-Bleed on Desktop (lg+) */}
        <div className="w-full md:w-[46%] lg:w-[50%] px-5 sm:px-6 md:px-0 md:pr-8 lg:pr-0 pt-2 md:py-5 lg:py-0 order-1 md:order-2 shrink-0 md:flex md:items-stretch">
          <div className="group w-full max-w-[420px] mx-auto md:max-w-none md:mx-0 aspect-[4/4.35] min-h-[290px] max-h-[46dvh] md:aspect-auto md:h-full md:min-h-[420px] md:max-h-none lg:min-h-0 relative bg-stone-200 overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] lg:rounded-none shadow-[0_14px_36px_-14px_rgba(28,25,23,0.16)] lg:shadow-none">
            <Reveal variant="blur" className="w-full h-full">
              <figure
                ref={imageRef}
                className="w-full h-full md:h-[110%] relative md:top-0 hero-image-wrapper origin-center will-change-transform m-0"
              >
                <Image
                  src="/images/Hero.webp"
                  alt="Psicólogo Luiz Felipe Braziliano De Oliveira (CRP 06/181948) — Terapia Cognitivo-Comportamental"
                  fill
                  sizes="(max-width: 767px) 420px, (max-width: 1023px) 46vw, 50vw"
                  className="object-cover object-[50%_14%] md:object-[50%_12%] lg:object-[50%_10%] transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
                  priority
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-stone-950/15 via-transparent to-transparent lg:bg-stone-950/5 lg:group-hover:bg-stone-950/15 transition-colors duration-500 mix-blend-multiply"
                  aria-hidden="true"
                />
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
