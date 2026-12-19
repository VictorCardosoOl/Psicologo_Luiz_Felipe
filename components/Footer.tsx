/**
 * @author Victor Cardoso <https://github.com/VictorCardosoOl>
 * @provenance vc_f7d89e2a_cunyha_77440146
 * @brand BRASIL █ ARTE
 */

"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WHATSAPP_LINK_AVAILABILITY, INSTAGRAM_LINK } from '../src/constants/data';
import { useModal } from '../src/context/ModalContext';
import Reveal from './ui/Reveal';
import Magnetic from './ui/Magnetic';
import FlipLink from './ui/FlipLink';

gsap.registerPlugin(ScrollTrigger);

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { openModal } = useModal();
  const footerRef = useRef<HTMLElement>(null);
  const signatureRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        if (signatureRef.current) {
          gsap.fromTo(
            signatureRef.current,
            { yPercent: 5 },
            {
              yPercent: -6,
              ease: 'none',
              scrollTrigger: {
                trigger: footerRef.current,
                start: 'top bottom',
                end: 'bottom bottom',
                scrub: 1.4,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      id="contact"
      aria-labelledby="footer-heading"
      className="relative z-10 bg-transparent text-stone-950 overflow-hidden font-sans"
    >
      <div className="relative z-10 container-custom pt-10 sm:pt-12 lg:pt-14 2xl:pt-16 3xl:pt-20 pb-16 sm:pb-10 lg:pb-12 flex flex-col">
        {/* Band 1A: Top 4-Slot Utility Bar (mirrors screenshot top row) */}
        <div className="grid grid-cols-2 lg:grid-cols-12 items-center gap-x-6 gap-y-4 mb-5 sm:mb-7">
          {/* Slot 1: Brand mark + Name */}
          <div className="col-span-1 lg:col-span-4 flex items-center gap-2 min-w-0">
            <a
              href="#home"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-stone-950 hover:opacity-70 transition-opacity"
            >
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full border-[2.5px] border-stone-950 inline-block shrink-0"
              />
              <span>Luiz Felipe</span>
            </a>
          </div>

          {/* Slot 2: Navigation cluster A */}
          <nav
            aria-label="Links principais do rodapé"
            className="hidden lg:flex lg:col-span-3 items-center gap-1.5 text-sm text-stone-950"
          >
            <a href="#sinais" className="hover:underline underline-offset-4">
              Transtornos,
            </a>
            <a href="#methodology" className="hover:underline underline-offset-4">
              Abordagem,
            </a>
            <a href="#about" className="hover:underline underline-offset-4">
              Sobre
            </a>
          </nav>

          {/* Slot 3: Navigation cluster B */}
          <nav
            aria-label="Links clínicos do rodapé"
            className="hidden lg:flex lg:col-span-3 items-center gap-1.5 text-sm text-stone-950"
          >
            <a href="#services" className="hover:underline underline-offset-4">
              Serviços,
            </a>
            <a href="#faq" className="hover:underline underline-offset-4">
              Dúvidas
            </a>
          </nav>

          {/* Slot 4: Compact Pill CTA */}
          <div className="col-span-1 lg:col-span-2 flex justify-end">
            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={openModal}
                aria-label="Agendar sessão de psicoterapia com Luiz Felipe"
                className="inline-flex items-center justify-center rounded-full bg-stone-950 text-white hover:bg-stone-800 px-4 py-1.5 min-h-[34px] text-[11px] sm:text-xs font-medium tracking-tight whitespace-nowrap transition-all duration-300 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-stone-950"
              >
                Agendar Sessão
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Band 1B: 3-Line Stacked Serif Statement */}
        <div className="mb-12 sm:mb-16 lg:mb-20 2xl:mb-24">
          <Reveal variant="clip">
            <h2
              id="footer-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] 2xl:text-[3.25rem] font-normal text-stone-950 leading-[1.08] tracking-tight max-w-xl"
            >
              CRP 06/181948,
              <span className="block">São Paulo — SP,</span>
              <span className="block">Atendimento Online.</span>
            </h2>
          </Reveal>
        </div>

        {/* Band 2: 3-Column Directory (matching screenshot spacing & stacked links) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-8 mb-12 sm:mb-16 lg:mb-20 2xl:mb-24">
          {/* Column 1: Socials */}
          <div className="lg:col-span-4 flex flex-col min-w-0">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500 mb-2.5">
              Acompanhe
            </h3>
            <ul className="space-y-1 text-sm sm:text-[15px] text-stone-950">
              <li>
                <FlipLink
                  href={INSTAGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  ariaLabel="Acessar Instagram do Psicólogo Luiz Felipe"
                  className="text-stone-950 hover:text-stone-600 underline underline-offset-4 decoration-stone-300"
                >
                  Instagram
                </FlipLink>
              </li>
              <li>
                <FlipLink
                  href={WHATSAPP_LINK_AVAILABILITY}
                  target="_blank"
                  rel="noopener noreferrer"
                  ariaLabel="Falar com o Psicólogo Luiz Felipe via WhatsApp"
                  className="text-stone-950 hover:text-stone-600 underline underline-offset-4 decoration-stone-300"
                >
                  WhatsApp
                </FlipLink>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openModal}
                  className="text-left text-stone-950 hover:text-stone-600 underline underline-offset-4 decoration-stone-300 py-1 transition-colors"
                >
                  Agendar Sessão
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Direct Contact */}
          <address className="lg:col-span-4 flex flex-col not-italic min-w-0 space-y-5">
            <div>
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500 mb-1.5">
                Iniciar acompanhamento
              </h3>
              <a
                href="mailto:contatopsicoluizfelipe@gmail.com"
                className="inline-block text-sm sm:text-[15px] text-stone-950 hover:text-stone-600 underline underline-offset-4 decoration-stone-300 break-all sm:break-words transition-colors"
              >
                contatopsicoluizfelipe@gmail.com
              </a>
            </div>
            <div>
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500 mb-1.5">
                Disponibilidade
              </h3>
              <a
                href="tel:+5511945182364"
                className="inline-block text-sm sm:text-[15px] text-stone-950 hover:text-stone-600 underline underline-offset-4 decoration-stone-300 transition-colors"
              >
                +55 11 94518-2364
              </a>
            </div>
          </address>

          {/* Column 3: Clinical Details & Ethics */}
          <div className="lg:col-span-4 flex flex-col min-w-0 space-y-5">
            <div>
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500 mb-1.5">
                Atendimento global
              </h3>
              <p className="text-sm sm:text-[15px] text-stone-950 m-0 leading-snug">
                Brasil &amp; Exterior · Seg a Sex, 08h às 20h
              </p>
            </div>
            <div>
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500 mb-1.5">
                Ética profissional
              </h3>
              <a
                href="#faq"
                className="inline-block text-sm sm:text-[15px] text-stone-950 hover:text-stone-600 underline underline-offset-4 decoration-stone-300 transition-colors"
              >
                Sigilo Clínico &amp; Dúvidas
              </a>
            </div>
          </div>
        </div>

        {/* Band 3: Monumental Wordmark with Minimalist Ring Emblem */}
        <div
          className="w-full overflow-hidden pointer-events-none select-none py-2 sm:py-3"
          aria-hidden="true"
        >
          <div
            ref={signatureRef}
            className="flex items-center gap-[0.14em] font-serif font-medium text-stone-950 leading-[0.88] tracking-[-0.04em] text-[clamp(2.4rem,11.6vw,15.5rem)] will-change-transform whitespace-nowrap"
          >
            <span className="inline-block w-[0.72em] h-[0.72em] rounded-full border-[0.21em] border-stone-950 shrink-0 translate-y-[0.02em]" />
            <span>Luiz Felipe</span>
          </div>
        </div>

        {/* Band 4: Compact Bottom Colophon Bar */}
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center pt-5 sm:pt-6 pb-2 md:pr-20 mt-4 sm:mt-6 gap-2 sm:gap-4 text-[10px] sm:text-[11px] text-stone-700 tracking-tight">
          <p className="m-0 text-stone-700 leading-relaxed">
            © {currentYear} Psicólogo Luiz Felipe · CRP 06/181948 · Terapia Cognitivo-Comportamental (TCC) · Todos os direitos reservados
          </p>
          <p className="m-0 text-stone-700 shrink-0">
            Desenvolvido por{' '}
            <a
              href="https://github.com/VictorCardosoOl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Perfil de Victor Cardoso no GitHub"
              className="font-semibold text-stone-950 underline underline-offset-2 hover:text-stone-600 transition-colors"
            >
              Victor Cardoso
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
