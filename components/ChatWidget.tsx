"use client";

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, PanInfo, useMotionValueEvent, useScroll } from 'motion/react';
import { ArrowUp, X } from 'lucide-react';
import WhatsAppForm from './WhatsAppForm';
import { useModal } from '../src/context/ModalContext';
import { useLenis } from '../src/context/ScrollContext';
import { WhatsAppIcon } from '@psicologo/ui';
import {
  SPRING_MODAL_ENTER,
  TWEEN_MODAL_EXIT,
  shouldDismissSheetDrag,
  shouldShowBackToTop,
} from '../src/utils/motionTokens';
import Magnetic from './ui/Magnetic';

const ChatWidget: React.FC = () => {
  const { isModalOpen, openModal, closeModal } = useModal();
  const lenis = useLenis();
  const { scrollY } = useScroll();

  const modalRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const [mounted, setMounted] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [showFab, setShowFab] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobileViewport(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Contextual Floating Buttons: FAB enters after scrollY > 500; BackToTop appears near footer
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextFab = latest > 500;
    setShowFab((prev) => (prev !== nextFab ? nextFab : prev));

    if (typeof window !== 'undefined') {
      const nearBottom = shouldShowBackToTop(
        latest,
        window.innerHeight,
        document.documentElement.scrollHeight
      );
      setShowBackToTop((prev) => (prev !== nearBottom ? nearBottom : prev));
    }
  });

  useEffect(() => {
    if (!isModalOpen) return;

    const focusableSelector =
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const focusTimer = window.setTimeout(() => {
      const focusableElements = modalRef.current?.querySelectorAll<HTMLElement>(focusableSelector);
      if (focusableElements && focusableElements.length > 0) {
        focusableElements[0].focus();
      }
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(focusableSelector)
        ).filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null);

        if (focusables.length === 0) return;

        const firstElement = focusables[0];
        const lastElement = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
          return;
        }

        if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      window.__lenis?.start();
      triggerRef.current?.focus();
    };
  }, [isModalOpen, closeModal]);

  const handleBackToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSheetDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (shouldDismissSheetDrag(info.offset.y, info.velocity.y)) {
      closeModal();
    }
  };

  return (
    <>
      {/* Contextual Floating Stack: BackToTop + Magnetic WhatsApp FAB */}
      <div className="fixed bottom-safe right-4 sm:bottom-8 sm:right-8 z-[900] flex flex-col items-end gap-2.5 sm:gap-3 pointer-events-none">
        {/* BackToTop Button (appears near footer) */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.35 } }}
              exit={{ opacity: 0, y: 16, scale: 0.9, transition: { duration: 0.25 } }}
              className="pointer-events-auto"
            >
              <Magnetic strength={0.3}>
                <button
                  type="button"
                  onClick={handleBackToTop}
                  aria-label="Voltar ao topo da página"
                  className="group w-11 h-11 sm:w-12 sm:h-12 min-w-[44px] min-h-[44px] rounded-full bg-stone-950/90 backdrop-blur-md text-white border border-stone-800 shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-stone-800 active:scale-95 focus:outline-none focus:ring-2 focus:ring-stone-900"
                >
                  <ArrowUp
                    size={17}
                    className="group-hover:-translate-y-1 transition-transform duration-300"
                    aria-hidden="true"
                  />
                </button>
              </Magnetic>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Contextual WhatsApp FAB (enters after scrollY > 500) */}
        <AnimatePresence>
          {showFab && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.35 } }}
              exit={{ opacity: 0, y: 20, transition: { duration: 0.25 } }}
              className="pointer-events-auto"
            >
              <Magnetic strength={0.3}>
                <button
                  ref={triggerRef}
                  type="button"
                  onClick={openModal}
                  aria-label="Abrir formulário de agendamento de consulta psicológica"
                  className="group relative w-12 h-12 sm:w-14 sm:h-14 min-w-[48px] min-h-[48px] bg-[#25d366] text-white rounded-full flex items-center justify-center shadow-[0_10px_28px_rgba(37,211,102,0.34)] ring-2 ring-white/80 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-green-300"
                >
                  <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
                  <span className="hidden sm:inline-block absolute right-full mr-4 bg-stone-950 text-white px-3.5 py-2 rounded-full text-[11px] font-bold uppercase tracking-[0.16em] whitespace-nowrap opacity-0 translate-x-2.5 scale-95 group-hover:opacity-100 group-hover:translate-x-0 group-hover:scale-100 transition-all duration-200 shadow-lg pointer-events-none">
                    Iniciar Atendimento
                  </span>
                </button>
              </Magnetic>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Screening Modal Sheet — Portaled to document.body (z-[9998] / z-[9999]) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isModalOpen && (
              <div
                className="fixed inset-0 z-[9998] flex items-end sm:items-center justify-center p-0 sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
              >
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { duration: 0.3 } }}
                  exit={{ opacity: 0, transition: TWEEN_MODAL_EXIT }}
                  onClick={closeModal}
                  className="fixed inset-0 z-[9998] bg-black/95 backdrop-blur-md"
                />

                {/* Modal Container */}
                <motion.div
                  ref={modalRef}
                  initial={{ y: 64, opacity: 0, scale: 0.98 }}
                  animate={{ y: 0, opacity: 1, scale: 1, transition: SPRING_MODAL_ENTER }}
                  exit={{ y: 48, opacity: 0, scale: 0.98, transition: TWEEN_MODAL_EXIT }}
                  drag={isMobileViewport ? 'y' : false}
                  dragConstraints={{ top: 0, bottom: 0 }}
                  dragElastic={{ top: 0, bottom: 0.2 }}
                  onDragEnd={handleSheetDragEnd}
                  onClick={(e) => e.stopPropagation()}
                  className="relative z-[9999] w-full max-w-lg will-change-transform"
                >
                  <div className="absolute top-3.5 right-3.5 sm:-top-14 sm:right-0 z-20">
                    <Magnetic strength={0.25}>
                      <button
                        type="button"
                        onClick={closeModal}
                        aria-label="Fechar formulário"
                        className="group w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center text-stone-700 sm:text-white hover:text-stone-950 sm:hover:text-white transition-all duration-300 bg-stone-100 sm:bg-white/15 hover:bg-stone-200 sm:hover:bg-white/25 rounded-full focus:outline-none focus:ring-2 focus:ring-stone-900 sm:focus:ring-white active:scale-95"
                      >
                        <X
                          size={18}
                          className="group-hover:rotate-90 transition-transform duration-300"
                        />
                      </button>
                    </Magnetic>
                  </div>
                  <WhatsAppForm />
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};

export default ChatWidget;
