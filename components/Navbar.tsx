"use client";

import React, { useState } from 'react';
import { Menu, X, MessageCircle, Leaf } from 'lucide-react';
import { navLinks, WHATSAPP_LINK_DEFAULT, WHATSAPP_LINK_AVAILABILITY, INSTAGRAM_LINK } from '../src/constants/data';
import { useScroll } from '../hooks/useScroll';
import StaggeredMenu from './StaggeredMenu';

const Navbar: React.FC = () => {
  const { scrolled, isVisible } = useScroll();

  return (
    <>
      <header
        className={`fixed w-full z-[100] transition-all duration-700 ease-in-out ${isVisible ? 'translate-y-0' : '-translate-y-full'
          } ${scrolled
            ? 'bg-white/30 backdrop-blur-2xl border-b border-white/40 py-2 shadow-[0_4px_30px_rgba(0,0,0,0.05)]'
            : 'bg-transparent py-4'
          }`}
      >
        <div className="w-full px-4 sm:px-8 lg:px-12 flex justify-between items-center">
          {/* Logo 'F' */}
          <button aria-label="Ir para o topo" className="flex-shrink-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-stone-900 rounded" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className="font-serif text-3xl font-bold text-stone-800 tracking-tighter">F</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            <nav className="flex gap-8">
              {navLinks.slice(1, 5).map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-600 hover:text-stone-900 transition-all duration-300 relative group py-1"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-stone-800 transition-all duration-300 group-hover:w-full opacity-0 group-hover:opacity-100 rounded-full"></span>
                </a>
              ))}
            </nav>

            <div className="h-4 w-px bg-stone-300/50"></div>

            {/* Schedule Button */}
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('open-whatsapp-modal'))}
              className="group flex items-center gap-2.5 bg-stone-900 hover:bg-stone-800 text-white px-8 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] shadow-[0_8px_30px_rgba(28,25,23,0.12)] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(28,25,23,0.2)] hover:-translate-y-0.5 border border-stone-800/50"
              aria-label="Agendar sessão de psicoterapia"
            >
              <MessageCircle size={15} className="group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-300" aria-hidden="true" />
              <span>Agendar Sessão</span>
            </button>
          </div>

          {/* Mobile Menu Integration */}
          <div className="lg:hidden flex items-center">
            <StaggeredMenu
              className="lg:hidden"
              isFixed={true}
              position="right"
              items={[
                ...navLinks.map(link => ({ label: link.label, ariaLabel: link.label, link: link.href })),
                { label: 'Agendar Consulta', ariaLabel: 'Agendar', link: '#' }
              ]}
              socialItems={[
                { label: 'WhatsApp', link: WHATSAPP_LINK_AVAILABILITY },
                { label: 'Instagram', link: INSTAGRAM_LINK }
              ]}
              displaySocials={true}
              displayItemNumbering={true}
              menuButtonColor="#44403c" // text-stone-700
              openMenuButtonColor="#1c1917" // text-stone-900
              changeMenuColorOnOpen={true}
              colors={['#fafaf9', '#f5f5f4']}
              logoUrl="" // Deixamos sem logo no menu aberto pois já pode ter no navbar ou preferir clean
              accentColor="#292524" // text-stone-800
            />
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
