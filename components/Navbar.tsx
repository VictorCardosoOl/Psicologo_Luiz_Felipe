"use client";

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { navLinks, WHATSAPP_LINK_AVAILABILITY, INSTAGRAM_LINK } from '../src/constants/data';
import { useModal } from '../src/context/ModalContext';
import { usePageTransition } from './PageTransition';
import { useSmartScroll } from '../hooks/useSmartScroll';
import StaggeredMenu, { StaggeredMenuItem } from './StaggeredMenu';
import Magnetic from './ui/Magnetic';
import FlipLink from './ui/FlipLink';

const Navbar: React.FC = () => {
  const { openModal } = useModal();
  const { navigateWithCurtain } = usePageTransition();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>('#home');

  // Smart Auto-Hiding scroll controller (8px delta threshold, rAF + passive listener, locked when mobile menu is open)
  const { isVisible, isElevated } = useSmartScroll({
    threshold: 8,
    topOffset: 16,
    hideAfter: 72,
    isLocked: isMobileMenuOpen,
    enableMouseProximity: true,
  });

  // Track active section while scrolling for smooth editorial orientation
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;
    const sectionIds = ['home', 'sinais', 'methodology', 'about', 'services', 'faq', 'contact'];
    const observed = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (observed.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    observed.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const mobileMenuItems: StaggeredMenuItem[] = useMemo(
    () => [
      ...navLinks.map((link) => ({
        label: link.label,
        ariaLabel: `Ir para ${link.label}`,
        link: link.href,
      })),
      {
        label: 'Agendar Consulta',
        ariaLabel: 'Agendar consulta de psicoterapia',
        link: '#',
      },
    ],
    []
  );

  const socialItems = useMemo(
    () => [
      { label: 'WhatsApp', link: WHATSAPP_LINK_AVAILABILITY },
      { label: 'Instagram', link: INSTAGRAM_LINK },
    ],
    []
  );

  const handleMobileItemSelect = useCallback(
    (item: StaggeredMenuItem) => {
      if (item.link === '#') {
        window.setTimeout(() => openModal(), 340);
      } else if (item.link.startsWith('#')) {
        window.setTimeout(() => navigateWithCurtain(item.link), 260);
      }
    },
    [openModal, navigateWithCurtain]
  );

  const handleMobileMenuOpen = useCallback(() => {
    setIsMobileMenuOpen(true);
  }, []);

  const handleMobileMenuClose = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  return (
    <>
      {/* Desktop Smart Auto-Hiding Header (lg+) — GPU-accelerated transform & opacity */}
      <header
        data-navbar-state={isVisible ? (isElevated ? 'visible-elevated' : 'visible-top') : 'hidden'}
        className={`hidden lg:block fixed top-0 left-0 right-0 w-full z-[9980] py-3 2xl:py-4 3xl:py-5 transform-gpu will-change-transform transition-[transform,opacity] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isVisible
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div
          aria-hidden="true"
          className={`absolute inset-0 -z-10 pointer-events-none transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ${
            isElevated
              ? 'bg-white/94 backdrop-blur-2xl border-b border-stone-200/80 shadow-[0_8px_30px_rgba(28,25,23,0.06)]'
              : 'bg-transparent border-b border-transparent shadow-none'
          }`}
        />

        <div className="container-custom flex justify-between items-center min-h-[48px] gap-8">
          <Magnetic strength={0.25}>
            <a
              href="#home"
              aria-label="Psicólogo Luiz Felipe — Ir para o início"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -ml-2.5 px-2 shrink-0 whitespace-nowrap cursor-pointer text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-offset-2 rounded-lg transition-colors duration-300"
            >
              <span className="font-serif text-3xl font-bold tracking-tighter leading-none">
                F
              </span>
            </a>
          </Magnetic>

          <nav
            role="navigation"
            aria-label="Navegação principal"
            className={`flex items-center gap-6 xl:gap-8 2xl:gap-10 3xl:gap-12 transition-[background-color,border-color,box-shadow,padding] duration-500 ${
              isElevated
                ? 'bg-transparent border-transparent px-0 shadow-none'
                : 'bg-white/85 backdrop-blur-xl border border-stone-200/70 px-6 rounded-full shadow-[0_4px_20px_rgba(28,25,23,0.05)]'
            }`}
          >
            {navLinks.slice(1, 5).map((link) => {
              const isActive = activeHash === link.href;
              return (
                <div key={link.label} className="relative flex items-center">
                  <FlipLink
                    href={link.href}
                    ariaLabel={link.label}
                    className={`whitespace-nowrap shrink-0 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 rounded ${
                      isActive ? 'text-stone-950' : 'text-stone-600 hover:text-stone-950'
                    }`}
                  >
                    {link.label}
                  </FlipLink>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-0 right-0 bottom-1.5 h-[1.5px] bg-stone-950 origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </div>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <Magnetic strength={0.25}>
              <button
                type="button"
                onClick={openModal}
                aria-label="Agendar sessão de psicoterapia"
                className="group inline-flex items-center justify-center min-h-[44px] whitespace-nowrap shrink-0 gap-2.5 bg-stone-950/95 backdrop-blur-xl hover:bg-white text-white hover:text-stone-950 border border-stone-950 active:scale-95 px-6 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] shadow-[0_8px_30px_rgba(28,25,23,0.12)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_10px_30px_rgba(28,25,23,0.18)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-offset-2"
              >
                <MessageCircle
                  size={15}
                  className="group-hover:scale-110 transition-transform duration-300 shrink-0"
                  aria-hidden="true"
                />
                <span>Agendar Sessão</span>
              </button>
            </Magnetic>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet GSAP StaggeredMenu with Smart Auto-Hiding Header (< lg) */}
      <div className="lg:hidden">
        <StaggeredMenu
          isFixed={true}
          position="right"
          items={mobileMenuItems}
          socialItems={socialItems}
          displaySocials={true}
          displayItemNumbering={true}
          menuButtonColor="#1c1917"
          openMenuButtonColor="#1c1917"
          changeMenuColorOnOpen={true}
          colors={['#d6d3d1', '#1c1917']}
          accentColor="#57534e"
          closeOnClickAway={true}
          menuLabel="Menu"
          closeLabel="Fechar"
          socialsTitle="Canais Diretos"
          isHeaderVisible={isVisible}
          isHeaderElevated={isElevated}
          onMenuOpen={handleMobileMenuOpen}
          onMenuClose={handleMobileMenuClose}
          onItemSelect={handleMobileItemSelect}
          logoNode={
            <a
              href="#home"
              aria-label="Psicólogo Luiz Felipe — Ir para o início"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -ml-2 px-2 text-stone-900 font-serif text-[1.65rem] font-bold tracking-tighter leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 rounded-lg"
            >
              F
            </a>
          }
        />
      </div>
    </>
  );
};

export default Navbar;
