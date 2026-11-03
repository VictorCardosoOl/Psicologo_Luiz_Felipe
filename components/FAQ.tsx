"use client";

import React, { useState, useRef } from 'react';
import { Minus, Plus } from 'lucide-react';
import { faqs } from '../src/constants/data';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FAQ: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useGSAP(() => {
    gsap.from(".faq-item", {
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.05,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".faq-list",
        start: "top bottom",
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="faq" aria-labelledby="faq-heading" className="pt-0 md:pt-0 pb-0 bg-white relative z-10">
      <div className="w-full px-6 lg:px-12">
        
        <header className="mb-8">
          <h2 id="faq-heading" className="text-4xl md:text-5xl font-serif font-medium text-stone-900 tracking-tight">
            Dúvidas Comuns
          </h2>
        </header>

        {/* FAQs Grid */}
        <div className="faq-list grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
          {faqs.map((item, idx) => (
            <article key={idx} className="faq-item border-t border-slate-200 pt-8 pb-4 h-fit">
              <h3 className="m-0">
                <button
                  onClick={() => {
                    setActiveIdx(activeIdx === idx ? null : idx);
                    setTimeout(() => ScrollTrigger.refresh(), 320);
                  }}
                  aria-expanded={activeIdx === idx}
                  aria-controls={`faq-answer-${idx}`}
                  className="w-full flex justify-between items-start text-left group focus:outline-none focus:ring-2 focus:ring-stone-900 rounded p-1"
                >
                  <span className="font-semibold text-slate-900 pr-6 text-lg">{item.q}</span>
                  {activeIdx === idx ? 
                    <Minus className="text-slate-400 shrink-0 mt-1 transition-colors group-hover:text-slate-900" size={20} aria-hidden="true" /> : 
                    <Plus className="text-slate-400 shrink-0 mt-1 transition-colors group-hover:text-slate-900" size={20} aria-hidden="true" />
                  }
                </button>
              </h3>
              <div 
                id={`faq-answer-${idx}`}
                role="region"
                aria-label={item.q}
                className={`grid transition-all duration-300 ease-in-out ${activeIdx === idx ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0 mt-0'}`}
              >
                <div className="overflow-hidden">
                  <p className="text-slate-600 leading-relaxed text-base pb-2 m-0">
                    {item.a}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
