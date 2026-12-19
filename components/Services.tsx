"use client";

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Brain,
  HeartPulse,
  Battery,
  FileText,
  Monitor,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  ArrowRight,
} from 'lucide-react';
import { servicesList } from '../src/constants/data';
import { useModal } from '../src/context/ModalContext';
import Reveal from './ui/Reveal';
import Magnetic from './ui/Magnetic';
import ContentModal, { ContentModalData } from './ui/ContentModal';

gsap.registerPlugin(ScrollTrigger);

// Exact Multi-Layer Scrub Parallax velocities & dampings per adjacent column
const COLUMN_PARALLAX_PROFILES = [
  { fromY: -8, toY: 8, scrub: 1.2 },
  { fromY: -12, toY: 12, scrub: 1.5 },
  { fromY: -6, toY: 14, scrub: 0.9 },
];

const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { openModal } = useModal();
  const [selectedService, setSelectedService] = useState<ContentModalData | null>(null);

  useGSAP(
    () => {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      const mm = gsap.matchMedia();

      // Multi-Layer Differential Scrub Parallax on Desktop >= 768px
      mm.add('(min-width: 768px)', () => {
        const mediaEls = gsap.utils.toArray<HTMLElement>('.service-parallax-layer');
        mediaEls.forEach((el, idx) => {
          const profile = COLUMN_PARALLAX_PROFILES[idx % COLUMN_PARALLAX_PROFILES.length];
          gsap.fromTo(
            el,
            { yPercent: profile.fromY, scale: 1.06 },
            {
              yPercent: profile.toY,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: el.closest('article') || sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: profile.scrub,
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const handleImageHover = (target: HTMLElement | null, entering: boolean) => {
    if (!target) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    gsap.to(target, {
      scale: entering ? 1.05 : 1,
      duration: 0.7,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const openServiceProtocol = (service: (typeof servicesList)[number], index: number) => {
    setSelectedService({
      id: service.id || `service-${index + 1}`,
      tag: `PROTOCOLO CLÍNICO • 0${index + 1}`,
      title: service.title,
      subtitle: service.symptoms || service.description,
      description: service.description,
      tccApproach: service.tccRole || service.description,
      clinicalPillars: [
        'Avaliação Diagnóstica Individualizada',
        'Mapeamento de Pensamentos Automáticos',
        'Experimentos Comportamentais Graduais',
        'Prevenção de Recaída e Alta Planejada',
      ],
      actionLabel: service.actionText || 'Agendar Sessão',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="py-10 sm:py-12 md:py-14 2xl:py-16 3xl:py-20 bg-transparent text-stone-900 relative z-0"
    >
      <div className="container-custom">
        {/* Section Header */}
        <header className="flex flex-col items-start md:items-center text-left md:text-center mb-7 sm:mb-10 2xl:mb-12 gap-3">
          <Reveal variant="clip">
            <h2
              id="services-heading"
              className="text-fluid-h2 font-serif font-medium text-stone-900 leading-[1.1] max-w-2xl 2xl:max-w-3xl"
            >
              Abordagem terapêutica do Psicólogo Luiz Felipe
            </h2>
          </Reveal>
        </header>

        {/* 3 Columns Editorial Grid with Differential Multi-Layer Parallax */}
        <div className="border-y border-stone-300 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-200 md:divide-stone-300">
          {servicesList.map((service, index) => (
            <Reveal
              key={service.id || index}
              variant="translate"
              delay={index * 100}
              className="flex"
            >
              <article className="group flex flex-col items-start md:items-center text-left md:text-center py-8 px-0 sm:p-8 lg:p-10 2xl:p-12 3xl:p-16 hover:bg-stone-50/70 transition-colors duration-500 min-w-0 w-full">
                {/* Accessible Interactive Media Trigger with 1.05 GSAP Slow Zoom & Multi-Layer Scrub Parallax */}
                <button
                  type="button"
                  onClick={() => openServiceProtocol(service, index)}
                  onMouseEnter={(e) =>
                    handleImageHover(e.currentTarget.querySelector('.service-zoom-target'), true)
                  }
                  onMouseLeave={(e) =>
                    handleImageHover(e.currentTarget.querySelector('.service-zoom-target'), false)
                  }
                  aria-label={`Abrir protocolo clínico de ${service.title}`}
                  className="w-full max-w-[360px] mx-auto sm:mx-0 md:mx-auto md:max-w-[17rem] 2xl:max-w-[20rem] 3xl:max-w-[22rem] aspect-square mb-6 md:mb-7 2xl:mb-9 overflow-hidden relative rounded-2xl cursor-pointer border border-stone-200/80 bg-stone-100 block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
                >
                  <div className="service-parallax-layer absolute inset-x-0 top-0 h-full md:-top-[11%] md:h-[122%] will-change-transform">
                    <div className="service-zoom-target relative w-full h-full will-change-transform">
                      {service.imageUrl ? (
                        <Image
                          src={service.imageUrl}
                          alt={`${service.title} — Acompanhamento em Terapia Cognitivo-Comportamental com Psicólogo Luiz Felipe`}
                          fill
                          sizes="(max-width: 768px) 360px, 17rem"
                          className="object-cover object-center"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-stone-400 bg-stone-100">
                          <span aria-hidden="true">
                            {service.icon === 'brain' && <Brain size={48} />}
                            {service.icon === 'heart-pulse' && <HeartPulse size={48} />}
                            {service.icon === 'battery-warning' && <Battery size={48} />}
                            {service.icon === 'file-text' && <FileText size={48} />}
                            {service.icon === 'monitor' && <Monitor size={48} />}
                            {service.icon === 'shield-check' && <ShieldCheck size={48} />}
                            {service.icon === 'sparkles' && <Sparkles size={48} />}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Staggered Hover Reveal Overlay */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent md:bg-none md:bg-black/0 md:group-hover:bg-black/40 transition-colors duration-500 flex flex-col justify-between p-4 text-left z-10"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/95 drop-shadow-sm md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                        TCC · 0{index + 1}
                      </span>
                      <span className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/95 text-stone-950 flex items-center justify-center md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-500 shadow-md">
                        <ArrowUpRight
                          size={15}
                          className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"
                        />
                      </span>
                    </div>

                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-white/90 md:text-white/80 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-500 md:delay-100">
                        Ver Protocolo Clínico
                      </span>
                      <span className="hidden md:block font-serif text-lg text-white font-medium translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-150">
                        {service.title}
                      </span>
                    </div>
                  </div>
                </button>

                <p className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-stone-400 mb-1.5 sm:mb-2.5">
                  0{index + 1} · Acolhimento Clínico
                </p>
                <h3 className="text-[1.6rem] md:text-3xl font-serif font-medium mb-3 sm:mb-4 text-stone-900 leading-tight">
                  {service.title}
                </h3>

                {service.symptoms && (
                  <p className="text-[0.9375rem] md:text-base italic text-stone-600 mb-3.5 sm:mb-4 leading-relaxed max-w-sm">
                    &ldquo;{service.symptoms}&rdquo;
                  </p>
                )}

                <p className="text-[0.9375rem] md:text-base font-light text-stone-600 mb-6 sm:mb-7 leading-[1.65] max-w-sm flex-1">
                  {service.tccRole || service.description}
                </p>

                <div className="mt-auto pt-1 w-full md:w-auto">
                  <Magnetic strength={0.2} className="w-full md:w-auto">
                    <button
                      type="button"
                      onClick={openModal}
                      aria-label={`Agendar sessão para ${service.title}`}
                      className="group/btn w-full md:w-auto inline-flex items-center justify-between md:justify-center min-h-[48px] md:min-h-[44px] gap-2.5 px-5 py-3 md:py-2.5 rounded-full border border-stone-900 bg-transparent hover:bg-stone-900 text-stone-900 hover:text-white text-xs font-bold uppercase tracking-[0.15em] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-stone-900"
                    >
                      <span>{service.actionText || 'Saiba Mais'}</span>
                      <ArrowRight
                        size={14}
                        className="group-hover/btn:translate-x-1 transition-transform shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  </Magnetic>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ContentModal
        isOpen={selectedService !== null}
        onClose={() => setSelectedService(null)}
        data={selectedService}
        onScheduleClick={openModal}
      />
    </section>
  );
};

export default Services;
