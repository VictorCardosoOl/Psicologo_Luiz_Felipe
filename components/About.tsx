"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TextReveal from './TextReveal';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(".reveal-text", {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "expo.out",
      scrollTrigger: {
        trigger: ".card-trigger",
        start: "top 75%", 
      }
    });

    gsap.from(".image-reveal", {
      scale: 0.95,
      opacity: 0,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".card-trigger",
        start: "top 75%",
      }
    });

    gsap.fromTo(".img-parallax-inner", 
      { yPercent: -5 },
      {
        yPercent: 5,
        ease: "none",
        scrollTrigger: {
          trigger: ".card-trigger",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="about" aria-label="Sobre o Psicólogo Luiz Felipe" className="pt-8 md:pt-12 pb-8 md:pb-16 bg-white relative z-10">
      <div className="w-full px-6 lg:px-12">
        {/* Main Card */}
        <div className="card-trigger bg-white rounded-[2rem] md:rounded-[3rem] py-8 md:py-12 lg:py-16 flex flex-col gap-12 lg:gap-16">
          
          {/* Top Half: Headline & Image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Content */}
            <div className="lg:col-span-6 flex flex-col justify-start">
              
              <TextReveal elementType="h2" className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-stone-900 leading-[1] tracking-tight mb-8">
                Conheça o Psicólogo Luiz Felipe e construa autonomia para transformar os padrões que limitam sua vida.
              </TextReveal>
              
              <p className="reveal-text text-stone-600 text-lg lg:text-xl font-light leading-relaxed max-w-lg font-serif italic">
                O consultório é orientado pelo desenvolvimento prático. Trabalho focado para que você compreenda sua própria mente, desde os primeiros passos até se tornar o seu próprio terapeuta.
              </p>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <figure className="image-reveal w-full max-w-[390px] md:max-w-[420px] aspect-[4/5] rounded-3xl overflow-hidden bg-stone-200 relative m-0">
                <Image
                  src="/images/about.webp"
                  alt="Retrato do Psicólogo Clínico Luiz Felipe Braziliano De Oliveira (CRP 06/181948)"
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="img-parallax-inner object-cover object-top"
                />
              </figure>
            </div>
            
          </div>

          {/* Divider */}
          <div className="h-px w-full bg-stone-200" aria-hidden="true"></div>

          {/* Bottom Half: 3 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            
            {/* Col 1 */}
            <article className="flex flex-col gap-4 reveal-text">
              <h3 className="text-2xl font-serif font-medium text-stone-900 border-b border-stone-200 pb-4">QUEM SOU</h3>
              <ul className="text-stone-700 font-light space-y-3 mt-2 list-disc list-inside marker:text-stone-400">
                <li>Psicólogo Clínico</li>
                <li>Atendimento Virtual (Brasil/Mundo)</li>
                <li>Registro: CRP 06/181948</li>
              </ul>
            </article>

            {/* Col 2 */}
            <article className="flex flex-col gap-4 reveal-text">
              <h3 className="text-2xl font-serif font-medium text-stone-900 border-b border-stone-200 pb-4">FOCO CLÍNICO</h3>
              <ul className="text-stone-700 font-light space-y-3 mt-2 list-disc list-inside marker:text-stone-400">
                <li>Transtornos de Ansiedade</li>
                <li>Quadros Depressivos</li>
                <li>Procrastinação Severa</li>
                <li>Dependência Emocional</li>
                <li>Burnout e Estresse crônico</li>
              </ul>
            </article>

            {/* Col 3 */}
            <article className="flex flex-col gap-4 reveal-text">
              <h3 className="text-2xl font-serif font-medium text-stone-900 border-b border-stone-200 pb-4">A ABORDAGEM</h3>
              <p className="text-stone-700 font-light mt-2 leading-relaxed">
                Terapia Cognitivo-Comportamental (TCC). Uma abordagem validada cientificamente, totalmente focada na resolução de problemas do presente e no desenvolvimento prático de habilidades emocionais.
              </p>
            </article>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
