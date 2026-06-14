"use client";

import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Methodology: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Intro Reveal
      gsap.from(".reveal-text", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".intro-trigger",
          start: "top 80%",
        }
      });

      // Pillars Stagger
      gsap.from(".pillar-item", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".pillars-trigger",
          start: "top 80%",
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="methodology" className="pt-16 md:pt-24 pb-8 md:pb-12 bg-white relative overflow-hidden">
      
      {/* Elemento Decorativo de Fundo */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-stone-300 to-transparent opacity-50"></div>

      <div className="w-full px-6 lg:px-12 relative">
        
        {/* Intro Section: Psychotherapy & Mental Health - Editorial Style */}
        <div className="intro-trigger grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-32 items-start">

          {/* Left: How it works */}
          <div className="space-y-8">
            <div className="reveal-text">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-stone-900 leading-[1.1] tracking-tight">
                Como funciona a <br /><span className="italic font-medium">psicoterapia?</span>
              </h2>
            </div>

            <div className="text-stone-800 text-lg md:text-xl leading-relaxed font-light space-y-6">
              <p className="reveal-text">
                A psicoterapia é, antes de tudo, um encontro humano. Um espaço seguro e confidencial desenhado para acolher sua história e validar suas experiências, sem julgamentos.
              </p>
              <p className="reveal-text">
                Utilizo a <strong className="font-medium">Terapia Cognitivo-Comportamental (TCC)</strong> como base. Esta é uma abordagem ativa e cientificamente validada, onde trabalhamos de forma colaborativa para entender como seus pensamentos influenciam suas emoções e comportamentos.
              </p>
              <div className="reveal-text pt-6 mt-6 border-t border-stone-200">
                <p className="text-stone-600 font-serif italic text-xl md:text-2xl leading-snug">
                  "O objetivo não é apenas aliviar o sofrimento, mas construir autonomia para que você se torne seu próprio terapeuta."
                </p>
              </div>
            </div>
          </div>

          {/* Right: Importance */}
          <div className="space-y-8 lg:mt-24">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light text-stone-900 mb-8 leading-snug">
              Por que cuidar da <br /><span className="italic">saúde mental?</span>
            </h2>
            <div className="text-stone-600 leading-relaxed space-y-6 font-light text-lg md:text-xl">
              <p className="reveal-text">
                A mente não é separada do corpo. O estresse, a ansiedade e a tristeza afetam nossa imunidade, sono e disposição. Cuidar da mente é um ato de autopreservação.
              </p>
              <p className="reveal-text">
                Muitas vezes, carregamos pesos que não precisamos carregar sozinhos. A terapia oferece ferramentas para aliviar essa carga, permitindo que você tome decisões mais alinhadas com quem você realmente é.
              </p>
            </div>
          </div>

        </div>

        {/* TCC Pillars Section */}
        <div className="pillars-trigger w-full relative z-10 mt-32">
          <div className="mb-24 w-full">
            <h3 className="text-3xl md:text-5xl lg:text-[3.2rem] font-serif font-light text-stone-900 leading-[1.3] tracking-tight">
              A TCC é uma abordagem prática e colaborativa. Trabalhamos juntos em <span className="font-medium italic">três pilares essenciais</span> para transformar sua realidade.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 items-start">
            {[
              {
                text: "O primeiro passo é mapear cuidadosamente os seus pensamentos automáticos e padrões emocionais mais profundos. Trazemos luz e consciência ao que antes operava de forma invisível no seu dia a dia. É um processo de descoberta de si mesmo, criando uma base sólida para qualquer transformação futura.",
                signature: "Fase 1: Identificar"
              },
              {
                text: "Em seguida, investigamos a fundo a origem e a função desses padrões mentais. Questionamos juntos: as suas conclusões são baseadas em fatos reais ou em interpretações? Compreender a mecânica da sua própria mente é o que permite desarticular o peso e o poder das crenças limitantes sobre sua vida.",
                signature: "Fase 2: Compreender"
              },
              {
                text: "A partir da nova compreensão, construímos ativamente novas respostas, perspectivas e comportamentos diante dos desafios. A verdadeira mudança se consolida na prática diária, substituindo respostas automáticas por escolhas conscientes, gerando de fato mais leveza, resiliência e autonomia.",
                signature: "Fase 3: Ressignificar"
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="pillar-item flex flex-col h-full"
              >
                <p className="text-stone-800 leading-[1.8] font-serif text-lg lg:text-xl font-light flex-grow mb-8 text-justify md:text-left">
                  "{item.text}"
                </p>
                <div className="mt-auto">
                  <p className="text-stone-500 italic text-sm md:text-base font-serif">
                    - {item.signature}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Methodology;
