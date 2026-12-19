"use client";

import React, { useRef } from 'react';
import { Plus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { faqs } from '../src/constants/data';
import Reveal from './ui/Reveal';

gsap.registerPlugin(ScrollTrigger);

const FAQ: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  // Zero Re-render GSAP Real-Height Accordion State stored in useRef
  const openIdxRef = useRef<number | null>(null);
  const panelRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const innerRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const iconRefs = useRef<Record<number, HTMLSpanElement | null>>({});
  const titleRefs = useRef<Record<number, HTMLSpanElement | null>>({});
  const buttonRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const closeFaq = (idx: number) => {
    const panel = panelRefs.current[idx];
    const icon = iconRefs.current[idx];
    const title = titleRefs.current[idx];
    const btn = buttonRefs.current[idx];
    if (!panel) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    btn?.setAttribute('aria-expanded', 'false');
    title?.classList.remove('sm:translate-x-4');
    icon?.classList.remove('bg-stone-900', 'text-white', 'border-stone-900');

    gsap.killTweensOf([panel, icon]);
    if (icon) {
      gsap.to(icon, {
        rotate: 0,
        duration: prefersReducedMotion ? 0.01 : 0.35,
        ease: 'power2.out',
      });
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

  const openFaq = (idx: number) => {
    const panel = panelRefs.current[idx];
    const inner = innerRefs.current[idx];
    const icon = iconRefs.current[idx];
    const title = titleRefs.current[idx];
    const btn = buttonRefs.current[idx];
    if (!panel || !inner) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    btn?.setAttribute('aria-expanded', 'true');
    title?.classList.add('sm:translate-x-4');
    icon?.classList.add('bg-stone-900', 'text-white', 'border-stone-900');

    panel.style.display = 'block';
    const autoH = inner.offsetHeight;

    gsap.killTweensOf([panel, icon]);
    if (icon) {
      gsap.to(icon, {
        rotate: 45,
        duration: prefersReducedMotion ? 0.01 : 0.35,
        ease: 'power2.out',
      });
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
  };

  const toggleFaq = (idx: number) => {
    const current = openIdxRef.current;
    if (current === idx) {
      closeFaq(idx);
      openIdxRef.current = null;
      return;
    }

    if (current !== null) {
      closeFaq(current);
    }
    openIdxRef.current = idx;
    openFaq(idx);
  };

  return (
    <section
      ref={containerRef}
      id="faq"
      aria-labelledby="faq-heading"
      className="py-10 sm:py-12 md:py-14 2xl:py-16 3xl:py-20 bg-transparent relative z-10"
    >
      <div className="container-custom">
        <header className="mb-6 sm:mb-9 2xl:mb-12">
          <Reveal variant="clip">
            <h2
              id="faq-heading"
              className="text-fluid-h2 font-serif font-medium text-stone-900 tracking-tight"
            >
              Dúvidas Comuns
            </h2>
          </Reveal>
        </header>

        {/* FAQs Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-16 2xl:gap-x-20 3xl:gap-x-24 gap-y-0 sm:gap-y-4">
          {faqs.map((item, idx) => (
            <Reveal key={idx} variant="translate" delay={(idx % 2) * 80}>
              <article className="border-t border-stone-200 py-2.5 sm:pt-4 sm:pb-2 h-fit">
                <h3 className="m-0">
                  <button
                    ref={(el) => {
                      buttonRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={false}
                    aria-controls={`faq-answer-${idx}`}
                    className="group w-full min-h-[54px] py-2 px-0 sm:px-2 flex justify-between items-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 rounded-xl sm:hover:bg-stone-100/70 transition-colors duration-300 gap-4"
                  >
                    <span
                      ref={(el) => {
                        titleRefs.current[idx] = el;
                      }}
                      className="font-serif font-medium text-stone-900 text-[1.03125rem] sm:text-lg leading-[1.35] group-hover:italic transition-all duration-500 block flex-1"
                    >
                      {item.q}
                    </span>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        aria-hidden="true"
                        className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-stone-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      >
                        1 min
                      </span>
                      <span
                        ref={(el) => {
                          iconRefs.current[idx] = el;
                        }}
                        aria-hidden="true"
                        className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-stone-300 text-stone-600 group-hover:border-stone-900 group-hover:bg-stone-900 group-hover:text-white transition-all duration-300"
                      >
                        <Plus size={17} strokeWidth={1.65} />
                      </span>
                    </div>
                  </button>
                </h3>

                {/* Real-Height GSAP Collapsible Answer */}
                <div
                  id={`faq-answer-${idx}`}
                  ref={(el) => {
                    panelRefs.current[idx] = el;
                  }}
                  role="region"
                  aria-label={item.q}
                  style={{ display: 'none', height: 0, opacity: 0, overflow: 'hidden' }}
                >
                  <div
                    ref={(el) => {
                      innerRefs.current[idx] = el;
                    }}
                    className="pt-1.5 pb-4 px-0 sm:pl-5 sm:pr-4"
                  >
                    <p className="text-stone-600 leading-[1.68] text-[0.9375rem] sm:text-base m-0 max-w-prose">
                      {item.a}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
