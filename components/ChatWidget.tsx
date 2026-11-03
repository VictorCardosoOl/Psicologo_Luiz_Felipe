"use client";

import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import WhatsAppForm from './WhatsAppForm';
import { useModal } from '../src/context/ModalContext';
import { WhatsAppIcon } from '@psicologo/ui';

const ChatWidget: React.FC = () => {
  const { isModalOpen, openModal, closeModal } = useModal();
  const modalRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isModalOpen) return;

    const focusableSelector = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const focusableElements = modalRef.current?.querySelectorAll<HTMLElement>(focusableSelector);
    if (focusableElements && focusableElements.length > 0) {
      focusableElements[0].focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(modalRef.current.querySelectorAll<HTMLElement>(focusableSelector)).filter(
          (el) => !el.hasAttribute('disabled') && el.offsetParent !== null
        );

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
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      window.__lenis?.start();
      triggerRef.current?.focus();
    };
  }, [isModalOpen, closeModal]);

  return (
    <>
      <button
        ref={triggerRef}
        onClick={openModal}
        aria-label="Abrir formulário de agendamento de consulta psicológica"
        className="fixed bottom-6 right-6 sm:bottom-10 sm:right-10 z-[900] w-14 h-14 bg-[#25d366] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-green-300 group"
      >
        <WhatsAppIcon className="w-8 h-8" />
        <span className="hidden sm:inline-block absolute right-full mr-4 bg-white text-stone-900 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md pointer-events-none border border-stone-100">
          Iniciar Atendimento
        </span>
      </button>

      {isModalOpen && (
        <div 
          className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-[1000] flex items-center justify-center p-4 sm:p-6"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div 
            ref={modalRef}
            className="relative w-full max-w-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={closeModal}
              className="absolute -top-12 right-0 sm:-right-12 text-white hover:text-stone-300 transition-colors bg-stone-800/50 hover:bg-stone-800 rounded-full p-2 focus:outline-none focus:ring-2 focus:ring-white"
              aria-label="Fechar formulário"
            >
              <X size={24} />
            </button>
            <WhatsAppForm />
          </div>
        </div>
      )}
    </>
  );
};

export default ChatWidget;
