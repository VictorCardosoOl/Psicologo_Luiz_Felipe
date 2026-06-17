"use client";

import React, { useState } from 'react';
import { Menu, X, MessageCircle, Leaf } from 'lucide-react';
import { navLinks, WHATSAPP_LINK_DEFAULT } from '../src/constants/data';
import { useScroll } from '../hooks/useScroll';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { scrolled, isVisible } = useScroll();

  return (
    <>
      <header
        className={`fixed w-full z-[100] transition-all duration-700 ease-in-out ${isVisible ? 'translate-y-0' : '-translate-y-full'
          } ${scrolled
            ? 'bg-white/75 backdrop-blur-xl border-b border-white/30 py-2 shadow-[0_4px_30px_rgba(0,0,0,0.03)]'
            : 'bg-transparent py-4'
          }`}
      >
        <div className="w-full px-4 sm:px-8 lg:px-12 flex justify-end lg:justify-center items-center">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            <nav className="flex gap-8">
              {navLinks.slice(1, 5).map((link) => (
                <a
                  key={link.label}
                  href={link.href}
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

          {/* Mobile Hamburger */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(true)}
              className="p-2 text-stone-700 hover:bg-stone-100/50 rounded-full transition-colors backdrop-blur-sm"
              aria-label="Abrir menu de navegação"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={24} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div id="mobile-menu" role="dialog" aria-modal="true" className="fixed inset-0 bg-white/95 backdrop-blur-xl z-[60] flex flex-col h-[100dvh] w-full overflow-y-auto">
          <div className="flex justify-between items-center p-6 border-b border-stone-100 sticky top-0 bg-transparent z-10">
            <span className="font-serif font-bold text-xl text-stone-900">Menu</span>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 text-stone-500 hover:bg-stone-100 rounded-full"
              aria-label="Fechar menu de navegação"
            >
              <X size={24} aria-hidden="true" />
            </button>
          </div>

          <nav className="flex-1 px-6 py-8 flex flex-col gap-8 justify-center items-center">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-3xl font-serif font-medium text-stone-800 hover:text-primary-700 transition-colors"
              >
                {link.label}
              </a>
            ))}

            <div className="space-y-4 pt-12 w-full">
              <button
                onClick={() => {
                  setIsOpen(false);
                  window.dispatchEvent(new CustomEvent('open-whatsapp-modal'));
                }}
                className="block w-full bg-stone-900 text-white text-center px-12 py-4 rounded-full font-bold text-xs uppercase tracking-widest shadow-xl"
              >
                Iniciar Minha Transformação
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};

export default Navbar;
