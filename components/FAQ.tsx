"use client";

import React, { useState, useLayoutEffect, useRef } from 'react';
import { Minus, Plus } from 'lucide-react';
import { faqs } from '../src/constants/data';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FAQ: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const filteredFaqs = faqs;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".faq-item", {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".faq-list",
          start: "top bottom", // Immediate
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="pt-0 md:pt-0 pb-16 md:pb-24 bg-white relative z-10">
      <div className="w-full px-6 lg:px-12">
        
        <div className="mb-8">
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-stone-900 tracking-tight">
            Dúvidas Comuns
          </h2>
        </div>

        {/* FAQs Grid */}
        <div className="faq-list grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
          {filteredFaqs.map((item, idx) => (
            <div key={idx} className="faq-item border-t border-slate-200 pt-8 pb-4 h-fit">
              <button
                onClick={() => setActiveIdx(activeIdx === idx ? null : idx)}
                className="w-full flex justify-between items-start text-left group"
              >
                <span className="font-semibold text-slate-900 pr-6 text-lg">{item.q}</span>
                {activeIdx === idx ? 
                  <Minus className="text-slate-400 shrink-0 mt-1 transition-colors group-hover:text-slate-900" size={20} /> : 
                  <Plus className="text-slate-400 shrink-0 mt-1 transition-colors group-hover:text-slate-900" size={20} />
                }
              </button>
              <div className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${activeIdx === idx ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <div className="pt-4 text-slate-600 leading-relaxed text-base">
                    {item.a}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
