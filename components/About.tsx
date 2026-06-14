"use client";

import React, { useRef } from 'react';
import aboutImg from '../assets/about.png';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TextReveal from './TextReveal';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Text Reveal for minor texts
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

    // Image Reveal 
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

    // Parallax inner image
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
    <section ref={containerRef} id="about" className="py-16 md:py-20 lg:py-24 bg-white relative z-10">
      <div className="w-full px-6 lg:px-12">
        {/* Main Card */}
        <div className="card-trigger bg-stone-50 rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 lg:p-16 flex flex-col gap-12 lg:gap-16 shadow-sm border border-stone-100">
          
          {/* Top Half: Headline & Image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Content */}
            <div className="lg:col-span-6 flex flex-col justify-start">
              <p className="reveal-text text-stone-800 text-xs font-bold uppercase tracking-widest mb-6 lg:mb-12 border-b border-stone-200 pb-4 inline-block w-full">
                LUIZ FELIPE BRAZILIANO — PSICÓLOGO CLÍNICO & TCC
              </p>
              
              <TextReveal elementType="h2" className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-stone-900 leading-[1] tracking-tight mb-8">
                Construa autonomia para transformar os padrões que limitam sua vida.
              </TextReveal>
              
              <p className="reveal-text text-stone-600 text-lg lg:text-xl font-light leading-relaxed max-w-lg font-serif italic">
                O consultório é orientado pelo desenvolvimento prático. Trabalho focado para que você compreenda sua própria mente, desde os primeiros passos até se tornar o seu próprio terapeuta.
              </p>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="image-reveal w-full max-w-sm aspect-[9/16] rounded-3xl overflow-hidden bg-stone-200 relative">
                <Image
                  src={aboutImg}
                  alt="Luiz Felipe Braziliano De Oliveira"
                  fill
                  className="img-parallax-inner object-cover object-top"
                />
              </div>
            </div>
            
          </div>

          {/* Divider */}
          <div className="h-px w-full bg-[#1A1C1A]/20"></div>

          {/* Bottom Half: 3 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            
            {/* Col 1 */}
            <div className="flex flex-col gap-4 reveal-text">
              <h3 className="text-2xl font-serif font-medium text-[#1A1C1A] border-b border-[#1A1C1A]/20 pb-4">QUEM SOU</h3>
              <ul className="text-[#2A2E2A] font-light space-y-3 mt-2 list-disc list-inside marker:text-[#1A1C1A]/50">
                <li>Psicólogo Clínico</li>
                <li>Atendimento Online (Brasil/Mundo)</li>
                <li>Atendimento Presencial (SP)</li>
                <li>Registro: CRP 06/181948</li>
              </ul>
            </div>

            {/* Col 2 */}
            <div className="flex flex-col gap-4 reveal-text">
              <h3 className="text-2xl font-serif font-medium text-[#1A1C1A] border-b border-[#1A1C1A]/20 pb-4">FOCO CLÍNICO</h3>
              <ul className="text-[#2A2E2A] font-light space-y-3 mt-2 list-disc list-inside marker:text-[#1A1C1A]/50">
                <li>Transtornos de Ansiedade</li>
                <li>Quadros Depressivos</li>
                <li>Procrastinação Severa</li>
                <li>Dependência Emocional</li>
                <li>Burnout e Estresse crônico</li>
              </ul>
            </div>

            {/* Col 3 */}
            <div className="flex flex-col gap-4 reveal-text">
              <h3 className="text-2xl font-serif font-medium text-[#1A1C1A] border-b border-[#1A1C1A]/20 pb-4">A ABORDAGEM</h3>
              <p className="text-[#2A2E2A] font-light mt-2 leading-relaxed">
                Terapia Cognitivo-Comportamental (TCC). Uma abordagem validada cientificamente, totalmente focada na resolução de problemas do presente e no desenvolvimento prático de habilidades emocionais.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;