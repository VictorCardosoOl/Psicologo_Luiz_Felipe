import React, { useState, useLayoutEffect, useRef, useMemo } from 'react';
import { Minus, Plus, Search } from 'lucide-react';
import { faqs } from '../data';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FAQ: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    return faqs.filter(faq => 
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
      faq.a.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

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
    <section ref={containerRef} className="-mt-12 md:-mt-16 pt-24 md:pt-32 pb-16 md:pb-24 bg-white relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header styling like the reference */}
        <div className="relative mb-16 p-8 md:p-12 border border-slate-200 bg-[#fbfbfb] rounded-2xl overflow-hidden">
          {/* Grid Background */}
          <div 
            className="absolute inset-0 opacity-[0.15] pointer-events-none" 
            style={{ 
              backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)', 
              backgroundSize: '2rem 2rem' 
            }}
          ></div>
          
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-6 tracking-tight">
              Dúvidas Comuns
            </h2>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Buscar dúvidas..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-80 pl-12 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent bg-white transition-all text-slate-700"
              />
            </div>
          </div>
        </div>

        {/* FAQs Grid */}
        <div className="faq-list grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4">
          {filteredFaqs.map((item, idx) => (
            <div key={idx} className="faq-item border-t border-slate-200 pt-6 pb-2 h-fit">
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
          
          {filteredFaqs.length === 0 && (
            <div className="col-span-1 md:col-span-2 text-center py-12 text-slate-500">
              Nenhuma dúvida encontrada para "{searchQuery}".
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FAQ;