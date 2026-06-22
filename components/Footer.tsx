"use client";

import React from 'react';
import { navLinks, WHATSAPP_LINK_AVAILABILITY, INSTAGRAM_LINK } from '../src/constants/data';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-white text-stone-900 overflow-hidden font-sans">
      
      {/* 1. NOISE TEXTURE OVERLAY */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-multiply"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }}>
      </div>

      <div className="relative z-10 w-full px-6 lg:px-12 pt-16 lg:pt-20 pb-4 flex flex-col">
        
        {/* Top Headline */}
        <div className="mb-12 lg:mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif text-stone-900 max-w-4xl leading-[1.1] tracking-tight">
            Acolhimento e Ciência para a sua Saúde Mental
          </h2>
        </div>

        {/* Middle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 border-t border-stone-200 pt-8 lg:pt-12 mb-12 lg:mb-16">
          
          {/* Col 1: Navigate */}
          <div className="lg:col-span-2 flex flex-col">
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
          </div>

          {/* Col 2: Contact */}
          <div className="lg:col-span-3 flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-4">Contato</h3>
            <ul className="space-y-3 text-stone-800">
              <li>contatopsicoluizfelipe@gmail.com</li>
              <li>+55 11 94518-2364</li>
              <li>Atendimento virtual Global</li>
            </ul>
          </div>

          {/* Col 3: Socials */}
          <div className="lg:col-span-2 flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-4">Redes Sociais</h3>
            <ul className="space-y-3">
              <li>
                <a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer" aria-label="Acessar Instagram de Luiz Felipe" className="text-stone-800 hover:text-stone-500 hover:underline underline-offset-4 transition-all">
                  Instagram
                </a>
              </li>
              <li>
                <a href={WHATSAPP_LINK_AVAILABILITY} target="_blank" rel="noreferrer" aria-label="Falar com Luiz Felipe via WhatsApp" className="text-stone-800 hover:text-stone-500 hover:underline underline-offset-4 transition-all">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Button / Newsletter equivalent */}
          <div className="lg:col-span-5 flex lg:justify-end items-start mt-4 lg:mt-0">
            <button onClick={() => window.dispatchEvent(new CustomEvent('open-whatsapp-modal'))} className="inline-flex items-center gap-3 border border-stone-900 rounded-[2rem] px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-stone-900 hover:text-white transition-colors">
              AGENDAR SESSÃO
            </button>
          </div>

        </div>

        {/* Bottom Giant Text & Copyright */}
        <div className="flex flex-col w-full mt-8">
          {/* Giant Text */}
          <div className="w-full flex justify-center lg:justify-start items-end pointer-events-none select-none">
            <span className="font-serif font-medium text-[18vw] lg:text-[15vw] text-stone-900 leading-none tracking-tighter -ml-[1vw]">
              Luiz Felipe
            </span>
          </div>

          {/* Legal Links (bottom row) */}
          <div className="w-full flex flex-col md:flex-row justify-between items-center md:items-end pt-8 pb-4 mt-8 border-t border-stone-200 gap-4">
            <p className="text-[10px] text-stone-400 uppercase tracking-widest text-center md:text-left">
              © {currentYear} Todos os direitos reservados
            </p>
            <a href="https://victor-cardoso-dev.vercel.app" target="_blank" rel="noreferrer" aria-label="Portfólio do Desenvolvedor Victor Cardoso" className="text-[10px] text-stone-500 hover:text-stone-800 uppercase tracking-widest transition-colors text-center md:text-right">
              Website by Victor Cardoso
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
