"use client";

import React, { useState, useRef } from 'react';
import { ArrowDown, Activity, BrainCircuit, Battery, CloudRain, AlertCircle, ArrowRight, Moon, Clock, HeartHandshake } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scenarios } from '../src/constants/data';
import { useModal } from '../src/context/ModalContext';

gsap.registerPlugin(ScrollTrigger);

const CommonDisorders: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { openModal } = useModal();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(5);

  useGSAP(() => {
    gsap.from(".reveal-header", {
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: "expo.out",
      scrollTrigger: {
        trigger: ".header-trigger",
        start: "top bottom",
      }
    });

    gsap.from(".disorder-item", {
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.05,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".list-trigger",
        start: "top bottom",
      }
    });
  }, { scope: containerRef });

  const toggleOpen = (id: string) => {
    setSelectedId(selectedId === id ? null : id);
    setTimeout(() => ScrollTrigger.refresh(), 520);
  };

  const showMore = () => {
    setVisibleCount(prev => Math.min(prev + 5, scenarios.length));
    setTimeout(() => ScrollTrigger.refresh(), 100);
  };

  const showLess = () => {
    setVisibleCount(5);
    if (typeof window !== 'undefined' && window.__lenis) {
      window.__lenis.scrollTo('#sinais', {
        offset: -80,
        duration: 1.2,
      });
    } else {
      const section = document.getElementById('sinais');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    }
    setTimeout(() => ScrollTrigger.refresh(), 500);
  };

  const getIcon = (id: string) => {
    switch (id) {
      case 'tag': return <BrainCircuit size={48} strokeWidth={1} aria-hidden="true" />;
      case 'panic': return <Activity size={48} strokeWidth={1} aria-hidden="true" />;
      case 'depression': return <CloudRain size={48} strokeWidth={1} aria-hidden="true" />;
      case 'insomnia': return <Moon size={48} strokeWidth={1} aria-hidden="true" />;
      case 'procrastination': return <Clock size={48} strokeWidth={1} aria-hidden="true" />;
      case 'emotional_dependence': return <HeartHandshake size={48} strokeWidth={1} aria-hidden="true" />;
      case 'burnout': return <Battery size={48} strokeWidth={1} aria-hidden="true" />;
      default: return <AlertCircle size={48} strokeWidth={1} aria-hidden="true" />;
    }
  };

  const visibleScenarios = scenarios.slice(0, visibleCount);

  return (
    <section ref={containerRef} id="sinais" aria-labelledby="sinais-heading" className="py-16 md:py-20 bg-white">
      <div className="w-full px-6 lg:px-12">

        {/* Cabeçalho da Seção */}
        <header className="header-trigger mb-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8 reveal-header">
            <h2 id="sinais-heading" className="text-4xl md:text-6xl font-serif font-medium text-stone-900 leading-[1.1]">
              O que sua mente diz?
            </h2>
          </div>
          <div className="md:col-span-4 text-stone-500 text-sm leading-relaxed md:text-right font-medium reveal-header">
            <p>Abaixo estão frases comuns de quem busca ajuda.</p>
            <p>Clique para expandir e entender o contexto.</p>
          </div>
        </header>

        {/* Lista Accordion Editorial - Linha Superior Mestra */}
        <div className="list-trigger border-t border-stone-300">
          {visibleScenarios.map((scenario, index) => {
            const isOpen = selectedId === scenario.id;
            const itemNumber = (index + 1).toString().padStart(2, '0');

            return (
              <article
                key={scenario.id}
                className="disorder-item border-b border-stone-300 group"
              >
                {/* Botão Gatilho (Trigger) - Aberto apenas por clique intencional */}
                <button
                  onClick={() => toggleOpen(scenario.id)}
                  className="w-full py-6 flex items-start md:items-center justify-between gap-6 text-left focus:outline-none focus:ring-2 focus:ring-stone-900 rounded-lg transition-all duration-300 hover:bg-stone-100/50"
                  aria-expanded={isOpen}
                  aria-controls={`disorder-content-${scenario.id}`}
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12 flex-1">

                    {/* Coluna 1: Indicadores (Número e Status) */}
                    <div className="flex items-center gap-4 min-w-[80px] md:min-w-[100px]" aria-hidden="true">
                      <span className={`text-sm font-bold tracking-wider transition-colors duration-300 ${isOpen ? 'text-primary-600' : 'text-stone-300 group-hover:text-stone-400'}`}>
                        {itemNumber}
                      </span>
                      <div className={`h-px flex-1 transition-all duration-500 ${isOpen ? 'bg-primary-600 w-8' : 'bg-stone-300 w-0 group-hover:w-4'}`}></div>
                    </div>

                    {/* Coluna 2: A Pergunta/Frase (Texto Principal) */}
                    <span className={`text-lg md:text-2xl font-serif font-medium leading-tight transition-colors duration-300 block ${isOpen ? 'text-stone-900' : 'text-stone-500 group-hover:text-stone-800'}`}>
                      {scenario.triggerPhrase}
                    </span>
                  </div>

                  {/* Coluna 3: Ícone de Ação (Seta) */}
                  <div
                    aria-hidden="true"
                    className={`relative w-10 h-10 flex items-center justify-center rounded-full border transition-all duration-300 ml-4 shrink-0
                        ${isOpen ? 'border-stone-900 bg-stone-900 text-white rotate-180' : 'border-stone-300 text-stone-400 group-hover:border-stone-900 group-hover:text-stone-900'}`}
                  >
                    <ArrowDown size={18} strokeWidth={1.5} />
                  </div>
                </button>

                {/* Área de Conteúdo Expandido (Gaveta Smooth) */}
                <div
                  className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div id={`disorder-content-${scenario.id}`} className="overflow-hidden" role="region" aria-label={scenario.disorderName}>
                    <div className="pb-16 pt-2 pl-0 md:pl-[calc(100px+3rem)] grid grid-cols-1 lg:grid-cols-12 gap-12">

                      {/* Conteúdo Textual */}
                      <div className="lg:col-span-7 space-y-8 pr-4">
                        <div>
                          <div className="inline-flex items-center gap-2 mb-4">
                            <span className={`w-2 h-2 rounded-full ${scenario.colorClass.replace('text-', 'bg-')}`} aria-hidden="true"></span>
                            <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">Foco de Acolhimento</span>
                          </div>
                          <h3 className="text-3xl md:text-4xl font-serif text-stone-900 mb-6">{scenario.disorderName}</h3>
                          <p className="text-lg text-stone-600 leading-relaxed font-light">
                            {scenario.description}
                          </p>
                        </div>

                        <div className="bg-white p-8 border-l-2 border-stone-200">
                          <h4 className="font-bold text-stone-900 mb-3 text-sm flex items-center gap-2">
                            <BrainCircuit size={18} className="text-primary-600" aria-hidden="true" />
                            Abordagem da Terapia:
                          </h4>
                          <p className="text-stone-500 text-base leading-relaxed">
                            {scenario.tccApproach}
                          </p>
                        </div>

                        <button
                          onClick={openModal}
                          aria-label={`Agendar conversa sobre ${scenario.disorderName}`}
                          className="inline-flex items-center gap-3 text-stone-900 font-bold hover:text-primary-600 transition-colors group/link mt-4"
                        >
                          <span className="border-b border-stone-900 group-hover/link:border-primary-600 pb-0.5">Agendar conversa sobre isso</span>
                          <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" aria-hidden="true" />
                        </button>
                      </div>

                      {/* Card Visual (Imagem/Ícone) */}
                      <div className="lg:col-span-5 h-full min-h-[300px]" aria-hidden="true">
                        <div className={`h-full w-full rounded-none md:rounded-tl-[4rem] relative overflow-hidden group/card ${scenario.bgClass}`}>
                          {/* Overlay Gradiente */}
                          <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent z-10"></div>

                          {/* Ícone Central */}
                          <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                            <div className={`p-8 bg-white/80 backdrop-blur-sm shadow-soft rounded-full mb-6 ${scenario.colorClass} transition-transform duration-700 group-hover/card:scale-110`}>
                              {getIcon(scenario.id)}
                            </div>
                          </div>

                          {/* Textura de Fundo (Simulada) */}
                          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Botão Ver Mais / Ver Menos */}
        <div className="mt-12 flex justify-center">
          {visibleCount < scenarios.length ? (
            <button
              onClick={showMore}
              className="group flex items-center gap-2 px-8 py-4 bg-white border border-stone-200 rounded-full text-xs font-bold uppercase tracking-widest text-stone-600 hover:text-stone-900 hover:border-stone-400 transition-all shadow-sm hover:shadow-md"
            >
              Exibir Mais Sintomas
              <ArrowDown size={14} className="group-hover:translate-y-1 transition-transform" aria-hidden="true" />
            </button>
          ) : (
            <button
              onClick={showLess}
              className="group flex items-center gap-2 px-8 py-4 bg-stone-100 border border-stone-200 rounded-full text-xs font-bold uppercase tracking-widest text-stone-500 hover:text-stone-900 transition-all"
            >
              Mostrar Menos
              <ArrowDown size={14} className="rotate-180 group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default CommonDisorders;
