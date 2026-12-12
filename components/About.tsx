"use client";

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion, PanInfo } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import TextReveal from './TextReveal';
import ArchiveLine from './ui/ArchiveLine';
import Reveal from './ui/Reveal';
import { computeSwipePower, SPRING_SWIPE_X } from '../src/utils/motionTokens';

gsap.registerPlugin(ScrollTrigger);

interface ClinicalChapter {
  id: string;
  number: string;
  title: string;
  watermark: string;
  image: string;
  imagePosition: string;
  caption: string;
  bullets?: string[];
  paragraph?: string;
}

const CHAPTERS: ClinicalChapter[] = [
  {
    id: 'quem-sou',
    number: '01',
    title: 'QUEM SOU',
    watermark: '01 • IDENTIDADE CLÍNICA',
    image: '/images/about.webp',
    imagePosition: 'object-[50%_12%]',
    caption: 'Luiz Felipe Braziliano De Oliveira • CRP 06/181948',
    bullets: [
      'Psicólogo Clínico graduado e inscrito no CRP 06/181948',
      'Atendimento Virtual de Alta Precisão (Brasil & Exterior)',
      'Escuta ética, acolhedora e estruturada em metas claras',
    ],
  },
  {
    id: 'foco-clinico',
    number: '02',
    title: 'FOCO CLÍNICO',
    watermark: '02 • ESPECIALIDADES',
    image: '/images/anxiety.webp',
    imagePosition: 'object-center',
    caption: 'Protocolos baseados em evidências para demandas contemporâneas',
    bullets: [
      'Transtornos de Ansiedade (TAG, Pânico e Ansiedade Social)',
      'Quadros Depressivos e Desmotivação Persistente',
      'Procrastinação Severa e Desregulação Executiva',
      'Dependência Emocional e Construção de Limites',
      'Burnout e Exaustão Profissional Crônica',
    ],
  },
  {
    id: 'a-abordagem',
    number: '03',
    title: 'A ABORDAGEM',
    watermark: '03 • CIÊNCIA TCC',
    image: '/images/burnout.webp',
    imagePosition: 'object-center',
    caption: 'Terapia Cognitivo-Comportamental orientada à autonomia',
    paragraph:
      'Terapia Cognitivo-Comportamental (TCC). Uma abordagem validada cientificamente, totalmente focada na resolução de problemas do presente e no desenvolvimento prático de habilidades emocionais para que você se torne seu próprio terapeuta.',
  },
];

const About: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const splitWrapperRef = useRef<HTMLDivElement>(null);
  const leftPinRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLSpanElement>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const activeIdxRef = useRef(0);

  const selectChapter = (nextIdx: number) => {
    const normalized = (nextIdx + CHAPTERS.length) % CHAPTERS.length;
    const prevIdx = activeIdxRef.current;
    setDirection(normalized >= prevIdx ? 1 : -1);
    activeIdxRef.current = normalized;
    setActiveIndex(normalized);

    if (typeof window !== 'undefined' && window.innerWidth >= 1024 && prevIdx !== normalized) {
      const prevEl = chapterRefs.current[prevIdx];
      const nextEl = chapterRefs.current[normalized];
      if (prevEl) {
        gsap.to(prevEl, { opacity: 0.22, duration: 0.4, ease: 'power2.out' });
      }
      if (nextEl) {
        gsap.fromTo(
          nextEl,
          { opacity: 0.22, x: -6 },
          { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }
        );
      }
    }
  };

  // Synchronized Scroll-Spy via IntersectionObserver (dimming choreography reserved for lg split-screen)
  useEffect(() => {
    const elements = chapterRefs.current.filter(Boolean) as HTMLElement[];
    if (elements.length === 0) return;

    const isDesktopInitial = typeof window !== 'undefined' && window.innerWidth >= 1024;
    if (isDesktopInitial) {
      elements.forEach((el, idx) => {
        gsap.set(el, { opacity: idx === 0 ? 1 : 0.22 });
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const isDesktopSplit = typeof window !== 'undefined' && window.innerWidth >= 1024;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-chapter-index') || 0);
            if (idx !== activeIdxRef.current) {
              if (isDesktopSplit) {
                const prevEl = chapterRefs.current[activeIdxRef.current];
                const nextEl = chapterRefs.current[idx];

                if (prevEl) {
                  gsap.to(prevEl, {
                    opacity: 0.22,
                    duration: 0.4,
                    ease: 'power2.out',
                  });
                }

                if (nextEl) {
                  gsap.fromTo(
                    nextEl,
                    { opacity: 0.22, x: -6 },
                    { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }
                  );
                }
              }

              if (watermarkRef.current) {
                gsap.fromTo(
                  watermarkRef.current,
                  { opacity: 0, y: 12, filter: 'blur(4px)' },
                  { opacity: 0.7, y: 0, filter: 'blur(0px)', duration: 0.55, ease: 'power3.out' }
                );
              }

              selectChapter(idx);
            }
          }
        });
      },
      {
        rootMargin: '-49% 0px -49% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Desktop Split-Screen GSAP Pinning (lg+) + Multi-Layer Portrait Parallax (md+)
  useGSAP(
    () => {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        if (splitWrapperRef.current && leftPinRef.current) {
          ScrollTrigger.create({
            trigger: splitWrapperRef.current,
            start: 'top 92px',
            end: () => {
              const wrapperH = splitWrapperRef.current?.offsetHeight || 0;
              const leftH = leftPinRef.current?.offsetHeight || 0;
              return `+=${Math.max(0, wrapperH - leftH)}`;
            },
            pin: leftPinRef.current,
            pinSpacing: false,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          });
        }
      });

      mm.add('(min-width: 768px)', () => {
        gsap.fromTo(
          '.about-parallax-media',
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: splitWrapperRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipe = computeSwipePower(info.offset.x, info.velocity.x);
    if (swipe < -3500 || info.offset.x < -60) {
      selectChapter(activeIndex + 1);
    } else if (swipe > 3500 || info.offset.x > 60) {
      selectChapter(activeIndex - 1);
    }
  };

  const activeChapter = CHAPTERS[activeIndex];

  return (
    <section
      ref={containerRef}
      id="about"
      aria-label="Sobre o Psicólogo Luiz Felipe"
      className="pt-10 md:pt-16 pb-12 md:pb-24 bg-transparent relative z-10"
    >
      <ArchiveLine index="03" label="SOBRE O PSICÓLOGO" />

      <div className="container-custom mt-4 sm:mt-8">
        <div
          ref={splitWrapperRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start"
        >
          {/* Left GSAP-Pinned Editorial Column + Interactive Swipe/Blur Portrait Gallery */}
          <div
            ref={leftPinRef}
            className="lg:col-span-6 flex flex-col justify-between gap-6 sm:gap-8 min-w-0"
          >
            <div>
              <TextReveal
                elementType="h2"
                className="text-fluid-h2 font-serif font-medium text-stone-900 leading-[1.12] sm:leading-[1.08] tracking-tight mb-4 sm:mb-6"
              >
                Conheça o Psicólogo Luiz Felipe e construa autonomia para transformar os padrões que
                limitam sua vida.
              </TextReveal>

              <p className="text-stone-600 text-[0.95rem] sm:text-lg lg:text-xl font-light leading-[1.65] max-w-lg font-serif italic">
                O consultório é orientado pelo desenvolvimento prático. Trabalho focado para que
                você compreenda sua própria mente, desde os primeiros passos até se tornar o seu
                próprio terapeuta.
              </p>
            </div>

            {/* Interactive Directional Gallery with Swipe, Blur & Clean Chapter Thumbnails */}
            <div className="w-full max-w-[440px] mx-auto lg:mx-0">
              <div className="group relative aspect-[4/4.6] sm:aspect-[4/5] w-full rounded-[1.5rem] sm:rounded-3xl overflow-hidden bg-stone-200 border border-stone-200/80 shadow-[0_20px_50px_-15px_rgba(28,25,23,0.12)]">
                <AnimatePresence initial={false} custom={direction} mode="popLayout">
                  <motion.div
                    key={activeChapter.id}
                    custom={direction}
                    initial={{
                      x: direction > 0 ? 50 : -50,
                      scale: 1.05,
                      opacity: 0,
                      filter: 'blur(4px)',
                    }}
                    animate={{
                      x: 0,
                      scale: 1,
                      opacity: 1,
                      filter: 'blur(0px)',
                      transition: {
                        x: SPRING_SWIPE_X,
                        opacity: { duration: 0.35 },
                        scale: { duration: 0.45 },
                        filter: { duration: 0.4 },
                      },
                    }}
                    exit={{
                      x: direction > 0 ? -50 : 50,
                      scale: 0.95,
                      opacity: 0,
                      filter: 'blur(4px)',
                      transition: { duration: 0.3 },
                    }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.25}
                    onDragEnd={handleDragEnd}
                    className="about-parallax-media absolute inset-0 w-full h-full md:h-[110%] md:-top-[5%] cursor-grab active:cursor-grabbing will-change-transform"
                  >
                    <Image
                      src={activeChapter.image}
                      alt={activeChapter.caption}
                      fill
                      sizes="(max-width: 768px) 440px, 440px"
                      className={`object-cover ${activeChapter.imagePosition} transition-transform duration-700 ease-out group-hover:scale-105`}
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                      aria-hidden="true"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Watermark / Active Title over Image */}
                <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5 z-20 pointer-events-none text-white">
                  <span
                    ref={watermarkRef}
                    className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/80 block mb-1"
                  >
                    {activeChapter.watermark}
                  </span>
                  <p className="font-serif text-sm sm:text-base text-white/95 leading-snug">
                    {activeChapter.caption}
                  </p>
                </div>

                {/* Lateral Navigation Arrows (subtly visible on mobile touch, hover-reveal on desktop) */}
                <button
                  type="button"
                  onClick={() => selectChapter(activeIndex - 1)}
                  aria-label="Capítulo anterior"
                  className="
                    absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 min-w-[44px] min-h-[44px]
                    rounded-full bg-white/85 backdrop-blur-md text-stone-900 flex items-center justify-center
                    opacity-90 lg:opacity-0 lg:group-hover:opacity-100 focus:opacity-100 hover:scale-105 active:scale-95
                    transition-all duration-300 shadow-md
                  "
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  type="button"
                  onClick={() => selectChapter(activeIndex + 1)}
                  aria-label="Próximo capítulo"
                  className="
                    absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 min-w-[44px] min-h-[44px]
                    rounded-full bg-white/85 backdrop-blur-md text-stone-900 flex items-center justify-center
                    opacity-90 lg:opacity-0 lg:group-hover:opacity-100 focus:opacity-100 hover:scale-105 active:scale-95
                    transition-all duration-300 shadow-md
                  "
                >
                  <ChevronRight size={17} />
                </button>
              </div>

              {/* Clean Chapter Thumbnails with Stacked Mobile Typography (zero awkward wrapping) */}
              <div className="mt-3.5 grid grid-cols-3 gap-2.5 sm:gap-3" role="tablist" aria-label="Dimensões do consultório">
                {CHAPTERS.map((chap, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <button
                      key={chap.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Ver ${chap.title}`}
                      onClick={() => selectChapter(idx)}
                      className={`group/thumb relative h-16 sm:h-14 rounded-xl overflow-hidden border transition-all duration-300 ${
                        isActive
                          ? 'grayscale-0 opacity-100 scale-[1.02] ring-2 ring-stone-900 border-stone-900'
                          : 'grayscale opacity-50 hover:grayscale-0 hover:opacity-90 border-stone-300'
                      }`}
                    >
                      <Image
                        src={chap.image}
                        alt={chap.title}
                        fill
                        sizes="140px"
                        className={`object-cover ${chap.imagePosition}`}
                      />
                      <span className="absolute inset-0 bg-black/45 px-1.5 flex flex-col items-center justify-center text-center leading-tight">
                        <span className="font-mono text-[9px] tracking-[0.2em] text-white/75">
                          {chap.number}
                        </span>
                        <span className="font-mono text-[9px] sm:text-[10px] font-bold tracking-[0.12em] text-white truncate max-w-full mt-0.5">
                          {chap.title}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Scroll-Spy Editorial Column */}
          <div className="lg:col-span-6 flex flex-col divide-y divide-stone-200 border-t lg:border-t-0 border-stone-200">
            {CHAPTERS.map((chapter, idx) => (
              <article
                key={chapter.id}
                ref={(el) => {
                  chapterRefs.current[idx] = el;
                }}
                data-chapter-index={idx}
                onMouseEnter={() => selectChapter(idx)}
                className="py-7 sm:py-12 lg:py-16 lg:min-h-[60vh] lg:justify-center first:pt-6 lg:first:pt-4 transition-opacity duration-500 flex flex-col gap-3.5 sm:gap-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.24em] text-stone-400">
                    CAPÍTULO {chapter.number}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-400">
                    CRP 06/181948
                  </span>
                </div>

                <h3 className="text-xl sm:text-3xl font-serif font-medium text-stone-900 pb-2.5 sm:pb-3 border-b border-stone-200/80">
                  {chapter.title}
                </h3>

                {chapter.bullets && (
                  <ul className="text-stone-700 font-light space-y-2.5 sm:space-y-3 mt-1 list-disc list-inside marker:text-stone-400 text-[0.9375rem] sm:text-lg leading-[1.6]">
                    {chapter.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {chapter.paragraph && (
                  <p className="text-stone-700 font-light mt-1 leading-[1.68] text-[0.9375rem] sm:text-lg">
                    {chapter.paragraph}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
