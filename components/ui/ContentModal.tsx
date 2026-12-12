"use client";

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, PanInfo } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';
import Lenis from 'lenis';
import { useLenis } from '../../src/context/ScrollContext';
import {
  SPRING_MODAL_ENTER,
  TWEEN_MODAL_EXIT,
  shouldDismissSheetDrag,
} from '../../src/utils/motionTokens';
import Magnetic from './Magnetic';

export interface ContentModalData {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  tccApproach: string;
  clinicalPillars?: string[];
  actionLabel?: string;
}

interface ContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: ContentModalData | null;
  onScheduleClick?: () => void;
}

export const ContentModal: React.FC<ContentModalProps> = ({
  isOpen,
  onClose,
  data,
  onScheduleClick,
}) => {
  const mainLenis = useLenis();
  const [mounted, setMounted] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const modalContainerRef = useRef<HTMLDivElement>(null);
  const modalContentRef = useRef<HTMLDivElement>(null);
  const internalLenisRef = useRef<Lenis | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobileViewport(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    mainLenis?.stop();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // After 300ms (once entry spring settles), instantiate an isolated Lenis inside the modal
    const initTimer = window.setTimeout(() => {
      if (!modalContainerRef.current || !modalContentRef.current) return;

      const modalLenis = new Lenis({
        wrapper: modalContainerRef.current,
        content: modalContentRef.current,
        duration: 1.2,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        smoothWheel: true,
      });

      internalLenisRef.current = modalLenis;

      const raf = (time: number) => {
        modalLenis.raf(time);
        rafRef.current = window.requestAnimationFrame(raf);
      };
      rafRef.current = window.requestAnimationFrame(raf);
    }, 300);

    return () => {
      window.clearTimeout(initTimer);
      window.removeEventListener('keydown', handleKeyDown);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (internalLenisRef.current) {
        internalLenisRef.current.destroy();
        internalLenisRef.current = null;
      }
      document.body.style.overflow = previousOverflow;
      mainLenis?.start();
    };
  }, [isOpen, mainLenis, onClose]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (shouldDismissSheetDrag(info.offset.y, info.velocity.y)) {
      onClose();
    }
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && data && (
        <div
          className="fixed inset-0 z-[9998] flex items-end sm:items-center justify-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="content-modal-title"
        >
          {/* Backdrop z-[9998] */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.35 } }}
            exit={{ opacity: 0, transition: TWEEN_MODAL_EXIT }}
            onClick={onClose}
            className="fixed inset-0 z-[9998] bg-black/95 backdrop-blur-md"
          />

          {/* Sheet z-[9999] — Spring on Enter, Tween on Exit, Mobile Drag-to-Close */}
          <motion.div
            initial={{ y: 80, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1, transition: SPRING_MODAL_ENTER }}
            exit={{ y: 60, opacity: 0, scale: 0.97, transition: TWEEN_MODAL_EXIT }}
            drag={isMobileViewport ? 'y' : false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.2 }}
            onDragEnd={handleDragEnd}
            onClick={(e) => e.stopPropagation()}
            className="relative z-[9999] w-full max-w-2xl bg-white text-stone-900 rounded-t-[2rem] sm:rounded-[2rem] shadow-2xl border border-stone-200/80 overflow-hidden will-change-transform"
          >
            {/* Mobile Drag Handle Indicator */}
            <div className="sm:hidden w-full flex justify-center pt-3 pb-1" aria-hidden="true">
              <div className="w-12 h-1.5 rounded-full bg-stone-300" />
            </div>

            {/* Top Header with Magnetic Close Button */}
            <div className="flex items-center justify-between px-6 sm:px-10 pt-5 sm:pt-8 pb-4 border-b border-stone-200/80">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-stone-500">
                {data.tag}
              </span>
              <Magnetic strength={0.25}>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar guia clínico"
                  className="group w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-stone-300 hover:border-stone-900 hover:bg-stone-900 hover:text-white flex items-center justify-center transition-all duration-300 active:scale-95"
                >
                  <X size={18} className="group-hover:rotate-90 transition-transform duration-300" />
                </button>
              </Magnetic>
            </div>

            {/* Isolated Lenis Scrollable Wrapper */}
            <div
              ref={modalContainerRef}
              data-lenis-prevent
              className="max-h-[72dvh] sm:max-h-[74dvh] overflow-y-auto px-6 sm:px-10 py-6 sm:py-8"
            >
              <div ref={modalContentRef} className="space-y-6 sm:space-y-8 pb-4">
                <div>
                  <h2
                    id="content-modal-title"
                    className="font-serif text-2xl sm:text-4xl font-medium text-stone-900 tracking-tight leading-[1.12] mb-3"
                  >
                    {data.title}
                  </h2>
                  <p className="font-serif italic text-stone-500 text-base sm:text-lg leading-relaxed">
                    &ldquo;{data.subtitle}&rdquo;
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-stone-500 font-bold">
                    01 • Compreensão Clínica
                  </h3>
                  <p className="text-stone-700 text-base sm:text-lg leading-relaxed font-light">
                    {data.description}
                  </p>
                </div>

                <div className="p-6 sm:p-8 rounded-2xl bg-stone-100/80 border border-stone-200/80 space-y-3">
                  <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-stone-900 font-bold">
                    02 • Protocolo em Terapia Cognitivo-Comportamental (TCC)
                  </h3>
                  <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                    {data.tccApproach}
                  </p>
                </div>

                {data.clinicalPillars && data.clinicalPillars.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-stone-500 font-bold">
                      03 • Ferramentas &amp; Etapas do Processo
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {data.clinicalPillars.map((pillar, idx) => (
                        <li
                          key={idx}
                          className="p-3.5 rounded-xl border border-stone-200 bg-white text-xs sm:text-sm font-medium text-stone-800 flex items-center gap-2.5"
                        >
                          <span className="font-mono text-[11px] text-stone-400">
                            0{idx + 1}
                          </span>
                          <span>{pillar}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <p className="text-xs text-stone-500">
                    Psicólogo Luiz Felipe Braziliano De Oliveira • CRP 06/181948
                  </p>
                  <Magnetic strength={0.2}>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onScheduleClick?.();
                      }}
                      className="group inline-flex items-center justify-center min-h-[48px] gap-3 px-7 py-3.5 rounded-full bg-stone-900 hover:bg-black text-white text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
                    >
                      <span>{data.actionLabel || 'Agendar Sessão'}</span>
                      <ArrowRight
                        size={16}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </button>
                  </Magnetic>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default ContentModal;
