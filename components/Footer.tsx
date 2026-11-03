/**
 * @author Victor Cardoso <https://github.com/VictorCardosoOl>
 * @provenance vc_f7d89e2a_cunyha_77440146
 * @brand BRASIL █ ARTE
 */

"use client";

import React from 'react';
import { navLinks, WHATSAPP_LINK_AVAILABILITY, INSTAGRAM_LINK } from '../src/constants/data';
import { useModal } from '../src/context/ModalContext';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { openModal } = useModal();

  return (
    <footer id="contact" aria-labelledby="footer-heading" className="relative bg-white text-stone-900 overflow-hidden font-sans">
      
      {/* NOISE TEXTURE OVERLAY CONSOLIDADA */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-multiply bg-noise-overlay" aria-hidden="true" />

      <div className="relative z-10 w-full px-6 lg:px-12 pt-16 lg:pt-20 pb-4 flex flex-col">
        
        {/* Top Headline */}
        <div className="mb-12 lg:mb-16">
          <h2 id="footer-heading" className="text-4xl md:text-5xl lg:text-7xl font-serif text-stone-900 max-w-4xl leading-[1.1] tracking-tight">
            Acolhimento e Ciência para a sua Saúde Mental
          </h2>
        </div>

        {/* Middle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 border-t border-stone-200 pt-8 lg:pt-12 mb-12 lg:mb-16">
          
          {/* Col 1: Navigate */}
          <nav aria-label="Navegação do rodapé" className="lg:col-span-2 flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-4">Navegar</h3>
            <ul className="space-y-3">
              {navLinks.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="text-stone-800 hover:text-stone-500 hover:underline underline-offset-4 transition-all">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 2: Contact */}
          <address className="lg:col-span-3 flex flex-col not-italic">
            <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-4">Contato</h3>
            <ul className="space-y-3 text-stone-800">
              <li>
                <a
                  href="mailto:contatopsicoluizfelipe@gmail.com"
                  className="hover:text-stone-500 hover:underline underline-offset-4 transition-all"
                >
                  contatopsicoluizfelipe@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+5511945182364"
                  className="hover:text-stone-500 hover:underline underline-offset-4 transition-all"
                >
                  +55 11 94518-2364
                </a>
              </li>
              <li>Atendimento virtual Global</li>
            </ul>
          </address>

          {/* Col 3: Socials */}
          <div className="lg:col-span-2 flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-4">Redes Sociais</h3>
            <ul className="space-y-3">
              <li>
                <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" aria-label="Acessar Instagram do Psicólogo Luiz Felipe" className="text-stone-800 hover:text-stone-500 hover:underline underline-offset-4 transition-all">
                  Instagram
                </a>
              </li>
              <li>
                <a href={WHATSAPP_LINK_AVAILABILITY} target="_blank" rel="noopener noreferrer" aria-label="Falar com o Psicólogo Luiz Felipe via WhatsApp" className="text-stone-800 hover:text-stone-500 hover:underline underline-offset-4 transition-all">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Button */}
          <div className="lg:col-span-5 flex lg:justify-end items-start mt-4 lg:mt-0">
            <button 
              onClick={openModal}
              aria-label="Agendar sessão de psicoterapia com Luiz Felipe"
              className="inline-flex items-center gap-3 border border-stone-900 rounded-[2rem] px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-stone-900 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-stone-900"
            >
              AGENDAR SESSÃO
            </button>
          </div>

        </div>

        {/* Bottom Giant Text & Copyright */}
        <div className="flex flex-col w-full mt-8">
          <div className="w-full flex justify-center lg:justify-start items-end pointer-events-none select-none" aria-hidden="true">
            <span className="font-serif font-medium text-[18vw] lg:text-[15vw] text-stone-900 leading-none tracking-tighter -ml-[1vw]">
              Luiz Felipe
            </span>
          </div>

          <div className="w-full flex flex-col md:flex-row justify-between items-center md:items-end pt-8 pb-4 mt-8 border-t border-stone-200 gap-4">
            <p className="text-[10px] text-stone-400 uppercase tracking-widest text-center md:text-left">
              © {currentYear} Luiz Felipe • CRP 06/181948 • Todos os direitos reservados
            </p>
            <p className="text-[10px] text-stone-500 uppercase tracking-widest text-center md:text-right">
              Desenvolvido por{' '}
              <a 
                href="https://github.com/VictorCardosoOl" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Perfil de Victor Cardoso no GitHub" 
                className="font-bold text-stone-700 hover:text-stone-950 underline underline-offset-2 transition-colors"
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
