"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import TextReveal from './TextReveal';

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // --- 1. SETUPS INICIAIS ---
    gsap.set(".reveal-opacity", { opacity: 0, y: 60 }); 
    
    // Hero Image Setup
    gsap.set(".hero-image-wrapper", {
      clipPath: "inset(0% 0% 0% 0%)",
      scale: 1,
      transformOrigin: "center center",
      willChange: "transform"
    });

    // --- 2. ENTRADA (Abertura Coreografada) ---
    const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.2 });

    // Descrição e Botões (Magnetic Elements)
    tl.to(".reveal-opacity", {
      opacity: 1,
      y: 0,
      duration: 1.5,
      stagger: 0.08,
      ease: "expo.out"
    });

    // --- 3. MICRO-MOTION (Breathing) ---
    gsap.to(".hero-image-wrapper img", {
      scale: 1.05,
      duration: 8,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: 2
    });

    // --- 4. PARALLAX ---
    gsap.to(textRef.current, {
      yPercent: -15,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.to(imageRef.current, {
      yPercent: 20, 
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="home" className="relative w-full min-h-[100dvh] lg:h-[100dvh] flex flex-col lg:flex-row bg-white overflow-hidden">

      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.35] pointer-events-none z-50 mix-blend-multiply"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.1'/%3E%3C/svg%3E")` }}>
      </div>

      {/* LADO ESQUERDO: Conteúdo Tipográfico */}
      <div className="w-full lg:w-[50%] h-full flex flex-col justify-between px-6 lg:px-12 relative z-20 order-2 lg:order-1 pt-2 lg:pt-12 pb-12 lg:pb-12 bg-white">

        {/* Top Block: Title & CTA */}
        <div ref={textRef} className="flex flex-col items-start w-full mt-0 lg:mt-8">
          
          {/* Subtitle / Top text */}
          <div className="overflow-hidden mb-4 reveal-opacity">
          </div>

          {/* Nome em Destaque */}
          <div className="reveal-opacity mb-4 lg:mb-6 flex flex-col">
            <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] xl:text-[8.5rem] font-medium text-stone-900 tracking-tighter leading-[0.9]">
              <span className="block text-sm sm:text-base md:text-lg lg:text-xl font-sans tracking-[0.2em] uppercase mb-4 text-stone-500 font-normal">Psicólogo Clínico</span>
              Luiz Felipe
            </h1>
          </div>

          {/* Subtítulo Principal via TextReveal (Premium Effect) */}
          <TextReveal elementType="h2" className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] font-medium leading-[1.1] text-stone-700 tracking-tight mb-8 pb-4 max-w-full">
            Acolhimento e ciência: um espaço seguro para a sua mente.
          </TextReveal>

          <div className="reveal-opacity mt-2">
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-whatsapp-modal'))}
                className="text-sm font-bold uppercase tracking-wider text-stone-900 border-b border-stone-900 pb-1 hover:text-stone-500 hover:border-stone-500 transition-colors"
              >
                Agendar Sessão
              </button>
          </div>
        </div>

        {/* Bottom Block: Description mimicking the bottom left paragraph from reference */}
        <div className="reveal-opacity text-sm md:text-base text-stone-900 max-w-md leading-relaxed font-medium mt-16 lg:mt-0 tracking-tight">
          <p>Com foco na Terapia Cognitivo-Comportamental (TCC), Luiz Felipe Braziliano De Oliveira ajuda você a compreender seus padrões de pensamento e construir estratégias práticas para uma vida com mais autonomia e bem-estar.</p>
        </div>

      </div>

      {/* LADO DIREITO: Imagem */}
      <div className="w-full lg:w-[50%] h-[50vh] lg:h-full relative order-1 lg:order-2 bg-stone-200 overflow-hidden">
        <div ref={imageRef} className="w-full h-[120%] relative -top-[10%] hero-image-wrapper origin-center will-change-transform">
          <Image
            src="/images/Hero.jpeg"
            alt="Psicólogo Luiz Felipe Braziliano De Oliveira"
            fill
            className="object-cover object-top"
            priority
          />
          <div className="absolute inset-0 bg-stone-900/5 mix-blend-multiply"></div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
