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
import { ArrowUpRight } from 'lucide-react';
import { navLinks, WHATSAPP_LINK_AVAILABILITY, INSTAGRAM_LINK } from '../src/constants/data';
import { useModal } from '../src/context/ModalContext';
import Reveal from './ui/Reveal';
import Magnetic from './ui/Magnetic';
import FlipLink from './ui/FlipLink';

gsap.registerPlugin(ScrollTrigger);

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { openModal } = useModal();
  const footerRef = useRef<HTMLElement>(null);
  const signatureRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      const mm = gsap.matchMedia();

      // Inverse parallax on giant footer title (yPercent: 8 -> -10, scrub: 1.5)
      mm.add('(min-width: 768px)', () => {
        if (signatureRef.current) {
          gsap.fromTo(
            signatureRef.current,
            { yPercent: 8 },
            {
              yPercent: -10,
              ease: 'none',
              scrollTrigger: {
                trigger: footerRef.current,
                start: 'top bottom',
                end: 'bottom bottom',
                scrub: 1.5,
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
      className="relative z-10 bg-transparent text-stone-900 overflow-hidden font-sans border-t border-stone-200"
    >
      <div className="relative z-10 container-custom pt-12 sm:pt-16 lg:pt-24 pb-24 sm:pb-safe flex flex-col">
        {/* Top Headline */}
        <div className="mb-8 sm:mb-12 lg:mb-16">
          <Reveal variant="clip">
            <h2
              id="footer-heading"
              className="text-fluid-h2 lg:text-6xl xl:text-7xl font-serif text-stone-900 max-w-4xl leading-[1.1] sm:leading-[1.08] tracking-tight"
            >
              Acolhimento e Ciência para a sua Saúde Mental
            </h2>
          </Reveal>
        </div>

        {/* Middle Grid: Compact 2-Column Mobile Directory -> 12-Column Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-8 sm:gap-10 lg:gap-8 border-t border-stone-200 pt-8 lg:pt-12 mb-10 sm:mb-12 lg:mb-16">
          {/* Col 1: Navigate with FlipLink */}
          <nav aria-label="Navegação do rodapé" className="col-span-1 lg:col-span-2 flex flex-col min-w-0">
            <h3 className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-stone-400 mb-3">
              Navegar
            </h3>
            <ul className="space-y-0">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <FlipLink
                    href={link.href}
                    ariaLabel={link.label}
                    className="text-stone-800 hover:text-stone-950 text-sm sm:text-base"
                  >
                    {link.label}
                  </FlipLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 3 (reordered right next to Navigate on mobile): Socials */}
          <div className="col-span-1 lg:col-span-2 lg:order-3 flex flex-col min-w-0">
            <h3 className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-stone-400 mb-3">
              Redes Sociais
            </h3>
            <ul className="space-y-0">
              <li>
                <Magnetic strength={0.2}>
                  <FlipLink
                    href={INSTAGRAM_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    ariaLabel="Acessar Instagram do Psicólogo Luiz Felipe"
                    className="text-stone-800 hover:text-stone-950 text-sm sm:text-base"
                  >
                    Instagram
                  </FlipLink>
                </Magnetic>
              </li>
              <li>
                <Magnetic strength={0.2}>
                  <FlipLink
                    href={WHATSAPP_LINK_AVAILABILITY}
                    target="_blank"
                    rel="noopener noreferrer"
                    ariaLabel="Falar com o Psicólogo Luiz Felipe via WhatsApp"
                    className="text-stone-800 hover:text-stone-950 text-sm sm:text-base"
                  >
                    WhatsApp
                  </FlipLink>
                </Magnetic>
              </li>
            </ul>
          </div>

          {/* Col 2: Contact (full width on mobile with crisp top hairline) */}
          <address className="col-span-2 lg:col-span-4 lg:order-2 flex flex-col not-italic min-w-0 pt-6 lg:pt-0 border-t border-stone-200/80 lg:border-t-0">
            <h3 className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-stone-400 mb-2.5 sm:mb-3">
              Contato
            </h3>
            <ul className="space-y-0.5 text-stone-800 text-sm sm:text-base">
              <li className="min-w-0">
                <a
                  href="mailto:contatopsicoluizfelipe@gmail.com"
                  className="inline-flex items-center min-h-[44px] py-1 hover:text-stone-500 hover:underline underline-offset-4 transition-all break-all sm:break-words"
                >
                  contatopsicoluizfelipe@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+5511945182364"
                  className="inline-flex items-center min-h-[44px] py-1 hover:text-stone-500 hover:underline underline-offset-4 transition-all"
                >
                  +55 11 94518-2364
                </a>
              </li>
              <li className="inline-flex items-center min-h-[40px] py-1 text-stone-500 text-sm">
                Atendimento virtual Global · Brasil &amp; Exterior
              </li>
            </ul>
          </address>

          {/* Col 4: Magnetic CTA Button */}
          <div className="col-span-2 lg:col-span-4 lg:order-4 flex lg:justify-end items-start mt-1 lg:mt-0">
            <Magnetic strength={0.3} className="w-full sm:w-auto">
              <button
                type="button"
                onClick={openModal}
                aria-label="Agendar sessão de psicoterapia com Luiz Felipe"
                className="group w-full sm:w-auto inline-flex items-center justify-between sm:justify-center min-h-[50px] sm:min-h-[48px] whitespace-nowrap gap-3 bg-stone-950 lg:bg-transparent text-white lg:text-stone-900 border border-stone-950 lg:border-stone-900 rounded-full px-7 sm:px-8 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] hover:bg-stone-900 hover:text-white transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-stone-900"
              >
                <span>AGENDAR SESSÃO</span>
                <ArrowUpRight
                  size={16}
                  className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Bottom Giant Text with Inverse Parallax & Copyright */}
        <div className="flex flex-col w-full mt-2 sm:mt-8">
          <div
            className="w-full flex justify-center lg:justify-start items-end pointer-events-none select-none overflow-hidden py-1 sm:py-2"
            aria-hidden="true"
          >
            <span
              ref={signatureRef}
              className="font-serif font-medium text-fluid-signature text-stone-900 leading-none tracking-tighter inline-block will-change-transform"
            >
              Luiz Felipe
            </span>
          </div>

          <div className="w-full flex flex-col md:flex-row justify-between items-center md:items-end pt-5 sm:pt-8 pb-2 sm:pr-24 mt-5 sm:mt-8 border-t border-stone-200 gap-2 sm:gap-4">
            <p className="text-[10px] sm:text-xs text-stone-500 uppercase tracking-[0.16em] text-center md:text-left leading-relaxed">
              © {currentYear} Luiz Felipe · CRP 06/181948 · Todos os direitos reservados
            </p>
            <p className="text-[10px] sm:text-xs text-stone-500 uppercase tracking-[0.16em] text-center md:text-right">
              Desenvolvido por{' '}
              <a
                href="https://github.com/VictorCardosoOl"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Perfil de Victor Cardoso no GitHub"
                className="inline-flex items-center min-h-[44px] px-1 font-bold text-stone-700 hover:text-stone-950 underline underline-offset-2 transition-colors"
              >
                Victor Cardoso
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
