"use client";

import React, { useRef, useState } from 'react';
import {
  Plus,
  Activity,
  BrainCircuit,
  Battery,
  CloudRain,
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Moon,
  Clock,
  HeartHandshake,
  BookOpen,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scenarios } from '../src/constants/data';
import { useModal } from '../src/context/ModalContext';
import { useLenis } from '../src/context/ScrollContext';
import Reveal from './ui/Reveal';
import Magnetic from './ui/Magnetic';
import ContentModal, { ContentModalData } from './ui/ContentModal';

gsap.registerPlugin(ScrollTrigger);

const CLINICAL_TAGS_BY_ID: Record<string, string[]> = {
  tag: ['Reestruturação Cognitiva', 'Regulação Autonômica', 'Descatastrofização', 'Foco no Presente'],
  panic: ['Exposição Interoceptiva', 'Controle Respiratório', 'Neutralização de Gatilhos', 'Segurança Corporal'],
  depression: ['Ativação Comportamental', 'Mapeamento de Crenças', 'Rotina Gradual', 'Resgate de Sentido'],
  procrastination: ['Micro-Metas', 'Regulação de Esquiva', 'Sistemas Executivos', 'Autocompaixão Prática'],
  emotional_dependence: ['Limites Saudáveis', 'Autonomia Afetiva', 'Autoestima Realista', 'Assertividade'],
  burnout: ['Descompressão Cognitiva', 'Limites Profissionais', 'Prevenção de Recaída', 'Balanço Vital'],
};

const DEFAULT_TAGS = [
  'Avaliação Cognitiva',
  'Mapeamento de Gatilhos',
  'Regulação Emocional',
  'Autonomia Prática',
];

const CommonDisorders: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { openModal } = useModal();
  const lenis = useLenis();

  // Zero Re-render GSAP Real-Height Accordion State stored in useRef
  const openIdRef = useRef<string | null>(null);
  const panelRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const innerRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const iconRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const summaryTagRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const [visibleCount, setVisibleCount] = useState(5);
  const [modalData, setModalData] = useState<ContentModalData | null>(null);

  const closeAccordionItem = (id: string) => {
    const panel = panelRefs.current[id];
    const icon = iconRefs.current[id];
    const btn = buttonRefs.current[id];
    const summaryTag = summaryTagRefs.current[id];
    if (!panel) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    btn?.setAttribute('aria-expanded', 'false');

    gsap.killTweensOf([panel, icon, summaryTag]);

    if (icon) {
      gsap.to(icon, {
        rotate: 0,
        backgroundColor: 'transparent',
        color: '#57534e',
        borderColor: '#d6d3d1',
        duration: prefersReducedMotion ? 0.01 : 0.35,
        ease: 'power2.out',
      });
    }

    if (summaryTag) {
      gsap.to(summaryTag, { opacity: 1, duration: prefersReducedMotion ? 0.01 : 0.25, ease: 'power2.out' });
    }

    gsap.to(panel, {
      height: 0,
      opacity: 0,
      duration: prefersReducedMotion ? 0.01 : 0.45,
      ease: 'power3.in',
      onComplete: () => {
        panel.style.display = 'none';
        ScrollTrigger.refresh();
      },
    });
  };

  const openAccordionItem = (id: string) => {
    const panel = panelRefs.current[id];
    const inner = innerRefs.current[id];
    const icon = iconRefs.current[id];
    const btn = buttonRefs.current[id];
    const summaryTag = summaryTagRefs.current[id];
    if (!panel || !inner) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    btn?.setAttribute('aria-expanded', 'true');
    panel.style.display = 'block';
    const autoH = inner.offsetHeight;

    const badges = inner.querySelectorAll('.accordion-cascade-badge');
    gsap.killTweensOf([panel, icon, summaryTag, badges]);

    if (icon) {
      gsap.to(icon, {
        rotate: 45,
        backgroundColor: '#1c1917',
        color: '#ffffff',
        borderColor: '#1c1917',
        duration: prefersReducedMotion ? 0.01 : 0.35,
        ease: 'power2.out',
      });
    }

    if (summaryTag) {
      gsap.to(summaryTag, { opacity: 0, duration: prefersReducedMotion ? 0.01 : 0.2, ease: 'power2.out' });
    }

    gsap.fromTo(
      panel,
      { height: 0, opacity: 0 },
      {
        height: autoH,
        opacity: 1,
        duration: prefersReducedMotion ? 0.01 : 0.5,
        ease: 'power3.out',
        onComplete: () => {
          panel.style.height = 'auto';
          ScrollTrigger.refresh();
        },
      }
    );

    if (badges.length > 0) {
      gsap.fromTo(
        badges,
        { opacity: 0, y: prefersReducedMotion ? 0 : 10, scale: prefersReducedMotion ? 1 : 0.92 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: prefersReducedMotion ? 0.01 : 0.4,
          stagger: prefersReducedMotion ? 0 : 0.04,
          delay: prefersReducedMotion ? 0 : 0.2,
          ease: 'power3.out',
        }
      );
    }
  };

  const handleToggle = (id: string) => {
    const currentOpen = openIdRef.current;
    if (currentOpen === id) {
      closeAccordionItem(id);
      openIdRef.current = null;
      return;
    }

    if (currentOpen) {
      closeAccordionItem(currentOpen);
    }
    openIdRef.current = id;
    openAccordionItem(id);
  };

  const showMore = () => {
    setVisibleCount((prev) => Math.min(prev + 5, scenarios.length));
    window.setTimeout(() => ScrollTrigger.refresh(), 100);
  };

  const showLess = () => {
    if (openIdRef.current) {
      closeAccordionItem(openIdRef.current);
      openIdRef.current = null;
    }
    setVisibleCount(5);
    if (lenis) {
      lenis.scrollTo('#sinais', { offset: -80, duration: 1.2 });
    }
    window.setTimeout(() => ScrollTrigger.refresh(), 500);
  };

  const getIcon = (id: string) => {
    switch (id) {
      case 'tag':
        return <BrainCircuit size={44} strokeWidth={1.2} aria-hidden="true" />;
      case 'panic':
        return <Activity size={44} strokeWidth={1.2} aria-hidden="true" />;
      case 'depression':
        return <CloudRain size={44} strokeWidth={1.2} aria-hidden="true" />;
      case 'insomnia':
      case 'insomnia_2':
        return <Moon size={44} strokeWidth={1.2} aria-hidden="true" />;
      case 'procrastination':
        return <Clock size={44} strokeWidth={1.2} aria-hidden="true" />;
      case 'emotional_dependence':
        return <HeartHandshake size={44} strokeWidth={1.2} aria-hidden="true" />;
      case 'burnout':
        return <Battery size={44} strokeWidth={1.2} aria-hidden="true" />;
      default:
        return <AlertCircle size={44} strokeWidth={1.2} aria-hidden="true" />;
    }
  };

  const visibleScenarios = scenarios.slice(0, visibleCount);

  return (
    <section
      ref={containerRef}
      id="sinais"
      aria-labelledby="sinais-heading"
      className="py-10 sm:py-12 md:py-14 2xl:py-16 3xl:py-20 bg-transparent"
    >
      <div className="container-custom">
        {/* Section Header */}
        <header className="mb-7 sm:mb-10 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-8 items-end">
          <div className="md:col-span-8">
            <Reveal variant="clip">
              <h2
                id="sinais-heading"
                className="text-fluid-h2 font-serif font-medium text-stone-900 leading-[1.08]"
              >
                O que sua mente diz?
              </h2>
            </Reveal>
          </div>
          <Reveal
            variant="translate"
            delay={120}
            className="md:col-span-4 text-stone-500 text-sm leading-relaxed md:text-right font-medium"
          >
            <p>Abaixo estão relatos frequentes em consultório.</p>
            <p>Toque para expandir o diagnóstico clínico em TCC.</p>
          </Reveal>
        </header>

        {/* Zero Re-render GSAP Real-Height Editorial Accordion List */}
        <div className="border-t border-stone-300">
          {visibleScenarios.map((scenario, index) => {
            const itemNumber = (index + 1).toString().padStart(2, '0');
            const tags = CLINICAL_TAGS_BY_ID[scenario.id] || DEFAULT_TAGS;

            return (
              <article
                key={scenario.id}
                className="border-b border-stone-300 transition-colors duration-300"
              >
                {/* Interactive Editorial Row Trigger */}
                <button
                  ref={(el) => {
                    buttonRefs.current[scenario.id] = el;
                  }}
                  type="button"
                  onClick={() => handleToggle(scenario.id)}
                  aria-expanded={false}
                  aria-controls={`disorder-content-${scenario.id}`}
                  className="group w-full min-h-[64px] py-5 sm:py-6 px-0 sm:px-4 flex items-start md:items-center justify-between gap-4 sm:gap-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 rounded-lg transition-all duration-300 sm:hover:bg-stone-100/70"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-2 sm:gap-4 md:gap-10 flex-1 min-w-0">
                    {/* Col 1: Number & Editorial Rule (+ quiet clinical label on mobile) */}
                    <div
                      className="flex items-center gap-2.5 sm:gap-4 min-w-[64px] md:min-w-[96px]"
                      aria-hidden="true"
                    >
                      <span className="font-mono text-[11px] sm:text-sm font-bold tracking-wider tabular-nums text-stone-400 group-hover:text-stone-900 transition-colors duration-300 shrink-0">
                        {itemNumber}
                      </span>
                      <div className="h-px bg-stone-300 w-3 group-hover:w-8 group-hover:bg-stone-900 transition-all duration-500 shrink-0" />
                      <span className="lg:hidden font-mono text-[10px] uppercase tracking-[0.16em] text-stone-400 truncate">
                        {scenario.disorderName}
                      </span>
                    </div>

                    {/* Col 2: Trigger Phrase (shifts to italic on hover) */}
                    <span className="text-[1.0625rem] sm:text-lg md:text-2xl font-serif font-medium leading-[1.35] sm:leading-snug text-stone-800 group-hover:text-stone-950 group-hover:italic transition-all duration-300 block break-words flex-1">
                      {scenario.triggerPhrase}
                    </span>

                    {/* Col 3: Secondary Metadata + Clean Unboxed Disorder Name on Desktop */}
                    <div className="hidden lg:flex items-center gap-3 shrink-0">
                      <span
                        ref={(el) => {
                          summaryTagRefs.current[scenario.id] = el;
                        }}
                        className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone-500"
                      >
                        {scenario.disorderName}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        · Protocolo TCC
                      </span>
                    </div>
                  </div>

                  {/* Col 4: Circular + Action Icon (44x44px touch target, inverts on hover & rotates 45deg on open) */}
                  <div
                    ref={(el) => {
                      iconRefs.current[scenario.id] = el;
                    }}
                    aria-hidden="true"
                    className="relative w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-stone-300 text-stone-600 group-hover:border-stone-900 group-hover:bg-stone-900 group-hover:text-white transition-colors duration-300 ml-1 sm:ml-4 shrink-0 mt-0.5 md:mt-0"
                  >
                    <Plus size={17} strokeWidth={1.65} />
                  </div>
                </button>

                {/* Real-Height GSAP Collapsible Panel (display: none when closed) */}
                <div
                  id={`disorder-content-${scenario.id}`}
                  ref={(el) => {
                    panelRefs.current[scenario.id] = el;
                  }}
                  role="region"
                  aria-label={scenario.disorderName}
                  style={{ display: 'none', height: 0, opacity: 0, overflow: 'hidden' }}
                >
                  <div
                    ref={(el) => {
                      innerRefs.current[scenario.id] = el;
                    }}
                    className="pb-8 sm:pb-14 pt-2 sm:pt-3 px-0 sm:px-4 md:pl-[calc(96px+2.5rem)] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
                  >
                    {/* Left Textual Content & Unboxed Editorial Focus Points */}
                    <div className="lg:col-span-7 space-y-5 sm:space-y-6 pr-0 sm:pr-4 min-w-0">
                      <div>
                        <span className="font-mono text-[10px] sm:text-[11px] font-bold text-stone-400 uppercase tracking-[0.22em] block mb-1.5">
                          Foco de Acolhimento Clínico
                        </span>
                        <h3 className="text-fluid-h3 font-serif text-stone-900 mb-3 sm:mb-4 leading-tight">
                          {scenario.disorderName}
                        </h3>
                        <p className="text-[0.9375rem] sm:text-lg text-stone-600 leading-[1.68] font-light max-w-3xl">
                          {scenario.description}
                        </p>
                      </div>

                      {/* Refined Unboxed Clinical Metadata Strip (Zero-Pill Discipline) */}
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 py-3 border-y border-stone-200/80">
                        {tags.map((tag, tIdx) => (
                          <React.Fragment key={tIdx}>
                            <span className="accordion-cascade-badge font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-stone-600">
                              {tag}
                            </span>
                            {tIdx < tags.length - 1 && (
                              <span aria-hidden="true" className="text-stone-300 text-xs">
                                ·
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>

                      <div className="bg-stone-50/90 p-5 sm:p-7 rounded-2xl border border-stone-200/75">
                        <h4 className="font-medium text-stone-900 mb-2 text-xs sm:text-sm uppercase tracking-[0.16em] font-mono flex items-center gap-2">
                          <BrainCircuit size={16} className="text-stone-700 shrink-0" aria-hidden="true" />
                          Abordagem da Terapia
                        </h4>
                        <p className="text-stone-600 text-[0.9375rem] sm:text-base leading-[1.68] max-w-3xl">
                          {scenario.tccApproach}
                        </p>
                      </div>

                      {/* Action Buttons: Clean Full-Width Mobile Stack */}
                      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
                        <button
                          type="button"
                          onClick={openModal}
                          aria-label={`Agendar conversa sobre ${scenario.disorderName}`}
                          className="group/cta w-full sm:w-auto inline-flex items-center justify-between sm:justify-center min-h-[48px] sm:min-h-[44px] gap-2.5 px-6 py-3 sm:py-2.5 rounded-full bg-stone-950 text-white hover:bg-black text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
                        >
                          <span>Agendar conversa sobre isso</span>
                          <ArrowRight
                            size={16}
                            className="group-hover/cta:translate-x-1 transition-transform shrink-0"
                            aria-hidden="true"
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setModalData({
                              id: scenario.id,
                              tag: `GUIA CLÍNICO · ${itemNumber}`,
                              title: scenario.disorderName,
                              subtitle: scenario.triggerPhrase,
                              description: scenario.description,
                              tccApproach: scenario.tccApproach,
                              clinicalPillars: tags,
                              actionLabel: 'Agendar Sessão Individual',
                            })
                          }
                          aria-label={`Ler protocolo clínico completo sobre ${scenario.disorderName}`}
                          className="group/read w-full sm:w-auto inline-flex items-center justify-between sm:justify-center min-h-[48px] sm:min-h-[44px] gap-2 px-5 py-3 sm:py-2 rounded-full border border-stone-300 hover:border-stone-900 text-stone-800 text-xs font-bold uppercase tracking-[0.16em] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
                        >
                          <span className="inline-flex items-center gap-2">
                            <BookOpen size={14} aria-hidden="true" />
                            <span>Protocolo Clínico</span>
                          </span>
                          <ArrowUpRight
                            size={14}
                            className="group-hover/read:-translate-y-0.5 group-hover/read:translate-x-0.5 transition-transform"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>

                    {/* Right Visual Card (Desktop editorial complement; hidden on compact mobile for cleaner rhythm) */}
                    <div className="hidden lg:block lg:col-span-5 h-full min-h-[280px]" aria-hidden="true">
                      <div
                        className={`h-full w-full rounded-2xl md:rounded-tl-[4rem] relative overflow-hidden group/card ${scenario.bgClass} border border-stone-200/60`}
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent z-10" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                          <div
                            className={`p-8 bg-white/90 backdrop-blur-sm shadow-sm rounded-full ${scenario.colorClass} transition-transform duration-700 group-hover/card:scale-110`}
                          >
                            {getIcon(scenario.id)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Show More / Show Less with Magnetic Feedback */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <Magnetic strength={0.2}>
            {visibleCount < scenarios.length ? (
              <button
                type="button"
                onClick={showMore}
                className="group inline-flex items-center justify-center min-h-[48px] gap-2.5 px-8 py-3.5 bg-white border border-stone-300 hover:border-stone-900 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-stone-800 hover:bg-stone-950 hover:text-white transition-all duration-300 hover:-translate-y-0.5 active:scale-95 shadow-sm"
              >
                <span>Exibir Mais Sintomas</span>
                <ArrowDown
                  size={15}
                  className="group-hover:translate-y-0.5 transition-transform shrink-0"
                  aria-hidden="true"
                />
              </button>
            ) : (
              <button
                type="button"
                onClick={showLess}
                className="group inline-flex items-center justify-center min-h-[48px] gap-2.5 px-8 py-3.5 bg-stone-100 border border-stone-300 hover:border-stone-900 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-stone-700 hover:text-stone-950 transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
              >
                <span>Mostrar Menos</span>
                <ArrowDown
                  size={15}
                  className="rotate-180 group-hover:-translate-y-0.5 transition-transform shrink-0"
                  aria-hidden="true"
                />
              </button>
            )}
          </Magnetic>
        </div>
      </div>

      {/* Isolated Lenis Clinical Reading Modal */}
      <ContentModal
        isOpen={modalData !== null}
        onClose={() => setModalData(null)}
        data={modalData}
        onScheduleClick={openModal}
      />
    </section>
  );
};

export default CommonDisorders;
